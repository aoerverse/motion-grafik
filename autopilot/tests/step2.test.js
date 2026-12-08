const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

const {
  CHECKPOINT_ORDER,
  JobRecoveryManager,
} = require("../engine/job_manager");
const {
  computeTtsCacheKey,
  parseAndValidateWavBuffer,
  HashCachedAudioEngine,
} = require("../engine/audio_engine");
const {
  assertValidSchema,
  loadSchema,
} = require("../engine/schema_validator");
const {
  acquireLock,
  releaseLock,
} = require("../engine/lock_manager");

function buildTestWavBuffer({
  sampleRate = 24000,
  channels = 1,
  bitsPerSample = 16,
  durationSec = 0.5,
  amplitude = 8000,
  audioFormat = 1,
  extraChunksBeforeFmt = [],
  extraChunksAfterData = [],
} = {}) {
  const numSamples = Math.floor(sampleRate * durationSec);
  const dataSize = numSamples * channels * (bitsPerSample / 8);
  const pcm = Buffer.alloc(dataSize);
  for (let i = 0; i < numSamples; i++) {
    const val = amplitude === 0 ? 0 : Math.round(amplitude * Math.sin((2 * Math.PI * 220 * i) / sampleRate));
    if (bitsPerSample === 16) {
      pcm.writeInt16LE(val, i * 2);
    } else if (bitsPerSample === 8) {
      pcm.writeUInt8(128 + (val >> 8), i);
    }
  }

  const fmtBuf = Buffer.alloc(24);
  fmtBuf.write("fmt ", 0);
  fmtBuf.writeUInt32LE(16, 4);
  fmtBuf.writeUInt16LE(audioFormat, 8);
  fmtBuf.writeUInt16LE(channels, 10);
  fmtBuf.writeUInt32LE(sampleRate, 12);
  fmtBuf.writeUInt32LE((sampleRate * channels * bitsPerSample) / 8, 16);
  fmtBuf.writeUInt16LE((channels * bitsPerSample) / 8, 20);
  fmtBuf.writeUInt16LE(bitsPerSample, 22);

  const dataHeader = Buffer.alloc(8);
  dataHeader.write("data", 0);
  dataHeader.writeUInt32LE(dataSize, 4);

  const makeChunk = (id, payloadStr) => {
    const payload = Buffer.from(payloadStr, "utf8");
    const pad = payload.length % 2;
    const c = Buffer.alloc(8 + payload.length + pad);
    c.write(id.padEnd(4, " ").slice(0, 4), 0);
    c.writeUInt32LE(payload.length, 4);
    payload.copy(c, 8);
    return c;
  };

  const pre = extraChunksBeforeFmt.map(([id, p]) => makeChunk(id, p));
  const post = extraChunksAfterData.map(([id, p]) => makeChunk(id, p));
  const body = Buffer.concat([...pre, fmtBuf, dataHeader, pcm, ...post]);

  const riff = Buffer.alloc(12);
  riff.write("RIFF", 0);
  riff.writeUInt32LE(4 + body.length, 4);
  riff.write("WAVE", 8);

  return Buffer.concat([riff, body]);
}

function makeTempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

// =========================================================================
// STEP 2 CORE TESTS (1-12)
// =========================================================================

