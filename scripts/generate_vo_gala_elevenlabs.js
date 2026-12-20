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
const MODEL_ID = "eleven_multilingual_v2";
const FPS = 30;
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-gala", "audio-el");
fs.mkdirSync(outDir, { recursive: true });

function apiJson(method, apiPath) {
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: "api.elevenlabs.io",
        port: 443,
        path: apiPath,
        method,
        headers: { "xi-api-key": API_KEY, Accept: "application/json" },
      },
      (res) => {
        let data = "";
        res.on("data", (c) => (data += c));
        res.on("end", () => {
          if (res.statusCode >= 200 && res.statusCode < 300) resolve(JSON.parse(data));
          else reject(new Error(`HTTP ${res.statusCode}: ${data.slice(0, 300)}`));
        });
      }
    );
    req.on("error", reject);
    req.end();
  });
}

function ttsRequest(voiceId, text, stability, similarity, style) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      text,
      model_id: MODEL_ID,
      voice_settings: {
        stability,
        similarity_boost: similarity,
        style,
        use_speaker_boost: true,
      },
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
  const vRes = await apiJson("GET", "/v1/voices");
  const voices = vRes.voices || [];
  const pick = (preferNames, gender) => {
    for (const nm of preferNames) {
      const hit = voices.find((v) => v.name.toLowerCase().includes(nm));
      if (hit) return hit;
    }
    return voices.find((v) => (v.labels?.gender || "").toLowerCase() === gender) || voices[0];
  };
  const vRaka = pick(["liam", "chris", "charlie", "adam", "will"], "male");
  const vAyah = pick(["bill", "george", "brian", "daniel", "callum"], "male");
  const vIbu = pick(["sarah", "rachel", "jessica", "alice", "matilda", "lily"], "female");
  console.log("Selected ElevenLabs Voices -> Raka:", vRaka.name, "| Ayah:", vAyah.name, "| Ibu:", vIbu.name);

  const voiceMap = {
    raka: { id: vRaka.voice_id, stab: 0.45, sim: 0.78, style: 0.35 },
    ayah: { id: vAyah.voice_id, stab: 0.55, sim: 0.78, style: 0.25 },
    ibu: { id: vIbu.voice_id, stab: 0.45, sim: 0.8, style: 0.4 },
  };

  const results = [];
  for (const item of lines) {
    const mp3Path = path.join(outDir, `${item.id}.mp3`);
    const wavPath = path.join(outDir, `${item.id}.wav`);
    if (!fs.existsSync(mp3Path) || fs.statSync(mp3Path).size < 1000) {
      const vc = voiceMap[item.speaker];
      const mp3Buf = await ttsRequest(vc.id, item.text, vc.stab, vc.sim, vc.style);
      fs.writeFileSync(mp3Path, mp3Buf);
      console.log(`[OK] ${item.id}.mp3 (${item.speaker})`);
    } else {
      console.log(`[SKIP] ${item.id}.mp3`);
    }
    const info = mp3ToWavAndAnalyze(mp3Path, wavPath);
    results.push({ ...item, file: `${item.id}.wav`, ...info });
  }

  fs.writeFileSync(path.join(outDir, "_manifest.json"), JSON.stringify(results, null, 2));
  const totalSec = results.reduce((s, r) => s + r.durationSeconds, 0);
  console.log(`DONE! Generated ${results.length} ElevenLabs clips, total spoken = ${totalSec.toFixed(2)}s`);
}

main().catch((e) => {
  console.error("FATAL:", e.message);
  process.exit(1);
});
