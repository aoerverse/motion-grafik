const https = require("https");
const fs = require("fs");
const path = require("path");

const apiKey = process.env.GEMINI_API_KEY || "AQ.Ab8RN6LI9hBGcV25wPZF4Ml6hoBH8_PW-vvfWgkUdPDtuVj7GQ";

const models = [
  "gemini-3.8-flash-lite-tts",
  "gemini-3.1-flash-tts-preview",
  "gemini-3.8-flash-tts",
  "gemini-2.5-pro-preview-tts"
];

const segments = [
  {
    id: "vo-01-hook",
    pill: "01 · PELABUHAN ORANG LAIN",
    text: "Lu selalu jadi orang pertama yang mereka hubungi pas lagi hancur. Notifikasi masuk tengah malam, telepon panjang pas ada masalah, dan lu selalu siap dengerin. Tapi anehnya, pas giliran dada lu sendiri yang sesak... jari lu berhenti di daftar kontak. Bingung mau chat siapa."
  },
  {
    id: "vo-02-caretaker",
    pill: "02 · PENJAGA TENANG",
    text: "Dalam psikologi, ini sering disebut peran Emotional Caretaker. Sejak lama, lu belajar bahwa cara paling aman untuk diterima adalah dengan selalu tampak stabil, dewasa, dan bisa diandalkan. Pelan-pelan, ketenangan itu bukan lagi sifatmu... tapi sudah berubah jadi seragam yang gak berani lu lepas."
  },
  {
    id: "vo-03-anchor-trap",
    pill: "03 · TOPENG YANG KUAT",
    text: "Masalahnya, lingkunganmu ikut terbiasa melihat lu sebagai jangkar yang gak pernah goyah. Begitu lu sekali saja mencoba bilang kalau lu juga capek, reaksi mereka kadang bikin lu makin mundur. Bukan karena mereka jahat... tapi karena mereka gak tahu cara menolong orang yang selama ini selalu menolong mereka."
  },
  {
    id: "vo-04-filter-pain",
    pill: "04 · TAKUT MERUSAK PERAN",
    text: "Akhirnya, lu mulai menyaring luka sendiri di dalam kepala. Takut dianggap lemah, takut bikin canggung, atau takut bebanmu terlalu berat buat orang lain. Jadi lu telan lagi ceritanya... dan balik lagi jadi pendengar yang baik."
  },
  {
    id: "vo-05-lean-on",
    pill: "05 · BOLEH BERSANDAR",
    text: "Tapi menjadi tempat pulang bagi banyak orang tidak pernah menghapus hakmu untuk punya tempat bersandar. Mengakui kalau lu sedang rapuh tidak akan meruntuhkan siapa dirimu. Itu cuma tanda bahwa hari ini... giliran lu yang perlu didengar."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "aoerverse038", "audio");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function requestTTS(model, text) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: "Charon"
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

  if (!pcmData) {
    pcmData = rawBuf;
  }

  const bytesPerSample = bitsPerSample / 8;
  const numSamples = pcmData.length / (bytesPerSample * numChannels);
  const fadeOutSamples = Math.min(numSamples, Math.floor(sampleRate * 0.05));
  const fadeInSamples = Math.min(numSamples, Math.floor(sampleRate * 0.01));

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

async function generateWithFallback(text, id) {
  for (const model of models) {
    try {
      console.log(`[${id}] Trying model: ${model}...`);
      const rawBuf = await requestTTS(model, text);
      const cleanResult = cleanWavBuffer(rawBuf);
      console.log(`[${id}] Success with ${model}! Clean duration: ${cleanResult.durationSec.toFixed(2)}s`);
      return cleanResult;
    } catch (err) {
      console.warn(`[${id}] Failed with ${model}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
  throw new Error(`[${id}] All models failed to generate TTS.`);
}

async function main() {
  console.log("=== GENERATING VO FOR AOERVERSE EP038: EMOTIONAL CARETAKER ===");
  const manifest = [];

  for (const seg of segments) {
    const outFile = path.join(outputDir, `${seg.id}.wav`);
    console.log(`\nGenerating ${seg.id}...`);
    try {
      const { buffer, durationSec } = await generateWithFallback(seg.text, seg.id);
      fs.writeFileSync(outFile, buffer);
      const durationFrames = Math.ceil(durationSec * 30);
      console.log(`Saved clean file to ${outFile} (${durationSec.toFixed(2)}s, ~${durationFrames} frames)`);
      manifest.push({
        id: seg.id,
        pill: seg.pill,
        file: `${seg.id}.wav`,
        text: seg.text,
        durationSec: Number(durationSec.toFixed(2)),
        durationFrames
      });
    } catch (err) {
      console.error(`Failed ${seg.id}:`, err);
      process.exit(1);
    }
    await new Promise((r) => setTimeout(r, 1500));
  }

  const manifestPath = path.join(outputDir, "timing_manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`\nManifest written to: ${manifestPath}`);
  console.log("Total segments generated:", manifest.length);
}

main();
