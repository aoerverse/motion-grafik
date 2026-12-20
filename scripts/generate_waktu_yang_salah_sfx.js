const fs = require("node:fs");
const path = require("node:path");

const directory = "public/assets/waktu-yang-salah/sfx";
const sampleRate = 24000;
const tone = (hz, time) => Math.sin(2 * Math.PI * hz * time);
let seed = 36421;
function noise() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 2147483648 - 1;
}

function wave(name, duration, signal) {
  const length = Math.floor(duration * sampleRate);
  const file = Buffer.alloc(44 + length * 2);
  file.write("RIFF", 0);
  file.writeUInt32LE(file.length - 8, 4);
  file.write("WAVEfmt ", 8);
  file.writeUInt32LE(16, 16);
  file.writeUInt16LE(1, 20);
  file.writeUInt16LE(1, 22);
  file.writeUInt32LE(sampleRate, 24);
  file.writeUInt32LE(sampleRate * 2, 28);
  file.writeUInt16LE(2, 32);
  file.writeUInt16LE(16, 34);
  file.write("data", 36);
  file.writeUInt32LE(length * 2, 40);
  for (let i = 0; i < length; i++) {
    const time = i / sampleRate;
    const fade = Math.min(1, time / 0.02, (duration - time) / 0.035);
    const sample = Math.min(1, Math.max(-1, signal(time) * fade));
    file.writeInt16LE(Math.round(sample * 32767), 44 + 2 * i);
  }
  fs.writeFileSync(path.join(directory, name), file);
}

function ceramic(time) {
  if (time < 0) return 0;
  return (tone(1281, time) * 0.52 + tone(2371, time) * 0.2) * Math.exp(-time * 19)
    + noise() * Math.exp(-time * 110) * 0.34;
}

function roomTexture(cafe) {
  let low = 0;
  let mid = 0;
  return (time) => {
    const sample = noise();
    low += (sample - low) * 0.015;
    mid += (sample - mid) * 0.095;
    if (!cafe) return low * 0.65 + mid * 0.20;
    const bustle = (0.68 + 0.16 * tone(0.37, time) + 0.12 * tone(1.17, time)) * (mid * 0.54 + low * 0.5);
    const distantDish = [5.4, 13.8, 21.3].reduce((sum, at) => sum + ceramic(time - at) * 0.055, 0);
    return bustle + distantDish;
  };
}

fs.mkdirSync(directory, { recursive: true });
wave("room-tone.wav", 24, roomTexture(false));
wave("cafe-ambience.wav", 26, roomTexture(true));
wave("cup.wav", 0.76, (time) => ceramic(time) + 0.26 * ceramic(time - 0.085));
wave("phone-buzz.wav", 0.83, (time) => {
  const pulse = time % 0.4;
  const envelope = Math.max(0, Math.min(1, pulse * 60, (0.24 - pulse) * 60));
  return envelope * (tone(136, time) * 0.44 + tone(276, time) * 0.12 + noise() * 0.11);
});
