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
    text: "Pernah nggak, lu menyalakan konsol game, memutar lagu favorit, atau membuka hal yang dulu bikin lu lupa waktu... tapi pas dijalankan, rasanya hambar total? Lu cuma menatap layar selama lima menit, lalu mematikannya lagi dengan rasa hampa yang membingungkan. Bukan karena lu bosan, tapi karena ada sesuatu di dalam diri lu yang mendadak terasa mati rasa."
  },
  {
    id: "vo-02-mechanism",
    text: "Di dalam psikologi dan neurosains, kondisi ini dikenal sebagai Anhedonia—ketidakmampuan otak untuk memproses rasa senang dan kepuasan dari hal-hal yang biasanya lu cintai. Lu nggak sedang menangis, lu juga nggak sedang terluka hebat. Lu cuma merasa datar. Seolah tombol warna di kepalamu mendadak dimatikan, dan semua hal di sekitarmu berubah menjadi abu-abu kusam."
  },
  {
    id: "vo-03-psychology",
    text: "Banyak orang mengira anhedonia adalah bukti bahwa mereka telah kehilangan jati diri atau menjadi pribadi yang hampa. Padahal secara biologis, ini adalah sekring pengaman otomatis. Ketika lu mengalami stres berkepanjangan, lelah mental yang diabaikan, atau dipaksa berfungsi terlalu lama, sistem dopaminmu mengalami kejenuhan. Kebas ini bukan kerusakan... ini adalah cara darurat tubuhmu mematikan lampu agar mesin di dalamnya tidak terbakar."
  },
  {
    id: "vo-04-reframe",
    text: "Tragisnya, saat merasa hambar, refleks kita justru sering memaksa diri untuk terhibur. Kita scrolling berjam-jam mencari dopamin instan, membeli barang yang tak perlu, atau panik menyalahkan diri sendiri. Tapi memaksa tanah yang kering kerontang untuk menumbuhkan bunga hanya akan membuatnya semakin retak. Otakmu tidak sedang butuh stimulasi baru... ia hanya sedang meminta izin untuk berhenti sejenak."
  },
  {
    id: "vo-05-therapy",
    text: "Mulai hari ini, beri izin pada dirimu untuk berada di mode standby. Lu nggak harus selalu antusias, dan lu nggak harus selalu punya energi untuk bersenang-senang. Boleh banget untuk sekadar duduk tanpa target, membiarkan harimu hening, dan melepaskan tuntutan bahwa setiap detik harus terasa bermakna."
  },
  {
    id: "vo-06-closing",
    text: "Tarik napas perlahan, dan biarkan jiwamu beristirahat tanpa rasa bersalah. Warna-warna itu tidak hilang selamanya... mereka hanya sedang menunggu tanah di dalam dirimu kembali siap untuk mekar."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "aoerverse033", "audio");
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
              const audioBase64 = part.inlineData.data;
              const pcmBuffer = Buffer.from(audioBase64, "base64");
              resolve(pcmBuffer);
            } else {
              reject(new Error(`Unexpected response structure: ${responseBody.slice(0, 300)}`));
            }
          } catch (e) {
            reject(new Error(`JSON parse error: ${e.message} - body: ${responseBody.slice(0, 300)}`));
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${responseBody.slice(0, 300)}`));
        }
      });
    });

    req.on("error", (e) => {
      reject(e);
    });

    req.write(postData);
    req.end();
  });
}

async function generateWithFallback(text, id) {
  for (const model of models) {
    try {
      console.log(`[${id}] Trying model: ${model}...`);
      const pcmBuffer = await requestTTS(model, text);
      console.log(`[${id}] Success with ${model}! Raw PCM size: ${pcmBuffer.length} bytes`);
      return pcmBuffer;
    } catch (err) {
      console.warn(`[${id}] Failed with ${model}: ${err.message}`);
      await new Promise(r => setTimeout(r, 1500));
    }
  }
  throw new Error(`[${id}] All models failed to generate TTS.`);
}

function getWavDuration(filePath) {
  const buffer = fs.readFileSync(filePath);
  const sampleRate = buffer.readUInt32LE(24);
  const dataSize = buffer.readUInt32LE(40);
  const bitsPerSample = buffer.readUInt16LE(34);
  const numChannels = buffer.readUInt16LE(22);
  const duration = dataSize / (sampleRate * numChannels * (bitsPerSample / 8));
  return duration;
}

async function main() {
  console.log("=== GENERATING VO FOR AOERVERSE EP033: ANHEDONIA ===");
  const manifest = [];

  for (const seg of segments) {
    const outFile = path.join(outputDir, `${seg.id}.wav`);
    console.log(`\nGenerating ${seg.id}...`);
    try {
      const pcmBuffer = await generateWithFallback(seg.text, seg.id);
      const wavHeader = createWavHeader(pcmBuffer.length, 24000, 1, 16);
      const fullWav = Buffer.concat([wavHeader, pcmBuffer]);
      fs.writeFileSync(outFile, fullWav);
      const durationSec = getWavDuration(outFile);
      const durationFrames = Math.ceil(durationSec * 30);
      console.log(`Saved ${outFile} (${durationSec.toFixed(2)}s, ~${durationFrames} frames)`);
      manifest.push({
        id: seg.id,
        file: `${seg.id}.wav`,
        text: seg.text,
        durationSec: Number(durationSec.toFixed(2)),
        durationFrames: durationFrames
      });
    } catch (err) {
      console.error(`Failed ${seg.id}:`, err);
      process.exit(1);
    }
    await new Promise(r => setTimeout(r, 2000));
  }

  const manifestPath = path.join(outputDir, "timing_manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`\nManifest written to: ${manifestPath}`);
  console.log("Total segments generated:", manifest.length);
}

main();
