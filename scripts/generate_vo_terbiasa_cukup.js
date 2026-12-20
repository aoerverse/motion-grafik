/**
 * VO generator for WEBTOON "TERBIASA JADI YANG CUKUP"
 * Engine : Microsoft Edge Neural TTS (msedge-tts) — native Indonesian voices
 * Raka   : id-ID-ArdiNeural (calm, warm, low)
 * Nara   : id-ID-GadisNeural (bright, quick, expressive)
 * Output : public/assets/webtoon-terbiasa-cukup/audio/vo01.wav ... vo14.wav
 *          scratch/terbiasa_vo_manifest.json (durations + mouth curves)
 */

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { MsEdgeTTS, OUTPUT_FORMAT } = require(
  path.join(process.cwd(), "tools", "edge-tts", "node_modules", "msedge-tts")
);

const FFMPEG = path.resolve("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe");
const TMP = path.join(process.env.LOCALAPPDATA || process.cwd(), "Temp", "opencode");
const FPS = 30;
const SR = 24000;
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-terbiasa-cukup", "audio");
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(TMP, { recursive: true });

const RAKA = "id-ID-ArdiNeural";
const NARA = "id-ID-GadisNeural";

// rate / pitch per cue (tuned against the 80s storyboard)
const CUES = [
  {
    id: "vo01", speaker: "raka", thought: true, voice: RAKA, rate: "-7%", pitch: "-2Hz",
    tts: "Aku udah nunggu satu jam. Tapi aku nggak berani ngeluh... takut dia batal dateng.",
    text: "Aku udah nunggu satu jam. Tapi aku nggak berani ngeluh—takut dia batal dateng.",
  },
  {
    id: "vo02", speaker: "nara", thought: false, voice: NARA, rate: "+4%", pitch: "+3Hz",
    tts: "Maaf ya, Ka, telat banget! Tadi aku nungguin dia bales dulu. Kamu udah lama nunggu?",
    text: "Maaf ya Ka, telat banget! Tadi aku nungguin dia bales dulu. Kamu udah lama nunggu?",
  },
  {
    id: "vo03", speaker: "raka", thought: false, voice: RAKA, rate: "-2%", pitch: "-1Hz",
    tts: "Nggak. Baru juga kok.",
    text: "Nggak. Baru juga kok.",
  },
  {
    id: "vo04", speaker: "nara", thought: false, voice: NARA, rate: "+2%", pitch: "+2Hz",
    tts: "Kamu tuh satu-satunya yang selalu ada buat aku. Makasih ya, Ka.",
    text: "Kamu tuh satu-satunya yang selalu ada buat aku. Makasih ya, Ka.",
  },
  {
    id: "vo05", speaker: "raka", thought: true, voice: RAKA, rate: "-7%", pitch: "-2Hz",
    tts: "Tiga bulan aku nunggu surat ini. Malam ini... akhirnya aku mau cerita sama dia.",
    text: "Tiga bulan aku nunggu surat ini. Malam ini... akhirnya aku mau cerita sama dia.",
  },
  {
    id: "vo06", speaker: "raka", thought: false, voice: RAKA, rate: "+1%", pitch: "-1Hz",
    tts: "Ra, sebenernya aku ngajak kamu ketemu karena ada kabar penting...",
    text: "Ra, sebenernya aku ngajak kamu ketemu karena ada kabar penting—",
  },
  {
    id: "vo07", speaker: "nara", thought: false, voice: NARA, rate: "+6%", pitch: "+4Hz",
    tts: "Bentar ya, Ka! Dia bales! Dia bilang mau ketemu aku!",
    text: "Bentar ya Ka! Dia bales! Dia bilang mau ketemu aku!",
  },
  {
    id: "vo08", speaker: "raka", thought: true, voice: RAKA, rate: "-7%", pitch: "-2Hz",
    tts: "Aku cuma berjarak satu meja dari dia. Tapi rasanya... aku nggak pernah ada.",
    text: "Aku cuma berjarak satu meja dari dia. Tapi rasanya... aku nggak pernah ada.",
  },
  {
    id: "vo09", speaker: "nara", thought: false, voice: NARA, rate: "+5%", pitch: "+3Hz",
    tts: "Ka, temenin aku ke sana ya? Cepetan dikit, dia bentar lagi sampe!",
    text: "Ka, temenin aku ke sana ya? Cepetan dikit, dia bentar lagi sampe!",
  },
  {
    id: "vo10", speaker: "raka", thought: false, voice: RAKA, rate: "-5%", pitch: "-2Hz",
    tts: "Ra, aku pulang dulu, ya.",
    text: "Ra, aku pulang dulu, ya.",
  },
  {
    id: "vo11", speaker: "nara", thought: false, voice: NARA, rate: "+3%", pitch: "+2Hz",
    tts: "Loh, kok pulang? Kamu kan selalu nungguin aku.",
    text: "Loh, kok pulang? Kamu kan selalu nungguin aku.",
  },
  {
    id: "vo12", speaker: "raka", thought: false, voice: RAKA, rate: "-5%", pitch: "-2Hz",
    tts: "Iya. Makanya, kali ini aku nggak. Aku udah cukup, Ra.",
    text: "Iya. Makanya, kali ini aku nggak. Aku udah cukup, Ra.",
  },
  {
    id: "vo13", speaker: "nara", thought: false, voice: NARA, rate: "-12%", pitch: "+0Hz",
    tts: "Ka...?",
    text: "Ka...?",
  },
  {
    id: "vo14", speaker: "raka", thought: true, voice: RAKA, rate: "-7%", pitch: "-2Hz",
    tts: "Dulu, aku takut kelewatan telepon dari dia. Sekarang, aku takut kehilangan diri aku sendiri.",
    text: "Dulu, aku takut kelewatan telepon dari dia. Sekarang, aku takut kehilangan diri aku sendiri.",
  },
];

