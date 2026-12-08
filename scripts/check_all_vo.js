const fs = require('fs');

const files = [
  'public/assets/aoerverse033/audio/vo-01-hook.wav',
  'public/assets/aoerverse033/audio/vo-02-mechanism.wav',
  'public/assets/aoerverse033/audio/vo-03-psychology.wav',
  'public/assets/aoerverse033/audio/vo-04-reframe.wav',
  'public/assets/aoerverse033/audio/vo-05-therapy.wav',
  'public/assets/aoerverse033/audio/vo-06-closing.wav'
];

for (const f of files) {
  const buf = fs.readFileSync(f);
  const sampleRate = buf.readUInt32LE(24);
  const dataSize = buf.readUInt32LE(40);
  const totalSamples = dataSize / 2;
  const chunkSamples = sampleRate * 0.1;
  
  console.log(`\n=== Checking: ${f} (${(totalSamples / sampleRate).toFixed(2)}s) ===`);
  // Check first 0.3s
  console.log("Head (first 300ms):");
  for (let s = 0; s < Math.min(totalSamples, sampleRate * 0.3); s += chunkSamples) {
    let max = 0;
    for (let i = s; i < Math.min(totalSamples, s + chunkSamples); i++) {
      const val = Math.abs(buf.readInt16LE(44 + i * 2));
      if (val > max) max = val;
    }
    console.log(`  ${(s/sampleRate).toFixed(2)}s: Max = ${max}`);
  }
  
  // Check last 0.8s
  console.log("Tail (last 800ms):");
  const startTail = Math.max(0, totalSamples - sampleRate * 0.8);
  for (let s = startTail; s < totalSamples; s += chunkSamples) {
    let max = 0;
    for (let i = s; i < Math.min(totalSamples, s + chunkSamples); i++) {
      const val = Math.abs(buf.readInt16LE(44 + i * 2));
      if (val > max) max = val;
    }
    console.log(`  ${(s/sampleRate).toFixed(2)}s: Max = ${max}`);
  }
}
