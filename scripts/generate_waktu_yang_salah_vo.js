const { spawnSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs/promises");
const path = require("node:path");
const { chapters } = require("../src/compositions/waktuYangSalahStory.ts");

const ffmpeg = path.join(__dirname, "../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe");
const assetRoot = "assets/waktu-yang-salah";
const voiceNames = { Damar: "Zephlyn", Alena: "Naya", Bagas: "Zan", Sinta: "Siti" };
const voiceIds = {
  Damar: "3mAVBNEqop5UbHtD8oxQ",
  Alena: "zd0hd2egR1Q6EzSLTzCp",
  Bagas: "zmqLb9Ysr8fUvDD7hXK8",
  Sinta: "WAotVoK2Yv2ufjocfYYs",
};
const utterances = new Map();
for (const chapter of chapters) {
  for (const scene of chapter.scenes) {
    for (const [index, [speaker, text]] of scene.dialogue.entries()) {
      const key = `${speaker}|${text}`;
      if (!utterances.has(key)) {
        utterances.set(key, { speaker, text, previous: scene.dialogue[index - 1]?.[1], next: scene.dialogue[index + 1]?.[1] });
      }
    }
  }
}

async function eleven(endpoint, options = {}) {
  const response = await fetch(`https://api.elevenlabs.io${endpoint}`, {
    ...options,
    headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(60000),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const status = body?.detail?.status;
    const code = typeof status === "string" && /^[a-z_]{1,80}$/.test(status) ? ` (${status})` : "";
    throw new Error(`ElevenLabs HTTP ${response.status}${code}`);
  }
  return response.json();
}

async function resolveVoice(speaker) {
  const override = process.env[`WAKTU_VOICE_${speaker.toUpperCase()}`];
  if (override) return override;
  if (voiceIds[speaker]) return voiceIds[speaker];
  const name = voiceNames[speaker];
  const results = await eleven(`/v1/shared-voices?search=${encodeURIComponent(name)}&page_size=30`);
  const matches = results.voices.filter((voice) => voice.name.toLowerCase().split(/[–—-]/)[0].trim() === name.toLowerCase());
  if (matches.length !== 1) throw new Error(`Set WAKTU_VOICE_${speaker.toUpperCase()} to the exact Voice ID for ${name}.`);
  return matches[0].voice_id;
}

function analyze(file) {
  const decode = spawnSync(ffmpeg, ["-v", "error", "-i", file, "-ac", "1", "-ar", "18000", "-c:a", "pcm_s16le", "-f", "wav", "pipe:1"]);
  if (decode.status !== 0 || !decode.stdout.length) throw new Error(`Cannot decode ${file}: ${decode.stderr?.toString().trim() ?? ""}`);
  const wav = decode.stdout;
  let offset = 12;
  while (offset + 8 <= wav.length && wav.toString("ascii", offset, offset + 4) !== "data") {
    const size = wav.readUInt32LE(offset + 4);
    offset += 8 + size + (size % 2);
  }
  if (offset + 8 >= wav.length) throw new Error(`No WAV samples decoded from ${file}`);
  const samplesPerFrame = 600;
  const pcm = wav.subarray(offset + 8);
  const frames = Math.ceil(pcm.length / 2 / samplesPerFrame);
  const mouth = Array.from({ length: frames }, (_, frame) => {
    const start = frame * samplesPerFrame * 2;
    const end = Math.min(start + samplesPerFrame * 2, pcm.length);
    let energy = 0;
    for (let i = start; i < end; i += 2) energy += (pcm.readInt16LE(i) / 32768) ** 2;
    const rms = Math.sqrt(energy / ((end - start) / 2));
    return Number(Math.max(0, Math.min(0.8, (rms - 0.008) * 6.5)).toFixed(2));
  });
  return { frames, mouth };
}

async function generate({ speaker, text, previous, next }, id) {
  const model = "eleven_multilingual_v2";
  const hash = createHash("sha256").update(JSON.stringify([model, id, text, previous, next])).digest("hex").slice(0, 18);
  const file = `${assetRoot}/vo/${speaker.toLowerCase()}-${hash}.mp3`;
  const localFile = path.join("public", file);
  const existing = await fs.stat(localFile).catch(() => null);
  if (!existing?.size) {
    const trace = await eleven(`/v1/text-to-speech/${encodeURIComponent(id)}/with-timestamps?output_format=mp3_44100_128`, {
      method: "POST",
      body: JSON.stringify({ text, model_id: model, previous_text: previous, next_text: next }),
    });
    const bytes = Buffer.from(trace.audio_base64, "base64");
    if (bytes.length < 512) throw new Error(`Empty audio for ${speaker}`);
    const staging = `${localFile}.tmp`;
    await fs.writeFile(staging, bytes);
    await fs.rename(staging, localFile);
  }
  return { file, ...analyze(localFile) };
}

async function main() {
  if (!process.env.ELEVENLABS_API_KEY?.trim()) throw new Error("ELEVENLABS_API_KEY is required in the local environment or .env.");
  const speakers = Object.keys(voiceNames);
  const ids = Object.fromEntries(await Promise.all(speakers.map(async (speaker) => [speaker, await resolveVoice(speaker)])));
  await fs.mkdir(path.join("public", assetRoot, "vo"), { recursive: true });
  const manifest = {};
  const queue = [...utterances];
  const sample = queue.filter(([key, line], index) => queue.findIndex(([, candidate]) => candidate.speaker === line.speaker) === index);
  for (const [key, line] of sample) {
    manifest[key] = await generate(line, ids[line.speaker]);
    console.log(`Voice verified: ${line.speaker} / ${voiceNames[line.speaker]}`);
  }
  let failed;
  let completed = sample.length;
  console.log(`Preparing ${queue.length} unique clips (${queue.reduce((sum, [, line]) => sum + line.text.length, 0)} source characters).`);
  const remaining = queue.filter(([key]) => !manifest[key]);
  async function worker() {
    while (remaining.length && !failed) {
      const [key, line] = remaining.shift();
      try {
        manifest[key] = await generate(line, ids[line.speaker]);
        completed++;
        if (completed % 12 === 0) console.log(`Prepared ${completed}/${queue.length} clips.`);
      } catch (error) {
        failed ??= new Error(`${line.speaker}, clip ${completed + 1}: ${error.message}`);
      }
    }
  }
  await Promise.all([worker(), worker()]);
  if (failed) throw failed;
  const ordered = Object.fromEntries(queue.map(([key]) => [key, manifest[key]]));
  await fs.writeFile("src/compositions/waktuYangSalahAudio.json", JSON.stringify(ordered, null, 2) + "\n");
  console.log(`Ready: ${completed} analyzed dialogue clips.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