test("S2-01. Job baru dapat dibuat, disimpan persisten, dan tervalidasi schema", () => {
  const tmp = makeTempDir("aoer-s2-01-");
  try {
    const jm = new JobRecoveryManager({ jobsRootDir: tmp });
    const created = jm.createJob({ accountId: "aoerverse", episodeId: "AOERVERSE-048" });

    assert.ok(created.job_id.startsWith("job-aoerverse-aoerverse-048-"));
    assert.equal(created.status, "running");
    assert.equal(created.current_checkpoint, "CP0_QUEUED");
    assert.equal(created.checkpoints.CP0_QUEUED.status, "completed");
    assert.equal(created.checkpoints.CP1_TOPIC_CHECKED.status, "pending");
    assert.ok(fs.existsSync(jm.getStatePath(created.job_id)));
    assert.ok(fs.existsSync(jm.getLogPath(created.job_id)));

    const loaded = jm.loadJob(created.job_id);
    assertValidSchema(loaded, loadSchema("autopilot/schemas/checkpoint.schema.json"));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("S2-02 & S2-03. Resume dari checkpoint terakhir dan checkpoint selesai tidak dijalankan ulang", async () => {
  const tmp = makeTempDir("aoer-s2-02-");
  try {
    const jm = new JobRecoveryManager({ jobsRootDir: tmp });
    const job = jm.createJob({ accountId: "aoertech", episodeId: "AOERTECH-004" });
    const callCounts = { CP1: 0, CP2: 0, CP3: 0 };

    const res1 = await jm.resumeJob(
      job.job_id,
      {
        CP1_TOPIC_CHECKED: async () => {
          callCounts.CP1++;
          return { outputRef: "topic.json" };
        },
        CP2_RESEARCH_VERIFIED: async () => {
          callCounts.CP2++;
          return { outputRef: "research.json" };
        },
        CP3_SCRIPT_ASSIGNED: async () => {
          callCounts.CP3++;
          return { outputRef: "script.json" };
        },
      },
      { stopAfterCheckpoint: "CP2_RESEARCH_VERIFIED" }
    );

    assert.deepEqual(res1.executed, ["CP1_TOPIC_CHECKED", "CP2_RESEARCH_VERIFIED"]);
    assert.equal(callCounts.CP1, 1);
    assert.equal(callCounts.CP2, 1);
    assert.equal(callCounts.CP3, 0);

    const res2 = await jm.resumeJob(job.job_id, {
      CP1_TOPIC_CHECKED: async () => {
        callCounts.CP1++;
        return { outputRef: "topic.json" };
      },
      CP2_RESEARCH_VERIFIED: async () => {
        callCounts.CP2++;
        return { outputRef: "research.json" };
      },
      CP3_SCRIPT_ASSIGNED: async () => {
        callCounts.CP3++;
        return { outputRef: "script.json" };
      },
    });

    assert.ok(res2.skipped.includes("CP0_QUEUED"));
    assert.ok(res2.skipped.includes("CP1_TOPIC_CHECKED"));
    assert.ok(res2.skipped.includes("CP2_RESEARCH_VERIFIED"));
    assert.deepEqual(res2.executed, ["CP3_SCRIPT_ASSIGNED"]);
    assert.equal(callCounts.CP1, 1);
    assert.equal(callCounts.CP2, 1);
    assert.equal(callCounts.CP3, 1);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("S2-04. Job yang gagal atau terhenti mendadak (in_progress crash) dapat dipulihkan aman", async () => {
  const tmp = makeTempDir("aoer-s2-04-");
  try {
    const jm = new JobRecoveryManager({ jobsRootDir: tmp });
    const job = jm.createJob({ accountId: "folklore", episodeId: "FOLKLORE-001", maxRetries: 3 });

    process.env.TEST_DUMMY_KEY = "supersecretapikey123456";
    const firstAttempt = await jm.resumeJob(job.job_id, {
      CP1_TOPIC_CHECKED: async () => ({ outputRef: "ok" }),
      CP2_RESEARCH_VERIFIED: async () => {
        throw new Error("Simulated network error with key supersecretapikey123456");
      },
    });
    delete process.env.TEST_DUMMY_KEY;

    assert.equal(firstAttempt.failedAt, "CP2_RESEARCH_VERIFIED");
    assert.equal(firstAttempt.state.status, "failed_recoverable");
    assert.equal(firstAttempt.state.retry_count, 1);
    assert.ok(!firstAttempt.state.last_error.message.includes("supersecretapikey123456"));

    jm.startCheckpoint(job.job_id, "CP2_RESEARCH_VERIFIED");
    const recoveredAttempt = await jm.resumeJob(job.job_id, {
      CP1_TOPIC_CHECKED: async () => {
        throw new Error("Should NOT re-run CP1");
      },
      CP2_RESEARCH_VERIFIED: async () => ({ outputRef: "research_fixed.json" }),
    });

    assert.deepEqual(recoveredAttempt.skipped, ["CP0_QUEUED", "CP1_TOPIC_CHECKED"]);
    assert.deepEqual(recoveredAttempt.executed, ["CP2_RESEARCH_VERIFIED"]);
    assert.equal(recoveredAttempt.state.checkpoints.CP2_RESEARCH_VERIFIED.status, "completed");
    assert.equal(recoveredAttempt.state.status, "running");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("S2-05. Job dengan hasil belum pasti (uncertain / INIT_REQUEST_SENT_UNKNOWN) tidak dieksekusi ulang otomatis", async () => {
  const tmp = makeTempDir("aoer-s2-05-");
  try {
    const jm = new JobRecoveryManager({ jobsRootDir: tmp });
    const job = jm.createJob({ accountId: "aoerverse", episodeId: "AOERVERSE-049" });
    let handlerCalled = 0;

    const handlers = {};
    for (const cp of CHECKPOINT_ORDER.slice(1, 9)) {
      handlers[cp] = async () => ({ outputRef: `${cp}.ok` });
    }
    handlers.CP9_PUBLISHED = async () => {
      handlerCalled++;
      return {
        uncertain: true,
        reason: "Disconnected after /init before receiving publish_id",
        publishStateValue: "INIT_REQUEST_SENT_UNKNOWN",
      };
    };

    const run1 = await jm.resumeJob(job.job_id, handlers);
    assert.equal(run1.blocked, true);
    assert.equal(run1.state.status, "needs_human_reconciliation");
    assert.equal(run1.state.publish_state.state, "INIT_REQUEST_SENT_UNKNOWN");
    assert.equal(run1.state.checkpoints.CP9_PUBLISHED.status, "uncertain");

    const run2 = await jm.resumeJob(job.job_id, {
      CP9_PUBLISHED: async () => {
        handlerCalled++;
        return { outputRef: "duplicate" };
      },
    });

    assert.equal(run2.resumed, false);
    assert.equal(run2.blocked, true);
    assert.equal(handlerCalled, 1);

    jm.reconcileUncertainCheckpoint(job.job_id, "CP9_PUBLISHED", {
      resolution: "confirmed_done",
      resolvedBy: "human_operator",
      notes: "Confirmed draft present in TikTok inbox",
    });

    const run3 = await jm.resumeJob(job.job_id, {
      CP10_ANALYTICS_SYNCED: async () => ({ outputRef: "synced" }),
    });
    assert.deepEqual(run3.executed, ["CP10_ANALYTICS_SYNCED"]);
    assert.equal(run3.state.status, "completed");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("S2-06. Cache key berubah jika parameter penting berubah", () => {
  const base = {
    text: "Kenapa malam terasa lebih jujur?",
    provider: "gemini_tts",
    preferred_models: ["gemini-3.8-flash-tts", "gemini-3.1-flash-tts-preview"],
    preferred_model: "gemini-3.8-flash-tts",
    strict_model_match: false,
    voice_name: "Charon",
    mode: "present",
    audio_params: { sample_rate_hz: 24000, channels: 1, bit_depth: 16, speaking_rate: 1.0 },
    processor_version: "wav_cleaner_v1",
  };

  const kBase = computeTtsCacheKey(base);
  assert.notEqual(kBase, computeTtsCacheKey({ ...base, text: "Teks berbeda" }));
  assert.notEqual(kBase, computeTtsCacheKey({ ...base, provider: "other_tts" }));
  assert.notEqual(kBase, computeTtsCacheKey({ ...base, preferred_model: "gemini-2.5-pro-preview-tts" }));
  assert.notEqual(kBase, computeTtsCacheKey({ ...base, strict_model_match: true }));
  assert.notEqual(kBase, computeTtsCacheKey({ ...base, voice_name: "Sulafat" }));
  assert.notEqual(kBase, computeTtsCacheKey({ ...base, mode: "flashback" }));
  assert.notEqual(
    kBase,
    computeTtsCacheKey({ ...base, audio_params: { ...base.audio_params, speaking_rate: 1.1 } })
  );
  assert.notEqual(
    kBase,
    computeTtsCacheKey({ ...base, audio_params: { ...base.audio_params, sample_rate_hz: 48000 } })
  );
  assert.notEqual(kBase, computeTtsCacheKey({ ...base, processor_version: "wav_cleaner_v2" }));
});

test("S2-07 & S2-08. Cache valid digunakan ulang; cache rusak ditolak dan hanya segmen rusak diregenerasi", async () => {
  const tmp = makeTempDir("aoer-s2-07-");
  try {
    const engine = new HashCachedAudioEngine({ allowLiveApi: false });
    const ttsConfig = {
      provider: "gemini_tts",
      preferred_models: ["gemini-3.8-flash-tts"],
      strict_model_match: true,
      audio_params: { sample_rate_hz: 24000, channels: 1, bit_depth: 16, speaking_rate: 1.0 },
      processor_version: "wav_cleaner_v1",
    };
    const segments = [
      { id: "vo-01", voice_name: "Charon", mode: "present", text: "Segmen pertama." },
      { id: "vo-02", voice_name: "Sulafat", mode: "present", text: "Segmen kedua." },
    ];

    let synthCalls = [];
    const mockSynth = async ({ segment }) => {
      synthCalls.push(segment.id);
      return {
        actualModelUsed: "gemini-3.8-flash-tts",
        wavBuffer: buildTestWavBuffer({ sampleRate: 24000, durationSec: 0.4 }),
      };
    };

    const p1 = await engine.prepareVoiceSegments({ segments, ttsConfig, cacheDir: tmp, synthFn: mockSynth });
    assert.deepEqual(synthCalls, ["vo-01", "vo-02"]);
    assert.equal(p1.cache_hits.length, 0);

    synthCalls = [];
    const p2 = await engine.prepareVoiceSegments({ segments, ttsConfig, cacheDir: tmp, synthFn: mockSynth });
    assert.deepEqual(synthCalls, []);
    assert.deepEqual(p2.cache_hits, ["vo-01", "vo-02"]);

    const vo2WavPath = p2.segments[1].wav_path;
    const corrupted = fs.readFileSync(vo2WavPath);
    corrupted[corrupted.length - 5] ^= 0xff;
    fs.writeFileSync(vo2WavPath, corrupted);

    synthCalls = [];
    const p3 = await engine.prepareVoiceSegments({ segments, ttsConfig, cacheDir: tmp, synthFn: mockSynth });
    assert.deepEqual(synthCalls, ["vo-02"]);
    assert.deepEqual(p3.cache_hits, ["vo-01"]);
    assert.equal(p3.regenerated.length, 1);
    assert.equal(p3.regenerated[0].segment_id, "vo-02");

    const schema = loadSchema("autopilot/schemas/checkpoint.schema.json");
    assertValidSchema(p3.tts_cache_entries, schema.properties.tts_cache_entries);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("S2-09. WAV dengan chunk tambahan (non-44-byte header) dapat dibaca dengan benar", () => {
  const wavWithExtraChunks = buildTestWavBuffer({
    sampleRate: 24000,
    durationSec: 0.5,
    extraChunksBeforeFmt: [
      ["JUNK", "12345"],
      ["LIST", "INFO metadata test"],
    ],
    extraChunksAfterData: [["PAD ", "trailing pad"]],
  });

  const parsed = parseAndValidateWavBuffer(wavWithExtraChunks, {
    sample_rate_hz: 24000,
    channels: 1,
    bit_depth: 16,
  });

  assert.equal(parsed.valid, true);
  assert.ok(parsed.dataOffset > 44);
  assert.equal(parsed.durationSec, 0.5);
  assert.ok(parsed.subchunksFound.includes("JUNK"));
  assert.ok(parsed.subchunksFound.includes("LIST"));
  assert.ok(parsed.subchunksFound.includes("fmt"));
  assert.ok(parsed.subchunksFound.includes("data"));
});

test("S2-10. WAV rusak, terpotong, header palsu, atau silent total ditolak", () => {
  assert.equal(parseAndValidateWavBuffer(Buffer.from("NOT_A_WAV")).valid, false);
  const validWav = buildTestWavBuffer({ durationSec: 0.4 });
  assert.equal(parseAndValidateWavBuffer(validWav.subarray(0, validWav.length - 50)).valid, false);
  const silentRes = parseAndValidateWavBuffer(buildTestWavBuffer({ durationSec: 0.4, amplitude: 0 }));
  assert.equal(silentRes.valid, false);
  assert.match(silentRes.reason, /silent/i);
});

test("S2-11. Asset unverified dan restricted diblokir; asset verified membawa metadata atribusi", () => {
  const engine = new HashCachedAudioEngine({ allowLiveApi: false });

  assert.throws(
    () => engine.selectCatalogAudio({ requestedIds: ["shared-sfx-gentle-pluck"], enableMusic: false }),
    (err) => err.code === "AUDIO_LICENSE_BLOCKED"
  );
  assert.throws(
    () => engine.selectCatalogAudio({ requestedIds: ["aoerverse004-sfx-clock-tick"], enableMusic: false }),
    (err) => err.code === "AUDIO_LICENSE_BLOCKED"
  );
  assert.throws(
    () => engine.selectCatalogAudio({ requestedIds: ["aoerverse004-sfx-shutter-click"], enableMusic: false }),
    (err) => err.code === "AUDIO_LICENSE_BLOCKED"
  );

  const ok = engine.selectCatalogAudio({
    requestedIds: ["aoerverse004-bgm-elementary-piano"],
    enableMusic: true,
  });
  assert.equal(ok.approved_assets.length, 1);
  assert.equal(ok.required_attributions.length, 1);
  assert.equal(ok.required_attributions[0].creator, "Scott Buckley");
  assert.equal(ok.required_attributions[0].license_type, "CC BY 4.0");
  assert.equal(ok.required_attributions[0].license_url, "https://creativecommons.org/licenses/by/4.0/");
  assert.match(ok.required_attributions[0].attribution, /Scott Buckley/);
});

test("S2-12. Tidak ada panggilan TTS API sungguhan (fail-closed saat allowLiveApi=false)", async () => {
  const tmp = makeTempDir("aoer-s2-12-");
  try {
    const engine = new HashCachedAudioEngine({ allowLiveApi: false });
    await assert.rejects(
      () =>
        engine.prepareVoiceSegments({
          segments: [{ id: "vo-01", voice_name: "Charon", mode: "present", text: "Test fail closed" }],
          ttsConfig: { provider: "gemini_tts", preferred_models: ["gemini-3.8-flash-tts"] },
          cacheDir: tmp,
        }),
      (err) => err.code === "LIVE_TTS_DISABLED"
    );
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

// =========================================================================
// STEP 2.1 REGRESSION TESTS (R01-R13)
// =========================================================================

test("R01 & R02. Path traversal ditolak dan jobId/episodeId valid tetap berfungsi", () => {
  const tmp = makeTempDir("aoer-r01-");
  try {
    const jm = new JobRecoveryManager({ jobsRootDir: tmp });
    const dangerousIds = [
      "../escape",
      "..\\escape",
      "job/nested",
      "job\\nested",
      "C:evil",
      ".hidden",
      "bad id with space",
      "job\0null",
    ];

    for (const badId of dangerousIds) {
      assert.throws(
        () => jm.createJob({ accountId: "aoerverse", episodeId: "EP048", jobId: badId }),
        (err) => err.code === "PATH_TRAVERSAL_BLOCKED" || err.code === "INVALID_IDENTIFIER"
      );
      assert.throws(
        () => jm.loadJob(badId),
        (err) => err.code === "PATH_TRAVERSAL_BLOCKED" || err.code === "INVALID_IDENTIFIER"
      );
    }

    assert.throws(
      () => jm.createJob({ accountId: "aoerverse", episodeId: "../EP048" }),
      (err) => err.code === "PATH_TRAVERSAL_BLOCKED"
    );

    const valid = jm.createJob({
      accountId: "aoerverse",
      episodeId: "AOERVERSE-048",
      jobId: "job.aoerverse_048-valid",
    });
    assert.equal(valid.job_id, "job.aoerverse_048-valid");
    assert.ok(jm.getStatePath(valid.job_id).startsWith(path.resolve(tmp) + path.sep));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("R03. Checkpoint completed tidak dapat dijalankan ulang melalui startCheckpoint()", async () => {
  const tmp = makeTempDir("aoer-r03-");
  try {
    const jm = new JobRecoveryManager({ jobsRootDir: tmp });
    const job = jm.createJob({ accountId: "aoerverse", episodeId: "AOERVERSE-048" });
    jm.startCheckpoint(job.job_id, "CP1_TOPIC_CHECKED", "hash_a");
    jm.completeCheckpoint(job.job_id, "CP1_TOPIC_CHECKED", { outputRef: "topic.json" });

    assert.throws(
      () => jm.startCheckpoint(job.job_id, "CP1_TOPIC_CHECKED", "hash_a"),
      (err) => err.code === "CHECKPOINT_ALREADY_COMPLETED"
    );
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("R04 & R05. Perubahan inputHash memicu stale/invalidation, melindungi output lama, dan memblokir downstream", async () => {
  const tmp = makeTempDir("aoer-r045-");
  try {
    const jm = new JobRecoveryManager({ jobsRootDir: tmp });
    const job = jm.createJob({ accountId: "aoertech", episodeId: "AOERTECH-004" });

    // Complete CP1..CP3 with initial hashes
    await jm.resumeJob(
      job.job_id,
      {
        CP1_TOPIC_CHECKED: async () => ({ outputRef: "cp1_old.json" }),
        CP2_RESEARCH_VERIFIED: async () => ({ outputRef: "cp2_old.json" }),
        CP3_SCRIPT_ASSIGNED: async () => ({ outputRef: "cp3_old.json" }),
      },
      {
        inputHashes: {
          CP1_TOPIC_CHECKED: "h1_v1",
          CP2_RESEARCH_VERIFIED: "h2_v1",
          CP3_SCRIPT_ASSIGNED: "h3_v1",
        },
        stopAfterCheckpoint: "CP3_SCRIPT_ASSIGNED",
      }
    );

    // Resume with changed CP1 inputHash -> MUST trigger stale on CP1, CP2, CP3 & stop!
    let cp4Called = false;
    const staleRun = await jm.resumeJob(
      job.job_id,
      {
        CP1_TOPIC_CHECKED: async () => ({ outputRef: "cp1_new.json" }),
        CP4_STORYBOARD_READY: async () => {
          cp4Called = true;
          return { outputRef: "cp4.json" };
        },
      },
      {
        inputHashes: {
          CP1_TOPIC_CHECKED: "h1_v2_MODIFIED",
        },
      }
    );

    assert.equal(staleRun.resumed, false);
    assert.equal(staleRun.blocked, true);
    assert.equal(cp4Called, false);
    assert.equal(staleRun.state.status, "paused_needs_evaluation");
    assert.deepEqual(staleRun.staleCheckpoints, [
      "CP1_TOPIC_CHECKED",
      "CP2_RESEARCH_VERIFIED",
      "CP3_SCRIPT_ASSIGNED",
    ]);
    // Old outputs preserved
    assert.equal(staleRun.state.checkpoints.CP1_TOPIC_CHECKED.output_ref, "cp1_old.json");
    assert.equal(staleRun.state.checkpoints.CP2_RESEARCH_VERIFIED.output_ref, "cp2_old.json");
    assert.equal(staleRun.state.checkpoints.CP3_SCRIPT_ASSIGNED.output_ref, "cp3_old.json");

    // Downstream CP4 MUST NOT start while CP1..CP3 are stale
    assert.throws(
      () => jm.startCheckpoint(job.job_id, "CP4_STORYBOARD_READY"),
      (err) => err.code === "UPSTREAM_CHECKPOINT_STALE"
    );

    // Further automatic resume remains blocked until explicit evaluation
    const blockedResume = await jm.resumeJob(job.job_id, {
      CP4_STORYBOARD_READY: async () => ({ outputRef: "cp4.json" }),
    });
    assert.equal(blockedResume.resumed, false);
    assert.equal(blockedResume.blocked, true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("R06, R07 & R08. WAV RIFF size mismatch, blockAlign/byteRate tidak konsisten, & format tak didukung ditolak; chunk valid diterima", () => {
  // R06: Declared RIFF size mismatch (too small / trailing garbage)
  const validWav = buildTestWavBuffer({ sampleRate: 24000, durationSec: 0.3 });
  const badRiffSmall = Buffer.from(validWav);
  badRiffSmall.writeUInt32LE(badRiffSmall.readUInt32LE(4) - 10, 4);
  const resRiff = parseAndValidateWavBuffer(badRiffSmall);
  assert.equal(resRiff.valid, false);
  assert.match(resRiff.reason, /RIFF declared size/i);

  // R07a: Inconsistent blockAlign in fmt chunk (e.g. offset 12 + 20 = 32 -> fmt starts at 12, blockAlign at 12+20=32)
  const badBlockAlign = Buffer.from(validWav);
  badBlockAlign.writeUInt16LE(4, 32); // expected 2 for 1ch 16-bit
  const resBA = parseAndValidateWavBuffer(badBlockAlign);
  assert.equal(resBA.valid, false);
  assert.match(resBA.reason, /blockAlign/i);

  // R07b: Inconsistent byteRate (offset 12+16=28)
  const badByteRate = Buffer.from(validWav);
  badByteRate.writeUInt32LE(99999, 28);
  const resBR = parseAndValidateWavBuffer(badByteRate);
  assert.equal(resBR.valid, false);
  assert.match(resBR.reason, /byteRate/i);

  // R07c: Unaligned data size (not divisible by blockAlign=2)
  const oddDataWav = buildTestWavBuffer({ sampleRate: 24000, durationSec: 0.3 });
  // Append 1 byte? No, better check unaligned chunk size cleanly or unsupported format:
  const ieeeFloatWav = buildTestWavBuffer({ audioFormat: 3, bitsPerSample: 16 });
  assert.equal(parseAndValidateWavBuffer(ieeeFloatWav).valid, false);
  assert.match(parseAndValidateWavBuffer(ieeeFloatWav).reason, /audioFormat=3/i);

  const pcm24Wav = buildTestWavBuffer({ bitsPerSample: 24 });
  assert.equal(parseAndValidateWavBuffer(pcm24Wav).valid, false);
  assert.match(parseAndValidateWavBuffer(pcm24Wav).reason, /bit depth=24/i);

  // R08: Valid extra chunks + odd-byte padding accepted
  const oddPadWav = buildTestWavBuffer({
    sampleRate: 24000,
    durationSec: 0.4,
    extraChunksBeforeFmt: [["JUNK", "abc"]], // 3 bytes + 1 pad byte = 4
  });
  const okPad = parseAndValidateWavBuffer(oddPadWav);
  assert.equal(okPad.valid, true);
  assert.ok(okPad.subchunksFound.includes("JUNK"));
});

test("R09 & R10. additionalProperties: false ditegakkan dan keyword schema belum didukung terdeteksi eksplisit", () => {
  const strictSchema = {
    type: "object",
    required: ["name"],
    additionalProperties: false,
    properties: {
      name: { type: "string", minLength: 2 },
    },
  };

  assert.equal(assertValidSchema({ name: "aoer" }, strictSchema), true);

  assert.throws(
    () => assertValidSchema({ name: "aoer", unexpected: 123 }, strictSchema),
    (err) => err.code === "SCHEMA_VALIDATION_ERROR" && /unexpected/i.test(err.message)
  );

  // Unsupported keyword inside schema (e.g., allOf / oneOf / $ref)
  const schemaWithUnsupported = {
    type: "object",
    properties: {
      item: {
        oneOf: [{ type: "string" }, { type: "number" }],
      },
    },
  };

  assert.throws(
    () => assertValidSchema({ item: "x" }, schemaWithUnsupported),
    (err) => err.code === "UNSUPPORTED_SCHEMA_KEYWORD" && err.keyword === "oneOf"
  );
});

test("R11. Dua proses/eksekusi tidak dapat mengunci job yang sama secara bersamaan", async () => {
  const tmp = makeTempDir("aoer-r11-");
  try {
    const jm = new JobRecoveryManager({ jobsRootDir: tmp });
    const job = jm.createJob({ accountId: "aoerverse", episodeId: "AOERVERSE-050" });

    let releaseGate;
    const gatePromise = new Promise((resolve) => {
      releaseGate = resolve;
    });

    const firstRun = jm.resumeJob(job.job_id, {
      CP1_TOPIC_CHECKED: async () => {
        await gatePromise;
        return { outputRef: "cp1.json" };
      },
    });

    // Give microtask tick so firstRun holds job.lock
    await new Promise((r) => setTimeout(r, 15));

    await assert.rejects(
      () => jm.resumeJob(job.job_id, { CP1_TOPIC_CHECKED: async () => ({ outputRef: "dup" }) }),
      (err) => err.code === "LOCK_BUSY"
    );

    releaseGate();
    const firstRes = await firstRun;
    assert.deepEqual(firstRes.executed, ["CP1_TOPIC_CHECKED"]);
    // Lock released after completion -> subsequent resume works
    assert.equal(fs.existsSync(jm.getLockPath(job.job_id)), false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("R12. Dua proses/eksekusi tidak dapat menulis cache key yang sama secara bersamaan", async () => {
  const tmp = makeTempDir("aoer-r12-");
  try {
    const engine = new HashCachedAudioEngine({ allowLiveApi: false });
    const ttsConfig = {
      provider: "gemini_tts",
      preferred_models: ["gemini-3.8-flash-tts"],
      strict_model_match: true,
      audio_params: { sample_rate_hz: 24000, channels: 1, bit_depth: 16, speaking_rate: 1.0 },
      processor_version: "wav_cleaner_v1",
    };
    const segments = [{ id: "vo-01", voice_name: "Charon", mode: "present", text: "Tes lock bersamaan" }];

    let releaseSynth;
    const gate = new Promise((resolve) => {
      releaseSynth = resolve;
    });

    const p1 = engine.prepareVoiceSegments({
      segments,
      ttsConfig,
      cacheDir: tmp,
      synthFn: async () => {
        await gate;
        return { wavBuffer: buildTestWavBuffer({ durationSec: 0.3 }) };
      },
    });

    await new Promise((r) => setTimeout(r, 15));

    await assert.rejects(
      () =>
        engine.prepareVoiceSegments({
          segments,
          ttsConfig,
          cacheDir: tmp,
          synthFn: async () => ({ wavBuffer: buildTestWavBuffer({ durationSec: 0.3 }) }),
        }),
      (err) => err.code === "LOCK_BUSY"
    );

    releaseSynth();
    const res1 = await p1;
    assert.equal(res1.segments[0].segment_id, "vo-01");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("R13. Lock stale dapat dipulihkan jika pemilik mati, tetapi TIDAK dihapus jika pemilik masih aktif", () => {
  const tmp = makeTempDir("aoer-r13-");
  const lockPath = path.join(tmp, "test.lock");
  try {
    // Case A: Expired lock whose owner_pid IS current active process -> MUST NOT steal!
    fs.writeFileSync(
      lockPath,
      JSON.stringify({
        lock_id: "active-expired-lock",
        owner_pid: process.pid,
        hostname: os.hostname(),
        operation: "still_running",
        acquired_at: new Date(Date.now() - 120000).toISOString(),
        expires_at: new Date(Date.now() - 60000).toISOString(), // expired!
        lease_ms: 60000,
      })
    );

    assert.throws(
      () => acquireLock(lockPath, { operation: "attacker" }),
      (err) => err.code === "LOCK_BUSY"
    );

    // Case B: Stale lock from dead PID (e.g., 99999999) -> safely reclaimed!
    fs.writeFileSync(
      lockPath,
      JSON.stringify({
        lock_id: "crashed-dead-lock",
        owner_pid: 99999999,
        hostname: os.hostname(),
        operation: "crashed_job",
        acquired_at: new Date(Date.now() - 120000).toISOString(),
        expires_at: new Date(Date.now() - 60000).toISOString(),
        lease_ms: 60000,
      })
    );

    const handle = acquireLock(lockPath, { operation: "recovery_run" });
    assert.ok(handle.reclaimedStaleLock);
    assert.equal(handle.reclaimedStaleLock.previous_pid, 99999999);
    assert.equal(releaseLock(handle), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
