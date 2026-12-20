const fs = require("node:fs/promises");
const { chapters } = require("../src/compositions/waktuYangSalahStory.ts");

async function requestTake(key, lines, direction, useNewTts) {
  const voices = [["Damar", "Puck"], ["Alena", "Sulafat"], ["Bagas", "Orus"], ["Sinta", "Aoede"]];
  const speaking = voices.filter(([name]) => lines.some(([speaker]) => name === speaker));
  const speechConfig = speaking.length === 1
    ? { voiceConfig: { prebuiltVoiceConfig: { voiceName: speaking[0][1] } } }
    : { multiSpeakerVoiceConfig: {
      speakerVoiceConfigs: speaking.map(([speaker, voiceName]) => ({
        speaker, voiceConfig: { prebuiltVoiceConfig: { voiceName } },
      })),
    } };
  const prompt = [
    direction,
    "Perform only the exact Indonesian dialogue. Never read the names or add narration, music, effects, or room noise.",
    "Leave a brief natural pause of about half a second between scripted lines. Give emotional turns a longer beat.",
    ...lines.map(([speaker, line]) => speaking.length === 1 ? line : `${speaker}: ${line}`),
  ].join("\n");
  const requestBody = useNewTts ? {
    model: "gemini-3.8-flash-tts",
    input: [{
      type: "user_input",
      content: lines.map(([speaker, text]) => ({
        type: "text", text,
        annotations: [{ type: "speech_metadata", ...(speaking.length > 1 ? { speaker } : {}),
          style: `Natural colloquial Indonesian; warm, intimate, unhurried. ${direction}` }],
      })),
    }],
    response_format: { type: "audio", mime_type: "audio/l16", sample_rate: 24000 },
    generation_config: {
      speech_config: speaking.length > 1
        ? { speakers: speaking.map(([speaker, voice]) => ({ speaker, voice })) }
        : [{ voice: speaking[0][1] }],
    },
    store: false,
  } : {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { responseModalities: ["AUDIO"], speechConfig },
  };
  const endpoint = useNewTts ? "interactions" : "models/gemini-2.5-flash-preview-tts:generateContent";
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/${endpoint}`, {
    method: "POST",
    headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
    body: JSON.stringify(requestBody),
    signal: AbortSignal.timeout(90000),
  });
  const data = await response.json();
  if (!response.ok) {
    const details = data.error?.details ?? [];
    const quotas = details.flatMap((detail) => detail.violations ?? [])
      .map(({ quotaId, quotaMetric }) => quotaId ?? quotaMetric)
      .filter((value) => typeof value === "string" && /^[a-z0-9_./-]{1,140}$/i.test(value));
    const retryDelay = details.find((detail) => /^\d+(?:\.\d+)?s$/.test(detail.retryDelay ?? ""))?.retryDelay;
    const error = new Error(`Gemini HTTP ${response.status} (${data.error?.status ?? "unknown"})${quotas.length ? ` — ${quotas.join(", ")}` : ""}`);
    error.status = response.status;
    error.dailyQuota = quotas.some((quota) => /perday|daily/i.test(quota));
    error.retryMs = retryDelay ? Math.ceil(Number.parseFloat(retryDelay) * 1000) : undefined;
    throw error;
  }
  const audio = useNewTts ? data.output_audio
    ?? data.steps?.flatMap((step) => step.content ?? []).find((part) => part.type === "audio" && part.data)
    ?? data.outputs?.find((part) => part.type === "audio" && part.data)
    : data.candidates?.[0]?.content?.parts?.find((part) => part.inlineData?.data)?.inlineData;
  if (!audio) throw new Error("Gemini returned no audio.");
  const mime = audio.mimeType ?? audio.mime_type ?? "audio/l16";
  if (!/^audio\/(L16|pcm|wav)(;|$)/i.test(mime)) throw new Error("Unexpected Gemini audio format.");
  const pcm = Buffer.from(audio.data, "base64");
  if (pcm.toString("ascii", 0, 4) === "RIFF") return { wav: pcm };
  const sampleRate = Number(mime.match(/rate=(\d+)/)?.[1] ?? audio.sample_rate ?? 24000);
  return { pcm, sampleRate };
}

function makeWav(pcm, sampleRate) {
  const wav = Buffer.alloc(44);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + pcm.length, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(sampleRate, 24);
  wav.writeUInt32LE(sampleRate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([wav, pcm]);
}

function timing(wav, lines, file) {
  const fps = 30;
  const sampleRate = wav.readUInt32LE(24);
  const duration = Math.ceil((wav.length - 44) / 2 / sampleRate * fps);
  const energy = Array.from({ length: duration }, (_, frame) => {
    const first = Math.floor(frame * sampleRate / fps);
    const end = Math.min((wav.length - 44) / 2, Math.floor((frame + 1) * sampleRate / fps));
    let sum = 0;
    for (let i = first; i < end; i++) sum += (wav.readInt16LE(44 + i * 2) / 32768) ** 2;
    return Math.sqrt(sum / Math.max(1, end - first));
  });
  const voiced = energy.map((rms, frame) => rms > 0.010 ? frame : -1).filter((frame) => frame >= 0);
  if (!voiced.length) throw new Error(`Silent Gemini take: ${file}`);
  const first = Math.max(0, voiced[0] - 2);
  const last = Math.min(duration, voiced[voiced.length - 1] + 4);
  const candidates = [first];
  for (let frame = first + 2; frame < last - 2;) {
    if (energy[frame] > 0.010) { frame++; continue; }
    const start = frame;
    while (frame < last - 2 && energy[frame] <= 0.010) frame++;
    if (frame - start >= 3) candidates.push(Math.round((start + frame) / 2));
  }
  candidates.push(last);
  const weights = lines.map(([, text]) => 0.58 + text.replace(/[^a-z]/gi, "").length * 0.043);
  const totalWeight = weights.reduce((sum, value) => sum + value, 0);
  const scores = Array.from({ length: lines.length + 1 }, () => candidates.map(() => Infinity));
  const paths = Array.from({ length: lines.length + 1 }, () => candidates.map(() => -1));
  scores[0][0] = 0;
  for (let line = 1; line <= lines.length; line++) {
    const expected = weights[line - 1] * (last - first) / totalWeight;
    for (let end = 1; end < candidates.length; end++) {
      for (let start = 0; start < end; start++) {
        const span = candidates[end] - candidates[start];
        if (span < 8) continue;
        const error = Math.log(span / expected) ** 2 + scores[line - 1][start];
        if (error < scores[line][end]) {
          scores[line][end] = error;
          paths[line][end] = start;
        }
      }
    }
  }
  let boundary = candidates.length - 1;
  let fallback = first;
  const cuts = [last];
  for (let index = lines.length; index > 0 && paths[index][boundary] >= 0; index--) {
    boundary = paths[index][boundary];
    cuts.unshift(candidates[boundary]);
  }
  const cues = lines.map(([speaker, text], index) => {
    const from = cuts.length === lines.length + 1 ? cuts[index] : Math.round(fallback);
    fallback += weights[index] * (last - first) / totalWeight;
    const to = cuts.length === lines.length + 1 ? cuts[index + 1] : Math.round(fallback);
    return { speaker, text, from, to };
  });
  const mouth = energy.map((rms) => Number(Math.max(0, Math.min(0.8, (rms - 0.011) * 6)).toFixed(2)));
  return { file, frames: duration, mouth, cues };
}

async function main() {
  const timingOnly = process.argv.includes("--timing-only");
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key && !timingOnly) throw new Error("GEMINI_API_KEY is required.");
  const part1 = process.argv.includes("--part1");
  const remaining = process.argv.includes("--remaining");
  const dates = chapters[0].scenes;
  const directions = [
    [
      "A private conversation on a park bench. Damar is sincere and a little hesitant, Alena sees where this is going and answers warmly. Hold a brief beat before her yes.",
      "A relaxed late-night call. They imagine a shared home and enjoy the small details. Speak softly and affectionately with familiar, conversational timing.",
      "Alena is excited about a job offer and then admits she might move. Damar is proud and reassuring, then makes his promise sincerely.",
    ],
    [
      "A late-night call across cities. Alena misses Damar but tries not to interrupt his work. Damar is tired and affectionate. Let the last answer trail off naturally.",
      "Two male friends talking together. Bagas listens, then offers clear, caring advice. Damar is hesitant to admit he has not talked to Alena.",
      "Two female friends talking in a quiet office. Sinta asks gently. Alena sounds sure about work but vulnerable about her relationship.",
      "A difficult video call. They share career news sincerely, then the energy drops as they realize they may move farther apart. Leave room for the last question.",
    ],
    [
      "A reunion at the café where they met. They care about each other, are tired, and struggle to move from small talk to the difficult subject.",
      "A quiet breakup conversation. Both people still love each other. Alena's voice can briefly catch as she holds back tears. No loud crying or theatrical delivery.",
      "A gentle and painful goodbye. Speak slowly in a low, close voice. Damar is unsure but honest; Alena is holding back tears. Let the two thank-yous breathe.",
    ],
    [
      "Damar and Bagas speak months later. Damar can remember the relationship fondly while accepting it is over. Bagas listens and speaks plainly as a friend.",
      "Alena and Sinta speak like close friends. The old photo brings up warm memories. Alena is calm and has moved forward.",
      "A quiet personal voice message to Alena. Damar has stopped outside the old café and speaks to her with a faint nostalgic smile.",
      "A short voice-message reply to Damar. Alena speaks warmly, sincerely, and without regret.",
      "The former couple speak on a final phone call. Low, intimate voices with thoughtful pauses. They care about each other and accept that they are going different ways.",
    ],
  ];
  const partFilter = process.argv.find((arg) => /^--part=[2-5]$/.test(arg))?.slice(-1);
  const redoPart4 = remaining && partFilter === "4" && process.argv.includes("--redo-part4");
  const generatedBatches = remaining ? chapters.slice(1).flatMap((chapter, part) =>
    chapter.scenes.map((scene, index) => [`part-${part + 2}-${scene.place}`, scene.dialogue, directions[part][index]]))
    : part1 ? [
    ["first-meeting", dates[0].dialogue, "Two young adults meet for the first time in an Indonesian coffee shop. Start a bit shy, then warm up. Speak clearly, gently, and conversationally."],
    ["second-meeting", dates[1].dialogue, "They bump into each other again. Playful teasing at the beginning, then be genuinely interested when Alena talks about her goals."],
    ["first-confession", dates[2].dialogue, "Late-night phone call between young adults. Soft, warm, and unhurried. Give Damar time to hesitate before he reveals his feelings and let Alena react before she replies."],
    ["separation-opening", [chapters[3].scenes[1].dialogue[12]], "A young Indonesian man trying to speak gently through a painful breakup. Quiet, worried, and sincere."],
  ] : [
    ["gemini-puck-sulafat", dates[2].dialogue.slice(10), "Natural late-night Indonesian phone call. Damar hesitates before his confession. Alena first teases gently, then answers sincerely."],
  ];
  const batches = partFilter ? generatedBatches.filter(([id]) => id.startsWith(`part-${partFilter}-`)) : generatedBatches;
  const directory = "assets/waktu-yang-salah/audition";
  await fs.mkdir(`public/${directory}`, { recursive: true });
  const tracks = {};
  for (const [id, lines, direction] of batches) {
    const file = `${directory}/${id}${redoPart4 ? "-retake" : ""}.wav`;
    const local = `public/${file}`;
    let wav = await fs.readFile(local).catch((error) => {
      if (error.code !== "ENOENT") throw error;
      return null;
    });
    if (!wav) {
      if (timingOnly) throw new Error(`Take not ready: ${id}`);
      let take;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const delivery = redoPart4
            ? `${direction} Keep the same young-adult Indonesian delivery throughout. Speak close and conversationally with stable volume; let the silence carry the tension. Use restrained breath, clear words and no stylized or prolonged sobbing.`
            : direction;
          take = await requestTake(key, lines, delivery, process.argv.includes("--new-tts"));
          break;
        } catch (error) {
          const transient = [429, 500, 503, 504].includes(error.status) || error.name === "TimeoutError";
          if (!transient || error.dailyQuota || attempt === 2) throw error;
          console.log(`Waiting for Gemini before retrying ${id} (${error.status ?? error.name})`);
          await new Promise((resolve) => setTimeout(resolve, Math.min(55000, (error.retryMs ?? (error.status === 429 ? 26000 : 4000)) + 1000)));
        }
      }
      wav = take.wav ?? makeWav(take.pcm, take.sampleRate);
      await fs.writeFile(local, wav, { flag: "wx" });
    }
    tracks[id] = timing(wav, lines, file);
    console.log(`Ready ${id}: ${(tracks[id].frames / 30).toFixed(2)}s`);
  }
  if (part1) await fs.writeFile("src/compositions/waktuYangSalahGeminiPart1.json", JSON.stringify(tracks) + "\n");
  if (remaining) {
    const manifest = "src/compositions/waktuYangSalahGeminiRemaining.json";
    const previous = partFilter ? JSON.parse(await fs.readFile(manifest, "utf8")) : {};
    await fs.writeFile(manifest, JSON.stringify({ ...previous, ...tracks }) + "\n");
  }
}

module.exports = { requestTake, makeWav, timing };

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
