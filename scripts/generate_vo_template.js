const https = require("https");
const fs = require("fs");
const path = require("path");

/**
 * AOERVERSE Standard Gemini TTS Generator
 * Model: gemini-3.8-flash-lite-tts
 * Voice: Charon (Indonesian, warm, intimate, reflective)
 */

const apiKey = process.env.GEMINI_API_KEY || "AQ.Ab8RN6KSfwG79mDIuJunoeAQ615DOPsK7xxaIxRxWl-a0OyBUw";

const models = [
  "gemini-3.8-flash-lite-tts",
  "gemini-3.1-flash-tts-preview",
  "gemini-3.8-flash-tts",
  "gemini-2.5-pro-preview-tts"
];

function pcmToWav(pcmBuffer, sampleRate = 24000, numChannels = 1, bitsPerSample = 16) {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = pcmBuffer.length;
  const headerSize = 44;
  const buffer = Buffer.alloc(headerSize + dataSize);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  pcmBuffer.copy(buffer, 44);
  return buffer;
}

function callTTS(model, text, voiceName = "Charon") {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      input: { text },
      voice: {
        languageCode: "id-ID",
        name: voiceName,
      },
      audioConfig: {
        audioEncoding: "LINEAR16",
        sampleRateHertz: 24000,
        speakingRate: 1.0,
      },
    });

    const options = {
      hostname: "generativelanguage.googleapis.com",
      path: `/v1beta/models/${model}:predictTextSynthesize?key=${apiKey}`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(payload),
      },
    };

    const req = https.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => { data += chunk; });
      res.on("end", () => {
        if (res.statusCode !== 200) {
          return reject(new Error(`API Error [${res.statusCode}]: ${data}`));
        }
        try {
          const json = JSON.parse(data);
          if (json.audioContent) {
            resolve(Buffer.from(json.audioContent, "base64"));
          } else {
            reject(new Error(`No audioContent in response: ${data}`));
          }
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

async function synthesizeText(text, voiceName = "Charon") {
  for (const model of models) {
    try {
      console.log(`Trying ${model}...`);
      const pcm = await callTTS(model, text, voiceName);
      return pcmToWav(pcm, 24000);
    } catch (err) {
      console.warn(`Model ${model} failed: ${err.message}`);
    }
  }
  throw new Error("All TTS models failed.");
}

module.exports = { synthesizeText, pcmToWav };
