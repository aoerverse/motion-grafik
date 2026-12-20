const fs = require("node:fs/promises");
const fsSync = require("node:fs");
const { spawnSync } = require("node:child_process");
const { chapters } = require("../src/compositions/waktuYangSalahStory.ts");
const { requestTake, makeWav, timing } = require("./preview_waktu_gemini");
const { alignTake } = require("./align_waktu_part2");

const part = Number(process.argv.find((arg) => arg.startsWith("--part="))?.split("=")[1] ?? 3);
if (![3, 4, 5].includes(part)) throw new Error("Choose Part 3, Part 4, or Part 5.");
const name = `part${part}-r3`;
const root = `assets/waktu-yang-salah/${name}`;
const scenes = chapters[part - 1].scenes;
const directions = part === 4 ? {
  Damar: "Puck, a distinctly male young adult speaking conversational Indonesian. Use your comfortable lower register, chest resonance, clear consonants, and a steady intimate volume. He tries to stay calm while saying something painful. Give the hard questions room. Do not imitate Alena; do not whisper or cry.",
  Alena: "Sulafat, a distinctly female young adult speaking conversational Indonesian. Use warm clear natural resonance and soft delivery. Alena starts glad to see him, then becomes more vulnerable and occasionally her breath catches. Keep every word clear; no sustained crying or exaggerated sighs.",
} : part === 5 ? {
  Damar: "Puck, clearly masculine young adult talking in his comfortable lower register. Casual and honest with Bagas, then gently nostalgic in the short message and quiet final call. He has accepted the breakup, with a hint of sadness. Speak at an unhurried but natural pace. Keep each line fully intelligible.",
  Alena: "Sulafat, a warm, distinctly female young adult. Casual with Sinta, affectionate but composed in the message, and quietly reflective on the last call. The final line is a continuation of Damar's thought. Let it land gently without reciting it like a narrator. Keep short replies natural and distinct.",
  Bagas: "Orus, a young adult male friend in a private casual conversation. Ask each question plainly and gently, leaving enough space for his friend to answer. Deliver all four questions with distinct natural timing.",
  Sinta: "Aoede, a relaxed young adult woman talking to a close friend. Ask her about the old photo with genuine concern and no judgment. Speak all four lines, including the short final response.",
} : {
  Damar: "Young adult man, light but clearly masculine Indonesian speaking voice. Speak like someone actually talking, with a slightly tired but affectionate tone on the first call, hesitant with Bagas, and sincere and restrained on the final call. Never switch voices.",
  Alena: "Young adult woman speaking relaxed everyday Indonesian. Warm, a little lonely on the first call, thoughtful when talking to Sinta, taken aback then vulnerable near the end. Underplay the emotion. The short responses Iya, Oh and Sepertinya should sound like reactions to another person. Never switch voices.",
  Bagas: "Young adult man talking casually to a close friend. Relaxed and supportive, with more warmth than authority. Say the advice plainly, like actual conversation, with steady natural pacing. Never switch voices.",
  Sinta: "Young adult woman who knows Alena well. Listen and ask each question gently with a natural rising intonation. Speak in ordinary Indonesian with a calm friendly tone. Never switch voices.",
};
const cast = Object.keys(directions);
const linesFor = (speaker) => scenes.flatMap((scene) => scene.dialogue.filter(([who]) => who === speaker));
const fileFor = (speaker) => `${root}/${speaker.toLowerCase()}${speaker === "Bagas" ? "-retake" : ""}.wav`;
const filterSpeaker = process.argv.find((arg) => arg.startsWith("--speaker="))?.split("=")[1];

