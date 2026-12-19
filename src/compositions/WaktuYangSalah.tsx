import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { AOERCharacter } from "../shared/AOERCharacters2D";
import { AVBedroomMidnightV3, AVModernCafeV3, AVMorningParkV3, AVSidewalkLonelyV3 } from "../shared/AOERDramaEnvsV3";
import { AVOfficeWorkV3 } from "../shared/AOERDramaExtendedV3";
import { GraceeAdultV3, IanAdultV3 } from "../shared/AOERDramaV3";
import { chapters, PART_SECONDS, type Speaker } from "./waktuYangSalahStory";
import audioManifest from "./waktuYangSalahAudio.json";
import geminiPart1Manifest from "./waktuYangSalahGeminiPart1.json";
import geminiRemainingManifest from "./waktuYangSalahGeminiRemaining.json";

const FPS = 30;
const PART_FRAMES = PART_SECONDS * FPS;
const TIMING_STRETCH = 1.14;
export const WAKTU_YANG_SALAH_PART_FRAMES = Math.round(PART_FRAMES * TIMING_STRETCH);
export const WAKTU_YANG_SALAH_FRAMES = chapters.length * WAKTU_YANG_SALAH_PART_FRAMES;
export const WAKTU_YANG_SALAH_UPLOAD_FRAMES = 120 * FPS;
export const WAKTU_YANG_SALAH_GEMINI_PREVIEW_FRAMES = 18 * FPS;

type Scene = (typeof chapters)[number]["scenes"][number];
type Clip = { file: string; frames: number; mouth: number[] };
type Cue = { speaker: Speaker; text: string; from: number; to: number; clip?: Clip; rate?: number };
type GeminiTake = Clip & { cues: Cue[] };
type GeminiEntry = { scene: Scene; start: number; end: number; cues: Cue[]; lead: number; take?: GeminiTake };
const clips: Partial<Record<string, Clip>> = audioManifest;
const ink = "#181c24";
const cream = "#f5efe4";
const gold = "#d4a857";
const female = (speaker: Speaker) => speaker === "Alena" || speaker === "Sinta";
const ease = (value: number, start: number, end: number) =>
  interpolate(value, [start, end], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin),
  });

function scenePacing(scene: Scene) {
  const lead = { meet: 4, cafe: 2, park: 3, dream: 8, window: 5, photo: 2, ending: 1 };
  const start = ((lead as Partial<Record<Scene["place"], number>>)[scene.place] ?? 1.2) * FPS;
  const tail = (scene.place === "ending" ? 7 : scene.place === "goodbye" ? 4 : 3) * FPS;
  const gaps = scene.dialogue.map((_, index) => {
    if (scene.place === "park" && (index === 6 || index === 8)) return 34;
    if (scene.place === "news" && index === 6) return 24;
    if (scene.place === "call" && (index === 9 || index === 11)) return 26;
    if (scene.place === "choice" && index === 9) return 34;
    return 6;
  });
  const gapFrames = gaps.reduce((sum, gap) => sum + gap, 0);
  return { start, tail, gaps, gapFrames };
}

function schedule(scene: Scene, uploadedSeconds?: number): Cue[] {
  const upload = uploadedSeconds !== undefined;
  const { start, tail, gaps, gapFrames } = scenePacing(scene);
  const finish = (uploadedSeconds ?? scene.seconds) * FPS - tail;
  const speechFrames = finish - start - gapFrames;
  const weights = scene.dialogue.map(([, text]) => 1.05 + text.split(/\s+/).length * 0.28);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const recorded = scene.dialogue.map(([speaker, text]) => upload ? clips[`${speaker}|${text}`] : undefined);
  const lengths = recorded.map((clip, index) => clip?.frames ?? weights[index] * speechFrames / total);
  const rate = Math.max(1, lengths.reduce((sum, length) => sum + length, 0) / speechFrames);
  const extra = (speechFrames - lengths.reduce((sum, length) => sum + length / rate, 0)) / gaps.length;
  let cursor = start;
  return scene.dialogue.map(([speaker, text], index) => {
    const from = Math.round(cursor);
    cursor += lengths[index] / rate;
    const to = Math.round(cursor);
    cursor += gaps[index] + extra;
    return { speaker, text, from, to, clip: recorded[index], rate };
  });
}

const scenesByChapter = chapters.map((chapter) => {
  let offset = 0;
  return chapter.scenes.map((scene) => {
    const start = offset;
    offset += scene.seconds * FPS;
    return { scene, start, end: offset, cues: schedule(scene) };
  });
});

