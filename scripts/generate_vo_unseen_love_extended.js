const https = require("https");
const fs = require("fs");
const path = require("path");

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("ERROR: GEMINI_API_KEY environment variable is required.");
  process.exit(1);
}

const MODEL = "gemini-2.5-flash-preview-tts";
const FPS = 30;

const batches = [
  {
    id: "ext-act1",
    act: 1,
    multiSpeaker: true,
    direction:
      "Perform this natural, lively Indonesian high school drama conversation between Gracee (cheerful, warm, playful teen girl) and Ian (shy, gentle, slightly teasing teen boy). Natural everyday tone, not reading a script, with natural conversational pauses.",
    lines: [
      { speaker: "gracee", text: "Iaaaan!" },
      { speaker: "ian", text: "Apaan sih? Pagi-pagi udah teriak." },
      { speaker: "gracee", text: "Lo udah ngerjain tugas matematika belum?" },
      { speaker: "ian", text: "Udah. Kenapa?" },
      { speaker: "gracee", text: "Pinjem dong. Gue belum selesai." },
      { speaker: "ian", text: "Kemarin kan udah gue bilang jangan ditunda." },
      { speaker: "gracee", text: "Ih, pelit banget jadi sahabat." },
      { speaker: "ian", text: "Nih. Tapi jangan disalin semuanya." },
      { speaker: "gracee", text: "Iya, iya. Makasih, sahabat terbaik!" }
    ]
  },
  {
    id: "ext-act2",
    act: 2,
    multiSpeaker: true,
    direction:
      "Perform this natural Indonesian teen drama conversation at a school canteen. Gracee is bright, excited, and charmed talking about a boy named Randy. Ian is quiet, restrained, trying to sound casual while hiding a faint sting in his chest.",
    lines: [
      { speaker: "gracee", text: "Eh, Ian. Lo kenal Randy anak IPA dua nggak?" },
      { speaker: "ian", text: "Kenal. Kenapa?" },
      { speaker: "gracee", text: "Kemarin dia bantuin gue bawain buku ke ruang guru." },
      { speaker: "ian", text: "Terus?" },
      { speaker: "gracee", text: "Orangnya baik banget ternyata. Gue kira cuek." },
      { speaker: "ian", text: "Oh, gitu." },
      { speaker: "gracee", text: "Terus tadi dia nyapa gue lagi. Kayaknya asik juga orangnya." },
      { speaker: "ian", text: "Baguslah kalau punya kenalan baru." },
      { speaker: "gracee", text: "Iya dong." }
    ]
  },
  {
    id: "ext-act3",
    act: 3,
    multiSpeaker: false,
    voice: "Puck",
    direction:
      "Speak softly as a quiet, slightly heartbroken Indonesian teenage boy alone in his dark bedroom at night, exhaling softly with a wistful pause after Oh",
    lines: [
      { speaker: "ian", text: "Oh... ternyata sekarang udah ada yang nemenin." }
    ]
  },
  {
    id: "ext-act4",
    act: 4,
    multiSpeaker: false,
    voice: "Puck",
    direction:
      "Speak very softly and quietly as a lonely Indonesian teenage boy late at night, pausing sadly between the two sentences",
    lines: [
      { speaker: "ian", text: "Dulu juga biasanya cerita sama gue..." },
      { speaker: "ian", text: "Sekarang udah beda, ya." }
    ]
  },
  {
    id: "ext-act5",
    act: 5,
    multiSpeaker: true,
    direction:
      "Perform this emotional Indonesian teen drama scene in a rainy afternoon classroom. Gracee is breathless, overjoyed, and glowing because Randy confessed to her. Ian tries hard to hide his silent heartbreak, pausing gently before forcing a warm supportive smile.",
    lines: [
      { speaker: "gracee", text: "Ian!" },
      { speaker: "ian", text: "Kenapa?" },
      { speaker: "gracee", text: "Gue mau cerita sesuatu!" },
      { speaker: "ian", text: "Apalagi?" },
      { speaker: "gracee", text: "Randy nembak gue." },
      { speaker: "ian", text: "Oh ya?" },
      { speaker: "gracee", text: "Dan gue terima!" },
      { speaker: "ian", text: "Serius? Wah... selamat ya, Gracee." },
      { speaker: "gracee", text: "Makasih! Gue seneng banget." },
      { speaker: "ian", text: "Iya. Gue ikut seneng." },
      { speaker: "gracee", text: "Lo emang sahabat terbaik gue." }
    ]
  },
  {
    id: "ext-act6",
    act: 6,
    multiSpeaker: false,
    voice: "Puck",
    direction:
      "Speak softly and vulnerably as a tired Indonesian teenage boy staring at himself in the bedroom mirror at night, pausing thoughtfully between the two questions",
    lines: [
      { speaker: "ian", text: "Gue sebenarnya kurang apa?" },
      { speaker: "ian", text: "Atau memang dari awal... gue cuma sahabat?" }
    ]
  },
  {
    id: "ext-act7",
    act: 7,
    multiSpeaker: false,
    voice: "Puck",
    direction:
      "Speak as a quiet, determined Indonesian teenage boy at midnight, moving from quiet honesty to a gentle grateful smile and then calm resolve, pausing clearly between sentences",
    lines: [
      { speaker: "ian", text: "Gue nggak bisa terus kayak gini." },
      { speaker: "ian", text: "Makasih buat semuanya." },
      { speaker: "ian", text: "Sekarang waktunya gue mikirin diri sendiri." }
    ]
  },
  {
    id: "ext-act9",
    act: 9,
    multiSpeaker: true,
    direction:
      "Perform this mature, grounded Indonesian drama reunion four years later at a city cafe. Gracee is surprised, impressed, and gently nostalgic. Ian is now calm, warm, mature, completely at peace, polite, and zero bitterness.",
    lines: [
      { speaker: "gracee", text: "Ian...?" },
      { speaker: "ian", text: "Hei, Gracee." },
      { speaker: "gracee", text: "Ian? Ya ampun... ini beneran lo?" },
      { speaker: "ian", text: "Emang kenapa?" },
      { speaker: "gracee", text: "Lo berubah banget." },
      { speaker: "ian", text: "Masa sih? Udah lama aja nggak ketemu." },
      { speaker: "gracee", text: "Gimana kabar lo selama ini?" },
      { speaker: "ian", text: "Baik. Sibuk kerja sama urusan masing-masing aja." },
      { speaker: "gracee", text: "Gue kangen ngobrol kayak dulu." },
      { speaker: "ian", text: "Iya. Udah lama banget." },
      { speaker: "gracee", text: "Kapan-kapan jalan bareng lagi yuk." },
      { speaker: "ian", text: "Boleh. Nanti kalau ada waktu." },
      { speaker: "ian", text: "Gue duluan ya. Senang ketemu lo lagi." },
      { speaker: "gracee", text: "Iya, hati-hati." }
    ]
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "unseen-love-extended", "audio");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function requestTTS(batch) {
  return new Promise((resolve, reject) => {
    let promptText;
    let speechConfig;

    if (batch.multiSpeaker) {
      const scriptBody = batch.lines
        .map((l) => `${l.speaker === "gracee" ? "Gracee" : "Ian"}: ${l.text}`)
        .join("\n");
      promptText = `${batch.direction}\n\n${scriptBody}`;
      speechConfig = {
        multiSpeakerVoiceConfig: {
          speakerVoiceConfigs: [
            { speaker: "Gracee", voiceConfig: { prebuiltVoiceConfig: { voiceName: "Sulafat" } } },
            { speaker: "Ian", voiceConfig: { prebuiltVoiceConfig: { voiceName: "Puck" } } }
          ]
        }
      };
    } else {
      const joined = batch.lines.map((l) => l.text).join(" ... ");
      promptText = `${batch.direction}:\n"${joined}"`;
      speechConfig = {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: batch.voice || "Puck" }
        }
      };
    }

    const postData = JSON.stringify({
      contents: [{ parts: [{ text: promptText }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig
      }
    });

    const options = {
      hostname: "generativelanguage.googleapis.com",
      port: 443,
      path: `/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(postData)
      }
    };

    const req = https.request(options, (res) => {
      let body = "";
      res.on("data", (chunk) => {
        body += chunk;
      });
      res.on("end", () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            const parsed = JSON.parse(body);
            const cand = parsed.candidates && parsed.candidates[0];
            const part = cand && cand.content && cand.content.parts && cand.content.parts[0];
            if (part && part.inlineData && part.inlineData.data) {
              resolve(Buffer.from(part.inlineData.data, "base64"));
            } else {
              reject(new Error(`Unexpected response: ${body.slice(0, 400)}`));
            }
          } catch (e) {
            reject(new Error(`JSON parse error: ${e.message}`));
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${body.slice(0, 700)}`));
        }
      });
    });

    req.setTimeout(60000, () => {
      req.destroy(new Error("HTTPS request timed out after 60s"));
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

  if (innerBuf.slice(0, 4).toString("ascii") === "RIFF") {
    while (pos < innerBuf.length - 8) {
      const chunkId = innerBuf.slice(pos, pos + 4).toString("ascii");
      const chunkSize = innerBuf.readUInt32LE(pos + 4);
      pos += 8;
      if (chunkId === "fmt ") {
        numChannels = innerBuf.readUInt16LE(pos + 2);
        sampleRate = innerBuf.readUInt32LE(pos + 4);
        bitsPerSample = innerBuf.readUInt16LE(pos + 14);
      } else if (chunkId === "data") {
        pcmData = innerBuf.slice(pos, pos + chunkSize);
      }
      pos += chunkSize + (chunkSize % 2);
    }
  }

  if (!pcmData) pcmData = rawBuf;

  let numSamples = Math.floor(pcmData.length / 2);
  const winSamples = Math.floor(sampleRate * 0.02);
  const windows = [];
  for (let i = 0; i + winSamples <= numSamples; i += winSamples) {
    let sumSq = 0;
    for (let j = 0; j < winSamples; j++) {
      const s = pcmData.readInt16LE((i + j) * 2);
      sumSq += s * s;
    }
    const rms = Math.sqrt(sumSq / winSamples);
    windows.push({ offset: i * 2, byteLen: winSamples * 2, isSilent: rms < 130 });
  }

  // Only trim outer dead silence, preserve all internal natural pauses!
  let startIdx = 0;
  while (startIdx < windows.length && windows[startIdx].isSilent) startIdx++;
  startIdx = Math.max(0, startIdx - 2);
  let endIdx = windows.length - 1;
  while (endIdx > startIdx && windows[endIdx].isSilent) endIdx--;
  endIdx = Math.min(windows.length - 1, endIdx + 3);

  if (endIdx >= startIdx && windows.length > 0) {
    pcmData = pcmData.slice(windows[startIdx].offset, windows[endIdx].offset + windows[endIdx].byteLen);
    numSamples = Math.floor(pcmData.length / 2);
  }

  const fadeIn = Math.min(numSamples, Math.floor(sampleRate * 0.012));
  const fadeOut = Math.min(numSamples, Math.floor(sampleRate * 0.03));
  for (let i = 0; i < fadeIn; i++) {
    pcmData.writeInt16LE(Math.round(pcmData.readInt16LE(i * 2) * (i / fadeIn)), i * 2);
  }
  for (let i = 0; i < fadeOut; i++) {
    const idx = (numSamples - fadeOut + i) * 2;
    pcmData.writeInt16LE(Math.round(pcmData.readInt16LE(idx) * (1 - i / fadeOut)), idx);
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

  return Buffer.concat([header, pcmData]);
}

function analyzeWav(filePath, lines) {
  const buf = fs.readFileSync(filePath);
  let pos = 12;
  let sampleRate = 24000;
  let pcmData = null;
  while (pos < buf.length - 8) {
    const chunkId = buf.slice(pos, pos + 4).toString("ascii");
    const chunkSize = buf.readUInt32LE(pos + 4);
    pos += 8;
    if (chunkId === "fmt ") sampleRate = buf.readUInt32LE(pos + 4);
    else if (chunkId === "data") pcmData = buf.slice(pos, pos + chunkSize);
    pos += chunkSize + (chunkSize % 2);
  }

  const numSamples = Math.floor(pcmData.length / 2);
  const durationSeconds = Number((numSamples / sampleRate).toFixed(3));
  const durationFrames = Math.max(1, Math.ceil(durationSeconds * FPS));
  const samplesPerFrame = Math.floor(sampleRate / FPS);
  const mouthCurve = [];
  for (let f = 0; f < durationFrames; f++) {
    const s0 = f * samplesPerFrame;
    const s1 = Math.min(numSamples, s0 + samplesPerFrame);
    if (s0 >= s1) {
      mouthCurve.push(0);
      continue;
    }
    let sumSq = 0;
    for (let s = s0; s < s1; s++) {
      const v = pcmData.readInt16LE(s * 2) / 32768;
      sumSq += v * v;
    }
    const rms = Math.sqrt(sumSq / (s1 - s0));
    const norm = Math.min(1, Math.max(0, (rms - 0.014) / 0.14));
    mouthCurve.push(Number(norm.toFixed(2)));
  }

  // Distribute line cue windows across active speech frames proportionally by character weight + silence snapping
  const weights = lines.map((l) => Math.max(6, l.text.length + 4));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const timedLines = [];
  let cursor = 0;
  for (let i = 0; i < lines.length; i++) {
    const idealEnd =
      i === lines.length - 1
        ? durationFrames
        : Math.round(cursor + (weights[i] / totalWeight) * durationFrames);
    // Snap boundary to nearest low-energy frame within +/- 10 frames for crisp speaker handoff
    let bestEnd = idealEnd;
    if (i < lines.length - 1) {
      let minEnergy = 2;
      for (let f = Math.max(cursor + 8, idealEnd - 10); f <= Math.min(durationFrames - 8, idealEnd + 10); f++) {
        if (mouthCurve[f] < minEnergy) {
          minEnergy = mouthCurve[f];
          bestEnd = f;
        }
      }
    }
    timedLines.push({
      speaker: lines[i].speaker,
      text: lines[i].text,
      relStart: cursor,
      relEnd: bestEnd
    });
    cursor = bestEnd;
  }

  return { durationSeconds, durationFrames, mouthCurve, timedLines };
}

async function main() {
  const results = [];
  for (let i = 0; i < batches.length; i++) {
    const b = batches[i];
    const outPath = path.join(outputDir, `${b.id}.wav`);
    let generated = false;
    if (fs.existsSync(outPath) && fs.statSync(outPath).size > 2000) {
      console.log(`[SKIP] ${b.id}.wav already exists`);
    } else {
      let ok = false;
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const raw = await requestTTS(b);
          const wav = cleanWavBuffer(raw);
          fs.writeFileSync(outPath, wav);
          ok = true;
          generated = true;
          break;
        } catch (err) {
          console.warn(`[WARN] ${b.id} attempt ${attempt}: ${err.message}`);
          if ((err.message || "").toLowerCase().includes("per day")) {
            throw err;
          }
          await new Promise((r) => setTimeout(r, 25000));
        }
      }
      if (!ok) throw new Error(`Failed to generate ${b.id}`);
    }

    const analysis = analyzeWav(outPath, b.lines);
    console.log(`[OK] ${b.id}.wav -> ${analysis.durationSeconds}s (${analysis.durationFrames}f, ${b.lines.length} lines)`);
    results.push({
      id: b.id,
      act: b.act,
      file: `${b.id}.wav`,
      durationSeconds: analysis.durationSeconds,
      durationFrames: analysis.durationFrames,
      mouthCurve: analysis.mouthCurve,
      lines: analysis.timedLines
    });

    if (generated && i < batches.length - 1) {
      await new Promise((r) => setTimeout(r, 22000));
    }
  }

  const tsOutPath = path.join(process.cwd(), "src", "shared", "unseenLoveExtendedTiming.ts");
  const tsContent = `// Auto-generated by scripts/generate_vo_unseen_love_extended.js
export interface ExtendedDialogLine {
  speaker: "ian" | "gracee";
  text: string;
  relStart: number;
  relEnd: number;
}

export interface ExtendedAudioBatch {
  id: string;
  act: number;
  file: string;
  durationSeconds: number;
  durationFrames: number;
  mouthCurve: number[];
  lines: ExtendedDialogLine[];
}

export const EXTENDED_BATCHES: Record<string, ExtendedAudioBatch> = ${JSON.stringify(
    Object.fromEntries(results.map((r) => [r.id, r])),
    null,
    2
  )};
`;
  fs.writeFileSync(tsOutPath, tsContent);
  console.log(`\nDONE! Exported ${results.length} batches to src/shared/unseenLoveExtendedTiming.ts`);
}

main().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