async function record() {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) throw new Error("GEMINI_API_KEY is required.");
  await fs.mkdir(`public/${root}`, { recursive: true });
  const bagasPickup = part === 5 && process.argv.includes("--repair-bagas");
  const endingPickup = part === 5 && process.argv.includes("--repair-ending");
  const requested = bagasPickup ? ["Bagas"] : endingPickup ? ["Damar", "Alena"] : cast.filter((name) => !filterSpeaker || name === filterSpeaker);
  for (const speaker of requested) {
    const lines = bagasPickup ? [["Bagas", "Kenapa?"]] : endingPickup ? linesFor(speaker).slice(-1) : linesFor(speaker);
    const pickupName = bagasPickup ? "bagas-kenapa" : endingPickup ? `${speaker.toLowerCase()}-ending` : null;
    const file = `public/${pickupName ? `${root}/${pickupName}.wav` : fileFor(speaker)}`;
    if (await fs.stat(file).then((stat) => stat.size > 44).catch(() => false)) {
      console.log(`Cached: ${speaker}`);
      continue;
    }
    const direction = endingPickup
      ? `${directions[speaker]} Read this one sentence verbatim in a familiar conversation, tender and clear. ${speaker === "Damar" ? "Clearly articulate the word ajak with its final K." : "Begin naturally with the word bisa, with a clear initial B."}`
      : bagasPickup
      ? "Orus, a warm young Indonesian man talking quietly to his friend. Ask this one question with genuine curiosity and relaxed, colloquial timing."
      : `${directions[speaker]} This is one actor recording their individual turns in script order. Every line is a separate take. Leave a clear pause between lines so the other actor can be edited in. Keep close, natural pronunciation and moderate volume. Do not read stage directions or any text other than the provided dialogue.`;
    let take;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const supportedVoice = part === 5 && (speaker === "Bagas" || speaker === "Sinta");
        take = await requestTake(key, lines, direction, supportedVoice || process.argv.includes("--new-tts"));
        break;
      } catch (error) {
        if (attempt === 2 || error.dailyQuota || !(error.name === "TimeoutError" || [429, 500, 503, 504].includes(error.status))) throw error;
        await new Promise((resolve) => setTimeout(resolve, Math.min(55000, error.retryMs ?? 16000)));
      }
    }
    const wav = take.wav ?? makeWav(take.pcm, take.sampleRate);
    const seconds = (wav.length - 44) / 2 / wav.readUInt32LE(24);
    const words = lines.reduce((sum, [, text]) => sum + text.split(/\s+/).length, 0);
    if (seconds < words / 5.5) throw new Error(`Gemini returned an unexpectedly short take for ${speaker}: ${seconds.toFixed(2)}s`);
    await fs.writeFile(file, wav, { flag: "wx" });
    console.log(`Recorded ${speaker} (${lines.length} turns)`);
  }
}

function clipPcm({ wav, take, cue }) {
  const sampleRate = wav.readUInt32LE(24);
  const samplesPerFrame = sampleRate / 30;
  let from = cue.from;
  let to = cue.to;
  while (from + 5 < to && (take.mouth[from] ?? 0) <= 0.025) from++;
  while (to - 5 > from && (take.mouth[to - 1] ?? 0) <= 0.025) to--;
  from = Math.max(cue.from, from - 2);
  to = Math.min(cue.to, to + 3);
  const first = Math.floor(from * samplesPerFrame);
  const last = Math.min((wav.length - 44) / 2, Math.floor(to * samplesPerFrame));
  const length = last - first;
  if (length < samplesPerFrame * 4) throw new Error(`Speech cut is too short: ${cue.text}`);
  const bytes = Buffer.alloc(length * 2);
  let peak = 0;
  let sum = 0;
  let voiced = 0;
  for (let sample = 0; sample < length; sample++) {
    const value = wav.readInt16LE(44 + (first + sample) * 2) / 32768;
    peak = Math.max(peak, Math.abs(value));
    if (take.mouth[from + Math.floor(sample / samplesPerFrame)] > 0.12) { sum += value ** 2; voiced++; }
  }
  const rms = Math.sqrt(sum / Math.max(1, voiced));
  const gain = Math.min(1.25, 0.68 / Math.max(0.01, peak), 0.16 / Math.max(0.01, rms));
  for (let sample = 0; sample < length; sample++) {
    const fade = Math.min(1, sample / (sampleRate * 0.01), (length - sample) / (sampleRate * 0.016));
    const value = wav.readInt16LE(44 + (first + sample) * 2);
    bytes.writeInt16LE(Math.round(value * gain * fade), sample * 2);
  }
  return { bytes, sampleRate };
}