const COLD_OPEN = 5 * FPS;
const breakupScene = chapters[3].scenes[1];
const breakupQuestion = breakupScene.dialogue[12];
const flashbackClip = clips[`${breakupQuestion[0]}|${breakupQuestion[1]}`];
const flashback = {
  scene: breakupScene,
  start: 0,
  end: COLD_OPEN,
  cues: [{ speaker: breakupQuestion[0], text: breakupQuestion[1], from: 39,
    to: Math.min(118, 39 + (flashbackClip?.frames ?? 66)),
    clip: flashbackClip, rate: Math.max(1, (flashbackClip?.frames ?? 66) / 79) }],
};
const uploadScenes = chapters.map((chapter, part) => {
  const firstFrame = part === 0 ? COLD_OPEN : 0;
  const availableFrames = WAKTU_YANG_SALAH_UPLOAD_FRAMES - firstFrame;
  const needs = chapter.scenes.map((scene) => {
    const { start, tail, gapFrames } = scenePacing(scene);
    const voiceFrames = scene.dialogue.reduce((sum, [speaker, text]) => sum + (clips[`${speaker}|${text}`]?.frames ?? 0), 0);
    return { overhead: start + tail + gapFrames + 2, voiceFrames };
  });
  const overhead = needs.reduce((sum, scene) => sum + scene.overhead, 0);
  const totalVoice = needs.reduce((sum, scene) => sum + scene.voiceFrames, 0);
  const rate = Math.max(1, totalVoice / (availableFrames - overhead));
  const minimum = needs.map((scene) => scene.overhead + scene.voiceFrames / rate);
  const slack = availableFrames - minimum.reduce((sum, frames) => sum + frames, 0);
  const weights = chapter.scenes.map((scene, index) => Math.max(1, scene.seconds * availableFrames / PART_SECONDS - minimum[index]));
  const weightTotal = weights.reduce((sum, weight) => sum + weight, 0);
  let elapsed = 0;
  return chapter.scenes.map((scene, index) => {
    const start = firstFrame + Math.round(elapsed);
    elapsed += minimum[index] + slack * weights[index] / weightTotal;
    const end = firstFrame + Math.round(elapsed);
    return { scene, start, end, cues: schedule(scene, (end - start) / FPS) };
  });
});

const geminiScene = chapters[0].scenes[2];
const geminiStarts = [0.13, 2.08, 2.54, 4.72, 5.93, 8.30, 11.58, 12.51];
const geminiEnds = [1.76, 2.49, 4.30, 5.64, 8.02, 11.30, 12.27, 13.47];
const geminiLead = 48;
const geminiPreviewEntry = {
  scene: geminiScene,
  start: 0,
  end: WAKTU_YANG_SALAH_GEMINI_PREVIEW_FRAMES,
  cues: geminiScene.dialogue.slice(10).map(([speaker, text], index): Cue => ({
    speaker, text,
    from: geminiLead + Math.round(geminiStarts[index] * FPS),
    to: geminiLead + Math.round(geminiEnds[index] * FPS),
  })),
};

const marselTakes = { ...geminiPart1Manifest, ...geminiRemainingManifest } as Partial<Record<string, GeminiTake>>;
const marselPart1Layout = [
  { scene: breakupScene, id: "separation-opening", lead: 42, tail: 70 },
  { scene: chapters[0].scenes[0], id: "first-meeting", lead: 113, tail: 53 },
  { scene: chapters[0].scenes[1], id: "second-meeting", lead: 43, tail: 59 },
  { scene: chapters[0].scenes[2], id: "first-confession", lead: 63, tail: 153 },
];
const marselScenePauses = new Map<Scene["place"], [number, number]>([
  ["park", [110, 117]], ["dream", [242, 84]], ["news", [57, 139]],
  ["workcall", [52, 80]], ["friends", [55, 82]], ["office", [52, 82]], ["videocall", [58, 159]],
  ["reunion", [76, 55]], ["choice", [43, 104]], ["goodbye", [48, 173]],
  ["window", [149, 85]], ["photo", [66, 75]], ["ending", [55, 219]],
]);
const marselPart3Pauses = [[30, 34], [30, 31], [31, 31], [38, 98]];
const marselPart5Pauses = [[55, 82], [52, 52], [149, 85], [66, 75], [55, 219]];
const marselLayouts = [
  marselPart1Layout,
  ...chapters.slice(1).map((chapter, index) => chapter.scenes.map((scene, sceneIndex) => {
    const partPauses = index === 1 ? marselPart3Pauses : index === 3 ? marselPart5Pauses : undefined;
    const [lead, tail] = partPauses?.[sceneIndex] ?? marselScenePauses.get(scene.place) ?? [48, 90];
    return { scene, id: `part-${index + 2}-${scene.place}`, lead, tail };
  })),
];
const marselEntries = marselLayouts.map((layout) => layout.reduce<GeminiEntry[]>((entries, { scene, id, lead, tail }) => {
  const take = marselTakes[id];
  const start = entries[entries.length - 1]?.end ?? 0;
  const end = start + lead + (take?.frames ?? scene.seconds * FPS) + tail;
  entries.push({
    scene, start, end, lead, take,
    cues: take?.cues.map((cue) => ({ ...cue, from: cue.from + lead, to: cue.to + lead })) ?? [],
  });
  return entries;
}, []));
export const WAKTU_YANG_SALAH_MARSEL_FRAMES = marselEntries.map((entries) => entries[entries.length - 1].end);
export const WAKTU_YANG_SALAH_MARSEL_PART1_FRAMES = WAKTU_YANG_SALAH_MARSEL_FRAMES[0];

