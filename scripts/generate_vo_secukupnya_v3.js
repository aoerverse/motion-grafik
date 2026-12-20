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
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-secukupnya", "audio");
fs.mkdirSync(outDir, { recursive: true });

const NATIVE_VOICES = {
  raka: { id: "pKKlYLBtz87xwGSx70c0", name: "Bima" },
  ibu: { id: "ml3XsQe5uepZvabhGtUa", name: "Celly" },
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
  // Scene 1: Di Bawah Terik Siang Depan Gedung Kantor — Email Penolakan ke-17
  {
    id: "sc01",
    scene: "s1",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Panas terik jam dua siang, kemeja udah basah keringetan... dan email yang masuk isinya tetap sama: belum berjodoh.",
    text: "Jam 2 siang, kemeja udah basah keringetan...\ndan email masuknya tetap sama: belum berjodoh.",
  },
  {
    id: "sc02",
    scene: "s1",
    speaker: "raka",
    thought: true,
    tts: "Ini penolakan ketujuh belas bulan ini. Rasanya pengen teriak, tapi tenggorokan aja kering.",
    text: "Ini penolakan ke-17 bulan ini.\nRasanya pengen nyerah, tapi nggak punya pilihan buat berhenti.",
  },
  // Scene 2: HP Berdering — Panggilan dari Ibu!
  {
    id: "sc03",
    scene: "s2",
    speaker: "ibu",
    thought: false,
    tts: "Halo nak? Gimana tadi interview-nya? Lancar kan? Jangan lupa makan siang ya, di sana panas nggak?",
    text: "Halo nak? Gimana tadi interview-nya, lancar?\nJangan lupa makan siang ya...",
  },
  {
    id: "sc04",
    scene: "s2",
    speaker: "raka",
    thought: false,
    tts: "Eh... aman kok Bu! Lancar banget tadi, orang kantornya ramah-ramah. Bentar lagi juga pasti tembus kok, Ibu nggak usah khawatir.",
    text: "Aman kok Bu! Lancar banget tadi.\nBentar lagi juga tembus kok, Ibu nggak usah khawatir.",
  },
  {
    id: "sc05",
    scene: "s2",
    speaker: "ibu",
    thought: false,
    tts: "Alhamdulillah... Ibu doain terus dari rumah ya. Kalau capek istirahat secukupnya, jangan dipaksa.",
    text: "Alhamdulillah... Ibu doain terus dari rumah ya.\nKalau capek istirahat secukupnya, jangan dipaksa.",
  },
  // Scene 3: Setelah Telepon Ditutup — Sore di Kamar Kos
  {
    id: "sc06",
    scene: "s3",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Begitu telepon ditutup, baru kerasa lagi capeknya. Bukan mau bohong sama Ibu... cuma nggak tega lihat beliau ikut kepikiran.",
    text: "Begitu telepon ditutup, baru kerasa lagi capeknya.\nBukan mau bohong... cuma nggak tega lihat Ibu ikut kepikiran.",
  },
  {
    id: "sc07",
    scene: "s3",
    speaker: "raka",
    thought: true,
    tts: "Hari ini boleh gagal lagi, boleh nangis sebentar. Tapi besok pagi... kemeja ini bakal disetrika lagi, dan kita coba lagi secukupnya.",
    text: "Hari ini boleh gagal dan capek sebentar.\nBesok pagi kemeja ini disetrika lagi, dan kita coba lagi.",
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
export interface WebtoonSecukupnyaCue {
  id: string;
  file: string;
  speaker: "raka" | "ibu";
  thought: boolean;
  startFrame: number;
  durationFrames: number;
  text: string;
  mouth: number[];
}

export const SECUKUPNYA_SCENES = ${JSON.stringify(scenes, null, 2)};
export const WEBTOON_SECUKUPNYA_FRAMES = ${totalFrames};
export const WEBTOON_SECUKUPNYA_CUES: WebtoonSecukupnyaCue[] = ${JSON.stringify(cues, null, 2)};
`;

  const tsOut = path.join(process.cwd(), "src", "shared", "webtoonSecukupnyaTiming.ts");
  fs.writeFileSync(tsOut, tsContent, "utf8");
  console.log(`DONE! Generated ${cues.length} clips. Scenes:`, JSON.stringify(scenes), `Total frames: ${totalFrames} (${(totalFrames / FPS).toFixed(1)}s)`);
})();
