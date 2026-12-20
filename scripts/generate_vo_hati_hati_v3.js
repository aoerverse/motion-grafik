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
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-hati-hati", "audio");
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
  // Scene 1: Dalam Gerbong KRL Sore (Dulu — Sejalan)
  {
    id: "hh01",
    scene: "s1",
    speaker: "nara",
    thought: false,
    tts: "Lucu ya Ka, rumah kita searah, selera musik sama, bahkan kopi pesenan kita juga selalu sama.",
    text: "Lucu ya Ka, rumah kita searah, selera musik sama,\nbahkan kopi pesenan kita juga selalu sama.",
  },
  {
    id: "hh02",
    scene: "s1",
    speaker: "raka",
    thought: false,
    tts: "[chuckles] Berarti emang udah disetting buat naik kereta yang sama terus, Ra. Jangan turun duluan ya.",
    text: "Berarti emang udah disetting buat naik kereta yang sama terus, Ra.\nJangan turun duluan ya.",
  },
  {
    id: "hh03",
    scene: "s1",
    speaker: "raka",
    thought: true,
    tts: "Waktu itu gue beneran yakin, selama kita punya banyak kesamaan, tujuan akhir kita juga pasti sama.",
    text: "Waktu itu gue beneran yakin, selama kita punya banyak kesamaan,\ntujuan akhir kita juga pasti sama.",
  },
  // Scene 2: Peron Stasiun KRL Senja (Sekarang — Pamitan Dewasa)
  {
    id: "hh04",
    scene: "s2",
    speaker: "nara",
    thought: false,
    tts: "[sighs] Kereta kamu sebentar lagi masuk ya, Ka? Nggak kerasa ya, akhirnya hari ini datang juga.",
    text: "Kereta kamu sebentar lagi masuk ya, Ka?\nNggak kerasa ya, akhirnya hari ini datang juga.",
  },
  {
    id: "hh05",
    scene: "s2",
    speaker: "raka",
    thought: false,
    tts: "Iya, Ra. Lucu ya... nggak ada yang salah, nggak ada yang jahat. Cuma emang tujuan kita udah nggak di jalur yang sama.",
    text: "Iya, Ra. Lucu ya... nggak ada yang salah, nggak ada yang jahat.\nCuma emang tujuan kita udah nggak di jalur yang sama.",
  },
  {
    id: "hh06",
    scene: "s2",
    speaker: "nara",
    thought: false,
    tts: "Makasih ya udah nemenin sejauh ini. Aku nggak pernah nyesel pernah sejalan sama kamu, Ka.",
    text: "Makasih ya udah nemenin sejauh ini.\nAku nggak pernah nyesel pernah sejalan sama kamu, Ka.",
  },
  {
    id: "hh07",
    scene: "s2",
    speaker: "raka",
    thought: false,
    tts: "Sama-sama, Ra. Hati-hati di jalan ya... jaga diri baik-baik di tujuan baru kamu.",
    text: "Sama-sama, Ra. Hati-hati di jalan ya...\njaga diri baik-baik di tujuan baru kamu.",
  },
  // Scene 3: Peron Stasiun — Kereta Masuk & Berangkat
  {
    id: "hh08",
    scene: "s3",
    speaker: "bagas",
    thought: false,
    tts: "Perhatian, kereta tujuan kota tujuan akhir akan segera diberangkatkan dari jalur dua.",
    text: "[Pengumuman Stasiun]\nKereta dari jalur dua akan segera diberangkatkan.",
  },
  {
    id: "hh09",
    scene: "s3",
    speaker: "nara",
    thought: false,
    tts: "Dadah, Ka. Hati-hati di jalan ya.",
    text: "Dadah, Ka. Hati-hati di jalan ya.",
  },
  // Scene 4: Dalam Gerbong Kereta Malam (Sendirian, Berdamai)
  {
    id: "hh10",
    scene: "s4",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Ternyata perpisahan yang paling berat itu bukan yang penuh amarah...",
    text: "Ternyata perpisahan yang paling berat\nitu bukan yang penuh amarah...",
  },
  {
    id: "hh11",
    scene: "s4",
    speaker: "raka",
    thought: true,
    tts: "tapi yang selesai baik-baik, sambil masih saling mendoakan dari dua kereta yang berbeda arah.",
    text: "tapi yang selesai baik-baik, sambil masih saling mendoakan\ndari dua kereta yang berbeda arah.",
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
export interface WebtoonHatiHatiCue {
  id: string;
  file: string;
  speaker: "raka" | "nara" | "bagas";
  thought: boolean;
  startFrame: number;
  durationFrames: number;
  text: string;
  mouth: number[];
}

export const HATI_HATI_SCENES = ${JSON.stringify(scenes, null, 2)};
export const WEBTOON_HATI_HATI_FRAMES = ${totalFrames};
export const WEBTOON_HATI_HATI_CUES: WebtoonHatiHatiCue[] = ${JSON.stringify(cues, null, 2)};
`;

  const tsOut = path.join(process.cwd(), "src", "shared", "webtoonHatiHatiTiming.ts");
  fs.writeFileSync(tsOut, tsContent, "utf8");
  console.log(`DONE! Generated ${cues.length} clips. Scenes:`, JSON.stringify(scenes), `Total frames: ${totalFrames} (${(totalFrames / FPS).toFixed(1)}s)`);
})();
