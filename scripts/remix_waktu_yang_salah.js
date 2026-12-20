const fs = require("node:fs/promises");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { bundle } = require("@remotion/bundler");
const { openBrowser, renderMedia, selectComposition } = require("@remotion/renderer");

const ffmpeg = path.join(__dirname, "../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe");
const chromiumOptions = { gl: "angle" };

function invoke(args) {
  const result = spawnSync(ffmpeg, args, { encoding: "utf8", windowsHide: true });
  if (result.status !== 0) throw new Error(result.stderr || result.error?.message || "FFmpeg failed");
  return result.stderr;
}

function mux(original, audio, output) {
  const analysis = invoke(["-hide_banner", "-nostats", "-i", audio, "-af",
    "loudnorm=I=-18:TP=-2.5:LRA=11:print_format=json", "-f", "null", "-"]);
  const levels = JSON.parse(analysis.match(/\{[\s\S]*"input_i"[\s\S]*?\}/)?.[0] ?? "{}");
  const loudness = Number(levels.input_i);
  const peak = Number(levels.input_tp);
  if (!Number.isFinite(loudness) || !Number.isFinite(peak)) throw new Error("Could not measure the remixed audio");
  const gain = Math.min(-18 - loudness, -2.5 - peak);
  invoke(["-v", "error", "-n", "-i", original, "-i", audio, "-map", "0:v:0", "-map", "1:a:0",
    "-c:v", "copy", "-af", `volume=${gain.toFixed(2)}dB`, "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
    "-movflags", "+faststart", output]);
  console.log(`Saved ${output}, fixed audio gain ${gain.toFixed(2)} dB`);
}

async function main() {
  const selected = process.argv.slice(2).map(Number);
  const parts = selected.length ? [...new Set(selected)] : [1, 2, 3, 4, 5];
  if (parts.some((part) => !Number.isInteger(part) || part < 1 || part > 5)) {
    throw new Error("Choose part numbers 1–5 or omit them to remix all parts.");
  }
  const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
  const browser = await openBrowser("chrome", { chromiumOptions, logLevel: "error" });
  try {
    for (const part of parts) {
      const id = `WAKTU-YANG-SALAH-PART-${String(part).padStart(2, "0")}`;
      const original = path.resolve("output/aoerverse", `${id}.mp4`);
      const output = path.resolve("output/aoerverse", `${id}-REMIX.mp4`);
      const staging = path.resolve("scratch", `${id}-REMIX.wav`);
      await fs.access(original);
      const composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser, chromiumOptions, logLevel: "error" });
      await renderMedia({
        codec: "wav", composition, serveUrl, outputLocation: staging,
        puppeteerInstance: browser, chromiumOptions, concurrency: 5, logLevel: "error",
      });
      await fs.access(staging);
      mux(original, staging, output);
    }
  } finally {
    await browser.close({ silent: true });
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