function synthMp3({ voice, rate, pitch, tts }) {
  return new Promise(async (resolve, reject) => {
    let lastErr = null;
    for (let attempt = 1; attempt <= 4; attempt++) {
      const engine = new MsEdgeTTS();
      try {
        await engine.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
        const chunks = [];
        await new Promise((res, rej) => {
          const { audioStream } = engine.toStream(tts, { rate, pitch });
          audioStream.on("data", (c) => chunks.push(c));
          audioStream.on("end", res);
          audioStream.on("error", rej);
        });
        try { engine.close(); } catch (_) {}
        const buf = Buffer.concat(chunks);
        if (!buf.length) throw new Error("empty audio");
        return resolve(buf);
      } catch (err) {
        lastErr = err;
        try { engine.close(); } catch (_) {}
        await new Promise((r) => setTimeout(r, 900 * attempt));
      }
    }
    reject(lastErr);
  });
}

function buildWav(pcm, sampleRate = SR) {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

function analyzeWav(wavPath) {
  const buf = fs.readFileSync(wavPath);
  let pos = 12, sr = SR, pcm = null;
  while (pos < buf.length - 8) {
    const id = buf.slice(pos, pos + 4).toString("ascii");
    const sz = buf.readUInt32LE(pos + 4);
    pos += 8;
    if (id === "fmt ") sr = buf.readUInt32LE(pos + 4);
    else if (id === "data") pcm = buf.slice(pos, pos + sz);
    pos += sz + (sz % 2);
  }
  const n = Math.floor(pcm.length / 2);
  const spf = Math.floor(sr / FPS);
  const durationFrames = Math.max(1, Math.ceil((n / sr) * FPS));
  const mouth = [];
  for (let f = 0; f < durationFrames; f++) {
    const s0 = f * spf, s1 = Math.min(n, s0 + spf);
    let sq = 0;
    for (let s = s0; s < s1; s++) {
      const v = pcm.readInt16LE(s * 2) / 32768;
      sq += v * v;
    }
    const rms = Math.sqrt(sq / Math.max(1, s1 - s0));
    mouth.push(Number(Math.min(1, Math.max(0, (rms - 0.014) / 0.14)).toFixed(2)));
  }
  return { pcm, sr, durationSeconds: Number((n / sr).toFixed(3)), durationFrames, mouth };
}

function trimSilenceInWav(wavPath) {
  // decode -> trim leading/trailing near-silence (keep 55ms pad) -> re-encode wav
  const info = analyzeWav(wavPath);
  const raw = Buffer.from(info.pcm);
  const n = Math.floor(raw.length / 2);
  const TH = 0.006;
  let first = 0, last = n - 1;
  for (let i = 0; i < n; i++) {
    if (Math.abs(raw.readInt16LE(i * 2) / 32768) > TH) { first = i; break; }
  }
  for (let i = n - 1; i >= 0; i--) {
    if (Math.abs(raw.readInt16LE(i * 2) / 32768) > TH) { last = i; break; }
  }
  const pad = Math.round(info.sr * 0.055);
  const s0 = Math.max(0, first - pad);
  const s1 = Math.min(n, last + pad);
  const pcm = raw.slice(s0 * 2, s1 * 2);
  const wav = buildWav(pcm, info.sr);
  fs.writeFileSync(wavPath, wav);
  return analyzeWav(wavPath);
}

(async () => {
  const manifest = [];
  for (const cue of CUES) {
    console.log(`Generating ${cue.id} (${cue.speaker}/${cue.thought ? "batin" : "ucap"}, ${cue.voice}, rate ${cue.rate}, pitch ${cue.pitch})...`);
    const mp3 = await synthMp3(cue);
    const mp3Path = path.join(TMP, `terbiasa_${cue.id}.mp3`);
    const wavPath = path.join(outDir, `${cue.id}.wav`);
    fs.writeFileSync(mp3Path, mp3);
    execFileSync(FFMPEG, ["-y", "-i", mp3Path, "-ac", "1", "-ar", String(SR), "-sample_fmt", "s16", wavPath], { stdio: "pipe" });
    const info = trimSilenceInWav(wavPath);
    manifest.push({
      id: cue.id,
      file: `${cue.id}.wav`,
      speaker: cue.speaker,
      thought: cue.thought,
      text: cue.text,
      voice: cue.voice,
      rate: cue.rate,
      pitch: cue.pitch,
      durationSeconds: info.durationSeconds,
      durationFrames: info.durationFrames,
      mouth: info.mouth,
    });
    console.log(`  -> ${info.durationSeconds}s / ${info.durationFrames}f`);
  }
  const total = manifest.reduce((a, c) => a + c.durationFrames, 0);
  fs.writeFileSync(
    path.join(process.cwd(), "scratch", "terbiasa_vo_manifest.json"),
    JSON.stringify({ fps: FPS, totalFrames: total, totalSeconds: Number((total / FPS).toFixed(2)), cues: manifest }, null, 2)
  );
  console.log(`DONE. ${manifest.length} clips, total speech ${total}f = ${(total / FPS).toFixed(2)}s`);
})().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
