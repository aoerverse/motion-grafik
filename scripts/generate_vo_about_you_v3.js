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
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-about-you", "audio");
fs.mkdirSync(outDir, { recursive: true });

const NATIVE_VOICES = {
  raka: { id: "pKKlYLBtz87xwGSx70c0", name: "Bima" },
  nara: { id: "ml3XsQe5uepZvabhGtUa", name: "Celly" },
  bagas: { id: "18tT0BqUzgW3DYSBWtji", name: "Kokobuncis" },
};

function ttsRequest(voiceId, text) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      text,
      model_id: "eleven_v3",
      voice_settings: { stability: 0.5 },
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
  { id: "ay01", speaker: "raka", thought: true, text: "Kadang aneh ya... udah bertahun-tahun berlalu, tapi tiap hujan turun sore-sore, yang pertama kali keingat selalu kamu." },
  { id: "ay02", speaker: "nara", thought: false, text: "Ka, menurut lo lima tahun lagi kita masih bakal sering ketemu kayak gini nggak?" },
  { id: "ay03", speaker: "raka", thought: false, text: "Ya pasti dong, Ra. Masa iya kita tiba-tiba lupa satu sama lain?" },
  { id: "ay04", speaker: "nara", thought: false, text: "Awas ya kalau lo duluan yang lupa sama semua kebiasaan kecil kita." },
  { id: "ay05", speaker: "bagas", thought: false, text: "Eh Ka, serius nanya deh. Lo beneran udah move on dari Nara? Kok setiap denger lagu lama lo langsung diem?" },
  { id: "ay06", speaker: "raka", thought: false, text: "Udah kok, Gas. Kan masing-masing udah punya hidupnya sendiri sekarang." },
  { id: "ay07", speaker: "bagas", thought: false, text: "Iya, hidup jalan terus. Tapi kelihatan banget, ada bagian dari diri lo yang masih tinggal di waktu itu." },
  { id: "ay08", speaker: "raka", thought: true, text: "Sampai sore ini, di tempat yang dulu biasa kita lewatin, gue nggak sengaja lihat kamu lagi dari jauh." },
  { id: "ay09", speaker: "raka", thought: true, text: "Pengen banget nyapa, nanya kabar, atau sekadar bilang tempat favorit kita masih sama... tapi kaki gue cuma bisa berhenti." },
  { id: "ay10", speaker: "raka", thought: true, text: "Kita memang nggak berakhir bareng. Cerita kita berhenti di tengah jalan tanpa pernah sempat selesai." },
  { id: "ay11", speaker: "raka", thought: true, text: "Gue udah nggak lagi berharap kita balik kayak dulu. Gue cuma pengen lo tahu..." },
  { id: "ay12", speaker: "raka", thought: true, text: "Di antara semua orang yang datang dan pergi di hidup gue... ada satu tempat kecil yang diam-diam masih selalu ingat tentang kamu." },
];

async function main() {
  const results = [];
  for (const item of lines) {
    const mp3Path = path.join(outDir, `${item.id}.mp3`);
    const wavPath = path.join(outDir, `${item.id}.wav`);
    if (!fs.existsSync(mp3Path) || fs.statSync(mp3Path).size < 1000) {
      const buf = await ttsRequest(NATIVE_VOICES[item.speaker].id, item.text);
      fs.writeFileSync(mp3Path, buf);
    }
    const info = mp3ToWavAndAnalyze(mp3Path, wavPath);
    console.log(`[OK] ${item.id}.wav (${item.speaker}) -> ${info.durationSeconds}s`);
    results.push({ ...item, file: `${item.id}.wav`, ...info });
  }
  fs.writeFileSync(path.join(outDir, "_manifest.json"), JSON.stringify(results, null, 2));
  console.log("DONE! Total spoken:", results.reduce((s, r) => s + r.durationSeconds, 0).toFixed(2) + "s");
}

main().catch((e) => {
  console.error("FATAL:", e.message);
  process.exit(1);
});
