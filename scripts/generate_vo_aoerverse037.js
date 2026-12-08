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
    pill: "01 · PERANG KEPALA",
    text: "Pernah gak, semakin keras lu nyuruh diri sendiri buat melupakan seseorang... wajahnya justru makin sering lewat di kepala? Lu hapus fotonya, lu bisukan akunnya, lu sibukin diri seharian. Tapi pas malam tiba, pikiran lu malah balik lagi ke orang yang sama."
  },
  {
    id: "vo-02-white-bear",
    pill: "02 · EKSPERIMEN 1987",
    text: "Tahun seribu sembilan ratus delapan puluh tujuh, seorang psikolog bernama Daniel Wegner melakukan eksperimen sederhana. Ia meminta peserta untuk tidak memikirkan satu hal selama lima menit... beruang putih. Hasilnya? Semua peserta justru memikirkan beruang putih hampir setiap menit. Karena semakin dilarang, pikiran itu malah makin berontak."
  },
  {
    id: "vo-03-ironic-process",
    pill: "03 · IRONIC PROCESS",
    text: "Dalam psikologi, ini disebut Ironic Process Theory. Saat lu memaksa otak buat melupakan seseorang, otak membagi tugas jadi dua. Satu bagian berusaha mengalihkan perhatian... tapi bagian lain bertugas mengawasi, Gue masih mikirin dia gak ya? Masalahnya, untuk mengecek apakah lu sudah lupa, otak justru harus memanggil kembali ingatannya."
  },
  {
    id: "vo-04-replay-trap",
    pill: "04 · TOMBOL ULANG",
    text: "Jadi setiap kali lu bilang gue harus lupa, lu sebenarnya lagi menekan tombol ulang di kepala sendiri. Bukan karena lu gagal move on atau terlalu lemah. Tapi karena lu lagi bertarung melawan cara kerja otakmu sendiri."
  },
  {
    id: "vo-05-let-pass",
    pill: "05 · BIARKAN LEWAT",
    text: "Satu-satunya cara bikin ingatan itu pelan-pelan mereda... bukan dengan mengusirnya paksa. Biarkan saja dia lewat tanpa perlu dilawan. Karena sesuatu yang tidak lagi diberi perlawanan, lama-lama akan kehilangan suaranya sendiri."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "aoerverse037", "audio");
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
  console.log("=== GENERATING VO FOR AOERVERSE EP037: WHITE BEAR / IRONIC PROCESS ===");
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
