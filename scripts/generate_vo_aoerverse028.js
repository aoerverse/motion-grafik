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
    text: "Pernah nggak, lu lagi scroll story di media sosial, lalu jempol lu berhenti di satu nama? Seseorang yang dulu tahu semua rahasia terkecilmu, yang dulu nongkrong bareng lu sampai subuh tanpa pernah kehabisan topik. Tapi hari ini... lu bahkan merasa canggung cuma untuk sekadar mengetik balasan: apa kabar."
  },
  {
    id: "vo-02-drift",
    text: "Lucunya, nggak pernah ada pertengkaran besar di antara kalian. Nggak ada kata-kata kasar, nggak ada pengkhianatan. Kehidupan cuma berjalan maju... kesibukan masing-masing mengambil alih, chat yang tadinya hitungan detik berubah jadi hitungan jam, lalu hari, hingga akhirnya berhenti sama sekali. Hubungan kalian tidak hancur, ia hanya perlahan menguap."
  },
  {
    id: "vo-03-psychology",
    text: "Di dalam psikologi, fenomena ini disebut Relational Drift. Kita sering kali mengira bahwa sebuah perpisahan harus selalu diiringi ledakan amarah atau air mata. Padahal sebagian besar orang dalam hidup kita pergi bukan karena mereka membenci kita, melainkan karena jalur kehidupan yang tidak lagi bersinggungan. Ada rasa duka tanpa upacara... yang disebut Ambiguous Loss."
  },
  {
    id: "vo-04-reframe",
    text: "Tapi lu perlu tahu satu hal: fakta bahwa hubungan itu berakhir, bukan berarti apa yang pernah kalian lewati itu sia-sia. Ada orang-orang yang hadir di hidupmu bukan untuk tinggal selamanya, melainkan untuk menemanimu melewati satu musim tertentu. Mereka adalah bab penting yang membentuk siapa dirimu hari ini."
  },
  {
    id: "vo-05-therapy",
    text: "Malam ini, kalau lu rindu... kirimkan mereka sapaan sederhana tanpa ekspektasi apa pun. Dan kalaupun obrolan itu tak lagi terasa sama seperti dulu, tersenyumlah. Ucapkan terima kasih di dalam hatimu, karena mereka pernah menjadi tempat bersandar saat lu membutuhkannya. Mengikhlaskan jarak adalah bentuk kedewasaan tertinggi dalam mencintai."
  },
  {
    id: "vo-06-closing",
    text: "Simpan kenangan manis itu dengan rasa syukur, bukan penyesalan. Orang-orang boleh beranjak... tapi jejak kebaikan mereka akan selalu abadi di dalam jiwamu."
  },
  {
    id: "vo-07-aoerverse-beyond",
    text: "Ini adalah AOERVERSE. Beyond what you see."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "aoerverse028", "audio");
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
    const val = pcm.readInt16LE(i * 2);
    pcm.writeInt16LE(Math.round(val * g), i * 2);
  }
  for (let i = 0; i < fadeSamples; i++) {
    const idx = (numSamples - 1 - i) * 2;
    const g = i / fadeSamples;
    const val = pcm.readInt16LE(idx);
    pcm.writeInt16LE(Math.round(val * g), idx);
  }

  const header = createWavHeader(pcm.length, sampleRate, channels, bits);
  return {
    buffer: Buffer.concat([header, pcm]),
    durationSec: pcm.length / (sampleRate * channels * (bits / 8))
  };
}

function generateSpeechForModel(text, model) {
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
      let data = "";
      res.on("data", (chunk) => {
        data += chunk;
      });
      res.on("end", () => {
        if (res.statusCode < 200 || res.statusCode >= 300) {
          return reject(new Error(`API returned status ${res.statusCode}: ${data}`));
        }
        try {
          const json = JSON.parse(data);
          const candidate = json.candidates && json.candidates[0];
          const part = candidate && candidate.content && candidate.content.parts && candidate.content.parts[0];
          const audioData = part && part.inlineData && part.inlineData.data;
          if (!audioData) {
            return reject(new Error("No audio data in response: " + data));
          }
          const rawBuffer = Buffer.from(audioData, "base64");
          const sanitized = sanitizeToCleanWav(rawBuffer);
          resolve(sanitized);
        } catch (err) {
          reject(err);
        }
      });
    });

    req.on("error", (err) => {
      reject(err);
    });

    req.write(postData);
    req.end();
  });
}

async function generateSpeechWithFallback(text) {
  let lastError = null;
  for (const model of models) {
    try {
      console.log(`  Trying model: ${model}...`);
      const result = await generateSpeechForModel(text, model);
      return result;
    } catch (err) {
      console.warn(`  Model ${model} failed: ${err.message}. Trying next fallback...`);
      lastError = err;
      await new Promise(r => setTimeout(r, 1200));
    }
  }
  throw lastError || new Error("All TTS models failed");
}

async function main() {
  console.log("=== AOERVERSE EP028: Pernah Sedekat Nadi, Sekarang Cuma Saling Nonton Story ===");
  console.log(`Generating ${segments.length} voiceover segments to: ${outputDir}`);

  const timingManifest = {};

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const outPath = path.join(outputDir, `${seg.id}.wav`);
    console.log(`\n[${i + 1}/${segments.length}] Generating ${seg.id}...`);
    console.log(`Text: "${seg.text}"`);

    try {
      const { buffer, durationSec } = await generateSpeechWithFallback(seg.text);
      fs.writeFileSync(outPath, buffer);
      const framesAt30Fps = Math.ceil(durationSec * 30);
      console.log(`✓ Saved ${seg.id}.wav (${durationSec.toFixed(2)}s / ${framesAt30Fps} frames)`);

      timingManifest[seg.id] = {
        id: seg.id,
        text: seg.text,
        file: `${seg.id}.wav`,
        durationSec: Number(durationSec.toFixed(2)),
        framesAt30Fps
      };

      await new Promise((resolve) => setTimeout(resolve, 1500));
    } catch (err) {
      console.error(`✗ Error generating ${seg.id}:`, err);
      process.exit(1);
    }
  }

  const manifestPath = path.join(outputDir, "timing_manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(timingManifest, null, 2));
  console.log(`\n✓ Timing manifest saved to: ${manifestPath}`);
  console.log("\nTiming Summary:");
  let cumulativeFrames = 20;
  for (const [key, val] of Object.entries(timingManifest)) {
    console.log(`- ${key}: from frame ${cumulativeFrames} (duration ${val.framesAt30Fps} frames / ${val.durationSec}s)`);
    cumulativeFrames += val.framesAt30Fps + 35;
  }
  console.log(`Total estimated frames: ${cumulativeFrames + 150}`);
}

main();
