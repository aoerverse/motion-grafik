const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { assertValidSchema, loadSchema } = require("./schema_validator");
const { scrubSecrets } = require("./job_manager");
const { acquireLock, releaseLock } = require("./lock_manager");

const SUPPORTED_PCM_BIT_DEPTHS = new Set([8, 16]);

function sha256Buffer(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function sha256File(filePath) {
  const fd = fs.openSync(filePath, "r");
  const hash = crypto.createHash("sha256");
  const buf = Buffer.allocUnsafe(1024 * 1024);
  try {
    let n;
    while ((n = fs.readSync(fd, buf, 0, buf.length, null)) > 0) {
      hash.update(n === buf.length ? buf : buf.subarray(0, n));
    }
  } finally {
    fs.closeSync(fd);
  }
  return hash.digest("hex");
}

function atomicWriteBuffer(targetPath, buf) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const rand = crypto.randomBytes(4).toString("hex");
  const tmpPath = `${targetPath}.${process.pid}.${Date.now()}.${rand}.tmp`;
  try {
    fs.writeFileSync(tmpPath, buf);
    fs.renameSync(tmpPath, targetPath);
  } catch (err) {
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch {
      // Ignore cleanup failure
    }
    throw err;
  }
}

function canonicalStringify(value) {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return "[" + value.map(canonicalStringify).join(",") + "]";
  }
  const keys = Object.keys(value).sort();
  return (
    "{" +
    keys.map((k) => `${JSON.stringify(k)}:${canonicalStringify(value[k])}`).join(",") +
    "}"
  );
}

/**
 * Computes deterministic composite cache key incorporating text, provider,
 * model policy, preferred model, voice, mode, audio parameters, and processor version.
 */
function computeTtsCacheKey(spec) {
  const preferredModels = Array.isArray(spec.preferred_models) ? spec.preferred_models : [];
  const audioParams = spec.audio_params || {};
  const payload = {
    text: spec.text,
    provider: spec.provider,
    model_policy: {
      preferred_models: preferredModels,
      strict_model_match: Boolean(spec.strict_model_match),
    },
    preferred_model: spec.preferred_model,
    voice_name: spec.voice_name,
    mode: spec.mode || "present",
    audio_params: {
      sample_rate_hz: audioParams.sample_rate_hz ?? 24000,
      channels: audioParams.channels ?? 1,
      bit_depth: audioParams.bit_depth ?? 16,
      speaking_rate: audioParams.speaking_rate ?? 1.0,
      filter_mode: audioParams.filter_mode ?? (spec.mode || "present"),
    },
    processor_version: spec.processor_version || "wav_cleaner_v1",
  };
  return crypto.createHash("sha256").update(canonicalStringify(payload)).digest("hex");
}

/**
 * Strict RIFF/WAVE parser:
 * - Validates RIFF size equals exact file length (`8 + riffSize === buf.length`).
 * - Walks subchunks dynamically with odd-byte padding checks (supports JUNK, LIST, INFO, PAD, etc.).
 * - Validates `fmt ` consistency: PCM format (1), supported bit depth (8/16), blockAlign, byteRate.
 * - Validates `data` alignment against `blockAlign` and non-silent PCM sample integrity.
 */
