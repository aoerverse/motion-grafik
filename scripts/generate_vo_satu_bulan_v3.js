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
const outDir = path.join(process.cwd(), "public", "assets", "webtoon-satu-bulan", "audio");
fs.mkdirSync(outDir, { recursive: true });

const NATIVE_VOICES = {
  raka: { id: "pKKlYLBtz87xwGSx70c0", name: "Bima" },
  bagas: { id: "18tT0BqUzgW3DYSBWtji", name: "Kokobuncis" },
  kasir: { id: "ml3XsQe5uepZvabhGtUa", name: "Celly" },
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
  // Scene 1: Kosan — Pede Udah Move On (Bagas vs Raka)
  {
    id: "sb01",
    scene: "s1",
    speaker: "bagas",
    thought: false,
    tts: "Seriusan lo udah nggak kepikiran dia lagi, Ka? Baru sebulan putus lho, kemarin aja mata lo masih bengkak!",
    text: "Seriusan lo udah nggak kepikiran dia lagi, Ka?\nBaru sebulan putus lho, kemarin mata lo masih bengkak!",
  },
  {
    id: "sb02",
    scene: "s1",
    speaker: "raka",
    thought: false,
    tts: "Santai aja kali Gas, gue udah seratus persen move on! Fokus kerja, hidup sehat, nggak ada lagi galau-galau.",
    text: "Santai aja kali Gas, gue udah 100% move on!\nFokus kerja, hidup sehat, nggak ada lagi galau-galau.",
  },
  // Scene 2: Lorong Minimarket — Belanja Santai -> Lagu Kenangan Muter!
  {
    id: "sb03",
    scene: "s2",
    speaker: "raka",
    thought: true,
    tts: "Malem ini niatnya cuma mau beli mie instan sama air mineral di minimarket depan kosan. Aman, pikiran tenang...",
    text: "Malem ini niatnya cuma beli mie instan & air mineral.\nAman... pikiran tenang.",
  },
  {
    id: "sb04",
    scene: "s2",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Bentar... kok speaker minimarketnya muter lagu ini sih? Lagu yang dulu selalu kita nyanyiin pas pulang hujan.",
    text: "Bentar... kok speaker minimarketnya muter lagu ini sih?\nLagu yang dulu selalu kita nyanyiin bareng...",
  },
  {
    id: "sb05",
    scene: "s2",
    speaker: "raka",
    thought: true,
    tts: "Tangan gue mendadak diem di depan kulkas minuman. Rasanya baru kemarin dia berdiri di lorong ini, milihin es krim sambil ketawa.",
    text: "Tangan mendadak diem di depan kulkas.\nRasanya baru kemarin dia berdiri di sini milihin es krim...",
  },
  // Scene 3: Kasir Minimarket — Melamun & Ditegur Mbak Kasir (Komedi + Nyesek)
  {
    id: "sb06",
    scene: "s3",
    speaker: "kasir",
    thought: false,
    tts: "Permisi Kak... totalnya dua puluh empat ribu ya. Dari tadi bengong terus, mau sekalian tambah kantong plastik atau hati yang baru?",
    text: "Permisi Kak... totalnya 24 ribu ya.\nDari tadi bengong terus, mau tambah plastik atau hati yang baru?",
  },
  {
    id: "sb07",
    scene: "s3",
    speaker: "raka",
    thought: false,
    tts: "Eh... iya Mbak, maaf! Bayar pakai QRIS aja ya. Nggak usah pakai plastik.",
    text: "Eh... iya Mbak, maaf!\nBayar pakai QRIS aja ya, nggak usah plastik.",
  },
  // Scene 4: Teras Minimarket Malam — Realisasi Satu Bulan
  {
    id: "sb08",
    scene: "s4",
    speaker: "raka",
    thought: true,
    tts: "[sighs] Lucu ya... ke temen bilangnya udah baik-baik aja, tapi baru denger satu lagu di minimarket aja langsung runtuh semua.",
    text: "Lucu ya... ke temen bilangnya udah baik-baik aja.\nBaru denger satu lagu di minimarket aja langsung runtuh.",
  },
  {
    id: "sb09",
    scene: "s4",
    speaker: "raka",
    thought: true,
    tts: "Ternyata satu bulan memang belum cukup buat lupa. Tapi nggak apa-apa... pelan-pelan aja, sembuh itu bukan lomba.",
    text: "Ternyata satu bulan memang belum cukup buat lupa.\nTapi nggak apa-apa... sembuh itu bukan lomba.",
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
export interface WebtoonSatuBulanCue {
  id: string;
  file: string;
  speaker: "raka" | "bagas" | "kasir";
  thought: boolean;
  startFrame: number;
  durationFrames: number;
  text: string;
  mouth: number[];
}

export const SATU_BULAN_SCENES = ${JSON.stringify(scenes, null, 2)};
export const WEBTOON_SATU_BULAN_FRAMES = ${totalFrames};
export const WEBTOON_SATU_BULAN_CUES: WebtoonSatuBulanCue[] = ${JSON.stringify(cues, null, 2)};
`;

  const tsOut = path.join(process.cwd(), "src", "shared", "webtoonSatuBulanTiming.ts");
  fs.writeFileSync(tsOut, tsContent, "utf8");
  console.log(`DONE! Generated ${cues.length} clips. Scenes:`, JSON.stringify(scenes), `Total frames: ${totalFrames} (${(totalFrames / FPS).toFixed(1)}s)`);
})();
