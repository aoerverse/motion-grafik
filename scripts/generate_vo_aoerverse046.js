const https = require("https");
const fs = require("fs");
const path = require("path");

const apiKey = process.env.GEMINI_API_KEY || "AQ.Ab8RN6KSfwG79mDIuJunoeAQ615DOPsK7xxaIxRxWl-a0OyBUw";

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
    mode: "present",
    text: "Dulu, mereka pernah menjadi dua orang yang saling mencari. Ada banyak hal yang mereka lakukan bersama. Menceritakan hari yang melelahkan, merencanakan akhir pekan, sampai membicarakan hal-hal kecil yang mungkin nggak akan diingat orang lain. Mereka pernah punya dunia kecil yang hanya dimengerti oleh keduanya."
  },
  {
    id: "vo-02-s1-female",
    voice: "Sulafat",
    mode: "flashback",
    text: "Aku harap kita bisa terus begini, ya."
  },
  {
    id: "vo-03-s1-male-end",
    voice: "Charon",
    mode: "present",
    text: "Dan saat itu, dia juga menginginkan hal yang sama."
  },
  {
    id: "vo-04-s2-female",
    voice: "Sulafat",
    mode: "present",
    text: "Kayaknya sekarang semuanya udah beda, ya."
  },
  {
    id: "vo-05-s2-male",
    voice: "Charon",
    mode: "present",
    text: "Mereka pernah mencoba mempertahankan semuanya. Tapi ada hal-hal yang ternyata nggak bisa diselesaikan hanya dengan saling mencintai. Pada akhirnya, mereka memilih jalan masing-masing. Bukan karena semua perasaan tiba-tiba hilang. Tapi karena terkadang, dua orang bisa saling menyayangi dan tetap nggak bisa berjalan bersama."
  },
  {
    id: "vo-06-s3-male",
    voice: "Charon",
    mode: "present",
    text: "Setelah itu, hidup tetap berjalan. Dia mulai terbiasa melakukan banyak hal sendirian. Pergi ke tempat yang dulu mereka datangi bersama. Mencoba hal-hal baru. Bahkan mulai menemukan kebahagiaan dari sesuatu yang sebelumnya nggak pernah dia lakukan."
  },
  {
    id: "vo-07-s3-female",
    voice: "Sulafat",
    mode: "present",
    text: "Aku juga sekarang udah mulai terbiasa. Tapi ada beberapa lagu yang masih aku lewati. Ada beberapa tempat yang masih aku hindari. Bukan karena aku nggak bahagia sekarang. Hanya saja, beberapa kenangan masih terasa terlalu dekat."
  },
  {
    id: "vo-08-s4-male-a",
    voice: "Charon",
    mode: "present",
    text: "Sesekali, mereka masih melihat kabar satu sama lain. Melihat foto baru. Melihat tempat yang dikunjungi. Melihat bagaimana kehidupan masing-masing ternyata tetap berjalan. Dan mungkin, tanpa diketahui siapa pun... mereka masih sesekali bertanya-tanya bagaimana keadaan orang yang dulu begitu dekat dengan mereka."
  },
  {
    id: "vo-09-s4-female",
    voice: "Sulafat",
    mode: "present",
    text: "Dia sekarang baik-baik aja, ya?"
  },
  {
    id: "vo-10-s4-male-b",
    voice: "Charon",
    mode: "present",
    text: "Pertanyaan sederhana. Yang bahkan mungkin nggak akan pernah mendapatkan jawaban langsung."
  },
  {
    id: "vo-11-s5-female-a",
    voice: "Sulafat",
    mode: "present",
    text: "Kalau suatu hari kita ketemu lagi, kira-kira bakal gimana, ya?"
  },
  {
    id: "vo-12-s5-male",
    voice: "Charon",
    mode: "present",
    text: "Mungkin mereka akan saling tersenyum. Mungkin bertanya kabar. Mungkin tertawa sebentar, mengingat sesuatu yang pernah terjadi. Atau mungkin hanya saling lewat, seperti dua orang yang pernah mengenal satu sama lain."
  },
  {
    id: "vo-13-s5-female-b",
    voice: "Sulafat",
    mode: "present",
    text: "Aku nggak tahu apakah kita bisa kembali seperti dulu. Tapi kadang aku masih berharap kita bisa bertemu lagi."
  },
  {
    id: "vo-14-s6-male-a",
    voice: "Charon",
    mode: "present",
    text: "Sekarang, mereka punya kehidupan masing-masing. Mungkin suatu hari nanti, mereka akan benar-benar melupakan semuanya. Atau mungkin, kenangan itu akan tetap menjadi bagian kecil dari perjalanan hidup mereka."
  },
  {
    id: "vo-15-s6-female",
    voice: "Sulafat",
    mode: "flashback",
    text: "Aku harap kamu bahagia."
  },
  {
    id: "vo-16-s6-male-end",
    voice: "Charon",
    mode: "present",
    text: "Dan mungkin, itulah satu-satunya hal yang masih bisa mereka harapkan untuk satu sama lain. Bukan harus kembali bersama. Bukan harus mengulang semuanya. Hanya berharap, jika suatu hari takdir mempertemukan mereka lagi... mereka sudah menjadi dua orang yang jauh lebih baik dari sebelumnya."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "aoerverse046", "audio");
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

  // Warm intimate memory filter on flashback clips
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
        await new Promise((r) => setTimeout(r, 10000));
      }
    }
  }
  throw new Error(`[${seg.id}] Failed to generate TTS after retries.`);
}

async function main() {
  console.log("=== GENERATING EP046 2-VOICE AUDIO (CHARON + SULAFAT) ===");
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
    await new Promise((r) => setTimeout(r, 4500));
  }

  const manifestPath = path.join(outputDir, "timing_manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`\nManifest written to: ${manifestPath}`);
  console.log("Total segments generated:", manifest.length);
}

main();