function parseAndValidateWavBuffer(buf, expectedAudioParams = null) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) {
    return { valid: false, reason: "WAV buffer shorter than 12-byte RIFF header" };
  }
  if (buf.slice(0, 4).toString("ascii") !== "RIFF" || buf.slice(8, 12).toString("ascii") !== "WAVE") {
    return { valid: false, reason: "Missing RIFF/WAVE signature" };
  }

  const riffSize = buf.readUInt32LE(4);
  if (riffSize < 4 || 8 + riffSize !== buf.length) {
    return {
      valid: false,
      reason: `RIFF declared size (${8 + riffSize}) does not match actual buffer length (${buf.length})`,
    };
  }

  // Detect accidental nested double-RIFF header inside payload
  if (buf.length >= 48 && buf.slice(44, 48).toString("ascii") === "RIFF") {
    return { valid: false, reason: "Corrupted nested double RIFF header detected" };
  }

  let pos = 12;
  const riffLimit = 8 + riffSize;
  const subchunksFound = [];
  let fmt = null;
  let dataChunk = null;

  while (pos < riffLimit) {
    if (pos + 8 > riffLimit) {
      return {
        valid: false,
        reason: `Incomplete subchunk header at offset ${pos} before RIFF end (${riffLimit})`,
      };
    }

    const chunkId = buf.slice(pos, pos + 4).toString("ascii");
    if (!/^[\x20-\x7E]{4}$/.test(chunkId)) {
      return {
        valid: false,
        reason: `Invalid non-ASCII chunk ID at offset ${pos}`,
      };
    }

    const chunkSize = buf.readUInt32LE(pos + 4);
    const pad = chunkSize % 2;
    const dataStart = pos + 8;

    if (dataStart + chunkSize + pad > riffLimit) {
      return {
        valid: false,
        reason: `Chunk '${chunkId}' (size ${chunkSize}, pad ${pad}) exceeds RIFF boundary (${riffLimit})`,
      };
    }

    subchunksFound.push(chunkId.trimEnd() || chunkId);

    if (chunkId === "fmt ") {
      if (fmt !== null) {
        return { valid: false, reason: "Duplicate 'fmt ' chunk detected" };
      }
      if (chunkSize < 16) {
        return { valid: false, reason: `'fmt ' chunk too small (${chunkSize} < 16)` };
      }
      fmt = {
        audioFormat: buf.readUInt16LE(dataStart),
        channels: buf.readUInt16LE(dataStart + 2),
        sample_rate_hz: buf.readUInt32LE(dataStart + 4),
        byteRate: buf.readUInt32LE(dataStart + 8),
        blockAlign: buf.readUInt16LE(dataStart + 12),
        bits_per_sample: buf.readUInt16LE(dataStart + 14),
      };
    } else if (chunkId === "data") {
      if (dataChunk !== null) {
        return { valid: false, reason: "Duplicate 'data' chunk detected" };
      }
      dataChunk = { offset: dataStart, size: chunkSize };
    }

    pos = dataStart + chunkSize + pad;
  }

  if (!fmt) {
    return { valid: false, reason: "Missing required 'fmt ' chunk" };
  }
  if (fmt.audioFormat !== 1) {
    return {
      valid: false,
      reason: `Unsupported WAV audioFormat=${fmt.audioFormat} (only uncompressed PCM format=1 is supported)`,
    };
  }
  if (!SUPPORTED_PCM_BIT_DEPTHS.has(fmt.bits_per_sample)) {
    return {
      valid: false,
      reason: `Unsupported PCM bit depth=${fmt.bits_per_sample} (supported: 8, 16)`,
    };
  }
  if (fmt.channels < 1 || fmt.channels > 8) {
    return { valid: false, reason: `Invalid channel count: ${fmt.channels}` };
  }
  if (fmt.sample_rate_hz < 8000 || fmt.sample_rate_hz > 192000) {
    return { valid: false, reason: `Invalid sample rate: ${fmt.sample_rate_hz}` };
  }

  const expectedBlockAlign = fmt.channels * (fmt.bits_per_sample / 8);
  if (fmt.blockAlign !== expectedBlockAlign) {
    return {
      valid: false,
      reason: `Inconsistent blockAlign: got ${fmt.blockAlign}, expected ${expectedBlockAlign}`,
    };
  }

  const expectedByteRate = fmt.sample_rate_hz * fmt.blockAlign;
  if (fmt.byteRate !== expectedByteRate) {
    return {
      valid: false,
      reason: `Inconsistent byteRate: got ${fmt.byteRate}, expected ${expectedByteRate}`,
    };
  }

  if (!dataChunk || dataChunk.size <= 0) {
    return { valid: false, reason: "Missing or empty 'data' chunk" };
  }
  if (dataChunk.size % fmt.blockAlign !== 0) {
    return {
      valid: false,
      reason: `WAV data size (${dataChunk.size}) is not aligned to blockAlign (${fmt.blockAlign})`,
    };
  }

  if (expectedAudioParams) {
    if (
      expectedAudioParams.sample_rate_hz &&
      fmt.sample_rate_hz !== expectedAudioParams.sample_rate_hz
    ) {
      return {
        valid: false,
        reason: `Sample rate mismatch: got ${fmt.sample_rate_hz}, expected ${expectedAudioParams.sample_rate_hz}`,
      };
    }
    if (expectedAudioParams.channels && fmt.channels !== expectedAudioParams.channels) {
      return {
        valid: false,
        reason: `Channel mismatch: got ${fmt.channels}, expected ${expectedAudioParams.channels}`,
      };
    }
    if (expectedAudioParams.bit_depth && fmt.bits_per_sample !== expectedAudioParams.bit_depth) {
      return {
        valid: false,
        reason: `Bit depth mismatch: got ${fmt.bits_per_sample}, expected ${expectedAudioParams.bit_depth}`,
      };
    }
  }

  const totalSamples = dataChunk.size / fmt.blockAlign;
  if (totalSamples <= 0) {
    return { valid: false, reason: "Zero audio samples inside data chunk" };
  }

  const durationSec = Number((totalSamples / fmt.sample_rate_hz).toFixed(3));
  if (durationSec <= 0.05) {
    return { valid: false, reason: `Audio too short (${durationSec}s)` };
  }

  let peakAmplitude = 0;
  let sumSq = 0;
  let sampleCount = 0;
  if (fmt.bits_per_sample === 16) {
    for (let offset = dataChunk.offset; offset + 2 <= dataChunk.offset + dataChunk.size; offset += 2) {
      const sample = buf.readInt16LE(offset);
      const abs = Math.abs(sample);
      if (abs > peakAmplitude) peakAmplitude = abs;
      sumSq += sample * sample;
      sampleCount++;
    }
  } else if (fmt.bits_per_sample === 8) {
    for (let offset = dataChunk.offset; offset < dataChunk.offset + dataChunk.size; offset++) {
      const sample = buf.readUInt8(offset) - 128;
      const abs = Math.abs(sample);
      if (abs > peakAmplitude) peakAmplitude = abs;
      sumSq += sample * sample;
      sampleCount++;
    }
  }

  if (peakAmplitude === 0) {
    return { valid: false, reason: "Audio signal is completely silent (peak_amplitude = 0)" };
  }

  const rms = sampleCount > 0 ? Number(Math.sqrt(sumSq / sampleCount).toFixed(2)) : 0;

  return {
    valid: true,
    reason: null,
    subchunksFound,
    dataOffset: dataChunk.offset,
    dataSize: dataChunk.size,
    durationSec,
    peakAmplitude,
    rms,
    ...fmt,
  };
}

