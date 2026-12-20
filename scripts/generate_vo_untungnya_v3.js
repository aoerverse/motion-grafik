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
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-untungnya", "audio");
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
  // Scene 1: Kamar Kos Pagi (Berat Bangun)
  {
    id: "un01",
    scene: "s1",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Pernah nggak sih, rasanya dunia berhenti berputar, sampai bangun dari kasur aja terasa berat banget?",
    text: "Pernah nggak sih, rasanya dunia berhenti berputar,\nsampai bangun dari kasur aja terasa berat banget?",
  },
  {
    id: "un02",
    scene: "s1",
    speaker: "raka",
    thought: true,
    tts: "Waktu itu gue sempat mikir... kayaknya hari-hari ke depan nggak bakal pernah terasa ringan lagi.",
    text: "Waktu itu gue sempat mikir...\nkayaknya hari-hari ke depan nggak bakal pernah terasa ringan lagi.",
  },
  // Scene 2: Taman Kota Pagi (Diajak Bagas + Senam Pagi di Belakang!)
  {
    id: "un03",
    scene: "s2",
    speaker: "bagas",
    thought: false,
    tts: "Nah gitu dong keluar kamar, Ka! Liat tuh, bapak-bapak senam di belakang aja masih lebih semangat dari lo!",
    text: "Nah gitu dong keluar kamar, Ka!\nLiat tuh, bapak-bapak senam di belakang aja masih lebih semangat dari lo!",
  },
  {
    id: "un04",
    scene: "s2",
    speaker: "raka",
    thought: false,
    tts: "[chuckles] Apaan sih Gas, lo nyeret gue jam enam pagi cuma buat liat orang senam?",
    text: "Apaan sih Gas, lo nyeret gue jam enam pagi\ncuma buat liat orang senam?",
  },
  {
    id: "un05",
    scene: "s2",
    speaker: "bagas",
    thought: false,
    tts: "Biar lo kena matahari, bro! Udah, habis ini gue traktir bubur ayam di depan.",
    text: "Biar lo kena matahari, bro!\nUdah, habis ini gue traktir bubur ayam di depan.",
  },
  // Scene 3: Gerobak Bubur Ayam Pagi (Debat Kocak + Ketawa Beneran)
  {
    id: "un06",
    scene: "s3",
    speaker: "bagas",
    thought: false,
    tts: "Eh tapi jujur nih Ka, lo tim bubur diaduk apa nggak diaduk? Awas salah jawab, pertemanan kita taruhannya.",
    text: "Eh tapi jujur nih Ka, lo tim bubur diaduk apa nggak diaduk?\nAwas salah jawab, pertemanan kita taruhannya.",
  },
  {
    id: "un07",
    scene: "s3",
    speaker: "raka",
    thought: false,
    tts: "[chuckles] Ya nggak diaduk lah! Kalau diaduk tampilannya jadi aneh banget tau nggak.",
    text: "Ya nggak diaduk lah!\nKalau diaduk tampilannya jadi aneh banget tau nggak.",
  },
  {
    id: "un08",
    scene: "s3",
    speaker: "bagas",
    thought: false,
    tts: "Hahaha! Akhirnya lo ketawa beneran lagi, Ka. Kangen gue liat lo ketawa lepas kayak gini.",
    text: "Hahaha! Akhirnya lo ketawa beneran lagi, Ka.\nKangen gue liat lo ketawa lepas kayak gini.",
  },
  // Scene 4: Taman Kota Cerah — Melangkah Lagi
  {
    id: "un09",
    scene: "s4",
    speaker: "raka",
    thought: true,
    tts: "Ternyata sembuh itu nggak selalu datang dari hal yang besar.",
    text: "Ternyata sembuh itu nggak selalu datang\ndari hal yang besar.",
  },
  {
    id: "un10",
    scene: "s4",
    speaker: "raka",
    thought: true,
    tts: "Kadang cukup dari udara pagi, semangkuk bubur hangat, dan teman yang nggak capek ngajak kita melangkah lagi.",
    text: "Kadang cukup dari udara pagi, semangkuk bubur hangat,\ndan teman yang nggak capek ngajak kita melangkah lagi.",
  },
  {
    id: "un11",
    scene: "s4",
    speaker: "raka",
    thought: true,
    tts: "Untungnya bumi masih berputar... dan untungnya, gue nggak jadi menyerah.",
    text: "Untungnya bumi masih berputar...\ndan untungnya, gue nggak jadi menyerah.",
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
export interface WebtoonUntungnyaCue {
  id: string;
  file: string;
  speaker: "raka" | "nara" | "bagas";
  thought: boolean;
  startFrame: number;
  durationFrames: number;
  text: string;
  mouth: number[];
}

export const UNTUNGN_SCENES = ${JSON.stringify(scenes, null, 2)};
export const WEBTOON_UNTUNGNYA_FRAMES = ${totalFrames};
export const WEBTOON_UNTUNGNYA_CUES: WebtoonUntungnyaCue[] = ${JSON.stringify(cues, null, 2)};
`;

  const tsOut = path.join(process.cwd(), "src", "shared", "webtoonUntungnyaTiming.ts");
  fs.writeFileSync(tsOut, tsContent, "utf8");
  console.log(`DONE! Generated ${cues.length} clips. Scenes:`, JSON.stringify(scenes), `Total frames: ${totalFrames} (${(totalFrames / FPS).toFixed(1)}s)`);
})();