function MarselAudio({ entry }: { entry: GeminiEntry }) {
  const place = entry.scene.place;
  const confession = place === "call" ? entry.cues[10] : place === "park" ? entry.cues[2] : undefined;
  const breakup = place === "choice" && entry.cues.length > 2 ? entry.cues[12] : undefined;
  const footsteps = place === "meet" || place === "dream" || place === "window";
  const notification = place === "call" || place === "news" || place === "videocall" || place === "photo";
  const separatelyBalanced = entry.take?.file.includes("/part4-r3/");
  const voiceLevel = separatelyBalanced ? 0.94 : place === "reunion" ? 0.89 : place === "goodbye" ? 0.68 : 0.94;
  return <>
    {entry.take && <Sequence from={entry.lead} durationInFrames={entry.take.frames}>
      <Audio src={staticFile(entry.take.file)} volume={voiceLevel} />
    </Sequence>}
    {footsteps && <Sequence from={21} durationInFrames={57}>
      <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-footsteps-soft.wav")} volume={place === "meet" ? 0.28 : 0.19} />
    </Sequence>}
    {place === "window" && entry.take?.file.includes("/part5-r3/") && <Sequence from={82} durationInFrames={56}>
      <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-footsteps-soft.wav")} volume={0.11} />
    </Sequence>}
    {notification && <Sequence from={13} durationInFrames={15}>
      <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-notif-pop.wav")} volume={place === "call" ? 0.29 : 0.16} />
    </Sequence>}
    {confession && <Sequence from={Math.max(0, confession.from - 34)} durationInFrames={47}>
      <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-heartbeat.wav")}
        volume={(frame) => 0.22 * (1 - ease(frame, 33, 47))} />
    </Sequence>}
    {breakup && <Sequence from={Math.max(0, breakup.from - 18)} durationInFrames={34}>
      <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-heart-drop.wav")}
        volume={(frame) => 0.10 * (1 - ease(frame, 24, 34))} />
    </Sequence>}
  </>;
}

const sound = {
  cafe: "assets/waktu-yang-salah/sfx/cafe-recorded.wav",
  cup: "assets/waktu-yang-salah/sfx/cup-recorded.wav",
  buzz: "assets/waktu-yang-salah/sfx/phone-buzz.wav",
  steps: Array.from({ length: 4 }, (_, i) => `assets/waktu-yang-salah/sfx/step-recorded-${i + 1}.wav`),
  heart: "assets/unseen-love-extended/sfx/sfx-heartbeat.wav",
};

function SceneAudio({ entry, duration }: { entry: (typeof uploadScenes)[number][number]; duration: number }) {
  const { scene, cues } = entry;
  const place = scene.place;
  const inCafe = ["meet", "cafe", "reunion", "choice", "goodbye", "window"].includes(place);
  const effects: { file: string; from: number; frames: number; volume: number }[] = [];
  const footsteps = (start: number, end: number, stride: number, volume: number, variant: number) => {
    let step = variant;
    for (let frame = start; frame < end; frame += stride) {
      effects.push({ file: sound.steps[step % sound.steps.length], from: Math.round(frame - 2), frames: 9, volume });
      step++;
    }
  };
  if (place === "meet") footsteps(20, 100, Math.PI / 0.23, 0.15, 0);
  if (place === "dream") {
    footsteps(18, 172, Math.PI / 0.28, 0.13, 1);
    footsteps(24, 186, Math.PI / 0.23, 0.09, 3);
  }
  if (place === "window") footsteps(26, 138, Math.PI / 0.28, 0.14, 2);
  if (place === "meet" || place === "reunion") effects.push({ file: sound.cup, from: 107, frames: 15, volume: 0.14 });
  if (place === "call" || place === "news" || place === "videocall") effects.push({ file: sound.buzz, from: 8, frames: 24, volume: 0.08 });
  const confession = place === "call" ? cues[10] : place === "park" ? cues[2] : undefined;
  if (confession) effects.push({ file: sound.heart, from: Math.max(0, confession.from - 38), frames: 56, volume: 0.22 });

  return <>
    {inCafe && <Audio src={staticFile(sound.cafe)} volume={(frame) =>
      0.075 * ease(frame, 0, 20) * (1 - ease(frame, duration - 36, duration - 6))} />}
    {cues.map((cue) => cue.clip && <Sequence key={cue.from} from={cue.from} durationInFrames={Math.max(1, cue.to - cue.from + 1)}>
      <Audio src={staticFile(cue.clip.file)} playbackRate={cue.rate} volume={(frame) =>
        0.92 * (frame === 0 ? 0.8 : 1) * (1 - ease(frame, cue.to - cue.from - 1, cue.to - cue.from + 1))} />
    </Sequence>)}
    {effects.map((effect, index) => <Sequence key={index} from={effect.from} durationInFrames={effect.frames}>
      <Audio src={staticFile(effect.file)} volume={(frame) => effect.volume * ease(frame, 0, 1) * (1 - ease(frame, effect.frames - 3, effect.frames))} />
    </Sequence>)}
  </>;
}