function parseAndValidateWavFile(wavPath, expectedAudioParams = null) {
  if (!fs.existsSync(wavPath)) {
    return { valid: false, reason: `WAV file missing: ${wavPath}` };
  }
  const buf = fs.readFileSync(wavPath);
  return parseAndValidateWavBuffer(buf, expectedAudioParams);
}

class HashCachedAudioEngine {
  constructor(options = {}) {
    this.catalogPath = path.resolve(options.catalogPath || "public/assets/shared/audio_catalog.json");
    this.catalogSchemaPath = path.resolve(
      options.catalogSchemaPath || "autopilot/schemas/audio_catalog.schema.json"
    );
    this.allowLiveApi = Boolean(options.allowLiveApi);
    this.defaultLockLeaseMs = options.lockLeaseMs || 60000;
  }

  getCachePaths(cacheDir, cacheKey) {
    return {
      wavPath: path.join(cacheDir, `${cacheKey}.wav`),
      metaPath: path.join(cacheDir, `${cacheKey}.meta.json`),
      lockPath: path.join(cacheDir, `${cacheKey}.lock`),
    };
  }

  validateCachedSegment(cacheDir, expectedSpec) {
    const expectedKey = computeTtsCacheKey(expectedSpec);
    const { wavPath, metaPath } = this.getCachePaths(cacheDir, expectedKey);

    if (!fs.existsSync(metaPath)) {
      return { valid: false, reason: "Missing metadata sidecar", cacheKey: expectedKey };
    }
    if (!fs.existsSync(wavPath)) {
      return { valid: false, reason: "Missing cached WAV file", cacheKey: expectedKey };
    }

    let meta;
    try {
      meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
    } catch (e) {
      return { valid: false, reason: `Corrupt sidecar JSON: ${e.message}`, cacheKey: expectedKey };
    }

    if (meta.cache_key !== expectedKey) {
      return { valid: false, reason: "Cache key mismatch", cacheKey: expectedKey };
    }
    if (meta.voice_name !== expectedSpec.voice_name || meta.provider !== expectedSpec.provider) {
      return { valid: false, reason: "Voice/provider mismatch in sidecar", cacheKey: expectedKey };
    }
    if (meta.mode !== (expectedSpec.mode || "present")) {
      return { valid: false, reason: "Mode mismatch in sidecar", cacheKey: expectedKey };
    }
    if (meta.processor_version !== expectedSpec.processor_version) {
      return { valid: false, reason: "Processor version mismatch in sidecar", cacheKey: expectedKey };
    }
    if (expectedSpec.strict_model_match) {
      if (meta.actual_model_used !== expectedSpec.preferred_model) {
        return {
          valid: false,
          reason: `Strict model match failed: got ${meta.actual_model_used}, expected ${expectedSpec.preferred_model}`,
          cacheKey: expectedKey,
        };
      }
    } else if (
      Array.isArray(expectedSpec.preferred_models) &&
      expectedSpec.preferred_models.length > 0 &&
      !expectedSpec.preferred_models.includes(meta.actual_model_used)
    ) {
      return {
        valid: false,
        reason: `Cached model ${meta.actual_model_used} not in allowed preferred_models`,
        cacheKey: expectedKey,
      };
    }

    const actualSha = sha256File(wavPath);
    if (actualSha !== meta.file_sha256) {
      return { valid: false, reason: "WAV file SHA-256 mismatch (corrupted or modified)", cacheKey: expectedKey };
    }

    const wavCheck = parseAndValidateWavFile(wavPath, expectedSpec.audio_params);
    if (!wavCheck.valid) {
      return { valid: false, reason: `Invalid WAV structure: ${wavCheck.reason}`, cacheKey: expectedKey };
    }

    return {
      valid: true,
      cacheKey: expectedKey,
      wavPath,
      metaPath,
      meta,
      wavInfo: wavCheck,
    };
  }

