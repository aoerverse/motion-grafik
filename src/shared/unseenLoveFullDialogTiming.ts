import { UNSEEN_LOVE_FULL_CLIPS, UnseenLoveFullClip } from "./unseenLoveFullTiming";

export interface DialogCue {
  id: string;
  act: number;
  speaker: "ian" | "gracee";
  mode: string;
  file: string;
  text: string;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  mouthCurve: number[];
}

// Visual breathing pauses BEFORE each dialog clip (in frames @ 30fps)
// so silent visual storytelling beats (walking, Randy intro, heartbreak freeze,
// lonely sidewalk, mirror stare, 3-year glow-up montage, cafe arrival) breathe naturally.
const LEAD_IN_FRAMES: Record<string, number> = {
  // ACT 1 — Corridor opening: title card + Ian walking quietly before Gracee calls
  "a1-02-gra": 105, // 3.5s opening establishing shot
  "a1-04-ian": 45,  // 1.5s Gracee runs up waving
  "a1-05-gra": 14,
  "a1-06-ian": 14,
  "a1-07-gra": 14,

  // ACT 2 — Courtyard walk together (4.5s) -> Cafeteria + Randy waving in background (3.8s)
  "a2-03-gra": 255, // 140f courtyard walk + 115f cafeteria Randy intro
  "a2-05-ian": 68,  // 2.25s Ian pauses stirring iced tea, cold chill
  "a2-06-gra": 16,

  // ACT 3 — Rainy Afternoon Classroom (3.5s Ian packing, Gracee runs in)
  "a3-02-gra": 115,
  "a3-03-ian": 14,
  "a3-04-gra": 14,
  "a3-06-ian": 130, // 4.3s SILENT HEARTBREAK: frozen time, rain outside, slow push-in on Ian
  "a3-07-gra": 18,

  // ACT 4 — Lonely dusk sidewalk w/ Gracee+Randy at motorbike (5.5s) -> Midnight mirror stare (3.5s)
  "a4-03-ian-mono": 280,

  // ACT 5 (pure visual 3-year glow-up montage: ~10s) + ACT 6 Cafe arrival (3.5s)
  "a6-02-gra": 415,
  "a6-04-ian": 75,  // 2.5s Ian turns calmly, Gracee stares stunned
  "a6-05-gra": 16,
  "a6-06-ian": 16,
  "a6-08-gra": 95,  // 3.2s transition to seated together with coffee cups
  "a6-10-ian": 78,  // 2.6s Ian looks at her calmly, total peace
};

function buildSchedule(): {
  cues: DialogCue[];
  cueById: Record<string, DialogCue>;
  totalFrames: number;
} {
  const rawMap = new Map<string, UnseenLoveFullClip>();
  for (const c of UNSEEN_LOVE_FULL_CLIPS) {
    if (c.speaker !== "narrator") {
      rawMap.set(c.id, c);
    }
  }

  const orderedIds = Object.keys(LEAD_IN_FRAMES);
  const cues: DialogCue[] = [];
  const cueById: Record<string, DialogCue> = {};
  let cursor = 0;

  for (const id of orderedIds) {
    const raw = rawMap.get(id);
    if (!raw) continue;
    cursor += LEAD_IN_FRAMES[id];
    const startFrame = cursor;
    const endFrame = startFrame + raw.durationFrames;
    const cue: DialogCue = {
      id: raw.id,
      act: raw.act,
      speaker: raw.speaker as "ian" | "gracee",
      mode: raw.mode,
      file: raw.file,
      text: raw.text,
      startFrame,
      endFrame,
      durationFrames: raw.durationFrames,
      mouthCurve: raw.mouthCurve,
    };
    cues.push(cue);
    cueById[id] = cue;
    cursor = endFrame;
  }

  // +210 frames (7.0s) for Act 7 glass door walking-away ending + 105 frames (3.5s) AOERVERSE outro
  const totalFrames = cursor + 315;
  return { cues, cueById, totalFrames };
}

const built = buildSchedule();
export const UNSEEN_LOVE_DIALOG_CUES = built.cues;
export const UNSEEN_LOVE_DIALOG_BY_ID = built.cueById;
export const UNSEEN_LOVE_DIALOG_TOTAL_FRAMES = built.totalFrames;
