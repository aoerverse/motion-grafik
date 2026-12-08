const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const ffmpeg = path.resolve("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe");
const inputVideo = "C:/Users/MyBook Hype AMD/.gemini/antigravity/brain/fd59c51f-d159-4497-8341-4b02824d2005/.user_uploaded/media_1795319039970_021889e6.mp4";
const outputDir = path.resolve("output/inspect_video");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log("Input video:", inputVideo);
console.log("FFmpeg:", ffmpeg);

try {
  // Get probe info
  const probe = execSync(`"${ffmpeg}" -i "${inputVideo.replace(/\//g, '\\')}"`, { stdio: "pipe", encoding: "utf8" });
  console.log("Probe output:", probe);
} catch (e) {
  console.log("Probe error details:");
  console.log("status:", e.status);
  console.log("stderr:", e.stderr ? e.stderr.toString() : "no stderr");
}

// Extract frames at specific timestamps
const timestamps = [2, 10, 20, 35, 50, 65, 80, 92];
console.log("Extracting frames at timestamps:", timestamps);

for (let i = 0; i < timestamps.length; i++) {
  const t = timestamps[i];
  const outPath = path.join(outputDir, `frame_${String(i + 1).padStart(2, "0")}_${t}s.jpg`);
  try {
    execSync(`"${ffmpeg}" -y -ss ${t} -i "${path.normalize(inputVideo)}" -frames:v 1 "${outPath}"`, {
      stdio: "pipe"
    });
    console.log(`Extracted frame at ${t}s -> ${outPath}`);
  } catch (err) {
    console.error(`Error at ${t}s:`, err.stderr ? err.stderr.toString() : err.message);
  }
}

// Extract audio to mp3
try {
  const audioOutput = path.join(outputDir, "audio.mp3");
  execSync(`"${ffmpeg}" -y -i "${path.normalize(inputVideo)}" -vn -acodec libmp3lame -q:a 2 "${audioOutput}"`, {
    stdio: "pipe"
  });
  console.log("Audio extracted to:", audioOutput);
} catch (err) {
  console.error("Audio extraction error:", err.stderr ? err.stderr.toString() : err.message);
}

const files = fs.readdirSync(outputDir);
console.log("Result files in output/inspect_video:", files);