  /**
   * Resolves all voice segments through hash cache with per-cache-key exclusive locking;
   * regenerates ONLY missing or invalid segments.
   */
  async prepareVoiceSegments({ segments, ttsConfig, cacheDir, fps = 30, synthFn = null, lockLeaseMs = null }) {
    if (!Array.isArray(segments) || segments.length === 0) {
      throw new Error("segments array must be non-empty");
    }
    fs.mkdirSync(cacheDir, { recursive: true });

    const preferredModels = ttsConfig.preferred_models || [];
    const preferredModel = ttsConfig.preferred_model || preferredModels[0] || "gemini-3.8-flash-tts";
    const apiKeyEnvName = ttsConfig.api_key_env || "GEMINI_API_KEY";

    const results = [];
    const cacheHits = [];
    const regenerated = [];

    for (const seg of segments) {
      const spec = {
        text: seg.text,
        provider: ttsConfig.provider || "gemini_tts",
        preferred_models: preferredModels,
        preferred_model: preferredModel,
        strict_model_match: Boolean(ttsConfig.strict_model_match),
        voice_name: seg.voice_name,
        mode: seg.mode || "present",
        audio_params: {
          ...(ttsConfig.audio_params || {}),
          filter_mode: seg.mode || "present",
        },
        processor_version: ttsConfig.processor_version || "wav_cleaner_v1",
      };

      const expectedKey = computeTtsCacheKey(spec);
      const { wavPath, metaPath, lockPath } = this.getCachePaths(cacheDir, expectedKey);
      const lockHandle = acquireLock(lockPath, {
        leaseMs: lockLeaseMs || this.defaultLockLeaseMs,
        operation: `tts_cache:${seg.id}`,
      });

      try {
        const check = this.validateCachedSegment(cacheDir, spec);
        if (check.valid) {
          cacheHits.push(seg.id);
          results.push({
            segment_id: seg.id,
            cache_hit: true,
            cache_key: check.cacheKey,
            wav_path: check.wavPath,
            meta_path: check.metaPath,
            duration_sec: check.wavInfo.durationSec,
            duration_frames: Math.ceil(check.wavInfo.durationSec * fps),
            cache_entry: check.meta,
          });
          continue;
        }

        let synthOut;
        if (typeof synthFn === "function") {
          synthOut = await synthFn({ segment: seg, spec, invalidReason: check.reason });
        } else {
          if (!this.allowLiveApi) {
            const err = new Error(
              `Live TTS API is disabled by policy (allowLiveApi=false) and no mock synthFn was provided for segment '${seg.id}' (${check.reason})`
            );
            err.code = "LIVE_TTS_DISABLED";
            throw err;
          }
          const apiKey = process.env[apiKeyEnvName];
          if (!apiKey) {
            throw new Error(`Missing TTS API key in env var '${apiKeyEnvName}'`);
          }
          throw new Error("Live Gemini HTTP adapter intentionally omitted until Step 3+ approval");
        }

        if (!synthOut || !Buffer.isBuffer(synthOut.wavBuffer)) {
          throw new Error(`TTS synthesis for '${seg.id}' did not return a valid wavBuffer`);
        }

        const wavCheck = parseAndValidateWavBuffer(synthOut.wavBuffer, spec.audio_params);
        if (!wavCheck.valid) {
          throw new Error(`Synthesized WAV for '${seg.id}' failed validation: ${wavCheck.reason}`);
        }

        atomicWriteBuffer(wavPath, synthOut.wavBuffer);

        const fileSha = sha256Buffer(synthOut.wavBuffer);
        const actualModel = synthOut.actualModelUsed || preferredModel;
        const metaObj = {
          segment_id: seg.id,
          cache_key: expectedKey,
          provider: spec.provider,
          preferred_model: spec.preferred_model,
          actual_model_used: actualModel,
          strict_model_match: spec.strict_model_match,
          voice_name: spec.voice_name,
          mode: spec.mode,
          audio_params: spec.audio_params,
          processor_version: spec.processor_version,
          wav_path: wavPath,
          file_sha256: fileSha,
          riff_valid: true,
          subchunks_found: wavCheck.subchunksFound,
          duration_sec: wavCheck.durationSec,
          peak_amplitude: wavCheck.peakAmplitude,
          generated_at: new Date().toISOString(),
          regeneration_reason: check.reason,
        };

        atomicWriteBuffer(metaPath, Buffer.from(JSON.stringify(metaObj, null, 2) + "\n", "utf8"));

        regenerated.push({ segment_id: seg.id, reason: scrubSecrets(check.reason) });
        results.push({
          segment_id: seg.id,
          cache_hit: false,
          cache_key: expectedKey,
          wav_path: wavPath,
          meta_path: metaPath,
          duration_sec: wavCheck.durationSec,
          duration_frames: Math.ceil(wavCheck.durationSec * fps),
          cache_entry: metaObj,
        });
      } finally {
        releaseLock(lockHandle);
      }
    }

    return {
      segments: results,
      cache_hits: cacheHits,
      regenerated,
      tts_cache_entries: results.map((r) => r.cache_entry),
    };
  }

