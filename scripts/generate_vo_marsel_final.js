const https = require("https");
const fs = require("fs");
const path = require("path");

const API_KEYS = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "")
  .split(",")
  .map((k) => k.trim())
  .filter(Boolean);

if (API_KEYS.length === 0) {
  console.error("ERROR: Set GEMINI_API_KEYS or GEMINI_API_KEY");
  process.exit(1);
}

const MODEL = "gemini-2.5-flash-preview-tts";
const FPS = 30;
const outputDir = path.join(process.cwd(), "public", "assets", "unseen-love-extended", "audio");
fs.mkdirSync(outputDir, { recursive: true });

// Only 5 new batches needed! (ext-act3, ext-act4, ext-act6, ext-act7 have zero "Ian" mentions and are reused directly!)
const newBatches = [
  {
    id: "marsel-act1",
    act: 1,
    speakers: [
      { name: "Gracee", key: "gracee", voice: "Sulafat" },
      { name: "Marsel", key: "marsel", voice: "Puck" }
    ],
    direction:
      "Perform this natural, lively Indonesian high school drama conversation between Gracee (cheerful, warm, playful teen girl) and Marsel (shy, gentle, slightly teasing teen boy). Natural everyday tone, not reading a script, with natural conversational pauses.",
    lines: [
      { speaker: "gracee", text: "Marseeeel!" },
      { speaker: "marsel", text: "Apaan sih? Pagi-pagi udah teriak." },
      { speaker: "gracee", text: "Lo udah ngerjain tugas matematika belum?" },
      { speaker: "marsel", text: "Udah. Kenapa?" },
      { speaker: "gracee", text: "Pinjem dong. Gue belum selesai." },
      { speaker: "marsel", text: "Kemarin kan udah gue bilang jangan ditunda." },
      { speaker: "gracee", text: "Ih, pelit banget jadi sahabat." },
      { speaker: "marsel", text: "Nih. Tapi jangan disalin semuanya." },
      { speaker: "gracee", text: "Iya, iya. Makasih, sahabat terbaik!" }
    ]
  },
  {
    id: "marsel-act2",
    act: 2,
    speakers: [
      { name: "Gracee", key: "gracee", voice: "Sulafat" },
      { name: "Marsel", key: "marsel", voice: "Puck" }
    ],
    direction:
      "Perform this natural Indonesian teen drama conversation at a school canteen. Gracee is bright, excited, and charmed talking about a boy named Randy. Marsel is quiet, restrained, trying to sound casual while hiding a faint sting in his chest.",
    lines: [
      { speaker: "gracee", text: "Eh, Marsel. Lo kenal Randy anak IPA dua nggak?" },
      { speaker: "marsel", text: "Kenal. Kenapa?" },
      { speaker: "gracee", text: "Kemarin dia bantuin gue bawain buku ke ruang guru." },
      { speaker: "marsel", text: "Terus?" },
      { speaker: "gracee", text: "Orangnya baik banget ternyata. Gue kira cuek." },
      { speaker: "marsel", text: "Oh, gitu." },
      { speaker: "gracee", text: "Terus tadi dia nyapa gue lagi. Kayaknya asik juga orangnya." },
      { speaker: "marsel", text: "Baguslah kalau punya kenalan baru." },
      { speaker: "gracee", text: "Iya dong." }
    ]
  },
  {
    id: "marsel-act5",
    act: 5,
    speakers: [
      { name: "Gracee", key: "gracee", voice: "Sulafat" },
      { name: "Marsel", key: "marsel", voice: "Puck" }
    ],
    direction:
      "Perform this emotional Indonesian teen drama scene in a rainy afternoon classroom. Gracee is breathless, overjoyed, and glowing because Randy confessed to her. Marsel tries hard to hide his silent heartbreak, pausing gently before forcing a warm supportive smile.",
    lines: [
      { speaker: "gracee", text: "Marsel!" },
      { speaker: "marsel", text: "Kenapa?" },
      { speaker: "gracee", text: "Gue mau cerita sesuatu!" },
      { speaker: "marsel", text: "Apalagi?" },
      { speaker: "gracee", text: "Randy nembak gue." },
      { speaker: "marsel", text: "Oh ya?" },
      { speaker: "gracee", text: "Dan gue terima!" },
      { speaker: "marsel", text: "Serius? Wah... selamat ya, Gracee." },
      { speaker: "gracee", text: "Makasih! Gue seneng banget." },
      { speaker: "marsel", text: "Iya. Gue ikut seneng." },
      { speaker: "gracee", text: "Lo emang sahabat terbaik gue." }
    ]
  },
  {
    id: "marsel-act8-breakup",
    act: 8,
    speakers: [
      { name: "Randy", key: "randy", voice: "Orus" },
      { name: "Gracee", key: "gracee", voice: "Sulafat" }
    ],
    direction:
      "Perform this short, emotional Indonesian breakup scene on a quiet evening street. Randy speaks calmly, coldly, and decisively ending the relationship. Gracee responds softly, shocked and pleading.",
    lines: [
      { speaker: "randy", text: "Maaf, Gracee. Kayaknya kita nggak bisa lanjut lagi. Kita putus aja." },
      { speaker: "gracee", text: "Randy... tunggu!" }
    ]
  },
  {
    id: "marsel-act9",
    act: 9,
    speakers: [
      { name: "Gracee", key: "gracee", voice: "Sulafat" },
      { name: "Marsel", key: "marsel", voice: "Puck" }
    ],
    direction:
      "Perform this mature, grounded Indonesian drama reunion four years later at a city cafe. Gracee is surprised, impressed, and gently nostalgic. Marsel is now calm, warm, mature, completely at peace, polite, and zero bitterness.",
    lines: [
      { speaker: "gracee", text: "Marsel...?" },
      { speaker: "marsel", text: "Hei, Gracee." },
      { speaker: "gracee", text: "Marsel? Ya ampun... ini beneran lo?" },
      { speaker: "marsel", text: "Emang kenapa?" },
      { speaker: "gracee", text: "Lo berubah banget." },
      { speaker: "marsel", text: "Masa sih? Udah lama aja nggak ketemu." },
      { speaker: "gracee", text: "Gimana kabar lo selama ini?" },
      { speaker: "marsel", text: "Baik. Sibuk kerja sama urusan masing-masing aja." },
      { speaker: "gracee", text: "Gue kangen ngobrol kayak dulu." },
      { speaker: "marsel", text: "Iya. Udah lama banget." },
      { speaker: "gracee", text: "Kapan-kapan jalan bareng lagi yuk." },
      { speaker: "marsel", text: "Boleh. Nanti kalau ada waktu. Gue duluan ya." },
      { speaker: "gracee", text: "Iya, hati-hati." }
    ]
  }
];

