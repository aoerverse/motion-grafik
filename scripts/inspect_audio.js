const fs = require('fs');

function inspectWav(file) {
  const buf = fs.readFileSync(file);
  const sampleRate = buf.readUInt32LE(24);
  const numChannels = buf.readUInt16LE(22);
  const bitsPerSample = buf.readUInt16LE(34);
  const dataSize = buf.readUInt32LE(40);
  const duration = dataSize / (sampleRate * numChannels * (bitsPerSample / 8));
  console.log(`File: ${file}`);
  console.log(`  SampleRate: ${sampleRate}, Channels: ${numChannels}, Bits: ${bitsPerSample}`);
  console.log(`  Duration: ${duration.toFixed(2)}s, DataSize: ${dataSize}`);
  
  // Check the last 1 second of samples
  const bytesPerSample = bitsPerSample / 8;
  const totalSamples = dataSize / (bytesPerSample * numChannels);
  const lastSecondSamples = sampleRate * 1;
  const startSample = Math.max(0, totalSamples - lastSecondSamples);
  
  let maxAmp = 0;
  let rms = 0;
  let count = 0;
  for (let i = startSample; i < totalSamples; i++) {
    const offset = 44 + i * bytesPerSample * numChannels;
    if (offset + 1 < buf.length) {
      const val = buf.readInt16LE(offset);
      const abs = Math.abs(val);
      if (abs > maxAmp) maxAmp = abs;
      rms += val * val;
      count++;
    }
  }
  rms = Math.sqrt(rms / count);
  console.log(`  Last 1s: MaxAmp = ${maxAmp} / 32767, RMS = ${rms.toFixed(1)}`);
}

inspectWav('public/assets/aoerverse033/audio/vo-01-hook.wav');
inspectWav('public/assets/aoerverse033/audio/vo-02-mechanism.wav');
inspectWav('public/assets/aoerverse007/audio/ambience-gentle-wind.wav');
