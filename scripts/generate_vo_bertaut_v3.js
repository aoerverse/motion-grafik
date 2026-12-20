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
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-bertaut", "audio");
fs.mkdirSync(outDir, { recursive: true });

const NATIVE_VOICES = {
  raka: { id: "pKKlYLBtz87xwGSx70c0", name: "Bima" },
  mama: { id: "ml3XsQe5uepZvabhGtUa", name: "Celly" },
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
  // Scene 1: Dapur Rumah Sore (Flashback Berantem Kecil)
  {
    id: "bt01",
    scene: "s1",
    speaker: "mama",
    thought: false,
    tts: "Raka, Mama udah bilang berapa kali sih? Jangan pulang malam terus, makan juga nggak pernah teratur!",
    text: "Raka, Mama udah bilang berapa kali sih?\nJangan pulang malam terus, makan juga nggak pernah teratur!",
  },
  {
    id: "bt02",
    scene: "s1",
    speaker: "raka",
    thought: false,
    tts: "Ya ampun Ma, aku kan udah gede! Bisa atur waktu sendiri, nggak usah diomelin terus kenapa sih?",
    text: "Ya ampun Ma, aku kan udah gede!\nBisa atur waktu sendiri, nggak usah diomelin terus kenapa sih?",
  },
  {
    id: "bt03",
    scene: "s1",
    speaker: "mama",
    thought: false,
    tts: "[sighs] Dibilangin tuh keras kepala banget sih kamu, Ka. Ya udah, tuh makanannya tetap Mama angetin di meja.",
    text: "Dibilangin tuh keras kepala banget sih kamu, Ka.\nYa udah, tuh makanannya tetap Mama angetin di meja.",
  },
  // Scene 2: Kamar Kos Malam (Merantau Sendiri)
  {
    id: "bt04",
    scene: "s2",
    speaker: "raka",
    thought: true,
    tts: "Dulu rasanya pengen cepet-cepet jauh dari rumah, biar nggak ada lagi yang ngomel tiap malam.",
    text: "Dulu rasanya pengen cepet-cepet jauh dari rumah,\nbiar nggak ada lagi yang ngomel tiap malam.",
  },
  {
    id: "bt05",
    scene: "s2",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Tapi pas beneran merantau sendirian di kamar kos... baru kerasa sepinya nggak ada yang nanyain udah makan apa belum.",
    text: "Tapi pas beneran merantau sendirian di kamar kos...\nbaru kerasa sepinya nggak ada yang nanyain udah makan apa belum.",
  },
  // Scene 3: Warteg Malam Bareng Bagas (Momen Sadar)
  {
    id: "bt06",
    scene: "s3",
    speaker: "bagas",
    thought: false,
    tts: "[chuckles] Eh Ka, lo sadar nggak sih? Tadi lo ngomel-ngomel kesel soal kerjaan, tapi ujungnya tetap beliin gue minum.",
    text: "Eh Ka, lo sadar nggak sih? Tadi lo ngomel-ngomel kesel soal kerjaan,\ntapi ujungnya tetap beliin gue minum.",
  },
  {
    id: "bt07",
    scene: "s3",
    speaker: "raka",
    thought: false,
    tts: "Hah? Emang kenapa? Ya daripada lo seret makan nggak minum, Gas.",
    text: "Hah? Emang kenapa?\nYa daripada lo seret makan nggak minum, Gas.",
  },
  {
    id: "bt08",
    scene: "s3",
    speaker: "bagas",
    thought: false,
    tts: "Hahaha, persis banget tau nggak sama Mama lo dulu! Mulutnya ngomel, tapi tangannya tetap peduli.",
    text: "Hahaha, persis banget tau nggak sama Mama lo dulu!\nMulutnya ngomel, tapi tangannya tetap peduli.",
  },
  {
    id: "bt09",
    scene: "s3",
    speaker: "raka",
    thought: true,
    tts: "Seketika gue diem. Ternyata keras kepalaku, caraku marah, sampai caraku peduli... semuanya emang nurun dari Mama.",
    text: "Seketika gue diem. Ternyata keras kepalaku, caraku marah,\nsampai caraku peduli... semuanya emang nurun dari Mama.",
  },
  // Scene 4: Dapur Rumah Sore (Sekarang — Pulang)
  {
    id: "bt10",
    scene: "s4",
    speaker: "mama",
    thought: false,
    tts: "Akhirnya pulang juga anak Mama. Kamu kurusan deh, Ka. Sini duduk, Mama udah masakin sayur kesukaan kamu.",
    text: "Akhirnya pulang juga anak Mama. Kamu kurusan deh, Ka.\nSini duduk, Mama udah masakin sayur kesukaan kamu.",
  },
  {
    id: "bt11",
    scene: "s4",
    speaker: "raka",
    thought: false,
    tts: "Ma... maaf ya kalau dulu aku sering keras kepala sama Mama. Makasih udah selalu sabar nungguin aku pulang.",
    text: "Ma... maaf ya kalau dulu aku sering keras kepala sama Mama.\nMakasih udah selalu sabar nungguin aku pulang.",
  },
  {
    id: "bt12",
    scene: "s4",
    speaker: "mama",
    thought: false,
    tts: "Iya, Nak. Mau sekeras apa pun kita dulu berantem, kamu tetap rumah buat Mama.",
    text: "Iya, Nak. Mau sekeras apa pun kita dulu berantem,\nkamu tetap rumah buat Mama.",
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
export interface WebtoonBertautCue {
  id: string;
  file: string;
  speaker: "raka" | "mama" | "bagas";
  thought: boolean;
  startFrame: number;
  durationFrames: number;
  text: string;
  mouth: number[];
}

export const BERTAUT_SCENES = ${JSON.stringify(scenes, null, 2)};
export const WEBTOON_BERTAUT_FRAMES = ${totalFrames};
export const WEBTOON_BERTAUT_CUES: WebtoonBertautCue[] = ${JSON.stringify(cues, null, 2)};
`;

  const tsOut = path.join(process.cwd(), "src", "shared", "webtoonBertautTiming.ts");
  fs.writeFileSync(tsOut, tsContent, "utf8");
  console.log(`DONE! Generated ${cues.length} clips. Scenes:`, JSON.stringify(scenes), `Total frames: ${totalFrames} (${(totalFrames / FPS).toFixed(1)}s)`);
})();
