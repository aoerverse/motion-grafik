const https = require("https");
const fs = require("fs");
const path = require("path");

const apiKey = process.env.GEMINI_API_KEY || "AQ.Ab8RN6LI9hBGcV25wPZF4Ml6hoBH8_PW-vvfWgkUdPDtuVj7GQ";

const models = [
  "gemini-3.8-flash-tts",
  "gemini-3.1-flash-tts-preview",
  "gemini-2.5-pro-preview-tts",
  "gemini-3.8-flash-lite-tts"
];

const segments = [
  {
    id: "vo-01-s1-narrator",
    voice: "Charon",
    mode: "present",
    text: "Dulu, dia pernah mengajak seseorang untuk menonton sebuah film. Tiga tujuh dua enam em de pe el. Waktu itu, filmnya bahkan belum tayang. Tapi entah kenapa, dia sudah membayangkan bagaimana rasanya duduk bersebelahan dengannya di dalam bioskop. Menunggu film dimulai. Membeli sesuatu sebelum masuk. Lalu pulang sambil membicarakan cerita yang baru saja mereka tonton. Sederhana, sebenarnya. Hanya sebuah ajakan menonton. Tapi bagi dia, ada sesuatu yang lebih besar di baliknya."
  },
  {
    id: "vo-02-s2-narrator",
    voice: "Charon",
    mode: "present",
    text: "Waktu berjalan. Dan seperti banyak hal dalam hidup, ada rencana yang akhirnya terlupakan. Bukan karena filmnya nggak jadi tayang. Bukan juga karena dia sudah nggak ingin menontonnya. Hanya saja, sebelum film itu sempat mereka tonton bersama... hubungan mereka lebih dulu berubah. Dua orang yang dulu punya banyak cerita, perlahan menjadi seseorang yang hanya tahu kabar satu sama lain dari kejauhan."
  },
  {
    id: "vo-03-s3-narrator",
    voice: "Charon",
    mode: "present",
    text: "Sampai suatu hari, film itu benar-benar tayang. Dan anehnya... dia masih ingat siapa orang pertama yang ingin dia ajak. Padahal sekarang, bahkan untuk sekadar bertanya kabar pun, rasanya sudah berbeda."
  },
  {
    id: "vo-04-s3-inner",
    voice: "Charon",
    mode: "inner",
    text: "Kalau waktu itu kita masih sama..."
  },
  {
    id: "vo-05-s4-narrator",
    voice: "Charon",
    mode: "present",
    text: "Akhirnya, dia menonton film itu. Sendirian. Film yang dulu pernah menjadi bagian dari sebuah rencana bersama seseorang. Sekarang, dia duduk di sana, menyaksikan semuanya tanpa orang yang pernah dia bayangkan akan berada di sampingnya. Dan selama film berlangsung... ada beberapa kali dia melihat pasangan lain. Mereka tertawa kecil. Berbisik. Saling menoleh ketika ada adegan yang terasa lucu. Hal-hal yang sebenarnya biasa saja. Tapi malam itu, entah kenapa, terasa begitu jauh dari dirinya."
  },
  {
    id: "vo-06-s4-inner",
    voice: "Charon",
    mode: "inner",
    text: "When ya?"
  },
  {
    id: "vo-07-s5-narrator",
    voice: "Charon",
    mode: "present",
    text: "Mungkin orang lain mendengar kata itu sebagai sebuah pertanyaan biasa. When ya? Kapan, ya? Kapan bisa punya hubungan yang terasa tenang? Kapan bisa mengajak seseorang pergi, tanpa harus takut semuanya hanya akan menjadi kenangan? Kapan bisa duduk bersebelahan dengan seseorang... dan nggak perlu membayangkan bagaimana rasanya jika suatu hari nanti, mereka menjadi asing?"
  },
  {
    id: "vo-08-s5-inner",
    voice: "Charon",
    mode: "inner",
    text: "When ya..."
  },
  {
    id: "vo-09-s6-narrator-a",
    voice: "Charon",
    mode: "present",
    text: "Dia nggak iri karena orang lain punya cerita yang indah. Dia hanya pernah punya bayangan tentang cerita yang sama. Dan ketika melihat orang lain menjalaninya... ada bagian dari dirinya yang diam-diam bertanya, kenapa bukan aku? Kenapa bukan kita, waktu itu?"
  },
  {
    id: "vo-10-s6-narrator-end",
    voice: "Charon",
    mode: "present",
    text: "Filmnya akhirnya tayang. Rencananya akhirnya terlaksana. Hanya saja... orangnya sudah nggak lagi sama."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "aoerverse044", "audio");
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
              const rawBuf = Buffer.from(part.inlineData.data, "base64");
              resolve(rawBuf);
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

function cleanWavBuffer(rawBuf, mode) {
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

  if (!pcmData) {
    pcmData = rawBuf;
  }

  const bytesPerSample = bitsPerSample / 8;
  let numSamples = pcmData.length / (bytesPerSample * numChannels);

  // Trim excessive leading/trailing dead air & cap internal silences >420ms to 320ms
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

  // Soft intimate inner-voice warmth & gentle reverb ONLY on Voice 2 ("inner")
  if (mode === "inner" && numSamples > 1200) {
    const filtered = Buffer.alloc(pcmData.length);
    const delaySamples = Math.floor(sampleRate * 0.045);
    let lpState = 0;
    for (let i = 0; i < numSamples; i++) {
      const raw = pcmData.readInt16LE(i * 2);
      lpState = lpState * 0.48 + raw * 0.52;
      const echo = i >= delaySamples ? filtered.readInt16LE((i - delaySamples) * 2) * 0.16 : 0;
      const mixed = Math.max(-32767, Math.min(32767, Math.round(lpState * 0.80 + echo)));
      filtered.writeInt16LE(mixed, i * 2);
    }
    pcmData = filtered;
  }

  const fadeOutSamples = Math.min(numSamples, Math.floor(sampleRate * 0.05));
  const fadeInSamples = Math.min(numSamples, Math.floor(sampleRate * 0.015));

  for (let i = 0; i < fadeInSamples; i++) {
    const gain = i / fadeInSamples;
    const offset = i * 2;
    const val = pcmData.readInt16LE(offset);
    pcmData.writeInt16LE(Math.round(val * gain), offset);
  }

  for (let i = 0; i < fadeOutSamples; i++) {
    const gain = 1 - i / fadeOutSamples;
    const sampleIdx = numSamples - fadeOutSamples + i;
    const offset = sampleIdx * 2;
    const val = pcmData.readInt16LE(offset);
    pcmData.writeInt16LE(Math.round(val * gain), offset);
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
        const cleanResult = cleanWavBuffer(rawBuf, seg.mode);
        console.log(`[${seg.id}] Success with ${model}! Clean duration: ${cleanResult.durationSec.toFixed(2)}s`);
        return cleanResult;
      } catch (err) {
        console.warn(`[${seg.id}] Failed attempt ${attempt} (${model}): ${err.message}`);
        await new Promise((r) => setTimeout(r, 15000));
      }
    }
  }
  throw new Error(`[${seg.id}] Failed to generate TTS after retries.`);
}

async function main() {
  console.log("=== GENERATING EP044 2-VOICE AUDIO (NARRATOR + INNER VOICE) ===");
  const manifest = [];

  for (const seg of segments) {
    const outFile = path.join(outputDir, `${seg.id}.wav`);
    if (fs.existsSync(outFile)) {
      const durationSec = getExistingWavDuration(outFile);
      const durationFrames = Math.ceil(durationSec * 30);
      console.log(`[${seg.id}] Using existing cached WAV (${durationSec.toFixed(2)}s, ~${durationFrames} frames)`);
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

    console.log(`\nGenerating ${seg.id}...`);
    try {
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
    } catch (err) {
      console.error(`Failed ${seg.id}:`, err);
      process.exit(1);
    }
    await new Promise((r) => setTimeout(r, 6500));
  }

  const manifestPath = path.join(outputDir, "timing_manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`\nManifest written to: ${manifestPath}`);
  console.log("Total segments generated:", manifest.length);
}

main();
