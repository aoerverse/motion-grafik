const https = require("https");
const fs = require("fs");
const path = require("path");

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) throw new Error("Set GEMINI_API_KEY before generating the voiceover.");

const models = [
  "gemini-3.8-flash-tts",
  "gemini-3.1-flash-tts-preview",
  "gemini-3.8-flash-lite-tts",
  "gemini-2.5-pro-preview-tts"
];

const segments = [
  // SCENE 1 — HALAMAN SEKOLAH, PAGI
  { id: "s1-01-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Iaaan!" },
  { id: "s1-02-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Apaan sih, pagi-pagi udah teriak." },
  { id: "s1-03-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Lo udah ngerjain tugas matematika belum?" },
  { id: "s1-04-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Belum aja udah nyari gue." },
  { id: "s1-05-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Tolongin gue dong!" },
  { id: "s1-06-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Dasar." },

  // SCENE 2 — RUANG KELAS, SIANG
  { id: "s2-01-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Eh, Ian." },
  { id: "s2-02-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Hm?" },
  { id: "s2-03-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Menurut lo, gue cocok nggak kalau potong rambut pendek?" },
  { id: "s2-04-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Kayaknya jangan deh." },
  { id: "s2-05-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Kenapa?" },
  { id: "s2-06-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Rambut panjang lo udah bagus." },
  { id: "s2-07-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Serius?" },
  { id: "s2-08-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Iya." },
  { id: "s2-09-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Hahaha, tumben muji." },
  { id: "s2-10-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Berisik." },

  // SCENE 3 — KANTIN SEKOLAH
  { id: "s3-01-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Ian, nanti pulang temenin gue ke toko buku, ya?" },
  { id: "s3-02-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Kenapa nggak sama temen cewek lo?" },
  { id: "s3-03-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Males, mereka pasti lama milihnya." },
  { id: "s3-04-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Terus gue?" },
  { id: "s3-05-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Lo kan nggak banyak protes." },
  { id: "s3-06-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Enak aja." },

  // SCENE 4 — KAMAR IAN, MALAM (22.30)
  { id: "s4-01-gracee", speaker: "gracee", voice: "Sulafat", mode: "chat-voice", text: "Good night, Ian. Jangan tidur terlalu malem!" },
  { id: "s4-02-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Iya, cerewet." },
  { id: "s4-03-gracee", speaker: "gracee", voice: "Sulafat", mode: "chat-voice", text: "Hahaha. Besok jangan telat!" },
  { id: "s4-04-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Siap, bos." },
  { id: "s4-05-ian-monolog", speaker: "ian", voice: "Puck", mode: "monolog", text: "Kalau setiap hari bisa kayak gini terus, kayaknya gue nggak bakal bosen." },

  // SCENE 5 — KORIDOR SEKOLAH, KEESOKAN PAGI
  { id: "s5-01-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Ian! Sini!" },
  { id: "s5-02-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Apaan?" },
  { id: "s5-03-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Nanti pulang sekolah temenin gue lagi, ya?" },
  { id: "s5-04-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Lagi-lagi gue?" },
  { id: "s5-05-gracee", speaker: "gracee", voice: "Sulafat", mode: "dialog", text: "Iya dong. Siapa lagi?" },
  { id: "s5-06-ian", speaker: "ian", voice: "Puck", mode: "dialog", text: "Ya udah." }
];

