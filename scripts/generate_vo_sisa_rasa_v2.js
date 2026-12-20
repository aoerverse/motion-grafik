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
const outputDir = path.join(process.cwd(), "public", "assets", "webtoon-sisa-rasa", "audio-v2");
fs.mkdirSync(outputDir, { recursive: true });

// 4 compact batches -> 21 rich dialogue + narration lines!
const batches = [
  {
    id: "v2-s1-dialog",
    speakers: [
      { name: "Nara", key: "nara", voice: "Sulafat" },
      { name: "Raka", key: "raka", voice: "Puck" },
    ],
    direction:
      "Perform this warm, natural Indonesian teen conversation showing how close they used to be. Nara is cheerful and caring. Raka teases gently and smiles warmly.",
    lines: [
      { speaker: "nara", text: "Ka, nanti kalau udah sampai rumah langsung kabarin ya! Jangan lupa cerita hari ini ngapain aja!" },
      { speaker: "raka", text: "Iya, bawel. Setiap hari juga pasti aku kabarin kok." },
      { speaker: "nara", text: "Haha, abisnya lo tuh paling asik diajak cerita." },
    ],
  },
  {
    id: "v2-s2-bagas",
    speakers: [
      { name: "Bagas", key: "bagas", voice: "Orus" },
      { name: "Raka", key: "raka", voice: "Puck" },
    ],
    direction:
      "Perform this natural Indonesian afternoon conversation between two male friends. Bagas asks casually and concerned. Raka tries to sound casual and polite while hiding his sadness.",
    lines: [
      { speaker: "bagas", text: "Eh Ka, kok akhir-akhir ini lo jarang pulang bareng Nara lagi? Kalian berantem?" },
      { speaker: "raka", text: "Nggak kok, Gas. Beneran nggak ada apa-apa." },
      { speaker: "bagas", text: "Masa sih? Biasanya kan ke mana-mana selalu berdua." },
      { speaker: "raka", text: "Lagi sama-sama sibuk aja kali. Wajar kan orang punya dunianya sendiri?" },
    ],
  },
  {
    id: "v2-nar-1",
    speakers: [{ name: "Raka", key: "raka", voice: "Puck" }],
    direction:
      "Perform this intimate, reflective, relatable Indonesian inner monologue by Raka. Soft, calm, conversational storytelling tone, NOT robotic, with clear brief pauses between each line.",
    lines: [
      { speaker: "raka", text: "Kalau ditanya kapan terakhir kali gue ngerasa beneran ditunggu, jawabannya waktu semuanya masih sesederhana ini." },
      { speaker: "raka", text: "Waktu itu, nama dia bahkan selalu ada di paling atas. Disematkan, biar nggak pernah tenggelam." },
      { speaker: "raka", text: "Anehnya, kita nggak pernah berantem besar. Nggak ada yang salah, nggak ada yang marah." },
      { speaker: "raka", text: "Cuma pesan yang dulu dibalas semenit, pelan-pelan jadi dua jam, lalu besoknya, lalu cuma dibalas oh iya." },
    ],
  },
  {
    id: "v2-nar-2",
    speakers: [{ name: "Raka", key: "raka", voice: "Puck" }],
    direction:
      "Perform this deeply emotional, quiet, heartbroken Indonesian inner monologue by Raka late at night in the rain. Vulnerable, slow, intimate, with clear brief pauses between lines.",
    lines: [
      { speaker: "raka", text: "Gue bilang ke semua orang nggak apa-apa. Padahal tiap malam, gue masih aja buka ruang obrolan yang sama." },
      { speaker: "raka", text: "Pesan terakhir gue masih centang dua abu-abu dari empat jam yang lalu. Tapi barusan, dia baru aja bikin story, ketawa lepas bareng orang-orang barunya." },
      { speaker: "raka", text: "Dari situ gue sadar. Dia nggak sesibuk itu. Gue aja yang udah nggak sepenting dulu." },
      { speaker: "raka", text: "Tadi gue sempat ngetik panjang banget. Tapi akhirnya gue hapus lagi. Buat apa maksa orang bertahan, kalau dia sendiri udah nyaman tanpa kita?" },
      { speaker: "raka", text: "Pelan-pelan, gue lepas sematan chat-nya. Ternyata kehilangan paling sepi itu bukan pas seseorang pergi sambil marah, tapi pas orangnya masih ada, cuma udah bukan buat kita lagi." },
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
