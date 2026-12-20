const https = require("https");
const fs = require("fs");
const path = require("path");

const API_KEYS = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "")
  .split(",")
  .map((k) => k.trim())
  .filter(Boolean);

if (API_KEYS.length === 0) {
  console.error("ERROR: Set GEMINI_API_KEYS or GEMINI_API_KEY in environment.");
  process.exit(1);
}

const MODEL = "gemini-2.5-flash-preview-tts";
const FPS = 30;
const outputDir = path.join(process.cwd(), "public", "assets", "webtoon-gala", "audio");
fs.mkdirSync(outputDir, { recursive: true });

const batches = [
  {
    id: "gl-s1-ibu",
    speakers: [
      { name: "Ibu", key: "ibu", voice: "Sulafat" },
      { name: "Raka", key: "raka", voice: "Puck" },
    ],
    direction:
      "Perform this warm, emotional Indonesian family homecoming dialogue at the front door. Ibu is overjoyed, gentle, and deeply loving. Raka is warm and slightly apologetic.",
    lines: [
      { speaker: "ibu", text: "Ya ampun, Nak! Akhirnya kamu pulang juga! Ibu kangen banget sama kamu." },
      { speaker: "raka", text: "Halo, Bu. Maaf ya baru sempat pulang sekarang, kerjaan kemarin lagi padat banget." },
      { speaker: "ibu", text: "Nggak apa-apa, Nak. Yang penting kamu pulang dengan selamat. Ayo masuk, Ibu udah masak makanan kesukaanmu." },
    ],
  },
  {
    id: "gl-s2-ayah",
    speakers: [
      { name: "Ayah", key: "ayah", voice: "Orus" },
      { name: "Raka", key: "raka", voice: "Puck" },
    ],
    direction:
      "Perform this quiet, heartfelt Indonesian dinner table conversation between a calm, loving father (Ayah) and his adult son (Raka). Ayah acts strong even though he is aging.",
    lines: [
      { speaker: "ayah", text: "Gimana di perantauan, Nak? Kamu sehat kan? Jangan terlalu dipaksain kerjanya." },
      { speaker: "raka", text: "Sehat kok, Yah. Aman semua. Ayah sendiri gimana, punggungnya masih sering pegal?" },
      { speaker: "ayah", text: "Ah, biasa aja kok, Nak. Ayah masih kuat. Yang penting kamu di sana nggak kekurangan apa-apa." },
    ],
  },
  {
    id: "gl-nar-1",
    speakers: [{ name: "Raka", key: "raka", voice: "Puck" }],
    direction:
      "Perform these three warm, nostalgic, intimate Indonesian inner monologues by Raka returning home after two years away, with clear brief pauses between each line.",
    lines: [
      { speaker: "raka", text: "Setelah hampir dua tahun merantau, akhirnya hari ini gue pulang. Dari luar, rumah ini kelihatan masih sama persis kayak dulu." },
      { speaker: "raka", text: "Pagarnya masih warna yang sama, terasnya masih hangat, bahkan bau masakan Ibu masih tercium dari depan pintu." },
      { speaker: "raka", text: "Tapi begitu duduk di meja makan, baru kerasa. Ternyata waktu nggak pernah benar-benar menunggu kita pulang." },
    ],
  },
  {
    id: "gl-nar-2",
    speakers: [{ name: "Raka", key: "raka", voice: "Puck" }],
    direction:
      "Perform these three deeply emotional, tender, tearful Indonesian inner monologues by Raka realizing his parents have grown old while waiting for him, with clear brief pauses between each line.",
    lines: [
      { speaker: "raka", text: "Rambut Ayah sekarang jauh lebih banyak putihnya. Langkah Ibu juga udah nggak secepat dulu waktu nganterin gue ke gerbang sekolah." },
      { speaker: "raka", text: "Mereka berdua masih selalu bilang nggak apa-apa, masih selalu nanya gue udah makan belum. Padahal mereka sendiri udah makin menua sendirian di rumah ini." },
      { speaker: "raka", text: "Ternyata pulang bukan cuma soal jarak yang jauh. Tapi soal sadar, kalau kesempatan duduk di meja makan yang sama nggak bakal ada selamanya." },
    ],
  },
];

