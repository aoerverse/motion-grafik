import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SafeZoneGuide } from "../shared/SafeZone";
import {
  AOERVERSEMinimalLockup,
  HumanSilhouette,
  MinimalSubtitle,
  SilhouetteArmPose,
  SubtitlePart,
  SURREAL_FONTS,
  SURREAL_PALETTE,
  SurrealBlueCanvas,
} from "../shared/Surreal2D";

/**
 * AOERVERSE EP013 — HEDONIC TREADMILL
 * "Kenapa Hal yang Dulu Kita Impikan Mati-Matian, Begitu Didapat Malah Terasa Biasa Saja?"
 * Format: AOERVERSE V2.0 (Locked Standard) — Continuous 2D Motion Storytelling
 * Duration: 3130 frames (104.33 seconds @ 30 FPS) — Audio-First Synced to Sanitized VO
 * Resolution: 1080 x 1920 (Vertical 9:16)
 * Audio: Sanitized Charon VO + Soft Minimalist Piano BGM + Pure-Harmonic Transition SFX (0% static/kresek)
 */
export const AOERVERSE_013_CONFIG = {
  id: "AOERVERSE-013",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3130,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 346 },   // 0:00.67 - 0:12.20
    vo02: { from: 400, duration: 315 },  // 0:13.33 - 0:23.83
    vo03: { from: 750, duration: 400 },  // 0:25.00 - 0:38.33
    vo04: { from: 1185, duration: 453 }, // 0:39.50 - 0:54.60
    vo05: { from: 1675, duration: 438 }, // 0:55.83 - 1:10.43
    vo06: { from: 2150, duration: 305 }, // 1:11.67 - 1:21.83
    vo07: { from: 2490, duration: 442 }, // 1:23.00 - 1:37.73
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: SubtitlePart[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Beat 1: vo-01-hook (20 - 366)
  {
    start: 20,
    end: 190,
    parts: [
      { text: "Pernah nggak, kamu melihat sesuatu di etalase toko, atau satu " },
      { text: "impian besar", accent: true },
      { text: " di masa depan..." },
    ],
  },
  {
    start: 195,
    end: 366,
    parts: [
      { text: "dan kamu berbisik ke diri sendiri: 'Kalau aku bisa dapat itu, " },
      { text: "hidupku bakal sempurna", accent: true },
      { text: "'?" },
    ],
  },
  // Beat 2: vo-02-effort (400 - 715)
  {
    start: 400,
    end: 545,
    parts: [
      { text: "Kamu mengorbankan waktu tidur. Menabung mati-matian, atau belajar " },
      { text: "tanpa kenal lelah", accent: true },
      { text: "." },
    ],
  },
  {
    start: 550,
    end: 715,
    parts: [
      { text: "Rasa haus akan tujuan itu... " },
      { text: "membakar semangatmu", accent: true },
      { text: " di setiap pagi." },
    ],
  },
  // Beat 3: vo-03-peak (750 - 1150)
  {
    start: 750,
    end: 920,
    parts: [
      { text: "Dan hari itu akhirnya tiba. Benda itu ada di genggamanmu. Posisi itu " },
      { text: "resmi milikmu", accent: true },
      { text: "." },
    ],
  },
  {
    start: 925,
    end: 1150,
    parts: [
      { text: "Detik pertama rasanya magis—seolah " },
      { text: "seluruh dunia", accent: true },
      { text: " ada di bawah kakimu." },
    ],
  },
  // Beat 4: vo-04-fade (1185 - 1638)
  {
    start: 1185,
    end: 1380,
    parts: [
      { text: "Tapi anehnya, seminggu kemudian, euforia itu " },
      { text: "mulai pudar", accent: true },
      { text: ". Sebulan kemudian, pencapaian itu terasa biasa saja." },
    ],
  },
  {
    start: 1385,
    end: 1638,
    parts: [
      { text: "Dan tak lama, kamu kembali duduk di tepi kasur... merasakan " },
      { text: "kekosongan yang persis sama", accent: true },
      { text: "." },
    ],
  },
  // Beat 5: vo-05-treadmill (1675 - 2113)
  {
    start: 1675,
    end: 1880,
    parts: [
      { text: "Secara psikologis, ini disebut " },
      { text: "Hedonic Treadmill", accent: true },
      { text: ". Otak manusia dirancang bukan untuk berdiam di rasa puas," },
    ],
  },
  {
    start: 1885,
    end: 2113,
    parts: [
      { text: "melainkan untuk cepat beradaptasi. Rasa senang dari garis finis... selalu " },
      { text: "di-reset ke titik nol", accent: true },
      { text: "." },
    ],
  },
  // Beat 6: vo-06-process (2150 - 2455)
  {
    start: 2150,
    end: 2305,
    parts: [
      { text: "Karena sering kali, hal yang membuat kita merasa benar-benar hidup " },
      { text: "bukanlah garis finisnya", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 2310,
    end: 2455,
    parts: [
      { text: "melainkan " },
      { text: "debar jantung dan langkah kaki kita", accent: true },
      { text: " saat sedang mengejarnya." },
    ],
  },
  // Beat 7: vo-07-closing (2490 - 2932)
  {
    start: 2490,
    end: 2690,
    parts: [
      { text: "Mungkin bukan impiannya yang kehilangan arti. Kita hanya " },
      { text: "lupa", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 2695,
    end: 2932,
    parts: [
      { text: "bahwa kebahagiaan terbesar tidak pernah menunggu di puncak, melainkan ada di " },
      { text: "setiap tarikan napas", accent: true },
      { text: " di sepanjang jalan pendakian." },
    ],
  },
];

export interface AOERVERSE013Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const smoothInOut = (
  frame: number,
  inStart: number,
  inEnd: number,
  outStart: number,
  outEnd: number
): number => {
  if (frame < inStart || frame > outEnd) return 0;
  if (frame < inEnd) {
    return interpolate(frame, [inStart, inEnd], [0, 1], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    });
  }
  if (frame > outStart) {
    return interpolate(frame, [outStart, outEnd], [1, 0], {
      ...clamp,
      easing: Easing.in(Easing.cubic),
    });
  }
  return 1;
};

export const AOERVERSE013: React.FC<AOERVERSE013Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const stageY = AOERVERSE_013_CONFIG.stageY;
  const totalFrames = AOERVERSE_013_CONFIG.durationInFrames;

  // =========================================================================
  // 1. CONTINUOUS ATMOSPHERE & CAMERA KINEMATICS
  // =========================================================================

  // Subtle night shift during the arduous climb (450 - 750) and bedside void (1400 - 1650)
  const climbNight = smoothInOut(frame, 450, 560, 720, 780) * 0.35;
  const voidNight = smoothInOut(frame, 1380, 1470, 1620, 1690) * 0.42;
  const nightAmount = Math.max(climbNight, voidNight);

  // Stage horizon width entrance
  const stageHalfWidth =
    frame < 40
      ? interpolate(frame, [0, 40], [0, 540], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })
      : 540;

  // Camera scale: subtle focus when grasping summit star, wide on treadmill reset
  const cameraScale =
    frame < 750
      ? 1.0
      : frame < 860
        ? interpolate(frame, [750, 860], [1.0, 1.18], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          })
        : frame < 1140
          ? 1.18
          : frame < 1250
            ? interpolate(frame, [1140, 1250], [1.18, 1.0], {
                ...clamp,
                easing: Easing.inOut(Easing.cubic),
              })
            : frame < 1680
              ? 1.0
              : frame < 1790
                ? interpolate(frame, [1680, 1790], [1.0, 0.92], {
                    ...clamp,
                    easing: Easing.inOut(Easing.cubic),
                  })
                : frame < 2460
                  ? 0.92
                  : frame < 2580
                    ? interpolate(frame, [2460, 2580], [0.92, 1.0], {
                        ...clamp,
                        easing: Easing.inOut(Easing.cubic),
                      })
                    : 1.0;

  // Camera vertical pan to keep summit action framed comfortably
  const cameraPanY =
    frame < 720
      ? 0
      : frame < 850
        ? interpolate(frame, [720, 850], [0, 90], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          })
        : frame < 1140
          ? 90
          : frame < 1270
            ? interpolate(frame, [1140, 1270], [90, 0], {
                ...clamp,
                easing: Easing.inOut(Easing.cubic),
              })
            : 0;

  // =========================================================================
  // 2. STAGE ENVIRONMENT: MOUNTAIN SLOPE & TREADMILL LINE
  // =========================================================================

  // Mountain rise factor: 0 = flat ground, 1 = full majestic climb summit at Y=740
  const mountainRise =
    frame < 400
      ? 0
      : frame < 520
        ? interpolate(frame, [400, 520], [0, 1], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          })
        : frame < 1180
          ? 1
          : frame < 1310
            ? interpolate(frame, [1180, 1310], [1, 0], {
                ...clamp,
                easing: Easing.in(Easing.cubic),
              })
            : 0;

  // Mountain ridge path coordinates
  // Start ground at (360, stageY), rises diagonally to summit peak at (720, stageY - 260 * mountainRise)
  const summitX = 700;
  const summitPeakY = stageY - 280 * mountainRise;

  // =========================================================================
  // 3. CHARACTER KINEMATICS & POSITIONS
  // =========================================================================

  let heroX = 360;
  let heroY = stageY;
  let heroFacing: 1 | -1 = 1;
  let heroArmPose: SilhouetteArmPose = "look_up";
  let heroHeadTilt = -16;
  let heroWalkAmount = 0;
  let heroWalkPhase = 0;
  let heroHunch = 0;

  if (frame < 400) {
    // Act 1: Gazing up at faraway star
    heroX = 360;
    heroY = stageY;
    heroFacing = 1;
    heroArmPose = "look_up";
    heroHeadTilt = -20;
    heroWalkAmount = 0;
  } else if (frame < 750) {
    // Act 2: Striving and climbing the mountain slope
    const climbProg = interpolate(frame, [400, 750], [0, 1], clamp);
    heroX = interpolate(climbProg, [0, 1], [360, summitX]);
    // Clamping foot precisely to the rising slope
    const slopeY = interpolate(heroX, [360, summitX], [stageY, summitPeakY]);
    heroY = slopeY;
    heroFacing = 1;
    heroArmPose = "relaxed";
    heroHeadTilt = -8;
    heroWalkAmount = 0.85;
    heroWalkPhase = frame * 0.22;
  } else if (frame < 1180) {
    // Act 3: Summit arrival & holding the star in hands
    heroX = summitX;
    heroY = summitPeakY;
    heroFacing = 1;
    heroArmPose = "look_up";
    heroHeadTilt = -14;
    heroWalkAmount = 0;
  } else if (frame < 1340) {
    // Mountain lowering back to flat horizon
    heroX = summitX;
    heroY = stageY - 280 * mountainRise;
    heroFacing = 1;
    heroArmPose = "look_shoes";
    heroHeadTilt = 12;
    heroWalkAmount = 0;
  } else if (frame < 1675) {
    // Act 4: Sitting at bedside void / despondent realization
    heroX = 540;
    heroY = stageY;
    heroFacing = 1;
    heroArmPose = "look_shoes";
    heroHeadTilt = 24;
    heroHunch = 0.75;
    heroWalkAmount = 0;
  } else if (frame < 2150) {
    // Act 5: Standing on Hedonic Treadmill, walking in place
    heroX = 500;
    heroY = stageY;
    heroFacing = 1;
    heroArmPose = "relaxed";
    heroHeadTilt = 0;
    heroWalkAmount = 0.65;
    heroWalkPhase = frame * 0.18;
  } else if (frame < 2490) {
    // Act 6: Pausing, turning around to look at glowing footprints
    heroX = 520;
    heroY = stageY;
    heroFacing = -1; // Turns around!
    heroArmPose = "look_shoes";
    heroHeadTilt = 16;
    heroWalkAmount = 0;
  } else {
    // Act 7: Walking peacefully forward in harmony with the journey
    heroFacing = 1;
    const walkProg = interpolate(frame, [2490, 2920], [0, 1], clamp);
    heroX = interpolate(walkProg, [0, 1], [460, 620]);
    heroY = stageY;
    heroArmPose = "relaxed";
    heroHeadTilt = -4;
    heroWalkAmount = 0.45;
    heroWalkPhase = frame * 0.14;
  }

  // =========================================================================
  // 4. METAPHOR OBJECTS: THE AMBER STAR & SUMMIT FLARE
  // =========================================================================

  // Faraway Star position
  // In Act 1: floats at (780, 520)
  // In Act 2: stays glowing near summit peak (740, 480)
  // In Act 3 (frame 750 - 1180): descends into hero's hands at (summitX + 22, summitPeakY - 145)
  // In Act 4 (frame 1180 - 1400): fades color to soft ivory and dissolves

  let starX = 780;
  let starY = 520;
  let starOpacity = 1;
  let starGlowColor = SURREAL_PALETTE.amber;

  if (frame < 400) {
    starX = 780;
    starY = 520 + Math.sin(frame * 0.05) * 8;
    starOpacity = interpolate(frame, [20, 60], [0, 1], clamp);
    starGlowColor = SURREAL_PALETTE.amber;
  } else if (frame < 750) {
    starX = 740;
    starY = 460 + Math.sin(frame * 0.06) * 6;
    starOpacity = 1;
    starGlowColor = SURREAL_PALETTE.amber;
  } else if (frame < 1180) {
    // Descends into hands
    const graspProg = interpolate(frame, [750, 830], [0, 1], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    });
    starX = interpolate(graspProg, [0, 1], [740, summitX + 22]);
    starY = interpolate(graspProg, [0, 1], [460, summitPeakY - 142]);
    starOpacity = 1;
    starGlowColor = SURREAL_PALETTE.amber;
  } else if (frame < 1380) {
    // Fades and cools down to pale ivory
    starX = summitX + 22;
    starY = stageY - 142;
    const fadeProg = interpolate(frame, [1180, 1340], [0, 1], clamp);
    starOpacity = 1 - fadeProg * 0.85;
    starGlowColor = SURREAL_PALETTE.ivoryMuted;
  } else {
    starOpacity = 0;
  }

  // Act 3 Summit Radiant Wave (expands at 860 - 1050)
  const summitWaveRadius =
    frame >= 860 && frame < 1150
      ? interpolate(frame, [860, 1150], [0, 950], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const summitWaveOpacity =
    frame >= 860 && frame < 1150
      ? interpolate(frame, [860, 920, 1150], [0, 0.45, 0], clamp)
      : 0;

  // Act 5 Second distant star (Hedonic Treadmill reminder) appearing at 1820 - 2150
  const secondStarOpacity = smoothInOut(frame, 1820, 1900, 2120, 2180);

  // Act 6 & 7 Glowing Footprints (2150 - 2900)
  const footprintPoints = React.useMemo(() => {
    return [
      { x: 220, y: stageY },
      { x: 280, y: stageY },
      { x: 340, y: stageY },
      { x: 400, y: stageY },
      { x: 460, y: stageY },
      { x: 520, y: stageY },
      { x: 580, y: stageY },
      { x: 640, y: stageY },
    ];
  }, [stageY]);

  const footprintsVisibility = smoothInOut(frame, 2180, 2260, 2880, 2920);

  // Heartbeat pulse wave from hero's chest in Act 6 (2260 - 2460)
  const heartPulseCycle = ((frame - 2260) % 55) / 55;
  const heartPulseRadius = heartPulseCycle * 95;
  const heartPulseOpacity =
    frame >= 2260 && frame < 2460
      ? (1 - heartPulseCycle) * 0.65
      : 0;

  // Outro logo opacity (2932 - 3130)
  const outroOpacity =
    frame < 2932
      ? 0
      : frame < 2980
        ? interpolate(frame, [2932, 2980], [0, 1], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          })
        : frame > 3090
          ? interpolate(frame, [3090, 3125], [1, 0], clamp)
          : 1;

  // Main scene fade out for outro
  const sceneOpacity =
    frame < 2920
      ? 1
      : interpolate(frame, [2920, 2965], [1, 0], {
          ...clamp,
          easing: Easing.in(Easing.cubic),
        });

  // Active Subtitle Cue
  const activeCue = SUBTITLE_CUES.find(
    (cue) => frame >= cue.start && frame <= cue.end
  );
  const subtitleOpacity = activeCue
    ? smoothInOut(
        frame,
        activeCue.start,
        activeCue.start + 12,
        activeCue.end - 12,
        activeCue.end
      )
    : 0;
  const subtitleTranslateY = activeCue
    ? interpolate(frame, [activeCue.start, activeCue.start + 12], [10, 0], {
        ...clamp,
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SURREAL_PALETTE.skyTop,
        overflow: "hidden",
      }}
    >
      {/* 2D Background Canvas: Signature Dusty Blue Sky & Grounded Slate Plane */}
      <SurrealBlueCanvas frame={frame} nightAmount={nightAmount} stageY={stageY} />

      {/* Main Continuous Motion World Container */}
      <AbsoluteFill
        style={{
          opacity: sceneOpacity,
          transform: `scale(${cameraScale}) translateY(${cameraPanY}px)`,
          transformOrigin: "540px 1040px",
        }}
      >
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
        >
          <defs>
            <linearGradient id="ep013-amber-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.amberBright} />
              <stop offset="100%" stopColor={SURREAL_PALETTE.amber} />
            </linearGradient>

            <linearGradient id="ep013-slope-fill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.groundTop} />
              <stop offset="100%" stopColor={SURREAL_PALETTE.groundBottom} />
            </linearGradient>

            <radialGradient id="ep013-spotlight" cx="50%" cy="0%" r="90%">
              <stop offset="0%" stopColor="rgba(245, 190, 124, 0.40)" />
              <stop offset="50%" stopColor="rgba(247, 242, 232, 0.12)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>

          {/* ================================================================= */}
          {/* ACT 1: FARAWAY STAR PEDESTAL & DOTTED TRAJECTORY (0 - 400)        */}
          {/* ================================================================= */}
          {frame < 430 && (
            <g opacity={interpolate(frame, [20, 60, 360, 420], [0, 1, 1, 0], clamp)}>
              {/* Dotted aspiration arc from hero to star */}
              <path
                d="M 380 940 Q 560 680 770 535"
                fill="none"
                stroke={SURREAL_PALETTE.amberSoft}
                strokeWidth="2.5"
                strokeDasharray="6 8"
                strokeDashoffset={-frame * 1.5}
              />

              {/* Minimalist display pedestal lines framing the star */}
              <circle
                cx={780}
                cy={520}
                r={48}
                fill="none"
                stroke={SURREAL_PALETTE.ivoryLine}
                strokeWidth="1.2"
                strokeDasharray="3 6"
              />
              <line
                x1={730}
                y1={570}
                x2={830}
                y2={570}
                stroke={SURREAL_PALETTE.ivoryLine}
                strokeWidth="1.6"
              />
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 2 & 3: MOUNTAIN RIDGE / ASCENT SLOPE (400 - 1340)             */}
          {/* ================================================================= */}
          {mountainRise > 0.001 && (
            <g opacity={mountainRise}>
              {/* Mountain filled silhouette geometry */}
              <polygon
                points={`340,${stageY} ${summitX},${summitPeakY} 880,${stageY}`}
                fill="url(#ep013-slope-fill)"
              />
              {/* Crisp top ridge edge */}
              <polyline
                points={`340,${stageY} ${summitX},${summitPeakY} 880,${stageY}`}
                fill="none"
                stroke={SURREAL_PALETTE.ivoryLine}
                strokeWidth="2.5"
              />
              {/* Geometric topographic elevation ticks on the slope */}
              {[0.25, 0.5, 0.75].map((pct, idx) => {
                const tx = 340 + (summitX - 340) * pct;
                const ty = stageY + (summitPeakY - stageY) * pct;
                return (
                  <line
                    key={idx}
                    x1={tx - 12}
                    y1={ty + 10}
                    x2={tx + 12}
                    y2={ty - 10}
                    stroke={SURREAL_PALETTE.ivoryLine}
                    strokeWidth="1.4"
                    opacity={0.65}
                  />
                );
              })}
            </g>
          )}

          {/* Drifting time & effort clock/calendar particles in Act 2 (430 - 750) */}
          {frame >= 420 && frame < 760 && (
            <g opacity={smoothInOut(frame, 420, 480, 700, 750)}>
              {[0, 1, 2, 3].map((i) => {
                const pTime = (frame * 0.8 + i * 85) % 360;
                const px = 760 - pTime * 1.3;
                const py = 640 + Math.sin(frame * 0.05 + i) * 60 - i * 35;
                return (
                  <g key={i} transform={`translate(${px}, ${py})`}>
                    <circle
                      cx={0}
                      cy={0}
                      r={14}
                      fill="none"
                      stroke={SURREAL_PALETTE.ivoryLine}
                      strokeWidth="1.2"
                      opacity={0.45}
                    />
                    <line
                      x1={0}
                      y1={0}
                      x2={0}
                      y2={-8}
                      stroke={SURREAL_PALETTE.ivory}
                      strokeWidth="1.4"
                      transform={`rotate(${(frame * 8 + i * 90) % 360})`}
                    />
                  </g>
                );
              })}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 3: SUMMIT SPOTLIGHT & MAGICAL RADIANT WAVE (750 - 1180)        */}
          {/* ================================================================= */}
          {frame >= 780 && frame < 1220 && (
            <g>
              {/* Vertical soft spotlight cone beaming onto summit */}
              <polygon
                points={`600,0 800,0 ${summitX + 75},${summitPeakY + 40} ${summitX - 75},${summitPeakY + 40}`}
                fill="url(#ep013-spotlight)"
                opacity={smoothInOut(frame, 780, 860, 1140, 1220) * 0.85}
              />
              {/* Radial expanding wave of euphoria */}
              {summitWaveRadius > 0 && (
                <circle
                  cx={summitX + 20}
                  cy={summitPeakY - 140}
                  r={summitWaveRadius}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="3.5"
                  opacity={summitWaveOpacity}
                />
              )}
            </g>
          )}

          {/* ================================================================= */}
          {/* THE AMBER STAR METAPHOR (Acts 1, 2, 3, 4)                         */}
          {/* ================================================================= */}
          {starOpacity > 0.01 && (
            <g opacity={starOpacity} transform={`translate(${starX}, ${starY})`}>
              {/* Pulsing outer aura rings */}
              <circle
                cx={0}
                cy={0}
                r={26 + Math.sin(frame * 0.12) * 4}
                fill={starGlowColor}
                opacity={0.22}
              />
              <circle
                cx={0}
                cy={0}
                r={16 + Math.sin(frame * 0.12) * 2}
                fill={starGlowColor}
                opacity={0.45}
              />
              {/* Core luminous star sphere */}
              <circle cx={0} cy={0} r={10} fill="url(#ep013-amber-grad)" />

              {/* 4-point sparkle flare */}
              <path
                d="M 0 -22 Q 1.5 -5 18 0 Q 1.5 5 0 22 Q -1.5 5 -18 0 Q -1.5 -5 0 -22 Z"
                fill={SURREAL_PALETTE.ivory}
                opacity={0.85}
                transform={`scale(${0.8 + 0.2 * Math.sin(frame * 0.15)})`}
              />
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 4: BEDSIDE VOID SILHOUETTE & WEEKS COUNTER (1380 - 1660)      */}
          {/* ================================================================= */}
          {frame >= 1360 && frame < 1680 && (
            <g opacity={smoothInOut(frame, 1360, 1420, 1620, 1680)}>
              {/* Minimalist bed platform edge where hero sits */}
              <rect
                x={440}
                y={stageY - 70}
                width={200}
                height={70}
                fill={SURREAL_PALETTE.charcoal}
                rx={6}
              />
              <line
                x1={420}
                y1={stageY - 70}
                x2={660}
                y2={stageY - 70}
                stroke={SURREAL_PALETTE.ivoryLine}
                strokeWidth="2.5"
              />

              {/* Faint drifting calendar weeks overhead */}
              <text
                x={540}
                y={stageY - 260}
                textAnchor="middle"
                fontFamily={SURREAL_FONTS.sans}
                fontSize={24}
                fontWeight={600}
                letterSpacing={6}
                fill={SURREAL_PALETTE.ivoryMuted}
                opacity={0.65}
              >
                1 MINGGU... 1 BULAN...
              </text>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 5: HEDONIC TREADMILL & RESET GAUGE (1675 - 2150)              */}
          {/* ================================================================= */}
          {frame >= 1660 && frame < 2160 && (
            <g opacity={smoothInOut(frame, 1660, 1720, 2110, 2160)}>
              {/* Treadmill conveyor motion dashes under feet */}
              {[-3, -2, -1, 0, 1, 2, 3, 4].map((idx) => {
                const dashOffset = ((frame * 7) % 120);
                const dx = 540 + idx * 120 - dashOffset;
                return (
                  <line
                    key={idx}
                    x1={dx}
                    y1={stageY + 12}
                    x2={dx + 65}
                    y2={stageY + 12}
                    stroke={SURREAL_PALETTE.amberSoft}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Circular Hedonic Reset Gauge */}
              <g transform="translate(540, 680)">
                <circle
                  cx={0}
                  cy={0}
                  r={75}
                  fill="none"
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
                <circle
                  cx={0}
                  cy={0}
                  r={85}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberSoft}
                  strokeWidth="1.5"
                />
                {/* Needle spring-snapping from 100% back to 0 */}
                {(() => {
                  const cycleFrame = (frame - 1680) % 140;
                  const needleAngle =
                    cycleFrame < 70
                      ? interpolate(cycleFrame, [0, 70], [-120, 120], {
                          ...clamp,
                          easing: Easing.out(Easing.cubic),
                        })
                      : interpolate(cycleFrame, [70, 95], [120, -120], {
                          ...clamp,
                          easing: Easing.out(Easing.back(1.8)),
                        });
                  return (
                    <line
                      x1={0}
                      y1={0}
                      x2={0}
                      y2={-60}
                      stroke={SURREAL_PALETTE.amberBright}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      transform={`rotate(${needleAngle})`}
                    />
                  );
                })()}
                <circle cx={0} cy={0} r={7} fill={SURREAL_PALETTE.ivory} />
                <text
                  x={0}
                  y={120}
                  textAnchor="middle"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize={20}
                  fontWeight={700}
                  letterSpacing={5}
                  fill={SURREAL_PALETTE.amberText}
                >
                  RESET KE TITIK NOL
                </text>
              </g>

              {/* The second higher star in the distance */}
              {secondStarOpacity > 0.01 && (
                <g opacity={secondStarOpacity} transform="translate(860, 460)">
                  <circle cx={0} cy={0} r={18} fill={SURREAL_PALETTE.amberSoft} />
                  <circle cx={0} cy={0} r={8} fill={SURREAL_PALETTE.amberBright} />
                  <text
                    x={0}
                    y={-28}
                    textAnchor="middle"
                    fontFamily={SURREAL_FONTS.sans}
                    fontSize={16}
                    fontWeight={600}
                    letterSpacing={4}
                    fill={SURREAL_PALETTE.ivoryMuted}
                  >
                    TARGET BARU
                  </text>
                </g>
              )}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 6 & 7: GLOWING FOOTPRINTS & HEARTBEAT VITALITY (2150 - 2920)  */}
          {/* ================================================================= */}
          {footprintsVisibility > 0.01 && (
            <g opacity={footprintsVisibility}>
              {/* Glowing golden footprints along the traversed road */}
              {footprintPoints.map((pt, idx) => (
                <g key={idx} transform={`translate(${pt.x}, ${pt.y + 4})`}>
                  <ellipse
                    cx={0}
                    cy={0}
                    rx={14}
                    ry={5}
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={0.85}
                  />
                  <ellipse
                    cx={0}
                    cy={0}
                    rx={24 + Math.sin(frame * 0.1 + idx) * 3}
                    ry={9}
                    fill={SURREAL_PALETTE.amberSoft}
                    opacity={0.45}
                  />
                </g>
              ))}

              {/* Heartbeat pulse expanding from hero's chest in Act 6 */}
              {heartPulseRadius > 0 && (
                <circle
                  cx={heroX}
                  cy={stageY - 110}
                  r={heartPulseRadius}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="2.5"
                  opacity={heartPulseOpacity}
                />
              )}
            </g>
          )}

          {/* Drifting warm firefly motes in Act 7 peaceful walk (2490 - 2920) */}
          {frame >= 2480 && frame < 2930 && (
            <g opacity={smoothInOut(frame, 2480, 2550, 2880, 2930)}>
              {[0, 1, 2, 3, 4, 5, 6].map((k) => {
                const mx = 240 + ((k * 130 + frame * 0.7) % 680);
                const my = stageY - 30 - ((k * 90 + frame * 0.9) % 520);
                const mPulse = 0.4 + 0.5 * Math.sin(frame * 0.1 + k);
                return (
                  <circle
                    key={k}
                    cx={mx}
                    cy={my}
                    r={2.8}
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={mPulse}
                  />
                );
              })}
            </g>
          )}

          {/* ================================================================= */}
          {/* BASELINE STAGE HORIZON LINE                                       */}
          {/* ================================================================= */}
          <line
            x1={540 - stageHalfWidth}
            y1={stageY}
            x2={540 + stageHalfWidth}
            y2={stageY}
            stroke={SURREAL_PALETTE.ivoryLine}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Hero Character Silhouette */}
          <HumanSilhouette
            x={heroX}
            y={heroY}
            scale={1.05}
            facing={heroFacing}
            opacity={1}
            armPose={heroArmPose}
            headTilt={heroHeadTilt}
            hunch={heroHunch}
            walkAmount={heroWalkAmount}
            walkPhase={heroWalkPhase}
          />
        </svg>
      </AbsoluteFill>

      {/* ===================================================================== */}
      {/* 5. MINIMALIST EDITORIAL SUBTITLES                                     */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && (
        <MinimalSubtitle
          parts={activeCue.parts}
          opacity={subtitleOpacity}
          translateY={subtitleTranslateY}
        />
      )}

      {/* ===================================================================== */}
      {/* 6. OUTRO: OFFICIAL AOERVERSE MINIMAL LOCKUP (2932 - 3130)             */}
      {/* ===================================================================== */}
      {outroOpacity > 0.001 && (
        <AOERVERSEMinimalLockup frame={frame - 2932} opacity={outroOpacity} />
      )}

      {/* ===================================================================== */}
      {/* 7. AUDIO STACK: SANITIZED VO + PIANO BGM + PURE HARMONIC SFX         */}
      {/* ===================================================================== */}

      {/* Track 1: Sanitized Indonesian Voice-Over (Charon 24kHz, 0% pop/kresek) */}
      <Sequence from={20} durationInFrames={346}>
        <Audio src={staticFile("assets/aoerverse013/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={400} durationInFrames={315}>
        <Audio src={staticFile("assets/aoerverse013/audio/vo-02-effort.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={750} durationInFrames={400}>
        <Audio src={staticFile("assets/aoerverse013/audio/vo-03-peak.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={1185} durationInFrames={453}>
        <Audio src={staticFile("assets/aoerverse013/audio/vo-04-fade.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={1675} durationInFrames={438}>
        <Audio src={staticFile("assets/aoerverse013/audio/vo-05-treadmill.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={2150} durationInFrames={305}>
        <Audio src={staticFile("assets/aoerverse013/audio/vo-06-process.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={2490} durationInFrames={442}>
        <Audio src={staticFile("assets/aoerverse013/audio/vo-07-closing.wav")} volume={1.0} />
      </Sequence>

      {/* Track 2: Soft Minimalist Piano BGM */}
      {enableMusic && (
        <Sequence durationInFrames={totalFrames}>
          <Audio
            src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
            loop
            volume={(f) =>
              interpolate(
                f,
                [0, 45, 2960, totalFrames],
                [0, 0.13, 0.15, 0],
                clamp
              )
            }
          />
        </Sequence>
      )}

      {/* Track 3: Pure-Harmonic Musical Transition SFX (0% static / zero kresek!) */}
      {/* Silky transition on pause before Effort beat */}
      <Sequence from={370} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Gentle pluck before Summit Arrival */}
      <Sequence from={720} durationInFrames={18}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.24} />
      </Sequence>

      {/* Warm chime when summit star descends into hero's hands */}
      <Sequence from={880} durationInFrames={35}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      {/* Silky transition before Fading/Bedside Void beat */}
      <Sequence from={1155} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Gentle pluck before Hedonic Treadmill explanation */}
      <Sequence from={1645} durationInFrames={18}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.24} />
      </Sequence>

      {/* Warm chime when realizing vitality is in the steps */}
      <Sequence from={2120} durationInFrames={35}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      {/* Soft resolve musical chime before final reflection */}
      <Sequence from={2460} durationInFrames={38}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.30} />
      </Sequence>

      {/* Peaceful two-note resolve at official closing logo */}
      <Sequence from={2940} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.34} />
      </Sequence>

      {/* Optional Platform-Aware Safe Zone Overlay for QA */}
      {showSafeZoneGuide && <SafeZoneGuide platform="universal" />}
    </AbsoluteFill>
  );
};
