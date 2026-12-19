import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  GraceeAdultV3,
  GraceeV3,
  IanAdultV3,
  IanV3,
  MarselSwimmerV3,
  RandyV3,
} from "../shared/AOERDramaV3";
import {
  AVBedroomMidnightV3,
  AVBedroomMirrorV3,
  AVCafeteriaV3,
  AVCorridorV3,
  AVModernCafeV3,
  AVMorningParkV3,
  AVRainyClassroomV3,
  AVSchoolCourtyardV3,
  AVSidewalkLonelyV3,
} from "../shared/AOERDramaEnvsV3";
import {
  AVGymRoomV3,
  AVOfficeWaitingV3,
  AVOfficeWorkV3,
  AVRainyCarInteriorV3,
  AVShowroomCarV3,
  AVSunsetParkingV3,
  AVSwimmingPoolV3,
  V3Americano4ShotCup,
  V3CareerStatusPopup,
  V3InstagramStoryPopup,
  V3TypingDeleteChatPopup,
  V3VectorGalleryPopup,
  V3WaitingWhatsAppPopup,
} from "../shared/AOERDramaExtendedV3";
import {
  MARSEL_FINAL_BATCHES,
  MarselAudioBatch,
} from "../shared/marselFinalTiming";

// Final 10-Act Master with Real Multi-Speaker Character Voices + Seamless Rain + Rich SFX (Zero Piano, Zero Narrator)
export const UNSEEN_LOVE_EXTENDED_TOTAL_FRAMES = 6380; // 3m 32.7s @ 30 FPS

interface ScheduledVoiceBatch {
  batch: MarselAudioBatch;
  startFrame: number;
  isMonolog?: boolean;
}

const VOICE_SCHEDULE: ScheduledVoiceBatch[] = [
  { batch: MARSEL_FINAL_BATCHES["marsel-act1"], startFrame: 70 },          // 70..589 (519f)
  { batch: MARSEL_FINAL_BATCHES["marsel-act2"], startFrame: 815 },         // 815..1432 (617f)
  { batch: MARSEL_FINAL_BATCHES["ext-act3"], startFrame: 1790, isMonolog: true }, // 1790..1934 (144f)
  { batch: MARSEL_FINAL_BATCHES["ext-act4"], startFrame: 2235, isMonolog: true }, // 2235..2478 (243f)
  { batch: MARSEL_FINAL_BATCHES["marsel-act5"], startFrame: 2565 },        // 2565..3178 (613f)
  { batch: MARSEL_FINAL_BATCHES["ext-act6"], startFrame: 3585, isMonolog: true }, // 3585..3836 (251f)
  { batch: MARSEL_FINAL_BATCHES["ext-act7"], startFrame: 3885, isMonolog: true }, // 3885..4182 (297f)
  { batch: MARSEL_FINAL_BATCHES["marsel-act8-breakup"], startFrame: 5165 },// 5165..5363 (198f)
  { batch: MARSEL_FINAL_BATCHES["marsel-act9"], startFrame: 5435 },        // 5435..6217 (782f)
];

