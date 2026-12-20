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
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-hal-l", "audio");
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
  // Scene 1: Malam Hujan di Halte/Teras — Pas Nara Terpuruk, Raka Datang Pertama
  {
    id: "hl01",
    scene: "s1",
    speaker: "nara",
    thought: false,
    tts: "Makasih ya Ka, kamu mau dateng malem-malem gini... aku bener-bener nggak tahu lagi harus cerita ke siapa.",
    text: "Makasih ya Ka, kamu mau dateng malem-malem gini...\naku nggak tahu lagi harus cerita ke siapa.",
  },
  {
    id: "hl02",
    scene: "s1",
    speaker: "raka",
    thought: false,
    tts: "Nggak usah mikirin apa-apa dulu. Kapan pun kamu butuh temen, aku selalu ada kok buat dengerin.",
    text: "Nggak usah mikirin apa-apa dulu.\nKapan pun kamu butuh temen, aku selalu ada buat dengerin.",
  },
  // Scene 2: Kamar Kos — Selalu Siap Bantu Tengah Malam
  {
    id: "hl03",
    scene: "s2",
    speaker: "raka",
    thought: true,
    tts: "Mau jam sebelas malem, mau lagi capek kerja... tiap dia butuh bantuan, aku selalu jadi orang pertama yang langsung bergerak.",
    text: "Mau jam 11 malem, mau lagi capek kerja...\ntiap dia butuh bantuan, aku selalu jadi orang pertama yang hadir.",
  },
  {
    id: "hl04",
    scene: "s2",
    speaker: "raka",
    thought: true,
    tts: "Aku nggak pernah minta balasan apa-apa. Cuma seneng aja rasanya... masih bisa dibutuhin sama dia.",
    text: "Nggak pernah minta balasan apa-apa.\nCuma seneng aja rasanya masih bisa dibutuhin...",
  },
  // Scene 3: Perayaan Ulang Tahun di Kafe — Raka Lihat dari Luar Jendela, Nggak Diajak
  {
    id: "hl05",
    scene: "s3",
    speaker: "bagas",
    thought: false,
    tts: "Happy birthday Nara! Ayo tiup lilinnya, semuanya senyum ke kamera ya! Satu, dua, tiga!",
    text: "Happy birthday Nara!\nAyo tiup lilinnya, senyum ke kamera! Satu, dua, tiga!",
  },
  {
    id: "hl06",
    scene: "s3",
    speaker: "raka",
    thought: true,
    tts: "Lucu ya... pas hari ulang tahunnya, aku dateng bawa kado kecil yang udah kusiapin dari seminggu lalu.",
    text: "Pas hari ulang tahunnya, aku dateng bawa kado kecil\nyang udah kusiapin dari seminggu lalu...",
  },
  {
    id: "hl07",
    scene: "s3",
    speaker: "raka",
    thought: true,
    tts: "Tapi melihat dia ketawa sebahagia itu bareng orang-orang pilihannya... aku baru sadar, namaku bahkan nggak ada di daftar yang dia inget.",
    text: "Tapi melihat dia ketawa bareng orang-orang pilihannya...\naku sadar namaku bahkan nggak ada di daftar yang dia inget.",
  },
  // Scene 4: Jalan Pulang Malam Sendirian Bawa Kado
  {
    id: "hl08",
    scene: "s4",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Ternyata aku cuma jadi tempat singgah pas langitnya lagi gelap. Begitu dunianya udah terang lagi, keberadaanku bahkan nggak pernah dianggap ada.",
    text: "Ternyata aku cuma tempat singgah pas langitnya gelap.\nBegitu dunianya terang lagi, keberadaanku nggak pernah dianggap ada.",
  },
];

(async () => {
  const cues = [];
  const scenes = { s1: 0, s2: 0, s3: 0, s4: 0, s5: 0 };
  let cursor = 20;
  let lastScene = "s1";

  for (const item of lines) {
    if (item.scene !== lastScene) {
      cursor += 18;
      scenes[item.scene] = cursor;
      cursor += 16;
      lastScene = item.scene;
    }

    const v = NATIVE_VOICES[item.speaker];
    const mp3Path = path.join(outDir, `${item.id}.mp3`);
    const wavPath = path.join(outDir, `${item.id}.wav`);
    console.log(`Generating ${item.id} (${item.speaker}/${v.name})...`);
    const mp3Buf = await ttsRequest(v.id, item.tts);
    fs.writeFileSync(mp3Path, mp3Buf);
    const info = mp3ToWavAndAnalyze(mp3Path, wavPath);
    fs.unlinkSync(mp3Path);

    cues.push({
      id: item.id,
      file: `${item.id}.wav`,
      speaker: item.speaker,
      thought: item.thought,
      startFrame: cursor,
      durationFrames: info.durationFrames,
      text: item.text,
      mouth: info.mouth,
    });
    cursor += info.durationFrames + 14;
  }

  scenes.s5 = cursor + 16;
  const totalFrames = scenes.s5 + 225;

  const tsContent = `// Auto-generated from ElevenLabs eleven_v3 Native Indonesian clips (100% frame-accurate!)
export interface WebtoonHalLCue {
  id: string;
  file: string;
  speaker: "raka" | "nara" | "bagas";
  thought: boolean;
  startFrame: number;
  durationFrames: number;
  text: string;
  mouth: number[];
}

export const HAL_L_SCENES = ${JSON.stringify(scenes, null, 2)};
export const WEBTOON_HAL_L_FRAMES = ${totalFrames};
export const WEBTOON_HAL_L_CUES: WebtoonHalLCue[] = ${JSON.stringify(cues, null, 2)};
`;

  const tsOut = path.join(process.cwd(), "src", "shared", "webtoonHalLTiming.ts");
  fs.writeFileSync(tsOut, tsContent, "utf8");
  console.log(`DONE! Generated ${cues.length} clips. Scenes:`, JSON.stringify(scenes), `Total frames: ${totalFrames} (${(totalFrames / FPS).toFixed(1)}s)`);
})();
