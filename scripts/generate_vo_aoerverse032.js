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
    text: "Pernah nggak, pas dada lu terasa sesak, pikiran lu kacau, lalu ada orang yang peduli bertanya: 'Lu kenapa?'... dan refleks pertama lu selalu menjawab: 'Gak apa-apa, kok.' Bukan karena lu berniat bohong atau menutup-nutupi masalah. Tapi di dalam kepalamu, lu benar-benar bingung: sebenarnya, apa yang sedang gue rasakan?"
  },
  {
    id: "vo-02-mechanism",
    text: "Di dalam psikologi, ketidakmampuan untuk mengenali dan menamai emosi diri sendiri ini dikenal sebagai Alexithymia. Tubuhmu bereaksi—jantung berdegup kencang, bahu menegang, atau tenggorokan tercekat. Tapi sambungan antara sensasi fisik tubuh dengan kosa kata emosi di otakmu... seolah terputus tanpa jejak."
  },
  {
    id: "vo-03-psychology",
    text: "Kondisi ini jarang sekali lahir secara kebetulan. Sering kali, ini adalah mekanisme bertahan hidup dari masa lalu. Mungkin dulu setiap kali lu menangis atau marah, lu disuruh diam, dianggap berlebihan, atau emosimu dianggap merepotkan orang lain. Otakmu akhirnya belajar sebuah kesimpulan yang dingin: daripada merasa sakit dan diabaikan, lebih aman untuk mati rasa."
  },
  {
    id: "vo-04-reframe",
    text: "Masalahnya, emosi yang tidak pernah diberi nama tidak pernah benar-benar hilang. Ia tidak mati, ia hanya terkubur hidup-hidup. Ketika lu terus mengatakan 'gak apa-apa', tubuhmu menampung racun itu dalam bentuk lelah yang kronis, migrain tanpa sebab, atau rasa hampa berkepanjangan yang tidak kunjung reda."
  },
  {
    id: "vo-05-therapy",
    text: "Mulai hari ini, lu nggak harus langsung paham segalanya. Saat dadamu sesak, lu nggak harus langsung punya jawaban cerdas. Cukup letakkan tangan di dadamu, rasakan detaknya, dan katakan pada dirimu: 'Gue belum tahu gue kenapa... tapi gue tahu gue sedang tidak baik-baik saja, dan itu tidak apa-apa.'"
  },
  {
    id: "vo-06-closing",
    text: "Tarik napas perlahan, dan dengarkan tubuhmu kembali. Lu bukan robot yang diciptakan untuk selalu berfungsi tanpa cela. Perasaanmu valid... dan sudah saatnya ia diberi ruang untuk didengar."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "aoerverse032", "audio");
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
    const g = i / fadeSamples;
    const idx = (numSamples - 1 - i) * 2;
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
  console.log("=== AOERVERSE EP032: Alexithymia ===");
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
  console.log(`Total estimated frames: ${cumulativeFrames + 120}`);
}

main();
