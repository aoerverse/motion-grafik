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
    text: "Pernah nggak, tengah malam lu merasa sangat sesak dan butuh teman bicara... lu buka ruang chat, ketik curhatan panjang lebar tentang apa yang lu rasakan... tapi pas jari lu mau menyentuh tombol kirim, lu mendadak ragu? Lu mikir: ah, dia pasti lagi sibuk, nanti gue dikira lebay. Akhirnya, tombol backspace ditekan berulang-ulang sampai layarnya bersih kembali."
  },
  {
    id: "vo-02-burden",
    text: "Dan lu kembali memeluk sepi sendirian. Lu selalu menjadi orang pertama yang ada saat temanmu butuh tempat bersandar, lu siap mendengarkan cerita mereka berjam-jam. Tapi giliran lu sendiri yang hancur, lu merasa meminta waktu orang lain adalah sebuah dosa besar."
  },
  {
    id: "vo-03-psychology",
    text: "Di dalam psikologi, ini disebut Chronic Fear of Being a Burden. Sering kali, rasa takut ini lahir dari masa lalu... di mana emosimu pernah diabaikan, atau lu dituntut untuk selalu mandiri sejak kecil. Lu belajar menelan rasa sakit sendiri, karena di alam bawah sadarmu, lu percaya bahwa lu hanya pantas dicintai kalau lu tidak merepotkan."
  },
  {
    id: "vo-04-reframe",
    text: "Padahal kenyataannya... hubungan yang tulus justru dibangun dari keberanian untuk saling merepotkan. Saat temanmu curhat kepadamu, lu nggak merasa terbebani, kan? Lu justru merasa dihargai karena dipercaya. Kenapa lu tidak memberi kesempatan yang sama kepada orang-orang yang menyayangimu?"
  },
  {
    id: "vo-05-therapy",
    text: "Malam ini, lu nggak harus langsung kirim pesan sepuluh paragraf. Cukup kirim sapaan sederhana: lagi luang nggak, gue butuh ngobrol. Izinkan dirimu untuk tidak selalu kuat. Lu bukan beban yang merepotkan dunia, lu adalah manusia yang juga berhak untuk didengarkan."
  },
  {
    id: "vo-06-closing",
    text: "Tarik napas panjang, dan hembuskan perlahan. Jangan simpan semua badai di kepalamu sendirian. Ada orang-orang yang tulus menunggu untuk mendengar ceritamu."
  },
  {
    id: "vo-07-aoerverse-beyond",
    text: "Ini adalah AOERVERSE. Beyond what you see."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "aoerverse026", "audio");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function createWavHeader(dataLength, sampleRate = 24000, numChannels = 1, bitsPerSample = 16) {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const buffer = Buffer.alloc(44);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataLength, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM format
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataLength, 40);
  return buffer;
}

function sanitizeToCleanWav(rawBuf) {
  let sampleRate = 24000;
  let channels = 1;
  let bits = 16;
  let pcm = rawBuf;

  if (rawBuf.length > 44 && rawBuf.subarray(0, 4).toString("ascii") === "RIFF") {
    let offset = 12;
    while (offset + 8 <= rawBuf.length) {
      const chunkId = rawBuf.subarray(offset, offset + 4).toString("ascii");
      const chunkSize = rawBuf.readUInt32LE(offset + 4);
      const dataStart = offset + 8;
      if (chunkId === "fmt " && dataStart + 16 <= rawBuf.length) {
        channels = rawBuf.readUInt16LE(dataStart + 2);
        sampleRate = rawBuf.readUInt32LE(dataStart + 4);
        bits = rawBuf.readUInt16LE(dataStart + 14);
      } else if (chunkId === "data") {
        pcm = Buffer.from(rawBuf.subarray(dataStart, Math.min(rawBuf.length, dataStart + chunkSize)));
        break;
      }
      offset = dataStart + chunkSize + (chunkSize % 2);
    }
  } else {
    pcm = Buffer.from(rawBuf);
  }

  const numSamples = Math.floor(pcm.length / 2);
  const fadeSamples = Math.min(Math.floor((sampleRate * 12) / 1000), Math.floor(numSamples / 4));
  for (let i = 0; i < fadeSamples; i++) {
    const g = i / fadeSamples;
    pcm.writeInt16LE(Math.round(pcm.readInt16LE(i * 2) * g), i * 2);
    const eIdx = numSamples - 1 - i;
    pcm.writeInt16LE(Math.round(pcm.readInt16LE(eIdx * 2) * g), eIdx * 2);
  }

  const cleanWav = Buffer.concat([createWavHeader(pcm.length, sampleRate, channels, bits), pcm]);
  const durationSec = numSamples / sampleRate;
  return { cleanWav, durationSec, frames30: Math.ceil(durationSec * 30) };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function synthesize(seg, model) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      contents: [{ parts: [{ text: seg.text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Charon" }
          }
        }
      }
    });

    const req = https.request(
      {
        hostname: "generativelanguage.googleapis.com",
        path: `/v1beta/models/${model}:generateContent?key=${apiKey}`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload)
        }
      },
      (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          if (res.statusCode !== 200) {
            return reject(new Error(`HTTP ${res.statusCode}: ${body.slice(0, 160)}`));
          }
          try {
            const data = JSON.parse(body);
            const part = data.candidates?.[0]?.content?.parts?.[0];
            const audioData = part?.inlineData?.data;
            if (!audioData) {
              return reject(new Error("No audio inlineData in response"));
            }
            const rawAudio = Buffer.from(audioData, "base64");
            const result = sanitizeToCleanWav(rawAudio);
            resolve(result);
          } catch (e) {
            reject(e);
          }
        });
      }
    );

    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

async function run() {
  console.log("=== AOERVERSE EP026 VO Generation (Charon) ===");
  console.log(`Target folder: ${outputDir}`);

  const timingManifest = [];

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const filename = `${seg.id}.wav`;
    const filepath = path.join(outputDir, filename);

    let success = false;
    for (const model of models) {
      try {
        process.stdout.write(`Generating [${seg.id}] with ${model}... `);
        const res = await synthesize(seg, model);
        fs.writeFileSync(filepath, res.cleanWav);
        console.log(`OK (${res.durationSec.toFixed(2)}s, ${res.frames30} frames)`);

        timingManifest.push({
          id: seg.id,
          file: filename,
          durationSec: Number(res.durationSec.toFixed(2)),
          frames30: res.frames30,
          text: seg.text
        });

        success = true;
        break;
      } catch (err) {
        console.log(`FAILED (${err.message})`);
        await sleep(1500);
      }
    }

    if (!success) {
      console.error(`ERROR: Failed to generate VO for segment ${seg.id}`);
      process.exit(1);
    }

    await sleep(2000); // Rate limit buffer
  }

  const manifestPath = path.join(outputDir, "timing_manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(timingManifest, null, 2));
  console.log(`\nAll VO generated successfully! Manifest: ${manifestPath}`);
  console.log(JSON.stringify(timingManifest, null, 2));
}

run();