type Acting = { mouth: number; gaze: number; tilt: number; hand: number };

function Cast({ name, x, y, frame, scale, left, pose, mood, talking = 0, alenaAct, tears, acting }: {
  name: Speaker;
  x: number;
  y: number;
  scale: number;
  frame: number;
  left: boolean;
  pose: "idle" | "sit" | "walk" | "phone";
  mood: "warm" | "tense" | "quiet";
  talking?: number;
  alenaAct?: { tilt: number; gesture: number; glance: number; surprise?: boolean };
  tears?: number;
  acting?: Acting;
}) {
  const facing = left ? "left" : "right";
  const lookX = acting?.gaze ?? (mood === "tense" ? -2 : 4);
  if (name === "Damar") {
    return <IanAdultV3 x={x} y={y} scale={scale} frame={frame} facing={facing}
      view={pose === "walk" ? "side" : "front"} pose={pose} outfit={mood === "warm" ? "casual" : "cafe"}
      expression={mood === "warm" ? "warm" : mood === "tense" ? "focused" : "calm"}
      lookX={lookX} mouthOpen={talking} perfect />;
  }
  if (name === "Alena") {
    return <GraceeAdultV3 x={x} y={y} scale={scale} frame={frame} facing={facing} pose={pose}
      expression={alenaAct?.surprise ? "surprised" : tears ? "quiet" : mood === "warm" ? "warm" : mood === "tense" ? "quiet" : "nostalgic"}
      lookX={alenaAct?.glance ?? lookX} mouthOpen={talking} headTilt={alenaAct?.tilt ?? acting?.tilt} gesture={alenaAct?.gesture ?? acting?.hand}
      hairStyle="shoulder-length" tears={tears} />;
  }
  return <AOERCharacter character={name === "Bagas" ? "cheerful" : "female"}
    x={x} y={y} scale={scale * (acting ? 0.97 : 0.9)} facing={facing} frame={frame}
    pose={pose === "sit" ? "sit_block" : pose} femaleOutfit="pants"
    performance={acting} expression={mood === "warm" ? "smile" : "neutral"} />;
}

function CafeChairs() {
  return <g stroke={ink} strokeWidth={5}>
    {[300, 780].map((x) => <g key={x}>
      <path d={`M ${x - 83} 1494 v -197 q 0 -24 18 -24 h 95 q 18 0 18 24 v 197 Z`} fill="#825d4a" />
      <path d={`M ${x - 72} 1485 v 112 m 119 -112 v 112`} fill="none" strokeWidth={11} />
    </g>)}
  </g>;
}