function requestTTS(apiKey, batch) {
  return new Promise((resolve, reject) => {
    const keyToName = Object.fromEntries(batch.speakers.map((s) => [s.key, s.name]));
    const scriptBody = batch.lines.map((l) => `${keyToName[l.speaker]}: ${l.text}`).join("\n");
    const promptText = `${batch.direction}\n\n${scriptBody}`;
    const isSingle = batch.speakers.length === 1;
    const speechConfig = isSingle
      ? { voiceConfig: { prebuiltVoiceConfig: { voiceName: batch.speakers[0].voice } } }
      : {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: batch.speakers.map((s) => ({
              speaker: s.name,
              voiceConfig: { prebuiltVoiceConfig: { voiceName: s.voice } },
            })),
          },
        };
    const postData = JSON.stringify({
      contents: [{ parts: [{ text: promptText }] }],
      generationConfig: { responseModalities: ["AUDIO"], speechConfig },
    });

    const req = https.request(
      {
        hostname: "generativelanguage.googleapis.com",
        port: 443,
        path: `/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(postData),
        },
      },
      (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            try {
              const parsed = JSON.parse(body);
              const part = parsed.candidates?.[0]?.content?.parts?.[0];
              if (part?.inlineData?.data) resolve(Buffer.from(part.inlineData.data, "base64"));
              else reject(new Error(`Unexpected response: ${body.slice(0, 300)}`));
            } catch (e) {
              reject(e);
            }
          } else {
            reject(new Error(`HTTP ${res.statusCode}: ${body.slice(0, 400)}`));
          }
        });
      }
    );
    req.setTimeout(90000, () => req.destroy(new Error("HTTPS timeout 90s")));
    req.on("error", reject);
    req.write(postData);
    req.end();
  });
}

function cleanWavBuffer(rawBuf) {
  let innerBuf = rawBuf;
  if (innerBuf.slice(0, 4).toString("ascii") === "RIFF" && innerBuf.slice(44, 48).toString("ascii") === "RIFF") {
    innerBuf = innerBuf.slice(44);
  }
  let pos = 12, pcmData = null, sampleRate = 24000;
  if (innerBuf.slice(0, 4).toString("ascii") === "RIFF") {
    while (pos < innerBuf.length - 8) {
      const id = innerBuf.slice(pos, pos + 4).toString("ascii");
      const sz = innerBuf.readUInt32LE(pos + 4);
      pos += 8;
      if (id === "fmt ") sampleRate = innerBuf.readUInt32LE(pos + 4);
      else if (id === "data") pcmData = innerBuf.slice(pos, pos + sz);
      pos += sz + (sz % 2);
    }
  }
  if (!pcmData) pcmData = rawBuf;

  let numSamples = Math.floor(pcmData.length / 2);
  const win = Math.floor(sampleRate * 0.02);
  const windows = [];
  for (let i = 0; i + win <= numSamples; i += win) {
    let sumSq = 0;
    for (let j = 0; j < win; j++) {
      const s = pcmData.readInt16LE((i + j) * 2);
      sumSq += s * s;
    }
    windows.push({ off: i * 2, len: win * 2, silent: Math.sqrt(sumSq / win) < 130 });
  }
  let sIdx = 0;
  while (sIdx < windows.length && windows[sIdx].silent) sIdx++;
  sIdx = Math.max(0, sIdx - 2);
  let eIdx = windows.length - 1;
  while (eIdx > sIdx && windows[eIdx].silent) eIdx--;
  eIdx = Math.min(windows.length - 1, eIdx + 3);
  if (eIdx >= sIdx && windows.length > 0) {
    pcmData = pcmData.slice(windows[sIdx].off, windows[eIdx].off + windows[eIdx].len);
  }

  const h = Buffer.alloc(44);
  h.write("RIFF", 0);
  h.writeUInt32LE(36 + pcmData.length, 4);
  h.write("WAVE", 8);
  h.write("fmt ", 12);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(sampleRate, 24);
  h.writeUInt32LE(sampleRate * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write("data", 36);
  h.writeUInt32LE(pcmData.length, 40);
  return Buffer.concat([h, pcmData]);
}

function analyzeWav(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 12, sampleRate = 24000, pcm = null;
  while (pos < buf.length - 8) {
    const id = buf.slice(pos, pos + 4).toString("ascii");
    const sz = buf.readUInt32LE(pos + 4);
    pos += 8;
    if (id === "fmt ") sampleRate = buf.readUInt32LE(pos + 4);
    else if (id === "data") pcm = buf.slice(pos, pos + sz);
    pos += sz + (sz % 2);
  }
  const n = Math.floor(pcm.length / 2);
  const durationSeconds = Number((n / sampleRate).toFixed(3));
  const durationFrames = Math.max(1, Math.ceil(durationSeconds * FPS));
  const spf = Math.floor(sampleRate / FPS);
  const mouthCurve = [];
  for (let f = 0; f < durationFrames; f++) {
    const s0 = f * spf, s1 = Math.min(n, s0 + spf);
    let sq = 0;
    for (let s = s0; s < s1; s++) {
      const v = pcm.readInt16LE(s * 2) / 32768;
      sq += v * v;
    }
    const rms = Math.sqrt(sq / Math.max(1, s1 - s0));
    mouthCurve.push(Number(Math.min(1, Math.max(0, (rms - 0.014) / 0.14)).toFixed(2)));
  }
  const islands = [];
  let inSp = false, st = 0, sil = 0;
  for (let f = 0; f < durationFrames; f++) {
    if (mouthCurve[f] > 0.03) {
      if (!inSp) { inSp = true; st = f; }
      sil = 0;
    } else if (inSp) {
      sil++;
      if (sil >= 6) {
        const en = f - sil + 1;
        if (en - st >= 4) islands.push({ st, en });
        inSp = false; sil = 0;
      }
    }
  }
  if (inSp) islands.push({ st, en: durationFrames });
  return { durationSeconds, durationFrames, mouthCurve, islands };
}

async function main() {
  let keyIdx = 0;
  const out = {};
  for (const b of batches) {
    const outPath = path.join(outputDir, `${b.id}.wav`);
    let generated = false;
    if (fs.existsSync(outPath) && fs.statSync(outPath).size > 2000) {
      console.log(`[SKIP] ${b.id}.wav`);
    } else {
      let ok = false;
      while (keyIdx < API_KEYS.length && !ok) {
        try {
          const raw = await requestTTS(API_KEYS[keyIdx], b);
          fs.writeFileSync(outPath, cleanWavBuffer(raw));
          ok = true;
          generated = true;
          console.log(`[OK] ${b.id}.wav via key #${keyIdx + 1}`);
        } catch (err) {
          const msg = err.message || "";
          console.warn(`[WARN] ${b.id} key #${keyIdx + 1}: ${msg.slice(0, 180)}`);
          if (msg.includes("429") || msg.toLowerCase().includes("per day")) keyIdx++;
          else await new Promise((r) => setTimeout(r, 6000));
        }
      }
      if (!ok) throw new Error(`All API keys exhausted on ${b.id}`);
    }
    const a = analyzeWav(outPath);
    console.log(`  ${b.id}: ${a.durationSeconds}s (${a.durationFrames}f), islands:`, a.islands.map((x) => `${x.st}..${x.en}`).join(", "));
    out[b.id] = { id: b.id, file: `${b.id}.wav`, ...a, lines: b.lines };
    if (generated) await new Promise((r) => setTimeout(r, 9000));
  }
  fs.writeFileSync(path.join(outputDir, "_analysis.json"), JSON.stringify(out, null, 2));
  console.log("DONE! Analysis saved.");
}

main().catch((e) => {
  console.error("FATAL:", e.message);
  process.exit(1);
});
