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
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-back-to-friends", "audio");
fs.mkdirSync(outDir, { recursive: true });

const NATIVE_VOICES = {
  raka: { id: "pKKlYLBtz87xwGSx70c0", name: "Bima" },
  bagas: { id: "18tT0BqUzgW3DYSBWtji", name: "Kokobuncis" },
  nara: { id: "ml3XsQe5uepZvabhGtUa", name: "Celly" },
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
  // Scene 1: Flashback Putus Baik-Baik ("Kita tetep temenan ya")
  {
    id: "bt01",
    scene: "s1",
    speaker: "nara",
    thought: false,
    tts: "Kita selesai baik-baik aja ya, Ka. Nanti kalau ketemu di tongkrongan, kita tetep temenan kayak biasa kok.",
    text: "Kita selesai baik-baik aja ya, Ka.\nNanti ketemu di tongkrongan, tetep temenan kayak biasa kok.",
  },
  {
    id: "bt02",
    scene: "s1",
    speaker: "raka",
    thought: true,
    tts: "Waktu itu gue ngangguk aja, sok dewasa. Gue pikir balik jadi temen itu gampang.",
    text: "Waktu itu gue ngangguk aja, sok dewasa.\nGue pikir balik jadi temen itu gampang...",
  },
  // Scene 2: Realita Tongkrongan Satu Circle — Canggung Banget!
  {
    id: "bt03",
    scene: "s2",
    speaker: "bagas",
    thought: false,
    tts: "Hahaha! Gila, kemaren si Raka hampir nyungsep pas main futsal! Eh kalian berdua kok diem aja sih dari tadi?",
    text: "Hahaha! Kemaren si Raka hampir nyungsep pas futsal!\nEh kalian berdua kok diem aja sih dari tadi?",
  },
  {
    id: "bt04",
    scene: "s2",
    speaker: "raka",
    thought: true,
    tts: "Yang lain ketawa lepas, sementara gue sama dia duduk di meja yang sama... pura-pura sibuk ngaduk es kopi biar nggak saling tatap.",
    text: "Yang lain ketawa lepas, sementara gue sama dia...\npura-pura sibuk ngaduk es kopi biar nggak saling tatap.",
  },
  {
    id: "bt05",
    scene: "s2",
    speaker: "nara",
    thought: false,
    tts: "Eh... iya, maaf, lagi bales chat kerjaan bentar. Kalian lanjut aja ngobrolnya.",
    text: "Eh... iya, maaf, lagi bales chat kerjaan bentar.\nKalian lanjut aja ngobrolnya.",
  },
  // Scene 3: Parkiran / Trotoar Luar Kafe Setelah Nongkrong — Sama-sama Asing
  {
    id: "bt06",
    scene: "s3",
    speaker: "raka",
    thought: false,
    tts: "Duluan ya, Ra. Hati-hati di jalan.",
    text: "Duluan ya, Ra. Hati-hati di jalan.",
  },
  {
    id: "bt07",
    scene: "s3",
    speaker: "nara",
    thought: false,
    tts: "Iya, makasih Ka. Hati-hati juga.",
    text: "Iya, makasih Ka. Hati-hati juga.",
  },
  {
    id: "bt08",
    scene: "s3",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Lucu ya... dulu kita orang yang paling tahu segala hal tentang satu sama lain. Sekarang ngomong 'hati-hati di jalan' aja kaku banget kayak orang asing.",
    text: "Lucu ya... dulu paling tahu segalanya tentang satu sama lain.\nSekarang ngomong 'hati-hati' aja kaku banget kayak orang asing.",
  },
];

(async () => {
  const cues = [];
  const scenes = { s1: 0, s2: 0, s3: 0, s4: 0 };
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

  scenes.s4 = cursor + 16;
  const totalFrames = scenes.s4 + 225;

  const tsContent = `// Auto-generated from ElevenLabs eleven_v3 Native Indonesian clips (100% frame-accurate!)
export interface WebtoonBackToFriendsCue {
  id: string;
  file: string;
  speaker: "raka" | "bagas" | "nara";
  thought: boolean;
  startFrame: number;
  durationFrames: number;
  text: string;
  mouth: number[];
}

export const BACK_TO_FRIENDS_SCENES = ${JSON.stringify(scenes, null, 2)};
export const WEBTOON_BACK_TO_FRIENDS_FRAMES = ${totalFrames};
export const WEBTOON_BACK_TO_FRIENDS_CUES: WebtoonBackToFriendsCue[] = ${JSON.stringify(cues, null, 2)};
`;

  const tsOut = path.join(process.cwd(), "src", "shared", "webtoonBackToFriendsTiming.ts");
  fs.writeFileSync(tsOut, tsContent, "utf8");
  console.log(`DONE! Generated ${cues.length} clips. Scenes:`, JSON.stringify(scenes), `Total frames: ${totalFrames} (${(totalFrames / FPS).toFixed(1)}s)`);
})();
