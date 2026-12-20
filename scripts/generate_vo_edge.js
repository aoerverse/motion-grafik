const fs = require("fs");
const path = require("path");
const { MsEdgeTTS, OUTPUT_FORMAT } = require(
  path.join(process.cwd(), "tools", "edge-tts", "node_modules", "msedge-tts")
);

const FPS = 30;

// Built-in AOERVERSE & AOERTECH Indonesian Neural Voice Presets
const VOICE_PRESETS = {
  ian: { voice: "id-ID-ArdiNeural", rate: "-2%", pitch: "+2Hz" },
  ian_sad: { voice: "id-ID-ArdiNeural", rate: "-10%" },
  ian_adult: { voice: "id-ID-ArdiNeural", rate: "-6%" },
  gracee: { voice: "id-ID-GadisNeural", rate: "+2%", pitch: "+3Hz" },
  gracee_adult: { voice: "id-ID-GadisNeural", rate: "-5%" },
  narrator: { voice: "id-ID-ArdiNeural", rate: "-7%" }
};

function readWavMetrics(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 12;
  let sampleRate = 24000;
  let pcmData = null;

  while (pos < buf.length - 8) {
    const chunkId = buf.slice(pos, pos + 4).toString("ascii");
    const chunkSize = buf.readUInt32LE(pos + 4);
    pos += 8;
    if (chunkId === "fmt ") {
      sampleRate = buf.readUInt32LE(pos + 4);
    } else if (chunkId === "data") {
      pcmData = buf.slice(pos, pos + chunkSize);
    }
    pos += chunkSize + (chunkSize % 2);
  }

  if (!pcmData) {
    throw new Error(`Invalid WAV data chunk in ${filePath}`);
  }

  const numSamples = Math.floor(pcmData.length / 2);
  const durationSeconds = Number((numSamples / sampleRate).toFixed(3));
  const durationFrames = Math.max(1, Math.ceil(durationSeconds * FPS));
  const samplesPerFrame = Math.floor(sampleRate / FPS);
  const mouthCurve = [];

  for (let f = 0; f < durationFrames; f++) {
    const s0 = f * samplesPerFrame;
    const s1 = Math.min(numSamples, s0 + samplesPerFrame);
    if (s0 >= s1) {
      mouthCurve.push(0);
      continue;
    }
    let sumSq = 0;
    for (let s = s0; s < s1; s++) {
      const v = pcmData.readInt16LE(s * 2) / 32768;
      sumSq += v * v;
    }
    const rms = Math.sqrt(sumSq / (s1 - s0));
    const norm = Math.min(1, Math.max(0, (rms - 0.014) / 0.14));
    mouthCurve.push(Number(norm.toFixed(2)));
  }

  return { sampleRate, durationSeconds, durationFrames, mouthCurve };
}

async function synthesizeLine({ text, preset = "ian", voice, rate, pitch, outPath }) {
  const p = VOICE_PRESETS[preset] || VOICE_PRESETS.ian;
  let lastErr = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const tts = new MsEdgeTTS();
    try {
      await tts.setMetadata(
        voice || p.voice,
        OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3
      );

      const opts = {};
      const finalRate = rate || p.rate;
      const finalPitch = pitch || p.pitch;
      if (finalRate) opts.rate = finalRate;
      if (finalPitch) opts.pitch = finalPitch;

      const chunks = [];
      await new Promise((resolve, reject) => {
        const { audioStream } = tts.toStream(text, opts);
        audioStream.on("data", (c) => chunks.push(c));
        audioStream.on("end", resolve);
        audioStream.on("error", reject);
      });

      const rawBuf = Buffer.concat(chunks);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, rawBuf);
      const estDuration = Number((rawBuf.length / 6000).toFixed(2));
      tts.close();
      return { outPath, bytes: rawBuf.length, durationSeconds: estDuration };
    } catch (err) {
      lastErr = err;
      try { tts.close(); } catch (_) {}
      await new Promise((r) => setTimeout(r, 800 * attempt));
    }
  }
  throw lastErr;
}

async function runSelfTest() {
  const testDir = path.join(process.cwd(), "public", "assets", "shared", "edge-test");
  const samples = [
    {
      id: "sample-gracee",
      preset: "gracee",
      text: "Ian! Lo udah ngerjain tugas matematika belum? Pinjem dong!"
    },
    {
      id: "sample-ian",
      preset: "ian",
      text: "Apaan sih? Pagi-pagi udah teriak. Kemarin kan udah gue bilang jangan ditunda."
    },
    {
      id: "sample-ian-adult",
      preset: "ian_adult",
      text: "Hei, Gracee. Lama nggak ketemu. Boleh, nanti kalau ada waktu."
    }
  ];

  for (const s of samples) {
    const outPath = path.join(testDir, `${s.id}.mp3`);
    const res = await synthesizeLine({
      text: s.text,
      preset: s.preset,
      outPath
    });
    console.log(
      `[OK] ${s.id}.mp3 (${s.preset}) -> ~${res.durationSeconds}s (${res.bytes} bytes)`
    );
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes("--test") || args.length === 0) {
    await runSelfTest();
    return;
  }

  const inIdx = args.indexOf("--input");
  const outIdx = args.indexOf("--out");
  if (inIdx === -1 || outIdx === -1) {
    console.error("Usage: node scripts/generate_vo_edge.js --test");
    console.error("   or: node scripts/generate_vo_edge.js --input <script.json> --out <outputDir>");
    process.exit(1);
  }

  const inputPath = path.resolve(args[inIdx + 1]);
  const outDir = path.resolve(args[outIdx + 1]);
  const items = JSON.parse(fs.readFileSync(inputPath, "utf8"));
  const manifest = [];
  let cursor = 30;

  for (const item of items) {
    const fileName = `${item.id}.wav`;
    const outPath = path.join(outDir, fileName);
    const res = await synthesizeLine({
      text: item.text,
      preset: item.preset || item.speaker || "ian",
      voice: item.voice,
      rate: item.rate,
      pitch: item.pitch,
      outPath
    });
    const startFrame = cursor;
    const endFrame = startFrame + res.durationFrames;
    cursor = endFrame + (item.gapAfter || 16);
    manifest.push({
      ...item,
      file: fileName,
      startFrame,
      endFrame,
      durationFrames: res.durationFrames,
      durationSeconds: res.durationSeconds,
      mouthCurve: res.mouthCurve
    });
    console.log(`[OK] ${fileName} -> ${res.durationSeconds}s`);
  }

  fs.writeFileSync(
    path.join(outDir, "timing_manifest.json"),
    JSON.stringify({ fps: FPS, totalFrames: cursor + 60, segments: manifest }, null, 2)
  );
  console.log(`DONE! Generated ${manifest.length} WAV clips in ${outDir}`);
}

main().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
