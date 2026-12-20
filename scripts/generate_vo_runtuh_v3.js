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
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-runtuh", "audio");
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
  // Scene 1: Kantor Lembur Malam
  {
    id: "rt01",
    scene: "s1",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Jam sebelas malam, revisi masih nambah lagi... tapi kalau ditanya orang rumah, jawabannya selalu sama.",
    text: "Jam sebelas malam, revisi masih nambah lagi...\ntapi kalau ditanya orang rumah, jawabannya selalu sama.",
  },
  {
    id: "rt02",
    scene: "s1",
    speaker: "raka",
    thought: true,
    tts: "Aman kok, cuma agak sibuk dikit. Padahal kepala rasanya udah mau pecah.",
    text: "\"Aman kok, cuma agak sibuk dikit.\"\nPadahal kepala rasanya udah mau pecah.",
  },
  // Scene 2: Kafe Kopi Senja (Pura-pura kuat depan Bagas & Sinta)
  {
    id: "rt03",
    scene: "s2",
    speaker: "bagas",
    thought: false,
    tts: "Eh Ka, muka lo pucet banget hari ini. Kerjaan aman kan? Kalau butuh cerita, bilang aja bro.",
    text: "Eh Ka, muka lo pucet banget hari ini.\nKerjaan aman kan? Kalau butuh cerita, bilang aja bro.",
  },
  {
    id: "rt04",
    scene: "s2",
    speaker: "raka",
    thought: false,
    tts: "[chuckles] Aman banget kok Gas. Cuma kurang tidur dikit aja semalem, bentar lagi juga kelar.",
    text: "Hahaha, aman banget kok Gas.\nCuma kurang tidur dikit aja semalem, bentar lagi juga kelar.",
  },
  {
    id: "rt05",
    scene: "s2",
    speaker: "raka",
    thought: true,
    tts: "Aneh ya... makin kita capek, makin jago juga kita pura-pura ketawa di depan orang lain.",
    text: "Aneh ya... makin kita capek,\nmakin jago juga kita pura-pura ketawa di depan orang lain.",
  },
  // Scene 3: Teras Minimarket 24 Jam Malam Hari (Nara + Kucing Oren!)
  {
    id: "rt06",
    scene: "s3",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Ujung-ujungnya, tempat paling jujur buat bengong cuma teras minimarket jam satu pagi.",
    text: "Ujung-ujungnya, tempat paling jujur buat bengong\ncuma teras minimarket jam satu pagi.",
  },
  {
    id: "rt07",
    scene: "s3",
    speaker: "nara",
    thought: false,
    tts: "Tuh kan bener, pasti lo lagi di sini. Nih, kopi anget buat lo. Kucingnya aja ikut kasihan liat muka lo.",
    text: "Tuh kan bener, pasti lo lagi di sini.\nNih, kopi anget buat lo. Kucingnya aja ikut kasihan liat muka lo.",
  },
  {
    id: "rt08",
    scene: "s3",
    speaker: "raka",
    thought: false,
    tts: "Ra? Ngapain lo jam segini keluar? Gue nggak apa-apa kok, serius.",
    text: "Ra? Ngapain lo jam segini keluar?\nGue nggak apa-apa kok, serius.",
  },
  {
    id: "rt09",
    scene: "s3",
    speaker: "nara",
    thought: false,
    tts: "Ka, berhenti bentar deh bilang nggak apa-apa. Lo itu manusia, bukan mesin. Kalau lagi runtuh, ya jujur aja.",
    text: "Ka, berhenti bentar deh bilang 'nggak apa-apa'.\nLo itu manusia, bukan mesin. Kalau lagi runtuh, ya jujur aja.",
  },
  {
    id: "rt10",
    scene: "s3",
    speaker: "raka",
    thought: false,
    tts: "[sighs] Gue... gue cuma capek banget, Ra. Rasanya pengen istirahat sehari aja tanpa harus ngecewain siapa-siapa.",
    text: "Gue... gue cuma capek banget, Ra.\nRasanya pengen istirahat sehari aja tanpa ngecewain siapa-siapa.",
  },
  // Scene 4: JPO Malam Kota (Berdamai & Istirahat)
  {
    id: "rt11",
    scene: "s4",
    speaker: "nara",
    thought: false,
    tts: "Nggak apa-apa, Ka. Hari ini lo nggak harus kuat terus. Istirahat dulu ya, besok kita jalan pelan-pelan lagi.",
    text: "Nggak apa-apa, Ka. Hari ini lo nggak harus kuat terus.\nIstirahat dulu ya, besok kita jalan pelan-pelan lagi.",
  },
  {
    id: "rt12",
    scene: "s4",
    speaker: "raka",
    thought: true,
    tts: "Ternyata nggak semua hal harus kita tahan sendirian. Kadang, cukup diakui kalau hari ini memang berat... dan itu nggak apa-apa.",
    text: "Ternyata nggak semua hal harus kita tahan sendirian.\nKadang, cukup diakui kalau hari ini memang berat... dan itu nggak apa-apa.",
  },
];

(async () => {
  const cues = [];
  const scenes = { s1: 0, s2: 0, s3: 0, s4: 0, s5: 0 };
  let cursor = 24;
  let lastScene = "s1";

  for (const item of lines) {
    if (item.scene !== lastScene) {
      cursor += 20;
      scenes[item.scene] = cursor;
      cursor += 18;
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
    cursor += info.durationFrames + 16;
  }

  scenes.s5 = cursor + 15;
  const totalFrames = scenes.s5 + 260;

  const tsContent = `// Auto-generated from ElevenLabs eleven_v3 Native Indonesian clips (100% frame-accurate!)
export interface WebtoonRuntuhCue {
  id: string;
  file: string;
  speaker: "raka" | "nara" | "bagas";
  thought: boolean;
  startFrame: number;
  durationFrames: number;
  text: string;
  mouth: number[];
}

export const RUNTUH_SCENES = ${JSON.stringify(scenes, null, 2)};
export const WEBTOON_RUNTUH_FRAMES = ${totalFrames};
export const WEBTOON_RUNTUH_CUES: WebtoonRuntuhCue[] = ${JSON.stringify(cues, null, 2)};
`;

  const tsOut = path.join(process.cwd(), "src", "shared", "webtoonRuntuhTiming.ts");
  fs.writeFileSync(tsOut, tsContent, "utf8");
  console.log(`DONE! Generated ${cues.length} clips. Scenes:`, JSON.stringify(scenes), `Total frames: ${totalFrames} (${(totalFrames / FPS).toFixed(1)}s)`);
})();