  loadAndValidateCatalog() {
    const catalog = JSON.parse(fs.readFileSync(this.catalogPath, "utf8"));
    const schema = loadSchema(this.catalogSchemaPath);
    assertValidSchema(catalog, schema, "audio_catalog.json");
    return catalog;
  }

  selectCatalogAudio({ requestedIds = [], enableMusic = false } = {}) {
    const catalog = this.loadAndValidateCatalog();
    const byId = new Map(catalog.assets.map((a) => [a.catalog_id, a]));

    const approvedAssets = [];
    const blockedAssets = [];
    const requiredAttributions = [];

    for (const id of requestedIds) {
      const asset = byId.get(id);
      if (!asset) {
        const err = new Error(`Audio catalog asset not found: ${id}`);
        err.code = "AUDIO_NOT_FOUND";
        throw err;
      }

      if (asset.category === "bgm" && !enableMusic) {
        continue;
      }

      const isVerified = asset.license_verification_status === "verified";
      const isAllowed = isVerified && asset.commercial_usable === true && asset.autopilot_eligible === true;

      if (!isAllowed) {
        blockedAssets.push({
          catalog_id: asset.catalog_id,
          file_path: asset.file_path,
          license_verification_status: asset.license_verification_status,
          reason: asset.eligibility_notes || `Asset status is ${asset.license_verification_status}`,
        });
        const err = new Error(
          `Blocked automatic use of audio '${asset.catalog_id}' (status=${asset.license_verification_status}, commercial_usable=${asset.commercial_usable}, autopilot_eligible=${asset.autopilot_eligible})`
        );
        err.code = "AUDIO_LICENSE_BLOCKED";
        err.blockedAsset = asset;
        throw err;
      }

      approvedAssets.push(asset);

      if (asset.attribution_required) {
        requiredAttributions.push({
          catalog_id: asset.catalog_id,
          file_path: asset.file_path,
          creator: asset.creator,
          source_url: asset.source_url,
          license_type: asset.license_type,
          license_url: asset.license_url,
          attribution: asset.attribution,
        });
      }
    }

    return {
      approved_assets: approvedAssets,
      blocked_assets: blockedAssets,
      required_attributions: requiredAttributions,
    };
  }
}

module.exports = {
  SUPPORTED_PCM_BIT_DEPTHS,
  computeTtsCacheKey,
  parseAndValidateWavBuffer,
  parseAndValidateWavFile,
  sha256Buffer,
  sha256File,
  HashCachedAudioEngine,
};