const outputDir = path.join(process.cwd(), "public", "assets", "unseen-love-ep01", "audio");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function requestTTS(model, text, voiceName) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName }
          }
        }
      }
    });

    const options = {
      hostname: "generativelanguage.googleapis.com",
      port: 443,
      path: `/v1beta/models/${model}:generateContent?key=${apiKey}`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(postData)
      }
    };

    const req = https.request(options, (res) => {
      let responseBody = "";
      res.on("data", (chunk) => {
        responseBody += chunk;
      });
      res.on("end", () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            const parsed = JSON.parse(responseBody);
            const candidate = parsed.candidates && parsed.candidates[0];
            const part = candidate && candidate.content && candidate.content.parts && candidate.content.parts[0];
            if (part && part.inlineData && part.inlineData.data) {
              resolve(Buffer.from(part.inlineData.data, "base64"));
            } else {
              reject(new Error(`Unexpected response: ${responseBody.slice(0, 260)}`));
            }
          } catch (e) {
            reject(new Error(`JSON parse error: ${e.message}`));
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${responseBody.slice(0, 260)}`));
        }
      });
    });

    req.on("error", (e) => reject(e));
    req.write(postData);
    req.end();
  });
}

function cleanWavBuffer(rawBuf, isMonolog) {
  let innerBuf = rawBuf;
  if (innerBuf.slice(0, 4).toString("ascii") === "RIFF" && innerBuf.slice(44, 48).toString("ascii") === "RIFF") {
    innerBuf = innerBuf.slice(44);
  }

  let pos = 12;
  let pcmData = null;
  let sampleRate = 24000;
  let numChannels = 1;
  let bitsPerSample = 16;

  while (pos < innerBuf.length - 8) {
    const chunkId = innerBuf.slice(pos, pos + 4).toString("ascii");
    const chunkSize = innerBuf.readUInt32LE(pos + 4);
    pos += 8;

    if (chunkId === "fmt ") {
      numChannels = innerBuf.readUInt16LE(pos + 2);
      sampleRate = innerBuf.readUInt32LE(pos + 4);
      bitsPerSample = innerBuf.readUInt16LE(pos + 14);
      pos += chunkSize;
    } else if (chunkId === "data") {
      pcmData = innerBuf.slice(pos, pos + chunkSize);
      pos += chunkSize;
    } else {
      pos += chunkSize;
    }
    if (chunkSize % 2 !== 0) pos++;
  }

  if (!pcmData) pcmData = rawBuf;

  const bytesPerSample = bitsPerSample / 8;
  let numSamples = Math.floor(pcmData.length / (bytesPerSample * numChannels));

  const winSamples = Math.floor(sampleRate * 0.02);
  const maxPauseWins = 12;
  const windows = [];
  for (let i = 0; i + winSamples <= numSamples; i += winSamples) {
    let sumSq = 0;
    for (let j = 0; j < winSamples; j++) {
      const s = pcmData.readInt16LE((i + j) * 2);
      sumSq += s * s;
    }
    const rms = Math.sqrt(sumSq / winSamples);
    windows.push({ offset: i * 2, byteLen: winSamples * 2, isSilent: rms < 200 });
  }

  let startIdx = 0;
  while (startIdx < windows.length && windows[startIdx].isSilent) startIdx++;
  startIdx = Math.max(0, startIdx - 1);
  let endIdx = windows.length - 1;
  while (endIdx > startIdx && windows[endIdx].isSilent) endIdx--;
  endIdx = Math.min(windows.length - 1, endIdx + 2);

  const keptChunks = [];
  let silentStreak = 0;
  for (let w = startIdx; w <= endIdx; w++) {
    if (windows[w].isSilent) {
      silentStreak++;
      if (silentStreak <= maxPauseWins) {
        keptChunks.push(pcmData.slice(windows[w].offset, windows[w].offset + windows[w].byteLen));
      }
    } else {
      silentStreak = 0;
      keptChunks.push(pcmData.slice(windows[w].offset, windows[w].offset + windows[w].byteLen));
    }
  }
  if (keptChunks.length > 0) {
    pcmData = Buffer.concat(keptChunks);
    numSamples = Math.floor(pcmData.length / (bytesPerSample * numChannels));
  }

  // Gentle soft low-pass warmth for inner monologue
  if (isMonolog && numSamples > 2) {
    let prev = pcmData.readInt16LE(0);
    for (let i = 1; i < numSamples; i++) {
      const cur = pcmData.readInt16LE(i * 2);
      const filtered = Math.round(prev * 0.35 + cur * 0.65);
      pcmData.writeInt16LE(filtered, i * 2);
      prev = filtered;
    }
  }

  const fadeOutSamples = Math.min(numSamples, Math.floor(sampleRate * 0.03));
  const fadeInSamples = Math.min(numSamples, Math.floor(sampleRate * 0.01));

  for (let i = 0; i < fadeInSamples; i++) {
    const gain = i / fadeInSamples;
    const offset = i * 2;
    pcmData.writeInt16LE(Math.round(pcmData.readInt16LE(offset) * gain), offset);
  }
  for (let i = 0; i < fadeOutSamples; i++) {
    const gain = 1 - i / fadeOutSamples;
    const offset = (numSamples - fadeOutSamples + i) * 2;
    pcmData.writeInt16LE(Math.round(pcmData.readInt16LE(offset) * gain), offset);
  }

  const header = Buffer.alloc(44);
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcmData.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcmData.length, 40);

  return {
    buffer: Buffer.concat([header, pcmData]),
    durationSec: pcmData.length / (sampleRate * numChannels * (bitsPerSample / 8))
  };
}

function extractWavMetrics(filePath) {
  const buf = fs.readFileSync(filePath);
  const sampleRate = buf.readUInt32LE(24) || 24000;
  const numChannels = buf.readUInt16LE(22) || 1;
  const bitsPerSample = buf.readUInt16LE(34) || 16;
  const dataLen = buf.readUInt32LE(40);
  const pcm = buf.slice(44, 44 + dataLen);
  const totalSamples = Math.floor(pcm.length / (numChannels * (bitsPerSample / 8)));
  const durationSec = dataLen / (sampleRate * numChannels * (bitsPerSample / 8));
  const samplesPerFrame = Math.floor(sampleRate / 30);
  const mouthCurve = [];
  for (let i = 0; i < totalSamples; i += samplesPerFrame) {
    const end = Math.min(totalSamples, i + samplesPerFrame);
    let sumSq = 0;
    for (let j = i; j < end; j++) {
      const s = pcm.readInt16LE(j * 2);
      sumSq += s * s;
    }
    const rms = Math.sqrt(sumSq / Math.max(1, end - i));
    const norm = Math.min(1, Math.max(0, (rms - 220) / 3600));
    mouthCurve.push(Number(norm.toFixed(2)));
  }
  return { durationSec, durationFrames: Math.ceil(durationSec * 30), mouthCurve };
}

async function generateWithFallback(seg) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    for (const model of models) {
      try {
        console.log(`[${seg.id}] (${seg.speaker}/${seg.voice}) Attempt ${attempt} with ${model}...`);
        const rawBuf = await requestTTS(model, seg.text, seg.voice);
        const cleanResult = cleanWavBuffer(rawBuf, seg.mode === "monolog");
        console.log(`[${seg.id}] OK (${model}): ${cleanResult.durationSec.toFixed(2)}s`);
        return cleanResult;
      } catch (err) {
        console.warn(`[${seg.id}] Failed (${model}): ${err.message}`);
        await new Promise((r) => setTimeout(r, 4000));
      }
    }
  }
  throw new Error(`[${seg.id}] Failed TTS after retries.`);
}

async function main() {
  console.log("=== GENERATING UNSEEN LOVE EP01 DIALOGUE (PUCK + SULAFAT) ===");
  const manifest = [];

  for (const seg of segments) {
    const outFile = path.join(outputDir, `${seg.id}.wav`);
    if (!fs.existsSync(outFile)) {
      const { buffer } = await generateWithFallback(seg);
      fs.writeFileSync(outFile, buffer);
      await new Promise((r) => setTimeout(r, 1100));
    }
    const { durationSec, durationFrames, mouthCurve } = extractWavMetrics(outFile);
    manifest.push({
      id: seg.id,
      speaker: seg.speaker,
      voice: seg.voice,
      mode: seg.mode,
      file: `${seg.id}.wav`,
      text: seg.text,
      durationSec: Number(durationSec.toFixed(2)),
      durationFrames,
      mouthCurve
    });
  }

  const manifestPath = path.join(outputDir, "timing_manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`Manifest written: ${manifestPath} (${manifest.length} lines)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