// Reused existing Marsel solo WAVs (zero "Ian" mentions!)
const reusedBatches = [
  {
    id: "ext-act3",
    act: 3,
    lines: [{ speaker: "marsel", text: "Oh... ternyata sekarang udah ada yang nemenin." }]
  },
  {
    id: "ext-act4",
    act: 4,
    lines: [
      { speaker: "marsel", text: "Dulu juga biasanya cerita sama gue..." },
      { speaker: "marsel", text: "Sekarang udah beda, ya." }
    ]
  },
  {
    id: "ext-act6",
    act: 6,
    lines: [
      { speaker: "marsel", text: "Gue sebenarnya kurang apa?" },
      { speaker: "marsel", text: "Atau memang dari awal... gue cuma sahabat?" }
    ]
  },
  {
    id: "ext-act7",
    act: 7,
    lines: [
      { speaker: "marsel", text: "Gue nggak bisa terus kayak gini." },
      { speaker: "marsel", text: "Makasih buat semuanya." },
      { speaker: "marsel", text: "Sekarang waktunya gue mikirin diri sendiri." }
    ]
  }
];

function requestTTS(apiKey, batch) {
  return new Promise((resolve, reject) => {
    const keyToName = Object.fromEntries(batch.speakers.map((s) => [s.key, s.name]));
    const scriptBody = batch.lines.map((l) => `${keyToName[l.speaker]}: ${l.text}`).join("\n");
    const promptText = `${batch.direction}\n\n${scriptBody}`;
    const postData = JSON.stringify({
      contents: [{ parts: [{ text: promptText }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: batch.speakers.map((s) => ({
              speaker: s.name,
              voiceConfig: { prebuiltVoiceConfig: { voiceName: s.voice } }
            }))
          }
        }
      }
    });

    const req = https.request(
      {
        hostname: "generativelanguage.googleapis.com",
        port: 443,
        path: `/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(postData)
        }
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
            reject(new Error(`HTTP ${res.statusCode}: ${body.slice(0, 500)}`));
          }
        });
      }
    );
    req.setTimeout(60000, () => req.destroy(new Error("HTTPS timeout 60s")));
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
    numSamples = Math.floor(pcmData.length / 2);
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

function analyzeWav(filePath, lines) {
  const buf = fs.readFileSync(filePath);
  let pos = 12, sampleRate = 24000, pcmData = null;
  while (pos < buf.length - 8) {
    const id = buf.slice(pos, pos + 4).toString("ascii");
    const sz = buf.readUInt32LE(pos + 4);
    pos += 8;
    if (id === "fmt ") sampleRate = buf.readUInt32LE(pos + 4);
    else if (id === "data") pcmData = buf.slice(pos, pos + sz);
    pos += sz + (sz % 2);
  }
  const numSamples = Math.floor(pcmData.length / 2);
  const durationSeconds = Number((numSamples / sampleRate).toFixed(3));
  const durationFrames = Math.max(1, Math.ceil(durationSeconds * FPS));
  const spf = Math.floor(sampleRate / FPS);
  const mouthCurve = [];
  for (let f = 0; f < durationFrames; f++) {
    const s0 = f * spf, s1 = Math.min(numSamples, s0 + spf);
    if (s0 >= s1) { mouthCurve.push(0); continue; }
    let sumSq = 0;
    for (let s = s0; s < s1; s++) {
      const v = pcmData.readInt16LE(s * 2) / 32768;
      sumSq += v * v;
    }
    const rms = Math.sqrt(sumSq / (s1 - s0));
    mouthCurve.push(Number(Math.min(1, Math.max(0, (rms - 0.014) / 0.14)).toFixed(2)));
  }

  // Silence-snapped proportional line timing for tight lip-sync + subtitle sync!
  const weights = lines.map((l) => Math.max(6, l.text.length + 4));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const timedLines = [];
  let cursor = 0;
  for (let i = 0; i < lines.length; i++) {
    const idealEnd =
      i === lines.length - 1
        ? durationFrames
        : Math.round(cursor + (weights[i] / totalWeight) * durationFrames);
    let bestEnd = idealEnd;
    if (i < lines.length - 1) {
      let minE = 2;
      for (let f = Math.max(cursor + 8, idealEnd - 12); f <= Math.min(durationFrames - 8, idealEnd + 12); f++) {
        if (mouthCurve[f] < minE) {
          minE = mouthCurve[f];
          bestEnd = f;
        }
      }
    }
    timedLines.push({ speaker: lines[i].speaker, text: lines[i].text, relStart: cursor, relEnd: bestEnd });
    cursor = bestEnd;
  }
  return { durationSeconds, durationFrames, mouthCurve, timedLines };
}

async function main() {
  let keyIdx = 0;
  const allEntries = {};

  for (const b of newBatches) {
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
          console.warn(`[WARN] ${b.id} key #${keyIdx + 1}: ${msg.slice(0, 220)}`);
          if (msg.includes("429") || msg.toLowerCase().includes("per day")) {
            keyIdx++;
          } else {
            await new Promise((r) => setTimeout(r, 8000));
          }
        }
      }
      if (!ok) throw new Error(`All API keys exhausted on ${b.id}`);
    }
    const analysis = analyzeWav(outPath, b.lines);
    allEntries[b.id] = { id: b.id, act: b.act, file: `${b.id}.wav`, ...analysis };
    if (generated) await new Promise((r) => setTimeout(r, 21000));
  }

  for (const r of reusedBatches) {
    const wavPath = path.join(outputDir, `${r.id}.wav`);
    const analysis = analyzeWav(wavPath, r.lines);
    allEntries[r.id] = { id: r.id, act: r.act, file: `${r.id}.wav`, ...analysis };
    console.log(`[REUSE] ${r.id}.wav -> ${analysis.durationSeconds}s`);
  }

  const tsOut = path.join(process.cwd(), "src", "shared", "marselFinalTiming.ts");
  fs.writeFileSync(
    tsOut,
    `// Auto-generated by scripts/generate_vo_marsel_final.js
export interface MarselDialogLine {
  speaker: "marsel" | "gracee" | "randy";
  text: string;
  relStart: number;
  relEnd: number;
}

export interface MarselAudioBatch {
  id: string;
  act: number;
  file: string;
  durationSeconds: number;
  durationFrames: number;
  mouthCurve: number[];
  lines: MarselDialogLine[];
}

export const MARSEL_FINAL_BATCHES: Record<string, MarselAudioBatch> = ${JSON.stringify(allEntries, null, 2)};
`
  );
  console.log(`\nDONE! Exported ${Object.keys(allEntries).length} batches to src/shared/marselFinalTiming.ts`);
}

main().catch((err) => {
  console.error("FATAL:", err.message);
  process.exit(1);
});