function SeatedLegs({ x, y = 1460, facing, light }: { x: number; y?: number; facing: number; light?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${facing} 1)`} stroke={ink} strokeWidth="5">
    <path d="M -40 -30 H 26 Q 52 -30 53 0 L 44 101 H 15 L 17 10 H -40 Z" fill={light ? "#534951" : "#364251"} />
    <path d="M -15 -20 H 48 Q 72 -20 68 4 L 63 113 H 34 L 37 14 H -15 Z" fill={light ? "#635659" : "#465467"} />
    <path d="M 14 91 H 43 L 58 107 Q 61 117 46 117 H 13 Z M 34 104 H 63 L 78 122 Q 81 132 66 132 H 33 Z" fill={light ? "#e3d1be" : "#32313a"} />
  </g>;
}

function CafeFurniture({ frame, empty }: { frame: number; empty: boolean }) {
  return <g stroke={ink} strokeWidth={5}>
    {empty && <ellipse cx="540" cy="1588" rx="238" ry="31" fill="#181c2433" stroke="none" />}
    <path d="M 521 1378 h38 l17 199 h-72 Z" fill="#55413d" />
    <ellipse cx="540" cy="1380" rx="217" ry="35" fill="#71503f" />
    <ellipse cx="540" cy="1368" rx="217" ry="28" fill="#aa7756" />
    {!empty && [453, 619].map((x, i) => <g key={x} transform={`translate(${x},1351)`}>
      <ellipse cx="0" cy="7" rx="36" ry="8" fill="#dac6ac" strokeWidth={2} />
      <path d="M 16 -26 C 51 -39 46 2 15 0" fill="none" stroke="#f5efe4" strokeWidth={7} />
      <path d="M -23 -35 H 24 L 17 2 Q 0 12 -16 2 Z" fill={cream} strokeWidth={3} />
      <path d={`M 0 -43 Q ${-11 + Math.sin(frame / 13 + i) * 6} -63 5 -81`} fill="none" stroke="#fff4df" opacity={0.48} strokeWidth={4} />
    </g>)}
  </g>;
}

function PhoneInsert({ frame, remembered, small = false, voiceMessage = false }: { frame: number; remembered: boolean; small?: boolean; voiceMessage?: boolean }) {
  const progress = ease(frame, 0, 20);
  return <g transform={small ? "translate(745 1150) scale(0.52)" : `translate(540,${1060 + 55 * (1 - progress)}) rotate(-6)`} opacity={progress}>
    <rect x="-177" y="-285" width="354" height="565" rx="46" fill="#171d29" stroke="#788394" strokeWidth="7" />
    <rect x="-154" y="-254" width="308" height="503" rx="27" fill="#352d3c" />
    <rect x="-42" y="-266" width="84" height="13" rx="6" fill="#0c1119" />
    <text x="0" y="-170" textAnchor="middle" fill={cream} fontSize="24" fontFamily="sans-serif">{remembered ? "Kenangan" : "Panggilan berlangsung"}</text>
    {remembered ? <>
      <rect x="-129" y="-128" width="258" height="284" rx="8" fill="#ad7e61" />
      <Cast name="Damar" x={-57} y={125} scale={0.65} frame={frame} left={false} pose="idle" mood="warm" />
      <Cast name="Alena" x={59} y={125} scale={0.65} frame={frame} left pose="idle" mood="warm" />
    </> : <>
      <circle cx="0" cy="-23" r={63 + Math.sin(frame / 14) * 5} fill="#514559" />
      <circle cx="0" cy="-23" r="48" fill="#8e695f" />
      <path d="M -15 -43 Q -24 -8 15 1 L 27 -9 L 14 -21 L 5 -15 Q -3 -18 -5 -28 L 0 -36 Z" fill={cream} />
      <circle cx="0" cy="155" r="28" fill="#b6565c" />
    </>}
    {voiceMessage && <>
      <rect x="-116" y="171" width="232" height="49" rx="20" fill="#f5efe4" />
      <circle cx="-88" cy="195" r="13" fill="#a45757" opacity={0.68 + Math.sin(frame * 0.13) * 0.29} />
      <text x="6" y="202" textAnchor="middle" fill={ink} fontSize="18" fontFamily="sans-serif">Pesan suara</text>
    </>}
  </g>;
}

function House({ frame }: { frame: number }) {
  return <g transform={`translate(540 ${1080 + (1 - ease(frame, 0, 40)) * 40})`} stroke={ink} strokeWidth={7}>
    <ellipse cy="385" rx="400" ry="61" fill="#40493c" stroke="none" />
    <path d="M -315 350 H 315 V 40 L 0 -175 L -315 40 Z" fill="#d8b698" />
    <path d="M -370 60 L 0 -206 L 370 60" fill="none" stroke="#594552" strokeWidth="32" strokeLinejoin="round" />
    <rect x="-59" y="139" width="118" height="210" rx="5" fill="#735344" />
    {[-237, 107].map((x) => <g key={x}><rect x={x} y="110" width="129" height="119" fill="#ebc57e" /><path d={`M ${x + 64} 110 v119 m-64 -60 h129`} /></g>)}
    {[-310, -225, 210, 295].map((x, i) => <g key={x} transform={`translate(${x},360) rotate(${Math.sin(frame * 0.06 + i) * 7})`}>
      <path d="M 0 0 V -70" stroke="#52614a" /><circle cy="-71" r="18" fill={i % 2 ? "#c68466" : gold} strokeWidth="3" />
    </g>)}
  </g>;
}

function DramaFrame({ part, local, upload = false, geminiPreview = false, marsel = false }: {
  part: number;
  local: number;
  upload?: boolean;
  geminiPreview?: boolean;
  marsel?: boolean;
}) {
  const coldOpen = part === 0 && (marsel ? local < marselEntries[0][0].end : upload && local < COLD_OPEN);
  const entries = upload ? uploadScenes[part] : scenesByChapter[part];
  const marselEntry = marsel ? marselEntries[part].find(({ end }) => local < end) : undefined;
  const entry = marselEntry ?? (geminiPreview ? geminiPreviewEntry
    : coldOpen ? flashback : entries.find(({ end }) => local < end) ?? entries[0]);
  const { scene, cues } = entry;
  const frame = local - entry.start;
  const sceneFrames = entry.end - entry.start;
  const active = cues.find((cue) => frame >= cue.from && frame < cue.to);
  const place = scene.place;
  const isPhone = ["call", "workcall", "videocall", "dream", "news"].includes(place) || (upload && place === "ending");
  const isCafe = ["meet", "cafe", "reunion", "choice", "goodbye", "window"].includes(place);
  const isPark = place === "park" || place === "friends";
  const isOpening = place === "meet" && frame < 105;
  const montage = place === "dream" && frame < 216;
  const houseCue = cues[4];
  const houseEnd = cues[7];
  const houseOpacity = place === "dream" && houseCue && houseEnd
    ? ease(frame, houseCue.from - 15, houseCue.from + 30) * (1 - ease(frame, houseEnd.to, houseEnd.to + 32))
    : 0;
  const quiet = coldOpen || part >= 3;
  const mood = coldOpen || place === "choice" || place === "goodbye" || part === 2 ? "tense" : quiet ? "quiet" : "warm";
  const people: [Speaker, Speaker] = place === "office" ? ["Sinta", "Alena"] : place === "friends" ? ["Damar", "Bagas"] : ["Damar", "Alena"];
  const cueTime = active ? frame - active.from : 0;
  const mouth = (name: Speaker) => {
    if (active?.speaker !== name) return 0;
    if (marselEntry?.take) return marselEntry.take.mouth[frame - marselEntry.lead] ?? 0;
    if (active.clip) return active.clip.mouth[Math.floor(cueTime * (active.rate ?? 1))] ?? 0;
    return (0.07 + Math.max(0, Math.sin(cueTime * 0.31)) * 0.30) *
      ease(cueTime, 0, 8) * (1 - ease(frame, active.to - 10, active.to));
  };
  const drift = Math.sin(frame / 180) * 5;
  const friendsScene = place === "friends" || place === "office";
  const exchange = active ? cues.indexOf(active) : -1;
  const acting = (name: Speaker): Acting => {
    const speaking = active?.speaker === name;
    const turnLength = active ? active.to - active.from : 0;
    const response = active ? Math.sin(Math.PI * ease(cueTime, 0, Math.min(turnLength, 34))) : 0;
    const emphasis = active ? Math.sin(Math.PI * ease(cueTime, 4, Math.max(12, Math.min(turnLength - 2, 54)))) : 0;
    const phase = name === "Bagas" || name === "Sinta" ? 0.8 : 0;
    return {
      mouth: mouth(name),
      gaze: 3.4 + Math.sin(frame * 0.027 + phase) * 0.8 - (speaking ? 0 : response * 1.3),
      tilt: Math.sin(frame * 0.05 + phase) * 1.8 + (speaking ? -emphasis * 3.5 : response * 5),
      hand: speaking ? emphasis * (exchange % 3 === 1 ? 0.8 : 0.52) : 0,
    };
  };
  const isProposal = place === "park";
  const proposalQuestion = cues[5]?.from ?? 180;
  const proposalAnswer = cues[9]?.from ?? 780;
  const leanIn = isProposal ? ease(frame, proposalQuestion - 24, proposalQuestion + 30) : 0;
  const release = isProposal ? ease(frame, proposalAnswer + 8, proposalAnswer + 88) : 0;
  const surprise = isProposal && frame >= proposalQuestion && frame < proposalAnswer;
  const alenaAct = {
    tilt: leanIn * -6 + release * 9,
    gesture: (active?.speaker === "Alena" ? Math.sin(Math.PI * ease(cueTime, 0, active.to - active.from)) : 0) * 0.57,
    glance: 4 + leanIn * 2 - release * 3,
    surprise,
  };
  const tearsStart = coldOpen ? 44 : place === "choice" ? cues[9]?.from ?? 650 : place === "goodbye" ? 23 : Infinity;
  const tears = upload && Number.isFinite(tearsStart) ? ease(frame, tearsStart, tearsStart + 44) : 0;
  const closeFocus = friendsScene ? ease(frame, sceneFrames * 0.21, sceneFrames * 0.33) : 0;
  const zoom = 1.10 + 0.025 * ease(frame, 0, sceneFrames) + leanIn * 0.09 + tears * 0.105 + closeFocus * 0.13;
  const startFade = !coldOpen && (place === "choice" || place === "goodbye") ? 1 : ease(frame, 0, 17);
  const endFade = !coldOpen && (place === "reunion" || place === "choice") ? 1 : 1 - ease(frame, sceneFrames - 34, sceneFrames - 12);
  const partFrames = marsel ? WAKTU_YANG_SALAH_MARSEL_FRAMES[part] : upload ? WAKTU_YANG_SALAH_UPLOAD_FRAMES : PART_FRAMES;
  const lastCard = local >= partFrames - 73;
  const showSplit = isPhone && !montage;
  const holdTable = upload && place === "ending" && frame >= (cues[cues.length - 1]?.to ?? sceneFrames) + 8;
  const memoryInsert = marselEntry?.take?.file.includes("/part5-r3/") ? Math.max(151, (cues[1]?.from ?? 235) - 5) : 235;
  const x2 = isOpening ? 1170 - 395 * ease(frame, 10, 102) : 780;

  return <AbsoluteFill style={{ background: ink, color: cream, fontFamily: "Arial, sans-serif" }}>
    {geminiPreview && <>
      <Sequence from={geminiLead} durationInFrames={408}>
        <Audio src={staticFile("assets/waktu-yang-salah/audition/gemini-puck-sulafat.wav")} volume={0.94} />
      </Sequence>
      <Sequence from={7} durationInFrames={45}>
        <Audio src={staticFile(sound.heart)} volume={(f) => 0.16 * (1 - ease(f, 31, 45))} />
      </Sequence>
    </>}
    {marsel && marselEntries[part].map((item) =>
      <Sequence key={item.start} from={item.start} durationInFrames={item.end - item.start}>
        <MarselAudio entry={item} />
      </Sequence>)}
    {upload && !marsel && (coldOpen ? <SceneAudio entry={flashback} duration={COLD_OPEN} /> : entries.map((item) =>
      <Sequence key={item.start} from={item.start} durationInFrames={item.end - item.start}>
        <SceneAudio entry={item} duration={item.end - item.start} />
      </Sequence>))}
    <AbsoluteFill style={{ opacity: startFade * endFade, transform: `translate(${drift - leanIn * 33}px, ${-57 - leanIn * 12}px) scale(${zoom})`, transformOrigin: "50% 61%" }}>
      {isCafe && <AVModernCafeV3 frame={frame} />}
      {(isPark || montage) && <AVMorningParkV3 frame={frame} />}
      {place === "office" && <AVOfficeWorkV3 frame={frame} />}
      {((showSplit && !holdTable) || place === "photo") && <AVBedroomMidnightV3 frame={frame} />}
      {place === "ending" && !upload && <AVSidewalkLonelyV3 frame={frame} />}
      {holdTable && <AVModernCafeV3 frame={frame} />}
      {showSplit && !holdTable && <AbsoluteFill style={{ clipPath: "polygon(0 0, 54% 0, 46% 100%, 0 100%)" }}>
        <AVOfficeWorkV3 frame={frame + 140} night={place !== "news"} />
      </AbsoluteFill>}
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute" }}>
        {isCafe && place !== "window" && <>
          <CafeChairs />
          <SeatedLegs x={300} facing={1} />
          {!isOpening && <SeatedLegs x={780} facing={-1} light />}
          <Cast name="Damar" x={300} y={1535} scale={2.34} frame={frame} left={false} pose="sit" mood={mood} talking={mouth("Damar")} />
          <Cast name="Alena" x={x2} y={isOpening ? 1515 : 1535} scale={2.25} frame={frame} left pose={isOpening ? "walk" : "sit"} mood={mood} talking={mouth("Alena")}
            tears={tears} alenaAct={tears > 0 ? { tilt: tears * 13, glance: -5, gesture: 0 } : undefined} />
          <CafeFurniture frame={frame} empty={false} />
        </>}
        {isPark && <>
          <ellipse cx="540" cy="1570" rx="390" ry="35" fill="#181c242e" />
          <path d="M 223 1450 v 105 m 630 -105 v 105" stroke={ink} strokeWidth="18" />
          <path d="M 188 1280 H 892 V 1420 H 188 Z M 155 1420 H 925 V 1455 H 155 Z" fill="#98715f" stroke={ink} strokeWidth="7" />
          <path d="M 198 1325 H 880 M 198 1371 H 880" stroke="#674b41" strokeWidth="5" opacity="0.65" />
          <SeatedLegs x={335} y={1416} facing={1} />
          {isProposal && <SeatedLegs x={745 - release * 16} y={1416} facing={-1} light />}
          <Cast name={people[0]} x={335} y={1560} scale={2.25} frame={frame} left={false} pose="sit" mood={mood}
            talking={mouth(people[0])} acting={friendsScene ? acting(people[0]) : undefined} />
          <Cast name={people[1]} x={745 - (isProposal ? release * 16 : closeFocus * 28)} y={1560} scale={2.25} frame={frame + (friendsScene ? 37 : 0)} left pose="sit" mood={mood}
            talking={mouth(people[1])} acting={friendsScene ? acting(people[1]) : undefined} alenaAct={isProposal ? alenaAct : undefined} />
        </>}
        {place === "office" && people.map((name, i) => <Cast key={name} name={name}
          x={341 + i * 386 + (i ? -1 : 1) * closeFocus * 16} y={1460 + i * 16} scale={2.3} frame={frame + i * 27}
          left={i === 1} pose="idle" mood={mood} talking={mouth(name)} acting={acting(name)} />)}
        {showSplit && !holdTable && <>
          <path d="M 585 0 L 496 1920" stroke="#a88e87" strokeOpacity="0.65" strokeWidth="4" />
          <Cast name="Damar" x={265} y={1460} scale={2.17} frame={frame} left={false} pose="phone" mood={mood} talking={mouth("Damar")} />
          <Cast name="Alena" x={795} y={1460} scale={2.15} frame={frame} left pose="phone" mood={mood} talking={mouth("Alena")}
            alenaAct={{ tilt: place === "news" ? -4 + 6 * ease(frame, 300, 430) : -3, glance: 2, gesture: 0 }} />
          {frame < 57 && <PhoneInsert frame={frame} remembered={false} small />}
        </>}
        {montage && <g opacity={1 - ease(frame, 190, 216)}>
          <Cast name="Damar" x={275 + 230 * ease(frame, 8, 177)} y={1480} scale={1.8} frame={frame} left={false} pose={frame < 177 ? "walk" : "idle"} mood="warm" />
          <Cast name="Alena" x={470 + 230 * ease(frame, 14, 188)} y={1486} scale={1.75} frame={frame + 8} left={false} pose={frame < 188 ? "walk" : "idle"} mood="warm" />
        </g>}
        {houseOpacity > 0 && <g opacity={houseOpacity} transform="translate(280 205) scale(.48)">
          <rect x="26" y="30" width="1028" height="1280" rx="45" fill="#a87572" stroke={cream} strokeWidth="6" />
          <circle cx="844" cy="295" r="107" fill="#f4c887" opacity="0.58" />
          <g transform="translate(0 -245)"><House frame={frame - (houseCue?.from ?? 0)} /></g>
        </g>}
        {place === "window" && <>
          <CafeChairs />
          <CafeFurniture frame={frame} empty />
          {frame < memoryInsert && <Cast name="Damar" x={-115 + 360 * ease(frame, 0, 145)} y={1460} scale={1.95} frame={frame} left={false} pose={frame < 145 ? "walk" : "idle"} mood="quiet" talking={mouth("Damar")} />}
          {frame >= memoryInsert && <PhoneInsert frame={frame - memoryInsert} remembered voiceMessage={upload && !!active} />}
        </>}
        {place === "photo" && <PhoneInsert frame={frame} remembered voiceMessage={upload && !!active} />}
        {holdTable && <><CafeChairs /><CafeFurniture frame={frame} empty /></>}
        {place === "ending" && !upload && <>
          <Cast name="Damar" x={390 - 460 * ease(frame, 70, 675)} y={1500} scale={1.96} frame={frame} left pose={frame < 70 ? "idle" : "walk"} mood="quiet" />
          <Cast name="Alena" x={688 + 470 * ease(frame, 70, 685)} y={1491} scale={1.88} frame={frame + 9} left={false} pose={frame < 70 ? "idle" : "walk"} mood="quiet" />
        </>}
      </svg>
      <AbsoluteFill style={{ background: quiet
        ? "linear-gradient(180deg,#20283938,transparent 48%,#0e111b58)"
        : "linear-gradient(180deg,#38202c19,transparent 50%,#0e111b42)" }} />
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#10131bc7,transparent 26%,transparent 70%,#10131baf)" }} />
    {!coldOpen && (scene.label || (upload && part === 0 && place === "meet")) && frame < 108 &&
      <div style={{ position: "absolute", top: 143, left: 76, right: 76, fontSize: 30,
        opacity: ease(frame, 8, 25) * (1 - ease(frame, 83, 108)), textShadow: "0 2px 12px #000" }}>
        {upload && part === 0 && place === "meet" ? "Beberapa bulan sebelumnya" : scene.label}
      </div>}
    {active && !lastCard && <div style={{ position: "absolute", left: 72, right: 72, bottom: 168, display: "grid", justifyItems: "center", gap: 13 }}>
      <span style={{ color: female(active.speaker) ? "#efb3a0" : "#b8cfe8", fontWeight: 700, fontSize: 26, letterSpacing: 4, textShadow: "0 2px 8px #000" }}>{active.speaker.toUpperCase()}</span>
      <div style={{ maxWidth: 875, textAlign: "center", background: "#151925ed", border: "1px solid #f5efe43a", padding: "16px 27px", borderRadius: 16, fontSize: 40, lineHeight: 1.24, fontWeight: 650, textWrap: "balance" }}>{active.text}</div>
    </div>}
    {lastCard && <AbsoluteFill style={{ background: "#000", justifyContent: "center", alignItems: "center", opacity: ease(local, partFrames - 73, partFrames - 53) }}>
      <div style={{ color: cream, fontFamily: "Georgia, serif", fontSize: 43, opacity: ease(local, partFrames - 48, partFrames - 34) }}>
        {part === chapters.length - 1 ? "Tamat" : "Bersambung"}
      </div>
    </AbsoluteFill>}
  </AbsoluteFill>;
}

export function WaktuYangSalah() {
  const global = useCurrentFrame();
  return <DramaFrame part={Math.floor(global / WAKTU_YANG_SALAH_PART_FRAMES)}
    local={(global % WAKTU_YANG_SALAH_PART_FRAMES) * PART_FRAMES / WAKTU_YANG_SALAH_PART_FRAMES} />;
}

export function WaktuYangSalahPart2Preview() {
  const global = useCurrentFrame();
  return <DramaFrame part={1} local={global * PART_FRAMES / WAKTU_YANG_SALAH_PART_FRAMES} />;
}

export function WaktuYangSalahUpload({ part }: { part: number }) {
  const local = useCurrentFrame();
  return <DramaFrame part={part} local={local} upload />;
}

export function WaktuYangSalahGeminiPreview() {
  const local = useCurrentFrame();
  return <DramaFrame part={0} local={local} geminiPreview />;
}

export function WaktuYangSalahMarselPart1() {
  const local = useCurrentFrame();
  return <DramaFrame part={0} local={local} upload marsel />;
}

export function WaktuYangSalahMarsel({ part }: { part: number }) {
  const local = useCurrentFrame();
  return <DramaFrame part={part} local={local} upload marsel />;
}
