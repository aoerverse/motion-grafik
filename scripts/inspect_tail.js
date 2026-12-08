const fs = require('fs');

const buf = fs.readFileSync('public/assets/aoerverse033/audio/vo-01-hook.wav');
const sampleRate = buf.readUInt32LE(24);
const dataSize = buf.readUInt32LE(40);
const totalSamples = dataSize / 2;

console.log("Analyzing last 3 seconds of vo-01-hook.wav:");
const chunkSamples = sampleRate * 0.1; // 100ms
const startSample = totalSamples - sampleRate * 3;

for (let s = startSample; s < totalSamples; s += chunkSamples) {
  let max = 0;
  let rms = 0;
  let count = 0;
  for (let i = s; i < Math.min(totalSamples, s + chunkSamples); i++) {
    const val = buf.readInt16LE(44 + i * 2);
    if (Math.abs(val) > max) max = Math.abs(val);
    rms += val * val;
    count++;
  }
  const timeSec = s / sampleRate;
  console.log(`Time ${timeSec.toFixed(2)}s - ${(timeSec + 0.1).toFixed(2)}s: Max = ${max}, RMS = ${Math.sqrt(rms / count).toFixed(1)}`);
}
