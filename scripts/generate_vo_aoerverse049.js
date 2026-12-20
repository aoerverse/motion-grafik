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
  {
    id: "vo-01-s1-male",
    voice: "Charon",
    mode: "reflective",
    text: "Waktu kecil, aku selalu mengira orang tua itu sosok yang tidak akan pernah berubah."
  },
  {
    id: "vo-02-s1-female",
    voice: "Sulafat",
    mode: "reflective",
    text: "Seberapa jauh pun kita pergi, di kepala kita, rumah dan mereka akan selalu sama seperti terakhir kali kita lihat."
  },
  {
    id: "vo-03-s2-male",
    voice: "Charon",
    mode: "reflective",
    text: "Lalu kita sibuk tumbuh dewasa, mengejar banyak hal di luar sana."
  },
  {
    id: "vo-04-s2-female",
    voice: "Sulafat",
    mode: "reflective",
    text: "Diam-diam menganggap waktu cuma berjalan untuk kita, sementara mereka tetap menunggu di tempat yang sama."
  },
  {
    id: "vo-05-s3-female",
    voice: "Sulafat",
    mode: "quiet-emotional",
    text: "Sampai suatu hari, momen kecil itu datang tanpa aba-aba. Saat melihat langkah mereka mulai lebih pelan, atau rambut putih yang makin jelas terlihat."
  },
  {
    id: "vo-06-s3-male",
    voice: "Charon",
    mode: "quiet-emotional",
    text: "Atau saat layar ponsel menyala malam-malam, hanya untuk satu pesan singkat: 'Nak, kapan pulang?'"
  },
  {
    id: "vo-07-s4-male",
    voice: "Charon",
    mode: "quiet-emotional",
    text: "Di situ baru terasa perihnya. Ternyata waktu yang membuat kita tumbuh besar,"
  },
  {
    id: "vo-08-s4-female",
    voice: "Sulafat",
    mode: "quiet-emotional",
    text: "adalah waktu yang sama yang pelan-pelan mengambil kekuatan dari orang-orang yang membesarkan kita."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "aoerverse049", "audio");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function getExistingWavDuration(filePath) {
  const buf = fs.readFileSync(filePath);
  const sampleRate = buf.readUInt32LE(24) || 24000;
  const numChannels = buf.readUInt16LE(22) || 1;
  const bitsPerSample = buf.readUInt16LE(34) || 16;
  const dataLen = buf.readUInt32LE(40);
  return dataLen / (sampleRate * numChannels * (bitsPerSample / 8));
}

function requestTTS(model, text, voiceName) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName
            }
          }
        }
      }
    });

    const urlPath = `/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const options = {
      hostname: "generativelanguage.googleapis.com",
      port: 443,
      path: urlPath,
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
              reject(new Error(`Unexpected response structure: ${responseBody.slice(0, 300)}`));
            }
          } catch (e) {
            reject(new Error(`JSON parse error: ${e.message}`));
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${responseBody.slice(0, 300)}`));
        }
      });
    });

    req.on("error", (e) => reject(e));
    req.write(postData);
    req.end();
  });
}

function cleanWavBuffer(rawBuf) {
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
  let numSamples = pcmData.length / (bytesPerSample * numChannels);

  const winSamples = Math.floor(sampleRate * 0.02);
  const maxPauseWins = 16;
  const windows = [];
  for (let i = 0; i + winSamples <= numSamples; i += winSamples) {
    let sumSq = 0;
    for (let j = 0; j < winSamples; j++) {
      const s = pcmData.readInt16LE((i + j) * 2);
      sumSq += s * s;
    }
    const rms = Math.sqrt(sumSq / winSamples);
    windows.push({ offset: i * 2, byteLen: winSamples * 2, isSilent: rms < 210 });
  }

  let startIdx = 0;
  while (startIdx < windows.length && windows[startIdx].isSilent) startIdx++;
  startIdx = Math.max(0, startIdx - 2);
  let endIdx = windows.length - 1;
  while (endIdx > startIdx && windows[endIdx].isSilent) endIdx--;
  endIdx = Math.min(windows.length - 1, endIdx + 3);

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
    numSamples = pcmData.length / (bytesPerSample * numChannels);
  }

  const fadeOutSamples = Math.min(numSamples, Math.floor(sampleRate * 0.05));
  const fadeInSamples = Math.min(numSamples, Math.floor(sampleRate * 0.015));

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

async function generateWithFallback(seg) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    for (const model of models) {
      try {
        console.log(`[${seg.id}] (${seg.voice}/${seg.mode}) Attempt ${attempt} with ${model}...`);
        const rawBuf = await requestTTS(model, seg.text, seg.voice);
        const cleanResult = cleanWavBuffer(rawBuf);
        console.log(`[${seg.id}] Success with ${model}! Clean duration: ${cleanResult.durationSec.toFixed(2)}s`);
        return cleanResult;
      } catch (err) {
        console.warn(`[${seg.id}] Failed attempt ${attempt} (${model}): ${err.message}`);
        await new Promise((r) => setTimeout(r, 8000));
      }
    }
  }
  throw new Error(`[${seg.id}] Failed to generate TTS after retries.`);
}

async function main() {
  console.log("=== GENERATING EP049 DUAL-VOICE (CHARON + SULAFAT) ===");
  const manifest = [];

  for (const seg of segments) {
    const outFile = path.join(outputDir, `${seg.id}.wav`);
    if (fs.existsSync(outFile)) {
      const durationSec = getExistingWavDuration(outFile);
      const durationFrames = Math.ceil(durationSec * 30);
      manifest.push({
        id: seg.id,
        voice: seg.voice,
        mode: seg.mode,
        file: `${seg.id}.wav`,
        text: seg.text,
        durationSec: Number(durationSec.toFixed(2)),
        durationFrames
      });
      continue;
    }

    const { buffer, durationSec } = await generateWithFallback(seg);
    fs.writeFileSync(outFile, buffer);
    const durationFrames = Math.ceil(durationSec * 30);
    console.log(`Saved ${outFile} (${durationSec.toFixed(2)}s, ~${durationFrames} frames)`);
    manifest.push({
      id: seg.id,
      voice: seg.voice,
      mode: seg.mode,
      file: `${seg.id}.wav`,
      text: seg.text,
      durationSec: Number(durationSec.toFixed(2)),
      durationFrames
    });
    await new Promise((r) => setTimeout(r, 4000));
  }

  const manifestPath = path.join(outputDir, "timing_manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`Manifest written to: ${manifestPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
