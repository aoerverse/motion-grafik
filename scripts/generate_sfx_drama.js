const fs = require("fs");
const path = require("path");

const SR = 24000;
const outDir = path.join(process.cwd(), "public", "assets", "unseen-love-extended", "sfx");
fs.mkdirSync(outDir, { recursive: true });

function writeWav(fileName, samples) {
  const numSamples = samples.length;
  const pcm = Buffer.alloc(numSamples * 2);
  for (let i = 0; i < numSamples; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    pcm.writeInt16LE(Math.round(v * 32767), i * 2);
  }
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(SR, 24);
  header.writeUInt32LE(SR * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  const fullPath = path.join(outDir, fileName);
  fs.writeFileSync(fullPath, Buffer.concat([header, pcm]));
  console.log(`[SFX] ${fileName} (${(numSamples / SR).toFixed(2)}s)`);
}

// 1. Deep Emotional Heart-Drop Sub-Bass (Marsel seeing Gracee & Randy / heartbreak)
{
  const dur = 1.8;
  const n = Math.floor(SR * dur);
  const out = new Float32Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const freq = 95 * Math.exp(-t * 1.45) + 34;
    phase += (2 * Math.PI * freq) / SR;
    const env = Math.min(1, t / 0.03) * Math.exp(-t * 1.8);
    out[i] = Math.sin(phase) * env * 0.72;
  }
  writeWav("sfx-heart-drop.wav", out);
}

// 2. Muffled Double Heartbeat (lub-dub ... lub-dub)
{
  const dur = 2.0;
  const n = Math.floor(SR * dur);
  const out = new Float32Array(n);
  const beats = [0.1, 0.34, 1.05, 1.29];
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let v = 0;
    for (let b = 0; b < beats.length; b++) {
      const dt = t - beats[b];
      if (dt >= 0 && dt < 0.22) {
        const amp = b % 2 === 0 ? 0.62 : 0.42;
        const f = b % 2 === 0 ? 58 : 48;
        v += Math.sin(2 * Math.PI * f * dt) * Math.exp(-dt * 18) * amp;
      }
    }
    out[i] = v;
  }
  writeWav("sfx-heartbeat.wav", out);
}

// 3. Soft Atmospheric Rain Patter (6s loopable)
{
  const dur = 6.0;
  const n = Math.floor(SR * dur);
  const out = new Float32Array(n);
  let b0 = 0, b1 = 0, b2 = 0;
  let seed = 1337;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 0xffffffff) * 2 - 1;
  };
  for (let i = 0; i < n; i++) {
    const white = rand();
    // Soft low-passed pink rain texture
    b0 = 0.992 * b0 + white * 0.045;
    b1 = 0.96 * b1 + white * 0.07;
    b2 = 0.78 * b2 + white * 0.06;
    const t = i / SR;
    const fade = Math.min(1, t / 0.25) * Math.min(1, (dur - t) / 0.25);
    out[i] = (b0 + b1 + b2) * 0.36 * fade;
  }
  writeWav("sfx-rain-soft.wav", out);
}

// 4. Smartphone Typing Clicks Burst (1.6s)
{
  const dur = 1.6;
  const n = Math.floor(SR * dur);
  const out = new Float32Array(n);
  const taps = [0.08, 0.21, 0.33, 0.48, 0.61, 0.73, 0.89, 1.02, 1.15, 1.29, 1.43];
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let v = 0;
    for (const tap of taps) {
      const dt = t - tap;
      if (dt >= 0 && dt < 0.025) {
        v += Math.sin(2 * Math.PI * 1650 * dt) * Math.exp(-dt * 180) * 0.32;
      }
    }
    out[i] = v;
  }
  writeWav("sfx-typing-burst.wav", out);
}

// 5. Modern Soft Message / Story Pop (0.5s)
{
  const dur = 0.5;
  const n = Math.floor(SR * dur);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const v1 = Math.sin(2 * Math.PI * 660 * t) * Math.exp(-t * 14) * 0.35;
    const v2 = t > 0.08 ? Math.sin(2 * Math.PI * 990 * (t - 0.08)) * Math.exp(-(t - 0.08) * 12) * 0.32 : 0;
    out[i] = v1 + v2;
  }
  writeWav("sfx-notif-pop.wav", out);
}

// 6. Soft Rhythmic Footsteps (2.0s)
{
  const dur = 2.0;
  const n = Math.floor(SR * dur);
  const out = new Float32Array(n);
  const steps = [0.1, 0.58, 1.06, 1.54];
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 0xffffffff) * 2 - 1;
  };
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    lp = 0.85 * lp + 0.15 * rand();
    let v = 0;
    for (const st of steps) {
      const dt = t - st;
      if (dt >= 0 && dt < 0.09) {
        const thud = Math.sin(2 * Math.PI * 115 * dt) * 0.35 + lp * 0.45;
        v += thud * Math.exp(-dt * 42);
      }
    }
    out[i] = v * 0.55;
  }
  writeWav("sfx-footsteps-soft.wav", out);
}

// 7. Soft Car Engine Ignition & Sunset Drive-Away (4.0s)
{
  const dur = 4.0;
  const n = Math.floor(SR * dur);
  const out = new Float32Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const freq = t < 0.45 ? 65 + t * 50 : 88 + Math.min(45, (t - 0.45) * 16);
    phase += (2 * Math.PI * freq) / SR;
    const hum = Math.sin(phase) * 0.45 + Math.sin(phase * 2) * 0.22 + Math.sin(phase * 3) * 0.08;
    const env = Math.min(1, t / 0.15) * (t > 2.6 ? Math.max(0, 1 - (t - 2.6) / 1.4) : 1);
    out[i] = hum * env * 0.38;
  }
  writeWav("sfx-car-driveaway.wav", out);
}
