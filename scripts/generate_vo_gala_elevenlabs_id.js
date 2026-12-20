const https = require("https");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const API_KEY = (process.env.ELEVENLABS_API_KEY || "").trim();
if (!API_KEY) {
  console.error("ERROR: Set ELEVENLABS_API_KEY in environment.");
  process.exit(1);
}

const FFMPEG = path.resolve("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe");
const FPS = 30;
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-gala", "audio-el-id");
fs.mkdirSync(outDir, { recursive: true });

// 100% Native Indonesian Voices from ElevenLabs Shared Voice Library!
const NATIVE_VOICES = {
  raka: { id: "pKKlYLBtz87xwGSx70c0", name: "Bima - Warm Indonesian Storyteller" },
  ayah: { id: "18tT0BqUzgW3DYSBWtji", name: "Kokobuncis - Mature Calm Indonesian" },
  ibu: { id: "ml3XsQe5uepZvabhGtUa", name: "Celly - Natural Indonesian Female" },
};

function ttsRequest(voiceId, text, modelId) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      text,
      model_id: modelId,
      ...(modelId === "eleven_v3"
        ? { voice_settings: { stability: 0.5 } }
        : { voice_settings: { stability: 0.45, similarity_boost: 0.78, style: 0.35, use_speaker_boost: true } }),
    });
    const req = https.request(
      {
        hostname: "api.elevenlabs.io",
        port: 443,
        path: `/v1/text-to-speech/${voiceId}`,
        method: "POST",
        headers: {
          "xi-api-key": API_KEY,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const buf = Buffer.concat(chunks);
          if (res.statusCode >= 200 && res.statusCode < 300) resolve(buf);
          else reject(new Error(`HTTP ${res.statusCode}: ${buf.toString("utf8").slice(0, 300)}`));
        });
      }
    );
    req.setTimeout(60000, () => req.destroy(new Error("TTS timeout")));
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

function mp3ToWavAndAnalyze(mp3Path, wavPath) {
  execFileSync(FFMPEG, ["-y", "-i", mp3Path, "-ac", "1", "-ar", "24000", wavPath], { stdio: "pipe" });
  const buf = fs.readFileSync(wavPath);
  let pos = 12, sr = 24000, pcm = null;
  while (pos < buf.length - 8) {
    const id = buf.slice(pos, pos + 4).toString("ascii");
    const sz = buf.readUInt32LE(pos + 4);
    pos += 8;
    if (id === "fmt ") sr = buf.readUInt32LE(pos + 4);
    else if (id === "data") pcm = buf.slice(pos, pos + sz);
    pos += sz + (sz % 2);
  }
  const n = Math.floor(pcm.length / 2);
  const durationSeconds = Number((n / sr).toFixed(3));
  const durationFrames = Math.max(1, Math.ceil(durationSeconds * FPS));
  const spf = Math.floor(sr / FPS);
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
  return { durationSeconds, durationFrames, mouth };
}

const lines = [
  { id: "g01", speaker: "raka", thought: true, text: "Setelah hampir dua tahun merantau, akhirnya hari ini gue pulang. Dari luar, rumah ini kelihatan masih sama persis kayak dulu." },
  { id: "g02", speaker: "raka", thought: true, text: "Pagarnya masih warna yang sama, terasnya masih hangat, bahkan bau masakan Ibu masih tercium dari depan pintu." },
  { id: "g03", speaker: "ibu", thought: false, text: "Ya ampun, Nak! Akhirnya kamu pulang juga! Ibu kangen banget sama kamu." },
  { id: "g04", speaker: "raka", thought: false, text: "Halo, Bu. Maaf ya baru sempat pulang sekarang, kerjaan kemarin lagi padat banget." },
  { id: "g05", speaker: "ibu", thought: false, text: "Nggak apa-apa, Nak. Yang penting kamu pulang dengan selamat. Ayo masuk, Ibu udah masak makanan kesukaanmu." },
  { id: "g06", speaker: "raka", thought: true, text: "Tapi begitu duduk di meja makan... baru kerasa, ternyata waktu nggak pernah benar-benar menunggu kita pulang." },
  { id: "g07", speaker: "ayah", thought: false, text: "Gimana di perantauan, Nak? Kamu sehat kan? Jangan terlalu dipaksain kerjanya." },
  { id: "g08", speaker: "raka", thought: false, text: "Sehat kok, Yah. Aman semua. Ayah sendiri gimana, punggungnya masih sering pegal?" },
  { id: "g09", speaker: "ayah", thought: false, text: "Ah, biasa aja kok, Nak. Ayah masih kuat. Yang penting kamu di sana nggak kekurangan apa-apa." },
  { id: "g10", speaker: "raka", thought: true, text: "Rambut Ayah sekarang jauh lebih banyak putihnya. Langkah Ibu juga udah nggak secepat dulu waktu nganterin gue ke gerbang sekolah." },
  { id: "g11", speaker: "raka", thought: true, text: "Mereka berdua masih selalu bilang nggak apa-apa, masih selalu nanya gue udah makan belum. Padahal mereka sendiri udah makin menua sendirian di rumah ini." },
  { id: "g12", speaker: "raka", thought: true, text: "Ternyata pulang bukan cuma soal jarak yang jauh. Tapi soal sadar... kalau kesempatan duduk di meja makan yang sama nggak bakal ada selamanya." },
];

async function main() {
  let activeModel = "eleven_v3";
  const results = [];
  for (const item of lines) {
    const mp3Path = path.join(outDir, `${item.id}.mp3`);
    const wavPath = path.join(outDir, `${item.id}.wav`);
    const vc = NATIVE_VOICES[item.speaker];
    let buf = null;
    try {
      buf = await ttsRequest(vc.id, item.text, activeModel);
    } catch (err) {
      if (activeModel === "eleven_v3") {
        console.warn(`[WARN] eleven_v3 failed (${err.message.slice(0, 120)}), falling back to eleven_multilingual_v2`);
        activeModel = "eleven_multilingual_v2";
        buf = await ttsRequest(vc.id, item.text, activeModel);
      } else {
        throw err;
      }
    }
    fs.writeFileSync(mp3Path, buf);
    const info = mp3ToWavAndAnalyze(mp3Path, wavPath);
    console.log(`[OK] ${item.id}.wav (${item.speaker} / ${vc.name} / ${activeModel}) -> ${info.durationSeconds}s`);
    results.push({ ...item, file: `${item.id}.wav`, ...info });
  }
  fs.writeFileSync(path.join(outDir, "_manifest.json"), JSON.stringify(results, null, 2));
  const totalSec = results.reduce((s, r) => s + r.durationSeconds, 0);
  console.log(`DONE! Generated ${results.length} native Indonesian clips via ${activeModel}, total = ${totalSec.toFixed(2)}s`);
}

main().catch((e) => {
  console.error("FATAL:", e.message);
  process.exit(1);
});
