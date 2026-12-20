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
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-fix-you", "audio");
fs.mkdirSync(outDir, { recursive: true });

const NATIVE_VOICES = {
  raka: { id: "pKKlYLBtz87xwGSx70c0", name: "Bima" },
  ayah: { id: "18tT0BqUzgW3DYSBWtji", name: "Kokobuncis" },
  bagas: { id: "8ICJHEtFeKneNqEZOspv", name: "Iqbal" },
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
  // Scene 1: Garasi Rumah Pagi (05:45) — Ayah Kaku & Irit Ngomong
  {
    id: "fy01",
    scene: "s1",
    speaker: "ayah",
    thought: false,
    tts: "Motornya udah Ayah panasin. Hati-hati di jalan, jangan ngebut.",
    text: "Motornya udah Ayah panasin.\nHati-hati di jalan, jangan ngebut.",
  },
  {
    id: "fy02",
    scene: "s1",
    speaker: "raka",
    thought: false,
    tts: "Iya, Yah. Aku berangkat dulu ya.",
    text: "Iya, Yah. Aku berangkat dulu ya.",
  },
  // Scene 2: Kafe Sore Bareng Bagas
  {
    id: "fy03",
    scene: "s2",
    speaker: "bagas",
    thought: false,
    tts: "Bokap lo emang selalu irit ngomong gitu ya, Ka? Nggak pernah kelihatan muji atau basa-basi gitu?",
    text: "Bokap lo emang selalu irit ngomong gitu ya, Ka?\nNggak pernah kelihatan muji atau basa-basi gitu?",
  },
  {
    id: "fy04",
    scene: "s2",
    speaker: "raka",
    thought: false,
    tts: "[sighs] Iya, dari dulu emang kaku banget. Kadang gue mikir... Ayah tuh sebenernya bangga nggak sih sama gue?",
    text: "Iya, dari dulu emang kaku banget.\nKadang gue mikir... Ayah tuh sebenernya bangga nggak sih sama gue?",
  },
  // Scene 3: Garasi Subuh (05:10) — Raka Bangun Lebih Pagi & Sadar!
  {
    id: "fy05",
    scene: "s3",
    speaker: "raka",
    thought: true,
    tts: "Sampai suatu subuh, gue bangun lebih awal... dan nggak sengaja lihat Ayah di garasi sendirian.",
    text: "Sampai suatu subuh, gue bangun lebih awal...\ndan nggak sengaja lihat Ayah di garasi sendirian.",
  },
  {
    id: "fy06",
    scene: "s3",
    speaker: "raka",
    thought: true,
    tts: "Dia lagi ngelap jok motor gue yang basah, cek angin ban, dan diam-diam udah ngisi bensin sampai penuh.",
    text: "Dia lagi ngelap jok motor gue yang basah, cek angin ban,\ndan diam-diam udah ngisi bensin sampai penuh.",
  },
  {
    id: "fy07",
    scene: "s3",
    speaker: "raka",
    thought: true,
    tts: "Baru pagi itu gue sadar... Ayah emang nggak pernah bilang sayang. Tapi bensin motor gue nggak pernah sekali pun dibiarin kosong.",
    text: "Baru pagi itu gue sadar... Ayah emang nggak pernah bilang sayang.\nTapi bensin motor gue nggak pernah sekali pun dibiarin kosong.",
  },
  // Scene 4: Garasi Rumah Pagi — Senyum Hangat Ayah
  {
    id: "fy08",
    scene: "s4",
    speaker: "raka",
    thought: false,
    tts: "Yah... makasih ya udah selalu manasin motor tiap pagi.",
    text: "Yah... makasih ya udah selalu manasin motor tiap pagi.",
  },
  {
    id: "fy09",
    scene: "s4",
    speaker: "ayah",
    thought: false,
    tts: "[chuckles] Hm... ya udah, sana berangkat. Nanti telat. Kalau capek, pulang aja ya, Nak.",
    text: "Hm... ya udah, sana berangkat. Nanti telat.\nKalau capek, pulang aja ya, Nak.",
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
  const totalFrames = scenes.s5 + 240;

  const tsContent = `// Auto-generated from ElevenLabs eleven_v3 Native Indonesian clips (100% frame-accurate!)
export interface WebtoonFixYouCue {
  id: string;
  file: string;
  speaker: "raka" | "ayah" | "bagas";
  thought: boolean;
  startFrame: number;
  durationFrames: number;
  text: string;
  mouth: number[];
}

export const FIX_YOU_SCENES = ${JSON.stringify(scenes, null, 2)};
export const WEBTOON_FIX_YOU_FRAMES = ${totalFrames};
export const WEBTOON_FIX_YOU_CUES: WebtoonFixYouCue[] = ${JSON.stringify(cues, null, 2)};
`;

  const tsOut = path.join(process.cwd(), "src", "shared", "webtoonFixYouTiming.ts");
  fs.writeFileSync(tsOut, tsContent, "utf8");
  console.log(`DONE! Generated ${cues.length} clips. Scenes:`, JSON.stringify(scenes), `Total frames: ${totalFrames} (${(totalFrames / FPS).toFixed(1)}s)`);
})();
