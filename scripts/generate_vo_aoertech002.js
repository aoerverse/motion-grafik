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
    text: "Pernah nggak, pas lu ngaca di cermin, muka lu kelihatan ganteng, cantik, dan proporsional... tapi pas lu buka kamera depan HP buat selfie, tiba-tiba muka lu kelihatan aneh, hidung membesar, dan bentuk wajah kelihatan bengkak?"
  },
  {
    id: "vo-02-doubt",
    text: "Lu langsung overthinking: 'Muka asli gue yang mana sih? Apa orang lain ngeliat gue seaneh ini?' Tenang, bukan muka lu yang bermasalah. Ini murni akibat distorsi lensa optik dan trik psikologi di dalam otakmu."
  },
  {
    id: "vo-03-lens",
    text: "Pertama: kamera depan HP memakai lensa sudut lebar atau ultra wide sekitar 24 milimeter. Tujuannya biar pas tanganmu memegang HP dari jarak dekat, seluruh mukamu tetap muat di layar. Tapi lensa lebar punya efek samping: bagian wajah yang paling dekat dengan lensa, yaitu hidung dan dahi, bakal diperbesar sampai tiga puluh persen, sementara telinga dan rahangmu mengecil ke belakang."
  },
  {
    id: "vo-04-mirror",
    text: "Bandingkan dengan cermin. Di cermin datar, matamu melihat pantulan dari jarak dua kali lipat, dengan fokal alami 50 milimeter yang bebas distorsi. Di sanalah proporsi wajahmu terlihat asli dan seimbang."
  },
  {
    id: "vo-05-mere-exposure",
    text: "Kedua: otakmu sudah terbiasa melihat wajahmu versi terbalik di cermin selama belasan tahun. Karena wajah manusia tidak ada yang simetris sempurna, saat kamera HP membalik foto ke arah pandang orang lain, otakmu otomatis merasa ada yang janggal dan menganggapnya asing."
  },
  {
    id: "vo-06-closing",
    text: "Jadi mana yang asli? Orang lain melihatmu dalam bentuk tiga dimensi dari jarak aman, persis seperti caramu melihat dirimu di cermin. Kamera depanmu cuma membohongimu dengan lensa lebarnya. Ini adalah AOERTECH. Sampai jumpa di cetak biru berikutnya."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "aoertech002", "audio");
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
  buffer.writeUInt16LE(1, 20);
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
            const parsed = JSON.parse(body);
            const audioData = parsed.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
            if (!audioData) {
              return reject(new Error("No inlineData.data in response"));
            }
            resolve(Buffer.from(audioData, "base64"));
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

function getAudioDuration(wavBuffer) {
  const dataSize = wavBuffer.length - 44;
  const numSamples = dataSize / 2;
  const durationSec = numSamples / 24000;
  return { durationSec, frames30: Math.ceil(durationSec * 30) };
}

async function main() {
  console.log("=== GENERATING AOERTECH EP002 AUDIO (CHARON) ===");
  const results = [];

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const outFile = path.join(outputDir, `${seg.id}.wav`);

    if (fs.existsSync(outFile) && fs.statSync(outFile).size > 1000) {
      const existingBuf = fs.readFileSync(outFile);
      const { durationSec, frames30 } = getAudioDuration(existingBuf);
      console.log(`[${i + 1}/${segments.length}] Already exists: "${seg.id}.wav" (${durationSec.toFixed(2)}s, ${frames30} frames)`);
      results.push({ id: seg.id, durationSec, frames30 });
      continue;
    }

    console.log(`\n[${i + 1}/${segments.length}] Synthesizing "${seg.id}"...`);
    let rawBuf = null;

    for (let attempt = 1; attempt <= 4 && !rawBuf; attempt++) {
      for (const model of models) {
        try {
          console.log(`  (Attempt ${attempt}) Trying model: ${model}...`);
          rawBuf = await synthesize(seg, model);
          console.log(`  ✓ Success with ${model}!`);
          break;
        } catch (err) {
          console.log(`  ✗ ${model} failed: ${err.message}`);
          await sleep(2500);
        }
      }
      if (!rawBuf && attempt < 4) {
        console.log(`  Waiting 10s before retry attempt ${attempt + 1}...`);
        await sleep(10000);
      }
    }

    if (!rawBuf) {
      throw new Error(`Failed to synthesize ${seg.id} on all models.`);
    }

    const { cleanWav, durationSec, frames30 } = sanitizeToCleanWav(rawBuf);
    fs.writeFileSync(outFile, cleanWav);

    console.log(`  -> Saved ${seg.id}.wav (${durationSec.toFixed(2)}s, ${frames30} frames @ 30 FPS)`);
    results.push({ id: seg.id, durationSec, frames30 });

    if (i < segments.length - 1) {
      console.log("  Sleeping 4s to avoid rate limits...");
      await sleep(4000);
    }
  }

  console.log("\n=== ALL AUDIO ASSETS READY & SANITIZED ===");
  console.log(JSON.stringify(results, null, 2));

  let currentFrame = 20;
  console.log("\n=== RECOMMENDED TIMELINE CONFIG ===");
  const config = {};
  results.forEach((r) => {
    config[r.id] = { from: currentFrame, duration: r.frames30 };
    currentFrame += r.frames30 + 35; // 35 frames breathing gap
  });
  console.log(JSON.stringify(config, null, 2));
  console.log(`Total duration recommended: ${currentFrame + 180} frames`);
}

main().catch((err) => {
  console.error("FATAL ERROR:", err);
  process.exit(1);
});