async function assemble() {
  const voices = {};
  for (const speaker of cast) {
    const file = fileFor(speaker);
    const wav = await fs.readFile(`public/${file}`);
    const transcript = JSON.parse(await fs.readFile(`scratch/${name}-${speaker.toLowerCase()}.json`, "utf8"));
    const bagasPickup = part === 5 && speaker === "Bagas";
    const lines = bagasPickup ? linesFor(speaker).filter((_, index) => index !== 2) : linesFor(speaker);
    const take = alignTake(timing(wav, lines, file), transcript, speaker, { conservative: true });
    if (part >= 4) {
      for (let index = 1; index < take.cues.length; index++) {
        const prev = take.cues[index - 1];
        const next = take.cues[index];
        const center = Math.round((prev.to + next.from) / 2);
        let silence = center;
        let best = Infinity;
        for (let frame = Math.max(prev.from + 8, center - 14); frame <= Math.min(next.to - 8, center + 14); frame++) {
          const mouth = take.mouth.slice(Math.max(0, frame - 2), frame + 3);
          const cost = mouth.reduce((sum, value) => sum + value, 0) * 2.5 + Math.abs(frame - center) * 0.06;
          if (cost < best) { best = cost; silence = frame; }
        }
        if (best < 1.7) {
          prev.to = silence;
          next.from = silence;
        }
      }
      if (part === 4 && speaker === "Alena" && take.cues.length === 15) {
        // This take has unusually long gaps between the last three replies.
        // The local word timestamps assign those gaps to the wrong turns.
        const goodbyeRanges = [[1062, 1094], [1124, 1154], [1183, take.frames]];
        for (const [index, [from, to]] of goodbyeRanges.entries()) {
          Object.assign(take.cues[12 + index], { from, to });
        }
      }
    }
    const turns = take.cues.map((cue) => ({ wav, take, cue }));
    if (bagasPickup) {
      const filePickup = `${root}/bagas-kenapa.wav`;
      const wavPickup = await fs.readFile(`public/${filePickup}`);
      const takePickup = timing(wavPickup, [["Bagas", "Kenapa?"]], filePickup);
      turns.splice(2, 0, { wav: wavPickup, take: takePickup, cue: takePickup.cues[0] });
    }
    if (part === 5 && (speaker === "Damar" || speaker === "Alena")) {
      const endingFile = `${root}/${speaker.toLowerCase()}-ending.wav`;
      const endingWav = await fs.readFile(`public/${endingFile}`).catch((error) => {
        if (error.code !== "ENOENT") throw error;
        return null;
      });
      if (endingWav) {
        const endingTake = timing(endingWav, linesFor(speaker).slice(-1), endingFile);
        turns[turns.length - 1] = { wav: endingWav, take: endingTake, cue: endingTake.cues[0] };
      }
    }
    voices[speaker] = { wav, turns, index: 0 };
  }
  const sampleRate = voices.Damar.wav.readUInt32LE(24);
  const result = {};
  for (const scene of scenes) {
    const bytes = [];
    let cursor = 0;
    const cues = [];
    for (const [index, [speaker, text]] of scene.dialogue.entries()) {
      const voice = voices[speaker];
      const clip = clipPcm(voice.turns[voice.index++]);
      if (clip.sampleRate !== sampleRate) throw new Error("The isolated tracks have different sample rates.");
      const from = Math.round(cursor / sampleRate * 30);
      cursor += clip.bytes.length / 2;
      const to = Math.round(cursor / sampleRate * 30);
      cues.push({ speaker, text, from, to });
      bytes.push(clip.bytes);
      if (index < scene.dialogue.length - 1) {
        const gap = scene.place === "ending" ? (index === 4 ? 0.26 : 0.76)
          : scene.place === "window" ? 0.85
          : scene.place === "choice" && [8, 11, 12].includes(index) ? 0.94
          : scene.place === "goodbye" && [3, 5].includes(index) ? 0.90
          : scene.place === "videocall" && [2, 6, 9].includes(index) ? 0.88
          : scene.place === "workcall" && index === 4 ? 0.68 : 0.36 + (index % 3) * 0.07;
        const silence = Math.round(sampleRate * gap);
        bytes.push(Buffer.alloc(silence * 2));
        cursor += silence;
      }
    }
    const file = `${root}/${scene.place}.wav`;
    const wav = makeWav(Buffer.concat(bytes), sampleRate);
    await fs.writeFile(`public/${file}`, wav);
    result[`part-${part}-${scene.place}`] = { ...timing(wav, scene.dialogue, file), cues };
    console.log(`Assembled ${scene.place}: ${cues.length} turns, ${(cursor / sampleRate).toFixed(2)}s`);
  }
  const filename = "src/compositions/waktuYangSalahGeminiRemaining.json";
  const manifest = JSON.parse(await fs.readFile(filename, "utf8"));
  await fs.writeFile(filename, JSON.stringify({ ...manifest, ...result }) + "\n");
}

function transcribe() {
  for (const speaker of cast.filter((name) => !filterSpeaker || name === filterSpeaker)) {
    const input = `scratch/${name}-${speaker.toLowerCase()}`;
    const source = `public/${fileFor(speaker)}`;
    const transcript = `${input}.json`;
    if (fsSync.existsSync(transcript) && fsSync.statSync(transcript).mtimeMs >= fsSync.statSync(source).mtimeMs) continue;
    const decode = spawnSync("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe",
      ["-v", "error", "-y", "-i", source, "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", `${input}.wav`],
      { stdio: "inherit" });
    if (decode.status !== 0) throw new Error(`Could not decode ${speaker}`);
    const whisper = spawnSync("scratch/whisper-local/Release/whisper-cli.exe",
      ["-m", "scratch/ggml-base.bin", "-f", `${input}.wav`, "-l", "id", "-t", "4", "-ng", "-sow", "-ml", "1", "-oj", "-of", input, "-np"],
      { stdio: ["ignore", "ignore", "inherit"] });
    if (whisper.status !== 0) throw new Error(`Local transcription failed for ${speaker}`);
  }
}

async function main() {
  if (process.argv.includes("--transcribe")) {
    transcribe();
    return;
  }
  if (process.argv.includes("--assemble")) await assemble();
  else await record();
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
