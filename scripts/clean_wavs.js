const fs = require('fs');
const path = require('path');

const audioDir = path.join(__dirname, '..', 'public', 'assets', 'aoerverse033', 'audio');
const files = [
  'vo-01-hook.wav',
  'vo-02-mechanism.wav',
  'vo-03-psychology.wav',
  'vo-04-reframe.wav',
  'vo-05-therapy.wav',
  'vo-06-closing.wav'
];

function cleanWav(filePath) {
  const buf = fs.readFileSync(filePath);
  
  // Find where the real inner WAV starts (or if double-headered)
  let riffOffset = 0;
  if (buf.slice(0, 4).toString('ascii') === 'RIFF') {
    // Check if byte 44 is also RIFF
    if (buf.slice(44, 48).toString('ascii') === 'RIFF') {
      console.log(`Detected double header in ${path.basename(filePath)}! Removing outer header.`);
      riffOffset = 44;
    }
  }

  const innerBuf = buf.slice(riffOffset);
  
  // Parse innerBuf as a standard WAV file
  if (innerBuf.slice(0, 4).toString('ascii') !== 'RIFF' || innerBuf.slice(8, 12).toString('ascii') !== 'WAVE') {
    throw new Error(`Invalid WAV format in ${filePath}`);
  }

  // Parse chunks
  let pos = 12;
  let fmtChunk = null;
  let pcmData = null;
  let sampleRate = 24000;
  let numChannels = 1;
  let bitsPerSample = 16;

  while (pos < innerBuf.length - 8) {
    const chunkId = innerBuf.slice(pos, pos + 4).toString('ascii');
    const chunkSize = innerBuf.readUInt32LE(pos + 4);
    pos += 8;

    if (chunkId === 'fmt ') {
      numChannels = innerBuf.readUInt16LE(pos + 2);
      sampleRate = innerBuf.readUInt32LE(pos + 4);
      bitsPerSample = innerBuf.readUInt16LE(pos + 14);
      fmtChunk = innerBuf.slice(pos, pos + chunkSize);
      pos += chunkSize;
    } else if (chunkId === 'data') {
      pcmData = innerBuf.slice(pos, pos + chunkSize);
      pos += chunkSize;
    } else {
      console.log(`  Skipping non-audio chunk '${chunkId}' (${chunkSize} bytes)`);
      pos += chunkSize;
    }
    // Pad byte if size is odd
    if (chunkSize % 2 !== 0) pos++;
  }

  if (!pcmData) {
    throw new Error(`No data chunk found in ${filePath}`);
  }

  console.log(`  Extracted clean PCM data: ${pcmData.length} bytes (${(pcmData.length / (sampleRate * numChannels * 2)).toFixed(2)}s)`);

  // Apply subtle 10ms fade-in and 30ms fade-out to prevent clicks
  const bytesPerSample = bitsPerSample / 8;
  const numSamples = pcmData.length / (bytesPerSample * numChannels);
  const fadeOutSamples = Math.min(numSamples, Math.floor(sampleRate * 0.05)); // 50ms fadeout
  const fadeInSamples = Math.min(numSamples, Math.floor(sampleRate * 0.01)); // 10ms fadein

  for (let i = 0; i < fadeInSamples; i++) {
    const gain = i / fadeInSamples;
    const offset = i * 2;
    const val = pcmData.readInt16LE(offset);
    pcmData.writeInt16LE(Math.round(val * gain), offset);
  }

  for (let i = 0; i < fadeOutSamples; i++) {
    const gain = 1 - (i / fadeOutSamples);
    const sampleIdx = numSamples - fadeOutSamples + i;
    const offset = sampleIdx * 2;
    const val = pcmData.readInt16LE(offset);
    pcmData.writeInt16LE(Math.round(val * gain), offset);
  }

  // Build clean 44-byte standard WAV
  const header = Buffer.alloc(44);
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;

  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcmData.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcmData.length, 40);

  const cleanWavBuffer = Buffer.concat([header, pcmData]);
  fs.writeFileSync(filePath, cleanWavBuffer);
  console.log(`  Saved clean file to ${filePath} (${cleanWavBuffer.length} bytes)\n`);
}

for (const f of files) {
  const fp = path.join(audioDir, f);
  console.log(`Cleaning: ${f}`);
  cleanWav(fp);
}
console.log("All audio files cleaned successfully!");
