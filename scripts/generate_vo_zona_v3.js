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
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-zona", "audio");
fs.mkdirSync(outDir, { recursive: true });

const NATIVE_VOICES = {
  raka: { id: "pKKlYLBtz87xwGSx70c0", name: "Bima" },
  bagas: { id: "18tT0BqUzgW3DYSBWtji", name: "Kokobuncis" },
  sinta: { id: "ml3XsQe5uepZvabhGtUa", name: "Celly" },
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
  // Scene 1: Tongkrongan Kafe Rame (Baterai 35% -> 10%)
  {
    id: "zn01",
    scene: "s1",
    speaker: "bagas",
    thought: false,
    tts: "Hahaha! Gila seru banget malem ini! Eh habis ini kita lanjut karaoke sampai jam dua pagi ya, Ka!",
    text: "Hahaha! Gila seru banget malem ini!\nEh habis ini kita lanjut karaoke sampai jam dua pagi ya, Ka!",
  },
  {
    id: "zn02",
    scene: "s1",
    speaker: "sinta",
    thought: false,
    tts: "Iya dong! Mumpung besok weekend, nggak boleh ada yang pulang cepet pokoknya!",
    text: "Iya dong! Mumpung besok weekend,\nnggak boleh ada yang pulang cepet pokoknya!",
  },
  {
    id: "zn03",
    scene: "s1",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Baterai sosial gue udah tinggal sepuluh persen... pengen banget pulang, tapi nggak enak bilang.",
    text: "Baterai sosial gue udah tinggal 10%...\npengen banget pulang, tapi nggak enak bilang.",
  },
  // Scene 2: Tongkrongan Kafe Rame (Baterai 1% MERAH! Jurus Andalan Introvert!)
  {
    id: "zn04",
    scene: "s2",
    speaker: "raka",
    thought: true,
    tts: "Oke, satu persen. Waktunya pakai jurus andalan kaum introvert: pamit ke toilet, tapi belok ke parkiran.",
    text: "Oke, 1%. Waktunya jurus andalan kaum introvert:\npamit ke toilet, tapi belok ke parkiran.",
  },
  {
    id: "zn05",
    scene: "s2",
    speaker: "raka",
    thought: false,
    tts: "Eh guys, bentar ya... gue ke belakang dulu sebentar.",
    text: "Eh guys, bentar ya...\ngue ke belakang dulu sebentar.",
  },
  // Scene 3: Kamar Kos + Kipas Angin Muter (CHARGING 100%!)
  {
    id: "zn06",
    scene: "s3",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Nah... akhirnya. Suara kipas angin, lampu redup, dan nggak harus pura-pura ketawa lagi.",
    text: "Nah... akhirnya. Suara kipas angin, lampu redup,\ndan nggak harus pura-pura ketawa lagi.",
  },
  {
    id: "zn07",
    scene: "s3",
    speaker: "raka",
    thought: true,
    tts: "Bukan berarti gue nggak sayang sama temen-temen gue. Kadang kita cuma butuh pulang ke zona nyaman sendiri biar besok kuat ketemu dunia lagi.",
    text: "Bukan berarti gue nggak sayang sama temen-temen gue.\nKadang kita cuma butuh pulang ke zona nyaman sendiri biar besok kuat lagi.",
  },
];

(async () => {
  const cues = [];
  const scenes = { s1: 0, s2: 0, s3: 0, s4: 0 };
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

  scenes.s4 = cursor + 15;
  const totalFrames = scenes.s4 + 230;

  const tsContent = `// Auto-generated from ElevenLabs eleven_v3 Native Indonesian clips (100% frame-accurate!)
export interface WebtoonZonaCue {
  id: string;
  file: string;
  speaker: "raka" | "bagas" | "sinta";
  thought: boolean;
  startFrame: number;
  durationFrames: number;
  text: string;
  mouth: number[];
}

export const ZONA_SCENES = ${JSON.stringify(scenes, null, 2)};
export const WEBTOON_ZONA_FRAMES = ${totalFrames};
export const WEBTOON_ZONA_CUES: WebtoonZonaCue[] = ${JSON.stringify(cues, null, 2)};
`;

  const tsOut = path.join(process.cwd(), "src", "shared", "webtoonZonaTiming.ts");
  fs.writeFileSync(tsOut, tsContent, "utf8");
  console.log(`DONE! Generated ${cues.length} clips. Scenes:`, JSON.stringify(scenes), `Total frames: ${totalFrames} (${(totalFrames / FPS).toFixed(1)}s)`);
})();
