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
    text: "Pernah nggak, lu ada di ruangan gelap gulita yang mata lu sendiri hampir nggak bisa lihat apa-apa... tapi pas lu foto pakai Night Mode di kamera HP, hasilnya tiba-tiba terang benderang seolah ada lampu rahasia yang menyala?"
  },
  {
    id: "vo-02-physics",
    text: "Secara fisika, ini kelihatan mustahil. Sensor kamera HP itu ukurannya cuma sekecil biji jagung. Kalau cuma menaikkan ISO atau sensitivitas digital, sinyalnya bakal rusak dan foto lu dipenuhi bintik semut atau digital noise. Kalau shutter dibuka lama, getaran tangan lu satu milimeter aja bakal bikin fotonya blur total."
  },
  {
    id: "vo-03-pixel-binning",
    text: "Trik pertama ada di tingkat sensor: Pixel Binning. Kamera HP modern dengan sensor 50 atau 200 megapixel punya piksel yang sangat mikroskopis. Di tempat gelap, prosesor menggabungkan empat atau sembilan piksel kecil menjadi satu super-piksel raksasa. Area tangkapan cahaya melonjak hingga empat ratus persen tanpa perlu lensa raksasa."
  },
  {
    id: "vo-04-stacking",
    text: "Trik kedua adalah rahasia terbesarnya: Multi-Frame Stacking. Pas HP lu minta lu 'Tahan 3 Detik', dia sebenarnya BUKAN mengambil satu foto lambat. Sensor menangkap sepuluh sampai tiga puluh foto berbeda kecepatan dalam sekejap. Frame eksposur cepat untuk menyelamatkan lampu agar tidak silau, dan frame eksposur lambat untuk menyedot detail bayangan gelap."
  },
  {
    id: "vo-05-alignment-ai",
    text: "Di saat yang sama, sensor OIS menggerakkan lensa dengan magnet mikro melawan getaran tanganmu. Chip AI kemudian menyejajarkan setiap frame sampai ke tingkat sub-piksel, menghapus objek bergerak dengan anti-ghosting, dan merata-rata noise acak hingga saling meniadakan menjadi nol."
  },
  {
    id: "vo-06-closing",
    text: "Kamera HP lu nggak menciptakan cahaya gaib. Dia merekonstruksi kenyataan lewat matematika dan komputasi fotografi modern. Ini adalah AOERTECH. Sampai jumpa di cetak biru berikutnya."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "aoertech003", "audio");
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
  console.log("=== AOERTECH EP003 VO Generation (Charon) ===");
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

    await sleep(2000); // Be respectful of rate limits
  }

  const manifestPath = path.join(outputDir, "timing_manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(timingManifest, null, 2));
  console.log(`\nAll VO generated successfully! Manifest: ${manifestPath}`);
  console.log(JSON.stringify(timingManifest, null, 2));
}

run();
