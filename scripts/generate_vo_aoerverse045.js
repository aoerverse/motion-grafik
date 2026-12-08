const https = require("https");
const fs = require("fs");
const path = require("path");

const apiKey = process.env.GEMINI_API_KEY || "AQ.Ab8RN6KSfwG79mDIuJunoeAQ615DOPsK7xxaIxRxWl-a0OyBUw";

const models = [
  "gemini-3.8-flash-tts",
  "gemini-3.1-flash-tts-preview",
  "gemini-2.5-pro-preview-tts",
  "gemini-3.8-flash-lite-tts"
];

const segments = [
  {
    id: "vo-01-s1-male-nar",
    voice: "Charon",
    mode: "present",
    text: "Pernah ada masa ketika dia merasa hidupnya begitu menyenangkan. Bukan karena semuanya berjalan sempurna. Bukan juga karena dia memiliki banyak hal. Tapi karena ada seseorang yang membuat hal-hal sederhana terasa begitu berarti. Bahkan hari yang melelahkan pun bisa berubah menyenangkan hanya karena mereka menghabiskan waktu bersama."
  },
  {
    id: "vo-02-s1-female",
    voice: "Sulafat",
    mode: "flashback",
    text: "Kamu kenapa sih? Dari tadi senyum-senyum sendiri."
  },
  {
    id: "vo-03-s1-male-dlg",
    voice: "Charon",
    mode: "flashback",
    text: "Nggak apa-apa. Senang aja."
  },
  {
    id: "vo-04-s2-male-nar-a",
    voice: "Charon",
    mode: "present",
    text: "Ada sesuatu yang berubah dalam dirinya sejak mengenal perempuan itu. Dia yang biasanya jarang bercerita, jadi punya banyak hal untuk dibagikan. Dia yang biasanya malas keluar, tiba-tiba selalu punya alasan untuk pergi. Bahkan hal-hal yang dulu terasa biasa saja, sekarang selalu punya cerita."
  },
  {
    id: "vo-05-s2-female",
    voice: "Sulafat",
    mode: "flashback",
    text: "Aku suka kalau kamu lagi banyak cerita begini."
  },
  {
    id: "vo-06-s2-male-nar-b",
    voice: "Charon",
    mode: "present",
    text: "Dan tanpa disadari, dia mulai menyukai satu hal yang sebelumnya nggak pernah dia pikirkan. Dirinya sendiri. Bukan karena dia berubah menjadi orang lain. Tapi karena bersama perempuan itu, dia merasa nyaman menjadi dirinya sendiri."
  },
  {
    id: "vo-07-s3-female",
    voice: "Sulafat",
    mode: "flashback",
    text: "Besok kita ke sana, yuk."
  },
  {
    id: "vo-08-s3-male-dlg",
    voice: "Charon",
    mode: "flashback",
    text: "Ke mana aja, asal sama kamu."
  },
  {
    id: "vo-09-s3-male-nar",
    voice: "Charon",
    mode: "present",
    text: "Dulu, mereka nggak membutuhkan alasan besar untuk merasa bahagia. Kadang cukup makan bersama. Kadang cukup mendengar cerita tentang hari yang sudah dilewati. Atau sekadar menemani satu sama lain sampai tertidur saat menelepon. Mungkin bagi orang lain, semua itu terlihat biasa. Tapi baginya, justru hal-hal seperti itulah yang membuat sebuah hubungan terasa istimewa."
  },
  {
    id: "vo-10-s4-male-nar",
    voice: "Charon",
    mode: "present",
    text: "Tapi waktu terus berjalan. Dan ternyata, nggak semua hal bisa tetap sama. Ada masa ketika percakapan mulai berkurang. Tawa yang dulu mudah muncul, perlahan semakin jarang terdengar. Mereka masih saling mengenal. Masih tahu kebiasaan masing-masing. Tapi entah sejak kapan, rasanya sudah nggak seperti dulu."
  },
  {
    id: "vo-11-s4-female",
    voice: "Sulafat",
    mode: "flashback",
    text: "Kamu masih ingat nggak waktu kita pertama kali pergi bareng?"
  },
  {
    id: "vo-12-s4-male-dlg",
    voice: "Charon",
    mode: "flashback",
    text: "Ingat. Mana mungkin lupa?"
  },
  {
    id: "vo-13-s5-male-nar",
    voice: "Charon",
    mode: "present",
    text: "Sekarang, ketika mengingat semuanya, dia menyadari sesuatu. Ternyata yang dia rindukan bukan hanya seseorang. Dia juga merindukan dirinya yang dulu. Dirinya yang mudah tertawa. Yang selalu bersemangat menantikan hari esok. Yang punya banyak cerita, bahkan untuk hal-hal paling sederhana."
  },
  {
    id: "vo-14-s5-female",
    voice: "Sulafat",
    mode: "flashback",
    text: "Aku senang kalau kamu bahagia."
  },
  {
    id: "vo-15-s6-male-end",
    voice: "Charon",
    mode: "present",
    text: "Mungkin memang ada orang-orang yang pernah hadir dalam hidup kita... dan tanpa sadar, mereka ikut memperkenalkan kita pada versi diri yang selama ini belum pernah kita kenal. Dia nggak tahu apakah suatu hari nanti akan merasakan kebahagiaan yang sama. Tapi ada satu hal yang masih dia ingat. Dulu, dia pernah menjadi seseorang yang begitu bahagia. Dan untuk itu... dia akan selalu berterima kasih."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "aoerverse045", "audio");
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

  // Warm intimate memory filter on flashback dialogue clips
  if (mode === "flashback" && numSamples > 1500) {
    const filtered = Buffer.alloc(pcmData.length);
    const delaySamples = Math.floor(sampleRate * 0.05);
    let lpState = 0;
    for (let i = 0; i < numSamples; i++) {
      const raw = pcmData.readInt16LE(i * 2);
      lpState = lpState * 0.40 + raw * 0.60;
      const echo = i >= delaySamples ? filtered.readInt16LE((i - delaySamples) * 2) * 0.14 : 0;
      const mixed = Math.max(-32767, Math.min(32767, Math.round(lpState * 0.90 + echo)));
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
  console.log("=== GENERATING EP045 2-VOICE AUDIO (CHARON + SULAFAT) ===");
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
