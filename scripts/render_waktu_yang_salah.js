const fs = require("node:fs/promises");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { bundle } = require("@remotion/bundler");
const { openBrowser, renderMedia, selectComposition } = require("@remotion/renderer");
const { chapters } = require("../src/compositions/waktuYangSalahStory.ts");
const manifest = require("../src/compositions/waktuYangSalahAudio.json");
const gemini = {
  ...require("../src/compositions/waktuYangSalahGeminiPart1.json"),
  ...require("../src/compositions/waktuYangSalahGeminiRemaining.json"),
};
const ffmpeg = path.join(__dirname, "../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe");
const outputPath = (part) => path.resolve(`output/aoerverse/WAKTU-YANG-SALAH-PART-${String(part).padStart(2, "0")}.mp4`);

async function masterAudio(file) {
  const staging = file.replace(/\.mp4$/, ".mastering.mp4");
  await new Promise((resolve, reject) => {
    const child = spawn(ffmpeg, ["-v", "error", "-nostdin", "-n", "-i", file, "-map", "0:v:0", "-map", "0:a:0",
      "-c:v", "copy", "-af", "loudnorm=I=-16:TP=-1.5:LRA=9", "-ar", "48000",
      "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", staging], { stdio: "inherit" });
    child.once("error", reject);
    child.once("close", (code) => code === 0 ? resolve() : reject(new Error(`Audio mastering failed (${code}) for ${file}`)));
  });
  await fs.rename(staging, file);
  console.log(`Mastered ${path.basename(file)}`);
}

async function main() {
  const args = process.argv.slice(2);
  const masterOnly = args.includes("--master-only");
  const marsel = args.includes("--marsel");
  const review = args.includes("--review");
  const isolated = args.includes("--solo-voices");
  const requested = args.filter((arg) => !["--master-only", "--marsel", "--review", "--solo-voices"].includes(arg)).map(Number);
  const parts = requested.length ? [...new Set(requested)] : chapters.map((_, index) => index + 1).slice(marsel ? 1 : 0);
  if (parts.some((part) => !Number.isInteger(part) || part < 1 || part > chapters.length)) {
    throw new Error("Choose part numbers 1–5, or omit them to render every part.");
  }
  if (masterOnly) {
    if (marsel) throw new Error("The Marsel mix retains the same levels as the approved Part 1.");
    for (const part of parts) await masterAudio(outputPath(part));
    return;
  }
  for (const part of parts) {
    for (const scene of chapters[part - 1].scenes) {
      if (marsel) {
        const firstPartIds = { meet: "first-meeting", cafe: "second-meeting", call: "first-confession" };
        const take = gemini[part === 1 ? firstPartIds[scene.place] : `part-${part}-${scene.place}`];
        if (!take?.frames || !(await fs.stat(path.join("public", take.file)).catch(() => null))?.size) {
          throw new Error(`Missing Gemini take for Part ${part}: ${scene.place}`);
        }
        continue;
      }
      for (const [speaker, text] of scene.dialogue) {
        const clip = manifest[`${speaker}|${text}`];
        if (!clip?.frames || !(await fs.stat(path.join("public", clip.file)).catch(() => null))?.size) {
          throw new Error(`Missing recorded dialogue for Part ${part}: ${speaker} — ${text}`);
        }
      }
    }
  }
  if (parts.includes(1) && !(marsel ? gemini["separation-opening"] : manifest["Damar|Apa kita harus berhenti?"])?.frames) {
    throw new Error("Missing the recorded opening callback from Part 4.");
  }

  const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
  const chromiumOptions = { gl: "angle" };
  const browser = await openBrowser("chrome", { chromiumOptions, logLevel: "error" });
  try {
    for (const part of parts) {
      const suffix = String(part).padStart(2, "0");
      const id = marsel ? `WAKTU-YANG-SALAH-MARSEL-PART-${suffix}` : `WAKTU-YANG-SALAH-PART-${suffix}`;
      const revisionSuffix = isolated ? "-GAYA-MARSEL-R3.mp4" : review ? "-GAYA-MARSEL-R2.mp4" : "-GAYA-MARSEL.mp4";
      const outputLocation = marsel ? outputPath(part).replace(/\.mp4$/, revisionSuffix) : outputPath(part);
      const composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser, chromiumOptions, logLevel: "error" });
      let last = -1;
      await renderMedia({
        codec: "h264",
        audioCodec: "aac",
        audioBitrate: "192k",
        composition,
        serveUrl,
        outputLocation,
        puppeteerInstance: browser,
        concurrency: Number(process.env.AOER_REMOTION_CONCURRENCY ?? 6),
        chromiumOptions,
        overwrite: false,
        logLevel: "error",
        crf: 19,
        x264Preset: "veryfast",
        onProgress: ({ progress }) => {
          const stage = Math.floor(progress * 10);
          if (stage !== last) {
            last = stage;
            console.log(`Part ${suffix}: ${stage * 10}%`);
          }
        },
      });
      if (!marsel) await masterAudio(outputLocation);
      console.log(`Saved ${outputLocation}`);
    }
  } finally {
    await browser.close({ silent: true });
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
