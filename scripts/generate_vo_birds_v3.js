const https = require("https");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const API_KEY = (process.env.ELEVENLABS_API_KEY || "").trim();
const FFMPEG = path.resolve("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe");
const FPS = 30;
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-birds", "audio");
fs.mkdirSync(outDir, { recursive: true });

const NATIVE_VOICES = {
  raka: { id: "pKKlYLBtz87xwGSx70c0", name: "Bima" },
  bagas: { id: "18tT0BqUzgW3DYSBWtji", name: "Kokobuncis" },
};

function ttsRequest(voiceId, text) {
  if (!API_KEY) throw new Error("Missing ELEVENLABS_API_KEY");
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

function analyzeWav(wavPath) {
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
  // Scene 1: Jalanan Sepi Tengah Malam — Motor Mogok
  {
    id: "bf01",
    scene: "s1",
    speaker: "raka",
    thought: true,
    regen: true,
    tts: "Jam dua belas malem, motor malah mati total di jalan sepi... baterai HP tinggal tujuh persen lagi.",
    text: "Jam 12 malem, motor malah mati total di jalan sepi...\nbaterai HP tinggal 7% lagi.",
  },
  {
    id: "bf02",
    scene: "s1",
    speaker: "raka",
    thought: true,
    tts: "Gue udah nge-chat lima orang di grup tongkrongan buat minta tolong. Semuanya cuma di-read... atau alesannya lagi tidur.",
    text: "Udah chat 5 orang di grup tongkrongan.\nSemuanya cuma di-read... atau alesannya lagi tidur.",
  },
  // Scene 2: Bagas Datang Naik Motor Pakai Sandal Jepit!
  {
    id: "bf03",
    scene: "s2",
    speaker: "raka",
    thought: false,
    tts: "Hah?! Seriusan lo beneran dateng ke sini, Gas? Bukannya kosan lo empat puluh menit dari sini?!",
    text: "Hah?! Seriusan lo beneran dateng ke sini, Gas?\nBukannya kosan lo 40 menit dari sini?!",
  },
  {
    id: "bf04",
    scene: "s2",
    speaker: "bagas",
    thought: false,
    tts: "Ya mau gimana lagi, masa gue biarin lo tidur di pos ronda! Tapi sumpah ya Ka, lain kali kalau motor mogok tuh jangan tengah malem... mana gue cuma pakai sandal jepit lagi!",
    text: "Masa gue biarin lo tidur di pos ronda!\nLain kali mogok jangan tengah malem lah, gue cuma pakai sandal jepit nih!",
  },
  {
    id: "bf06",
    scene: "s2",
    speaker: "bagas",
    thought: false,
    tts: "Ya udah naik aja! Siapin kaki lo, kita nyetep sampe pom bensin depan. Pegangan yang bener, jangan sampe kita berdua nyungsep masuk got!",
    text: "Naik aja! Kita nyetep sampe pom bensin depan.\nPegangan yang bener, jangan sampe nyungsep masuk got!",
  },
  // Scene 3: Komedi Nyetep Motor Tengah Malam
  {
    id: "bf07",
    scene: "s3",
    speaker: "raka",
    thought: false,
    tts: "Woi Gas, pelan-pelan dikit! Ini stang gue goyang-goyang woy, bukan odong-odong!",
    text: "Woi Gas, pelan-pelan dikit!\nIni stang gue goyang-goyang woy, bukan odong-odong!",
  },
  {
    id: "bf08",
    scene: "s3",
    speaker: "bagas",
    thought: false,
    tts: "Berisik! Lo kira gampang nyetep motor sambil ngimbangin badan? Betis gue udah kram nih, buruan lurusin stangnya!",
    text: "Berisik! Lo kira gampang nyetep motor jam segini?\nBetis gue udah kram nih, lurusin stangnya!",
  },
  // Scene 4: Pom Bensin 24 Jam — Momen Hangat Sahabat Sejati
  {
    id: "bf09",
    scene: "s4",
    speaker: "raka",
    thought: false,
    regen: true,
    tts: "Serius deh Gas... makasih ya. Di saat yang lain sibuk sama alesannya, cuma lo yang beneran dateng.",
    text: "Serius deh Gas... makasih ya.\nPas yang lain sibuk sama alesannya, cuma lo yang beneran dateng.",
  },
  {
    id: "bf10",
    scene: "s4",
    speaker: "bagas",
    thought: false,
    regen: true,
    tts: "Santai aja kali Ka! Kalau bukan gue yang bantuin, siapa lagi? Abisin minumnya, abis ini kita makan nasi goreng!",
    text: "Santai aja kali Ka! Kalau bukan gue yang bantuin, siapa lagi?\nAbisin minumnya, abis ini kita makan nasi goreng!",
  },
  {
    id: "bf11",
    scene: "s4",
    speaker: "raka",
    thought: true,
    tts: "Kadang hidup nggak butuh ratusan temen yang rame pas lagi seneng... cukup satu sahabat yang tetap dateng jam dua belas malem, tanpa banyak tanya.",
    text: "Nggak perlu ratusan temen pas lagi seneng...\ncukup satu sahabat yang tetap dateng jam 12 malem, tanpa banyak tanya.",
  },
];

(async () => {
  const cues = [];
  const scenes = { s1: 0, s2: 0, s3: 0, s4: 0, s5: 0 };
  let cursor = 18;
  let lastScene = "s1";

  for (const item of lines) {
    if (item.scene !== lastScene) {
      cursor += 12;
      scenes[item.scene] = cursor;
      cursor += 14;
      lastScene = item.scene;
    }

    const v = NATIVE_VOICES[item.speaker];
    const mp3Path = path.join(outDir, `${item.id}.mp3`);
    const wavPath = path.join(outDir, `${item.id}.wav`);
    if (item.regen || !fs.existsSync(wavPath)) {
      console.log(`Generating ${item.id} (${item.speaker}/${v.name})...`);
      const mp3Buf = await ttsRequest(v.id, item.tts);
      fs.writeFileSync(mp3Path, mp3Buf);
      execFileSync(FFMPEG, ["-y", "-i", mp3Path, "-ac", "1", "-ar", "24000", wavPath], { stdio: "pipe" });
      fs.unlinkSync(mp3Path);
    } else {
      console.log(`Reusing ${item.id}.wav (${item.speaker}/${v.name})...`);
    }
    const info = analyzeWav(wavPath);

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
    cursor += info.durationFrames + 10;
  }

  scenes.s5 = cursor + 14;
  const totalFrames = scenes.s5 + 195;

  const tsContent = `// Auto-generated from ElevenLabs eleven_v3 Native Indonesian clips (100% frame-accurate!)
export interface WebtoonBirdsCue {
  id: string;
  file: string;
  speaker: "raka" | "bagas";
  thought: boolean;
  startFrame: number;
  durationFrames: number;
  text: string;
  mouth: number[];
}

export const BIRDS_SCENES = ${JSON.stringify(scenes, null, 2)};
export const WEBTOON_BIRDS_FRAMES = ${totalFrames};
export const WEBTOON_BIRDS_CUES: WebtoonBirdsCue[] = ${JSON.stringify(cues, null, 2)};
`;

  const tsOut = path.join(process.cwd(), "src", "shared", "webtoonBirdsTiming.ts");
  fs.writeFileSync(tsOut, tsContent, "utf8");
  console.log(`DONE! Generated ${cues.length} clips. Scenes:`, JSON.stringify(scenes), `Total frames: ${totalFrames} (${(totalFrames / FPS).toFixed(1)}s)`);
})();
