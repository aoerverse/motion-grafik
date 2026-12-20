const fs = require("node:fs/promises");
const filename = "src/compositions/waktuYangSalahGeminiRemaining.json";

function tokenize(text) {
  return text.toLowerCase().replace(/\bfotokalian\b/g, "foto kalian").match(/[\p{L}\p{N}]+/gu)?.map((word) => ({
    enggak: "nggak", gak: "nggak", ga: "nggak", gua: "gue",
    pengin: "pengen", ingin: "pengen", udah: "sudah",
    lan: "len", damm: "dam",
    lian: "len", meaaf: "maaf", ketanya: "katanya", bindah: "pindah", dapet: "dapat",
    karyarku: "karierku", karyark: "karier", menyesoikan: "menyesuaikan",
    mengambangkan: "mengembangkan", kontra: "kontrak",
    berantih: "berhenti", soatuh: "suatu", hidam: "dam",
    lain: "len", menyesalah: "menyesal", dengiatan: "niatan",
    disa: "bisa", alain: "alena", hajar: "ajak",
  })[word] ?? word) ?? [];
}

function alignWords(expected, actual) {
  const scores = Array.from({ length: expected.length + 1 }, () => Array(actual.length + 1).fill(0));
  const steps = Array.from({ length: expected.length + 1 }, () => Array(actual.length + 1).fill(0));
  for (let x = 1; x <= expected.length; x++) { scores[x][0] = x; steps[x][0] = 1; }
  for (let y = 1; y <= actual.length; y++) { scores[0][y] = y; steps[0][y] = 2; }
  for (let x = 1; x <= expected.length; x++) {
    for (let y = 1; y <= actual.length; y++) {
      const match = expected[x - 1].word === actual[y - 1].word;
      const diagonal = scores[x - 1][y - 1] + (match ? 0 : 2.1);
      const dropScript = scores[x - 1][y] + 1;
      const dropAudio = scores[x][y - 1] + 1;
      const score = Math.min(diagonal, dropScript, dropAudio);
      scores[x][y] = score;
      steps[x][y] = score === diagonal ? 3 : score === dropScript ? 1 : 2;
    }
  }
  const hits = [];
  for (let x = expected.length, y = actual.length; x || y;) {
    const step = steps[x][y];
    if (step === 3) { hits.push([expected[x - 1].turn, actual[y - 1]]); x--; y--; }
    else if (step === 1) x--;
    else y--;
  }
  return hits.reverse();
}

function alignTake(take, whisper, name, { conservative = false } = {}) {
  const expected = take.cues.flatMap((cue, turn) => tokenize(cue.text).map((word) => ({ word, turn })));
  const actual = whisper.transcription.flatMap((segment) => tokenize(segment.text).map((word) => ({
    word, from: Math.round(segment.offsets.from * 0.03), to: Math.round(segment.offsets.to * 0.03),
  })));
  const hits = alignWords(expected, actual);
  if (hits.length / expected.length < 0.55) throw new Error(`Low local transcript match for ${name}`);
  const ranges = take.cues.map((_, turn) => hits.filter(([i]) => i === turn).map(([, hit]) => hit));
  const snap = (frame, start) => {
    let best = frame;
    let score = Infinity;
    const beforeLimit = conservative ? (start ? 3 : 1) : 9;
    const afterLimit = conservative ? (start ? 1 : 3) : 10;
    for (let candidate = Math.max(3, frame - beforeLimit); candidate <= Math.min(take.frames - 4, frame + afterLimit); candidate++) {
      const before = take.mouth.slice(candidate - 3, candidate).reduce((sum, value) => sum + value, 0);
      const after = take.mouth.slice(candidate, candidate + 3).reduce((sum, value) => sum + value, 0);
      const edge = start ? before - after : after - before;
      const cost = Math.abs(candidate - frame) * 0.075 + edge;
      if (cost < score) { score = cost; best = candidate; }
    }
    return best;
  };
  const cues = take.cues.map((cue, turn) => {
    const match = ranges[turn];
    if (!match.length) return cue;
    return {
      ...cue,
      from: Math.min(take.frames - 4, Math.max(0, snap(match[0].from, true) - 1)),
      to: Math.min(take.frames, snap(match[match.length - 1].to, false) + 2),
    };
  });
  for (let i = 0; i < cues.length; i++) {
    const cue = cues[i];
    const previous = cues[i - 1];
    const next = cues[i + 1];
    if (previous && cue.from <= previous.from) cue.from = previous.from + 5;
    if (next && cue.to > next.from) cue.to = Math.max(cue.from + 5, next.from);
    cue.to = Math.min(take.frames, Math.max(cue.from + 5, cue.to));
  }
  const firstAudible = take.mouth.findIndex((value, index) => value > 0.035 && (take.mouth[index + 1] ?? 0) > 0.025);
  if (firstAudible >= 0 && firstAudible < cues[0].to - 4) cues[0].from = Math.max(0, firstAudible - 1);
  console.log(`${name}: ${hits.length}/${expected.length} script words matched locally; ${ranges.filter((range) => !range.length).length} unmatched turns`);
  return { ...take, cues };
}

async function main() {
  const manifest = JSON.parse(await fs.readFile(filename, "utf8"));
  const part = process.argv[2] ?? "2";
  if (!/^[2-5]$/.test(part)) throw new Error("Choose a part from 2 to 5.");
  for (const [name, take] of Object.entries(manifest).filter(([id]) => id.startsWith(`part-${part}-`))) {
    const whisper = JSON.parse(await fs.readFile(`scratch/${name}-whisper.json`, "utf8"));
    manifest[name] = alignTake(take, whisper, name);
  }
  await fs.writeFile(filename, JSON.stringify(manifest) + "\n");
}

module.exports = { alignTake };

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