function winOp(frame: number, start: number, end: number, fade = 12): number {
  if (frame < start - fade || frame > end + fade) return 0;
  const fi =
    start === 0
      ? 1
      : interpolate(frame, [start - fade, start + 3], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const fo =
    end >= UNSEEN_LOVE_EXTENDED_TOTAL_FRAMES - 8
      ? 1
      : interpolate(frame, [end - 3, end + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

interface ActiveCue {
  speaker: "marsel" | "gracee" | "randy";
  text: string;
  isMonolog: boolean;
}

function getSyncedSpeech(frame: number): {
  cue: ActiveCue | null;
  marselMouth: number;
  graceeMouth: number;
  randyMouth: number;
} {
  for (const item of VOICE_SCHEDULE) {
    const rel = frame - item.startFrame;
    if (rel >= 0 && rel < item.batch.durationFrames) {
      const mVal = item.batch.mouthCurve[rel] || 0;
      const line =
        item.batch.lines.find((l) => rel >= l.relStart && rel < l.relEnd) ||
        item.batch.lines[item.batch.lines.length - 1];
      const spk = line.speaker;
      return {
        cue: { speaker: spk, text: line.text, isMonolog: Boolean(item.isMonolog) },
        marselMouth: spk === "marsel" ? mVal : 0,
        graceeMouth: spk === "gracee" ? mVal : 0,
        randyMouth: spk === "randy" ? mVal : 0,
      };
    }
  }
  return { cue: null, marselMouth: 0, graceeMouth: 0, randyMouth: 0 };
}

const MarselSubtitleBar: React.FC<{ cue: ActiveCue }> = ({ cue }) => {
  const isMarsel = cue.speaker === "marsel";
  const isRandy = cue.speaker === "randy";
  const label = isMarsel
    ? cue.isMonolog
      ? "MARSEL (dalam hati)"
      : "MARSEL"
    : isRandy
      ? "RANDY"
      : "GRACEE";
  const badgeBg = isMarsel ? "#5E9ED6" : isRandy ? "#D97575" : "#E5AE6A";

  return (
    <div
      style={{
        position: "absolute",
        left: 52,
        right: 52,
        bottom: 205,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: badgeBg,
          color: "#141A24",
          fontFamily: "'Inter', 'Segoe UI', sans-serif",
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 1.5,
          padding: "5px 18px",
          borderRadius: 999,
          marginBottom: 10,
          boxShadow: "0 4px 12px rgba(0,0,0,0.35)",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "'Inter', 'Segoe UI', sans-serif",
          fontSize: 42,
          fontWeight: 800,
          fontStyle: cue.isMonolog ? "italic" : "normal",
          color: "#FFFFFF",
          textAlign: "center",
          lineHeight: 1.25,
          textShadow:
            "0 4px 14px rgba(0,0,0,0.85), -2px -2px 0 #141A24, 2px -2px 0 #141A24, -2px 2px 0 #141A24, 2px 2px 0 #141A24",
        }}
      >
        {cue.text}
      </div>
    </div>
  );
};

const ChapterCard: React.FC<{
  title: string;
  subtitle?: string;
  opacity: number;
}> = ({ title, subtitle, opacity }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: 165,
        opacity,
        padding: "18px 26px",
        backgroundColor: "rgba(18, 24, 36, 0.86)",
        borderLeft: "5px solid #D4A857",
        borderRadius: "0 14px 14px 0",
        boxShadow: "0 14px 36px rgba(0, 0, 0, 0.35)",
      }}
    >
      <div
        style={{
          fontFamily: "'Inter', 'Segoe UI', sans-serif",
          fontSize: 21,
          fontWeight: 700,
          letterSpacing: 3.5,
          color: "#D4A857",
          textTransform: "uppercase",
        }}
      >
        {subtitle || "AOERVERSE DRAMA"}
      </div>
      <div
        style={{
          fontFamily: "'Inter', 'Segoe UI', sans-serif",
          fontSize: 36,
          fontWeight: 800,
          color: "#FAF7F0",
          marginTop: 5,
        }}
      >
        {title}
      </div>
    </div>
  );
};

export const UnseenLoveExtended: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, marselMouth, graceeMouth, randyMouth } = getSyncedSpeech(frame);

  // =========================================================================
  // SCENE WINDOWS LOCKED TO REAL AUDIO BATCHES (0..6380 = 3m 32.7s)
  // =========================================================================
  const act1aOp = winOp(frame, 0, 605);          // Corridor morning banter (70..589)
  const act1bOp = winOp(frame, 605, 760);        // Courtyard walk together
  const act2Op = winOp(frame, 760, 1485);        // Canteen + Randy Mullet Idol (815..1432)
  const act3Op = winOp(frame, 1485, 1965);       // Bedroom Night: IG Story + Typing/Deleting (1790..1934)
  const act4Op = winOp(frame, 1965, 2510);       // Bedroom Late Night: WA 22:15->23:07 (2235..2478)
  const act5Op = winOp(frame, 2510, 3235);       // Rainy Classroom Confession (2565..3178)
  const act6aOp = winOp(frame, 3235, 3380);      // Sidewalk: Randy gives Rose Bouquet to Gracee
  const act6bOp = winOp(frame, 3380, 3555);      // Marsel Galau in Lively Cafe + AMERICANO 4 SHOT
  const act6cOp = winOp(frame, 3555, 3860);      // Mirror Night: "Gue sebenarnya kurang apa?" (3585..3836)
  const act7Op = winOp(frame, 3860, 4215);       // Mirror Resolve + Gallery (3885..4182)
  // BABAK 8 — 6-STAGE TRANSFORMATION + BREAKUP CONFLICT
  const act8JogOp = winOp(frame, 4215, 4375);    // 1. Running + Hydropack Water Bottle
  const act8GymOp = winOp(frame, 4375, 4525);    // 2. Gym Lifting Dumbbells
  const act8SwimOp = winOp(frame, 4525, 4670);   // 3. Swimming Pool Freestyle
  const act8JobOp = winOp(frame, 4670, 4820);    // 4. Job Waiting with CV -> Rejection -> Accepted
  const act8WorkOp = winOp(frame, 4820, 4950);   // 5. Office Work with Coworkers in Background
  const act8CarOp = winOp(frame, 4950, 5060);    // 6a. Big Sport Car Showroom
  const act8RainCarOp = winOp(frame, 5060, 5150);// 6b. Rainy Car Interior + Old Photo
  const act8BreakupOp = winOp(frame, 5150, 5405);// Breakup Conflict: Randy leaves Gracee (5165..5363)
  const act9Op = winOp(frame, 5405, 6265);       // 4 Years Later: Cafe Reunion (5435..6217)
  const act10Op = winOp(frame, 6265, 6380);      // Sunset Big Sport Car Driving Away -> Clean Fade to Black
  const fadeToBlackOp = interpolate(frame, [6338, 6376], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // MOTION & ANIMATION CURVES
  // =========================================================================
  const a1TitleOp =
    interpolate(frame, [8, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [52, 70], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a1MarselX = interpolate(frame, [0, 66], [200, 345], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a1GraceeX = interpolate(frame, [66, 122], [1050, 735], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a1bWalkX = interpolate(frame, [605, 760], [210, 610], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const a2RandyOp =
    interpolate(frame, [770, 792], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [855, 885], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const a3StoryOp =
    interpolate(frame, [1505, 1525], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [1645, 1665], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a3StoryZoom = interpolate(frame, [1545, 1640], [1, 1.18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a3ChatOp =
    interpolate(frame, [1670, 1688], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [1772, 1790], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const a4WaOp =
    interpolate(frame, [1985, 2003], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [2120, 2140], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a4StoryOp =
    interpolate(frame, [2140, 2160], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [2218, 2236], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a4DimOut = interpolate(frame, [2475, 2508], [0, 0.72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const a5GraEnterX = interpolate(frame, [2522, 2565], [1050, 725], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a5GraExitX = interpolate(frame, [3180, 3232], [725, 1140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a5GraceeX = frame < 3180 ? a5GraEnterX : a5GraExitX;
  const a5HeartbreakTint = interpolate(frame, [2805, 2855, 3180, 3225], [0, 0.36, 0.36, 0.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const a6WalkX = interpolate(frame, [3235, 3380], [150, 460], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a7GalOp =
    interpolate(frame, [3975, 3992], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [4065, 4082], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const a8TitleOp =
    interpolate(frame, [4222, 4242], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [4305, 4330], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a8SwimX = interpolate(frame, [4525, 4670], [180, 920], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a8JobAccepted = frame >= 4748;
  const a8CarGalOp =
    interpolate(frame, [5068, 5082], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [5132, 5148], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a8RandyLeaveX = interpolate(frame, [5315, 5402], [700, 1180], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const a9TitleOp =
    interpolate(frame, [5408, 5420], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [5432, 5448], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a9Seated = frame >= 5771 && frame < 6215;
  const a9MarselExitX = interpolate(frame, [6215, 6265], [440, 1140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const a10MarselWalkX = interpolate(frame, [6265, 6298], [160, 410], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a10CarX = interpolate(frame, [6300, 6372], [580, 1460], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#141A24", overflow: "hidden" }}>
      {/* =====================================================================
          ALL 9 MULTI-SPEAKER CHARACTER VOICE BATCHES (MARSEL, GRACEE, RANDY)
      ===================================================================== */}
      {VOICE_SCHEDULE.map((item) => (
        <Sequence
          key={item.batch.id}
          from={item.startFrame}
          durationInFrames={item.batch.durationFrames + 6}
        >
          <Audio
            src={staticFile(`assets/unseen-love-extended/audio/${item.batch.file}`)}
            volume={item.isMonolog ? 0.94 : 1.0}
          />
        </Sequence>
      ))}

      {/* =====================================================================
          SEAMLESS CONTINUOUS RAIN & RICH SFX LAYER (ZERO PIANO!)
      ===================================================================== */}
      {/* Footsteps in Corridor & Courtyard */}
      <Sequence durationInFrames={65}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-footsteps-soft.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={610} durationInFrames={60}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-footsteps-soft.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={675} durationInFrames={60}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-footsteps-soft.wav")} volume={0.3} />
      </Sequence>

      {/* Silky Scene Transitions */}
      {[602, 758, 1482, 1962, 2508, 3232, 3378, 3552, 3858, 4212, 4372, 4522, 4668, 4818, 4948, 5148, 5402].map((tf) => (
        <Sequence key={tf} from={tf} durationInFrames={45}>
          <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.2} />
        </Sequence>
      ))}

      {/* Babak 3: IG Story Pop + Heart-Drop + Typing/Deleting */}
      <Sequence from={1505} durationInFrames={20}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-notif-pop.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={1550} durationInFrames={55}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-heart-drop.wav")} volume={0.62} />
      </Sequence>
      <Sequence from={1688} durationInFrames={48}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-typing-burst.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={1736} durationInFrames={40}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-typing-burst.wav")} volume={0.42} />
      </Sequence>

      {/* Babak 4: WA Pluck + IG Story Pop + Heartbeat */}
      <Sequence from={2035} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={2140} durationInFrames={20}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-notif-pop.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={2155} durationInFrames={60}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-heartbeat.wav")} volume={0.5} />
      </Sequence>

      {/* Babak 5: ONE CONTINUOUS SEAMLESS 24.5s RAIN TRACK (NO CUTS / NO LOOPS!) */}
      <Sequence from={2505} durationInFrames={735}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-rain-long.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={2805} durationInFrames={55}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-heart-drop.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={2820} durationInFrames={60}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-heartbeat.wav")} volume={0.46} />
      </Sequence>

      {/* Babak 6: Sidewalk Footsteps + Heart-Drop + Seamless Cafe Rain */}
      <Sequence from={3240} durationInFrames={60}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-footsteps-soft.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={3255} durationInFrames={55}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-heart-drop.wav")} volume={0.62} />
      </Sequence>
      <Sequence from={3380} durationInFrames={175}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-rain-long.wav")} volume={0.2} />
      </Sequence>

      {/* Babak 8: Jogging + Job Chimes + Sport Car Chime + Seamless Rainy Car + Breakup Heart-Drop */}
      <Sequence from={4235} durationInFrames={60}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-footsteps-soft.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={4685} durationInFrames={20}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-notif-pop.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={4748} durationInFrames={65}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={4965} durationInFrames={65}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={5060} durationInFrames={92}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-rain-long.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={5305} durationInFrames={55}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-heart-drop.wav")} volume={0.65} />
      </Sequence>

      {/* Babak 10: Big Sport Car Drive-Away + Soft Resolve */}
      <Sequence from={6295} durationInFrames={85}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-car-driveaway.wav")} volume={0.62} />
      </Sequence>
      <Sequence from={6335} durationInFrames={45}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.4} />
      </Sequence>

      {/* =====================================================================
          BABAK 1A — KORIDOR PAGI (0..605)
      ===================================================================== */}
      {act1aOp > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: act1aOp,
            transform: `scale(${cue ? 1.06 : 1.01})`,
            transformOrigin:
              cue?.speaker === "gracee"
                ? "72% 62%"
                : cue?.speaker === "marsel"
                  ? "30% 62%"
                  : "50% 60%",
          }}
        >
          <AVCorridorV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3
              x={a1MarselX}
              y={1445}
              scale={1.85}
              facing="right"
              view={frame < 66 ? "side" : "front"}
              pose={frame < 66 ? "walk" : "book"}
              scrawnyAcne
              expression={frame >= 70 && frame < 115 ? "surprised" : frame >= 450 ? "smile" : "shy"}
              lookX={frame >= 70 ? 6 : 0}
              mouthOpen={marselMouth}
              reaction={frame >= 70 && frame < 105 ? "exclaim" : frame >= 340 && frame < 410 ? "sweat" : "none"}
              frame={frame}
            />
            {frame >= 66 && (
              <GraceeV3
                x={a1GraceeX}
                y={1445}
                scale={1.82}
                facing="left"
                view={frame < 122 ? "side" : "front"}
                pose={frame < 122 ? "walk" : frame < 190 ? "wave" : "idle"}
                expression={frame >= 510 ? "laugh" : "cheerful"}
                lookX={-6}
                mouthOpen={graceeMouth}
                reaction={frame >= 70 && frame < 122 ? "music" : "none"}
                frame={frame}
              />
            )}
          </svg>
          <ChapterCard title="THE UNSEEN SIDE OF LOVE" subtitle="AOERVERSE DRAMA" opacity={a1TitleOp} />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BABAK 1B — HALAMAN SEKOLAH: JALAN BERDAMPINGAN (605..760)
      ===================================================================== */}
      {act1bOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act1bOp }}>
          <AVSchoolCourtyardV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3 x={a1bWalkX} y={1435} scale={1.82} facing="right" view="side" pose="walk" scrawnyAcne expression="smile" reaction="heart" frame={frame} />
            <GraceeV3 x={a1bWalkX + 235} y={1435} scale={1.8} facing="right" view="side" pose="walk" expression="cheerful" reaction="music" frame={frame} />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BABAK 2 — KANTIN SEKOLAH & RANDY MULLET IDOLA (760..1485)
      ===================================================================== */}
      {act2Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: act2Op,
            transform: `scale(${frame >= 1432 ? 1.1 : cue ? 1.05 : 1.01})`,
            transformOrigin:
              frame >= 1432 || cue?.speaker === "marsel"
                ? "72% 66%"
                : cue?.speaker === "gracee"
                  ? "32% 66%"
                  : "50% 62%",
          }}
        >
          <AVCafeteriaV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            {a2RandyOp > 0.01 && (
              <g opacity={a2RandyOp}>
                <RandyV3 x={540} y={1020} scale={1.34} facing="left" view="front" pose="wave" varsity frame={frame} />
              </g>
            )}
            <GraceeV3 x={345} y={1525} scale={1.92} facing="right" view="front" pose="boba" expression="cheerful" lookX={6} mouthOpen={graceeMouth} frame={frame} />
            <IanV3 x={745} y={1525} scale={1.92} facing="left" view="front" pose="sit" backpack={false} scrawnyAcne expression={frame >= 1150 ? "tired" : "shy"} lookX={frame >= 1432 ? 0 : -6} mouthOpen={marselMouth} frame={frame} />
            <rect x={0} y={1380} width={1080} height={46} fill="#B38353" stroke="#181C24" strokeWidth={4} />
            <rect x={0} y={1426} width={1080} height={500} fill="#8D643D" stroke="#181C24" strokeWidth={3} />
            <rect x={712} y={1315} width={44} height={65} rx={6} fill="#C68642" stroke="#181C24" strokeWidth={3.2} />
            <line x1={744} y1={1292} x2={730} y2={1358} stroke="#FAF7F0" strokeWidth={4} strokeLinecap="round" />
            <ellipse cx={345} cy={1355} rx={62} ry={16} fill="#F2D091" stroke="#181C24" strokeWidth={3} />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BABAK 3 — KAMAR MALAM: IG STORY & CHAT DIHAPUS (1485..1965)
      ===================================================================== */}
      {act3Op > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Op }}>
          <AVBedroomMidnightV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3
              x={540}
              y={1495}
              scale={interpolate(frame, [1925, 1962], [1.92, 1.76], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
              facing="right"
              view="front"
              pose={frame < 1785 ? "phone" : "idle"}
              hoodie
              backpack={false}
              scrawnyAcne
              nightGlow={frame < 1785}
              expression={frame < 1545 ? "smile" : "tired"}
              mouthOpen={marselMouth}
              frame={frame}
            />
          </svg>
          <V3InstagramStoryPopup frame={frame} opacity={a3StoryOp} zoom={a3StoryZoom} caption="Mall bareng Randy ✨" timeAgo="12m" />
          <V3TypingDeleteChatPopup localFrame={Math.max(0, frame - 1680)} opacity={a3ChatOp} />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BABAK 4 — MENUNGGU PESAN 22:15 -> 23:07 (1965..2510)
      ===================================================================== */}
      {act4Op > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Op }}>
          <AVBedroomMidnightV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3
              x={540}
              y={1495}
              scale={1.92}
              facing="right"
              view="front"
              pose={frame < 2230 ? "phone" : "idle"}
              hoodie
              backpack={false}
              scrawnyAcne
              nightGlow={frame < 2230}
              expression={frame < 2080 ? "shy" : "tired"}
              mouthOpen={marselMouth}
              frame={frame}
            />
          </svg>
          <V3WaitingWhatsAppPopup
            clockText={frame >= 2075 ? "23:07" : "22:15"}
            sentYet={frame >= 2030}
            opacity={a4WaOp}
          />
          <V3InstagramStoryPopup frame={frame} opacity={a4StoryOp} caption="Late night coffee ☕" timeAgo="8m" />
          {a4DimOut > 0.01 && (
            <AbsoluteFill style={{ backgroundColor: `rgba(8, 12, 20, ${a4DimOut})`, pointerEvents: "none" }} />
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BABAK 5 — RUANG KELAS HUJAN: "RANDY NEMBAK GUE" (2510..3235)
      ===================================================================== */}
      {act5Op > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Op }}>
          <AVRainyClassroomV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3
              x={345}
              y={1445}
              scale={1.88}
              facing="right"
              view="front"
              pose="idle"
              scrawnyAcne
              expression={
                frame >= 3190
                  ? "tired"
                  : frame >= 2925
                    ? "smile"
                    : frame >= 2850
                      ? "tired"
                      : "shy"
              }
              lookX={frame < 3180 ? 6 : 0}
              mouthOpen={marselMouth}
              frame={frame}
            />
            {frame >= 2522 && frame < 3232 && (
              <GraceeV3
                x={a5GraceeX}
                y={1445}
                scale={1.85}
                facing={frame >= 3180 ? "right" : "left"}
                view={frame < 2565 || frame >= 3180 ? "side" : "front"}
                pose={frame < 2565 || frame >= 3180 ? "walk" : "wave"}
                expression="laugh"
                lookX={-6}
                mouthOpen={graceeMouth}
                reaction={frame >= 2850 && frame < 2925 ? "heart" : "none"}
                frame={frame}
              />
            )}
          </svg>
          {a5HeartbreakTint > 0.01 && (
            <AbsoluteFill style={{ backgroundColor: `rgba(14, 28, 52, ${a5HeartbreakTint})`, pointerEvents: "none" }} />
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BABAK 6A — TROTOAR SEPI: RANDY KASIH BUNGA KE GRACEE (3235..3380)
      ===================================================================== */}
      {act6aOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act6aOp }}>
          <AVSidewalkLonelyV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <RandyV3 x={855} y={1320} scale={1.26} facing="left" view="front" pose="flower" varsity frame={frame} />
            <GraceeV3 x={695} y={1322} scale={1.22} facing="right" view="front" pose="idle" expression="laugh" reaction="heart" frame={frame} />
            <IanV3 x={a6WalkX} y={1495} scale={1.85} facing="right" view="side" pose="walk" scrawnyAcne expression="tired" frame={frame} />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BABAK 6B — MARSEL GALAU DUDUK DI KAFE RAMAI + AMERICANO 4 SHOT (3380..3555)
      ===================================================================== */}
      {act6bOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act6bOp }}>
          <AVModernCafeV3 frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(18, 28, 48, 0.4)", pointerEvents: "none" }} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3 x={540} y={1520} scale={1.96} facing="right" view="front" pose="sit" hoodie backpack={false} scrawnyAcne expression="tired" frame={frame} />
            <rect x={0} y={1380} width={1080} height={44} fill="#7B5636" stroke="#181C24" strokeWidth={4} />
            <rect x={0} y={1424} width={1080} height={500} fill="#593C24" stroke="#181C24" strokeWidth={3} />
            <V3Americano4ShotCup frame={frame} />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BABAK 6C — CERMIN MALAM: "GUE SEBENARNYA KURANG APA?" (3555..3860)
      ===================================================================== */}
      {act6cOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act6cOp }}>
          <AVBedroomMirrorV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <g opacity={0.42}>
              <IanV3 x={730} y={1285} scale={1.58} facing="left" view="front" pose="idle" hoodie backpack={false} scrawnyAcne expression="tired" mouthOpen={marselMouth * 0.4} frame={frame} />
            </g>
            <IanV3 x={365} y={1495} scale={1.92} facing="right" view="front" pose="idle" hoodie backpack={false} scrawnyAcne expression="tired" lookX={6} mouthOpen={marselMouth} frame={frame} />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BABAK 7 — KEPUTUSAN DI DEPAN CERMIN (3860..4215)
      ===================================================================== */}
      {act7Op > 0.001 && (
        <AbsoluteFill style={{ opacity: act7Op }}>
          <AVBedroomMirrorV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <g opacity={0.42}>
              <IanV3 x={730} y={1285} scale={1.58} facing="left" view="front" pose="idle" hoodie backpack={false} scrawnyAcne expression="shy" mouthOpen={marselMouth * 0.4} frame={frame} />
            </g>
            <IanV3 x={365} y={1495} scale={1.92} facing="right" view="front" pose={a7GalOp > 0.1 ? "phone" : "idle"} hoodie backpack={false} scrawnyAcne nightGlow={a7GalOp > 0.1} expression="smile" lookX={6} mouthOpen={marselMouth} frame={frame} />
          </svg>
          <V3VectorGalleryPopup frame={frame} opacity={a7GalOp} />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BABAK 8 — 6 TAHAP PERUBAHAN MARSEL (4215..5150)
      ===================================================================== */}
      {act8JogOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act8JogOp }}>
          <AVMorningParkV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanAdultV3 x={540} y={1480} scale={1.92} facing="right" view="side" pose="jog" outfit="jogging" hydropack expression="focused" frame={frame} />
          </svg>
          <ChapterCard title="TIGA TAHUN BERLALU" subtitle="MEMBANGUN DIRI" opacity={a8TitleOp} />
        </AbsoluteFill>
      )}

      {act8GymOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act8GymOp }}>
          <AVGymRoomV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanAdultV3 x={540} y={1485} scale={1.94} facing="right" view="front" pose="lift" outfit="jogging" expression="focused" perfect frame={frame} />
          </svg>
        </AbsoluteFill>
      )}

      {act8SwimOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act8SwimOp }}>
          <AVSwimmingPoolV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <MarselSwimmerV3 x={a8SwimX} y={1175} scale={1.85} frame={frame} />
          </svg>
        </AbsoluteFill>
      )}

      {act8JobOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act8JobOp }}>
          <AVOfficeWaitingV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanAdultV3 x={540} y={1485} scale={1.92} facing="right" view="front" pose="cv" outfit="cafe" perfect expression={a8JobAccepted ? "warm" : "focused"} frame={frame} />
          </svg>
          <V3CareerStatusPopup mode={a8JobAccepted ? "accepted" : "rejected"} opacity={1} />
        </AbsoluteFill>
      )}

      {act8WorkOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act8WorkOp }}>
          <AVOfficeWorkV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanAdultV3 x={540} y={1525} scale={1.92} facing="right" view="front" pose="sit" outfit="cafe" perfect expression="focused" frame={frame} />
            <rect x={0} y={1380} width={1080} height={44} fill="#7A5C46" stroke="#181C24" strokeWidth={4} />
            <rect x={0} y={1424} width={1080} height={500} fill="#5C4434" stroke="#181C24" strokeWidth={3} />
            <rect x={440} y={1295} width={200} height={85} rx={8} fill="#2D384B" stroke="#181C24" strokeWidth={4} />
            <rect x={456} y={1310} width={168} height={55} rx={4} fill="#89B8E6" opacity={0.88} />
          </svg>
        </AbsoluteFill>
      )}

      {act8CarOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act8CarOp }}>
          <AVShowroomCarV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanAdultV3 x={190} y={1445} scale={1.38} facing="right" view="front" pose="idle" outfit="cafe" perfect expression="warm" frame={frame} />
            <g transform="translate(275, 1320) scale(0.85)">
              <circle cx={0} cy={0} r={22} fill="#D4A857" stroke="#181C24" strokeWidth={3.5} />
              <rect x={16} y={-5} width={36} height={10} rx={3} fill="#D4A857" stroke="#181C24" strokeWidth={3} />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {act8RainCarOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act8RainCarOp }}>
          <AVRainyCarInteriorV3 frame={frame} />
          <V3VectorGalleryPopup frame={frame} opacity={a8CarGalOp} />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          KONFLIK & PUTUS — GRACEE DITINGGALKAN OLEH RANDY (5150..5405)
      ===================================================================== */}
      {act8BreakupOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act8BreakupOp }}>
          <AVSidewalkLonelyV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <GraceeAdultV3
              x={330}
              y={1470}
              scale={1.85}
              facing="right"
              pose="idle"
              expression={frame >= 5290 && frame < 5365 ? "surprised" : "quiet"}
              lookX={7}
              mouthOpen={graceeMouth}
              frame={frame}
            />
            <RandyV3
              x={frame < 5315 ? 700 : a8RandyLeaveX}
              y={1465}
              scale={1.82}
              facing={frame < 5315 ? "left" : "right"}
              view={frame < 5315 ? "front" : "side"}
              pose={frame < 5315 ? "idle" : "walk"}
              varsity
              mouthOpen={randyMouth}
              frame={frame}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BABAK 9 — PERTEMUAN KEMBALI DI KAFE: MARSEL SUPER PERFECT (5405..6265)
      ===================================================================== */}
      {act9Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: act9Op,
            transform: `scale(${cue ? 1.06 : 1.01})`,
            transformOrigin:
              cue?.speaker === "gracee"
                ? "70% 62%"
                : cue?.speaker === "marsel"
                  ? "32% 62%"
                  : "50% 60%",
          }}
        >
          <AVModernCafeV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            {frame >= 6215 ? (
              <g>
                <GraceeAdultV3 x={290} y={1470} scale={1.82} facing="right" pose="idle" expression="quiet" lookX={7} frame={frame} />
                <IanAdultV3 x={a9MarselExitX} y={1465} scale={1.84} facing="right" view="side" pose="walk" outfit="cafe" perfect expression="calm" frame={frame} />
              </g>
            ) : !a9Seated ? (
              <g>
                <IanAdultV3 x={380} y={1470} scale={1.92} facing="right" view="front" pose="idle" outfit="cafe" perfect expression="warm" lookX={6} mouthOpen={marselMouth} frame={frame} />
                {frame >= 5430 && (
                  <GraceeAdultV3 x={740} y={1470} scale={1.84} facing="left" pose="idle" expression="surprised" lookX={-6} mouthOpen={graceeMouth} frame={frame} />
                )}
              </g>
            ) : (
              <g>
                <IanAdultV3 x={340} y={1525} scale={1.95} facing="right" view="front" pose="sit" outfit="cafe" perfect expression="calm" lookX={6} mouthOpen={marselMouth} frame={frame} />
                <GraceeAdultV3 x={745} y={1525} scale={1.9} facing="left" pose="sit" expression="nostalgic" lookX={-6} mouthOpen={graceeMouth} frame={frame} />
                <rect x={0} y={1380} width={1080} height={44} fill="#8C623E" stroke="#181C24" strokeWidth={4} />
                <rect x={0} y={1424} width={1080} height={500} fill="#66452B" stroke="#181C24" strokeWidth={3} />
                <rect x={355} y={1330} width={44} height={50} rx={8} fill="#FAF7F0" stroke="#181C24" strokeWidth={3} />
                <rect x={685} y={1330} width={44} height={50} rx={8} fill="#FAF7F0" stroke="#181C24" strokeWidth={3} />
              </g>
            )}
          </svg>
          <ChapterCard title="EMPAT TAHUN KEMUDIAN" subtitle="KAFE PUSAT KOTA" opacity={a9TitleOp} />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          BABAK 10 — PARKIRAN SENJA & MOBIL SPORT BESAR MELAJU -> CLEAN FADE TO BLACK
      ===================================================================== */}
      {act10Op > 0.001 && (
        <AbsoluteFill style={{ opacity: act10Op }}>
          <AVSunsetParkingV3 frame={frame} carX={a10CarX} />
          {frame < 6300 && (
            <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
              <IanAdultV3 x={a10MarselWalkX} y={1470} scale={1.3} facing="right" view="side" pose="walk" outfit="cafe" perfect expression="calm" frame={frame} />
            </svg>
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SYNCED CHARACTER SUBTITLES (MARSEL, GRACEE, RANDY)
      ===================================================================== */}
      {cue && fadeToBlackOp < 0.5 && <MarselSubtitleBar cue={cue} />}

      {/* =====================================================================
          CLEAN FADE TO BLACK ENDING (ZERO TITLE / ZERO OUTRO TEXT)
      ===================================================================== */}
      {fadeToBlackOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: fadeToBlackOp,
            backgroundColor: "#0B0E14",
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
