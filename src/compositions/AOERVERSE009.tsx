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
  SpotlightCone,
  SubtitlePart,
  SURREAL_FONTS,
  SURREAL_PALETTE,
  SurrealBlueCanvas,
} from "../shared/Surreal2D";

/**
 * AOERVERSE EP009 — LAMPU SOROT DI KEPALAMU (THE SPOTLIGHT EFFECT)
 * Format: AOERVERSE V2.0 — Continuous 2D Motion Storytelling
 * Duration: 3560 frames (118.67 seconds @ 30 FPS) — Audio-First Synced to Real Indonesian VO
 * Resolution: 1080 x 1920 (Vertical 9:16)
 * Palette: Signature Airy Dusty Powder-Blue Sky + Grounded Slate Plane + Ink Charcoal + Terracotta-Amber
 */
export const AOERVERSE_009_CONFIG = {
  id: "AOERVERSE-009",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3560,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 374 },   // 0:00.7 - 0:13.1
    vo02: { from: 420, duration: 419 },  // 0:14.0 - 0:28.0
    vo03: { from: 866, duration: 464 },  // 0:28.9 - 0:44.3
    vo04: { from: 1356, duration: 570 }, // 0:45.2 - 1:04.2
    vo05: { from: 1946, duration: 245 }, // 1:04.9 - 1:13.0
    vo06: { from: 2225, duration: 793 }, // 1:14.2 - 1:40.6
    vo07: { from: 3050, duration: 356 }, // 1:41.7 - 1:53.5
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: SubtitlePart[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Beat 1: vo-01-hook (20 - 394)
  {
    start: 20,
    end: 155,
    parts: [
      { text: "Pernah nggak, kamu " },
      { text: "kesandung sedikit", accent: true },
      { text: " di tempat ramai," },
    ],
  },
  {
    start: 158,
    end: 262,
    parts: [{ text: "atau salah nyebut pesanan di depan kasir," }],
  },
  {
    start: 265,
    end: 394,
    parts: [
      { text: "terus seketika rasanya kayak seluruh ruangan berhenti dan " },
      { text: "ngeliatin kamu", accent: true },
      { text: "?" },
    ],
  },
  // Beat 2: vo-02-night (420 - 839)
  {
    start: 420,
    end: 575,
    parts: [
      { text: "Padahal kejadiannya cuma sedetik, tapi " },
      { text: "malunya", accent: true },
      { text: " bisa kebawa sampai malam." },
    ],
  },
  {
    start: 580,
    end: 725,
    parts: [
      { text: "Pas mau tidur pun, kepalamu masih mutar ulang adegan itu sambil mikir..." },
    ],
  },
  {
    start: 728,
    end: 839,
    parts: [{ text: '"Tadi orang-orang lihat nggak ya?"', accent: true }],
  },
  // Beat 3: vo-03-spotlight (866 - 1330)
  {
    start: 866,
    end: 1015,
    parts: [
      { text: "Di psikologi, perasaan ini disebut " },
      { text: "Spotlight Effect", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1020,
    end: 1175,
    parts: [
      { text: "Rasanya kayak ada " },
      { text: "lampu sorot raksasa", accent: true },
      { text: " yang terus ngikutin ke mana pun kamu pergi," },
    ],
  },
  {
    start: 1180,
    end: 1330,
    parts: [
      { text: "bikin setiap kesalahan kecil terasa kelihatan jelas banget di mata semua orang." },
    ],
  },
  // Beat 4: vo-04-experiment (1356 - 1926)
  {
    start: 1356,
    end: 1475,
    parts: [
      { text: "Dulu pernah ada " },
      { text: "eksperimen lucu", accent: true },
      { text: " soal ini." },
    ],
  },
  {
    start: 1480,
    end: 1675,
    parts: [
      { text: "Beberapa mahasiswa diminta pakai kaus bergambar mencolok yang agak memalukan, lalu disuruh masuk ruangan penuh orang." },
    ],
  },
  {
    start: 1680,
    end: 1926,
    parts: [
      { text: "Begitu keluar, mereka ditanya: kira-kira berapa banyak orang di dalam tadi yang " },
      { text: "sadar", accent: true },
      { text: " sama kaus mereka?" },
    ],
  },
  // Beat 5: vo-05-result (1946 - 2191)
  {
    start: 1946,
    end: 2048,
    parts: [
      { text: "Rata-rata menebak " },
      { text: "setengah ruangan", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2052,
    end: 2191,
    parts: [
      { text: "Tapi kenyataannya? " },
      { text: "Nggak sampai seperempatnya", accent: true },
      { text: " yang beneran ngeh." },
    ],
  },
  // Beat 6: vo-06-reveal (2225 - 3018)
  {
    start: 2225,
    end: 2340,
    parts: [{ text: "Kenapa bisa meleset sejauh itu? Sederhana:" }],
  },
  {
    start: 2344,
    end: 2475,
    parts: [
      { text: "karena kita cuma pernah melihat dunia lewat " },
      { text: "mata kita sendiri", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2480,
    end: 2685,
    parts: [
      { text: "Kita terbiasa jadi " },
      { text: "tokoh utama", accent: true },
      { text: " di kepala kita, sampai lupa kalau setiap orang di sekitar kita juga sibuk jadi tokoh utama di kepalanya masing-masing." },
    ],
  },
  {
    start: 2690,
    end: 2835,
    parts: [
      { text: "Jadi waktu kamu lagi panik mikirin baju yang kusut atau salah ucap tadi..." },
    ],
  },
  {
    start: 2840,
    end: 3018,
    parts: [
      { text: "kemungkinan besar, orang di sebelahmu juga lagi gelisah soal " },
      { text: "rambutnya sendiri", accent: true },
      { text: ", dan nggak sempat merhatiin kamu." },
    ],
  },
  // Beat 7: vo-07-closing (3050 - 3406)
  {
    start: 3050,
    end: 3180,
    parts: [
      { text: "Ternyata dunia nggak seramai " },
      { text: "isi kepalamu", accent: true },
      { text: "." },
    ],
  },
  {
    start: 3185,
    end: 3406,
    parts: [
      { text: "Dan begitu kamu sadar lampu sorot itu cuma ada di pikiranmu sendiri, langkahmu bakal terasa jauh lebih " },
      { text: "ringan", accent: true },
      { text: "." },
    ],
  },
];

export interface AOERVERSE009Props {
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

/**
 * Small minimalist worry/overthinking squiggle line above a character's head
 */
const WorrySquiggle: React.FC<{
  x: number;
  y: number;
  opacity: number;
  frame: number;
  scale?: number;
  color?: string;
}> = ({ x, y, opacity, frame, scale = 1, color = SURREAL_PALETTE.charcoal }) => {
  if (opacity <= 0.01) return null;
  const wobbleX = Math.sin(frame * 0.14) * 2.5;
  const wobbleY = Math.cos(frame * 0.11) * 1.5;
  return (
    <g
      transform={`translate(${x + wobbleX}, ${y + wobbleY}) scale(${scale})`}
      opacity={opacity}
    >
      <path
        d="M -22 4 C -18 -10, -8 -10, -6 0 C -4 8, 4 8, 6 -2 C 8 -12, 18 -10, 22 2"
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.78}
      />
    </g>
  );
};

export const AOERVERSE009: React.FC<AOERVERSE009Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const stageY = AOERVERSE_009_CONFIG.stageY;
  const totalFrames = AOERVERSE_009_CONFIG.durationInFrames;

  // =========================================================================
  // 1. CONTINUOUS ATMOSPHERE & CAMERA 2D SCALE (PURE 2D, ZERO 3D)
  // =========================================================================

  // Smooth nighttime transition during overthinking beat (frames 395 - 855)
  const nightAmount = smoothInOut(frame, 395, 470, 785, 860);

  // Smooth 2D zoom-out for the iconic Multi-Spotlight reveal (frames 2295 - 3155)
  const cameraScale =
    frame < 2295
      ? 1.0
      : frame < 2455
        ? interpolate(frame, [2295, 2455], [1.0, 0.58], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          })
        : frame < 3025
          ? 0.58
          : frame < 3155
            ? interpolate(frame, [3025, 3155], [0.58, 0.96], {
                ...clamp,
                easing: Easing.inOut(Easing.cubic),
              })
            : 0.96;

  // Stage line half-width: draws in smoothly, expands during zoom-out, settles cleanly for outro
  const stageHalfWidth =
    frame < 40
      ? interpolate(frame, [0, 40], [0, 440], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })
      : frame < 2295
        ? 440
        : frame < 2455
          ? interpolate(frame, [2295, 2455], [440, 860], {
              ...clamp,
              easing: Easing.inOut(Easing.cubic),
            })
          : frame < 3025
            ? 860
            : frame < 3155
              ? interpolate(frame, [3025, 3155], [860, 440], {
                  ...clamp,
                  easing: Easing.inOut(Easing.cubic),
                })
              : frame < 3400
                ? 440
                : interpolate(frame, [3400, 3465], [440, 175], {
                    ...clamp,
                    easing: Easing.inOut(Easing.cubic),
                  });

  const stageLineOpacity = interpolate(
    frame,
    [0, 18, 3520, 3560],
    [0, 0.85, 0.65, 0.35],
    clamp
  );

  // =========================================================================
  // 2. CONTINUOUS HERO KINEMATICS (ONE CHARACTER, NO HARD CUTS)
  // =========================================================================

  let heroX = 540;
  let heroFacing: 1 | -1 = 1;
  let heroWalkAmount = 0;

  if (frame < 125) {
    // Walks in casually from left to center
    heroX = interpolate(frame, [15, 125], [115, 540], {
      ...clamp,
      easing: Easing.out(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 15, 28, 110, 125);
  } else if (frame < 165) {
    // Small stumble forward & quick embarrassed recovery back to center
    heroX = interpolate(frame, [125, 139, 162], [540, 566, 540], {
      ...clamp,
      easing: Easing.inOut(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = 0;
  } else if (frame < 940) {
    // Standing awkward -> lying down at night -> standing back up at center
    heroX = 540;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else if (frame < 1075) {
    // Pacing right under the giant following spotlight
    heroX = interpolate(frame, [940, 1075], [540, 680], {
      ...clamp,
      easing: Easing.inOut(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 940, 955, 1060, 1075);
  } else if (frame < 1235) {
    // Pacing left under the following spotlight
    heroX = interpolate(frame, [1085, 1235], [680, 425], {
      ...clamp,
      easing: Easing.inOut(Easing.quad),
    });
    heroFacing = -1;
    heroWalkAmount = smoothInOut(frame, 1085, 1100, 1220, 1235);
  } else if (frame < 1420) {
    // Walks smoothly to left side (x = 235) to start the T-shirt experiment
    heroX = interpolate(frame, [1325, 1412], [425, 235], {
      ...clamp,
      easing: Easing.inOut(Easing.quad),
    });
    heroFacing = frame < 1414 ? -1 : 1;
    heroWalkAmount = smoothInOut(frame, 1325, 1338, 1398, 1412);
  } else if (frame < 2195) {
    // Holds position at x = 235 facing the room of 6 people
    heroX = 235;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else if (frame < 2285) {
    // Walks smoothly back to center (540) as zoom-out begins
    heroX = interpolate(frame, [2195, 2280], [235, 540], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 2195, 2208, 2266, 2280);
  } else if (frame < 3275) {
    // Centered during the big zoom-out reveal & release of spotlight
    heroX = 540;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else {
    // Walks lightly and freely off stage to the right
    heroX = interpolate(frame, [3275, 3425], [540, 1240], {
      ...clamp,
      easing: Easing.in(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 3275, 3292, 3420, 3430);
  }

  // Stumble impulse at frames 125 - 162
  const heroStumble =
    frame >= 125 && frame <= 162
      ? Math.sin(((frame - 125) / 37) * Math.PI)
      : 0;

  // Lie down smoothly at night (frames 445 - 855)
  const heroLieDown = smoothInOut(frame, 445, 515, 790, 855);

  // Self-conscious hunch posture during awkward spotlight moments, relaxing at the end
  const hunchBeat1 = smoothInOut(frame, 165, 205, 420, 460) * 0.8;
  const hunchBeat2 = smoothInOut(frame, 880, 940, 3165, 3255) * 0.55;
  const heroHunch = Math.max(hunchBeat1, hunchBeat2) * (1 - heroLieDown);

  // Expressive arm pose selection
  let heroArmPose: SilhouetteArmPose = "relaxed";
  if (frame >= 170 && frame < 430) {
    heroArmPose = "awkward_neck";
  } else if (frame >= 1425 && frame < 2195) {
    heroArmPose = "hands_pocket";
  } else if (frame >= 2460 && frame < 3160) {
    heroArmPose = "awkward_neck";
  } else if (frame >= 3260) {
    heroArmPose = "relaxed";
  }

  // Loud amber shirt badge during T-shirt experiment (frames 1435 - 2205)
  const shirtBadgeOpacity = smoothInOut(frame, 1435, 1475, 2170, 2205);

  // =========================================================================
  // 3. HERO SPOTLIGHT CONE (FOLLOWS HERO CONTINUOUSLY, DISSOLVES AT END)
  // =========================================================================

  const heroSpotlightOpacity =
    frame < 148
      ? 0
      : frame < 170
        ? interpolate(frame, [148, 170], [0, 1], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          })
        : frame < 430
          ? 1
          : frame < 485
            ? interpolate(frame, [430, 485], [1, 0.28], clamp) // dims softly at night
            : frame < 840
              ? 0.28
              : frame < 895
                ? interpolate(frame, [840, 895], [0.28, 1], clamp) // blazes back for Spotlight Effect
                : frame < 3160
                  ? 1
                  : interpolate(frame, [3160, 3255], [1, 0], {
                      ...clamp,
                      easing: Easing.out(Easing.cubic),
                    });

  // Spotlight width breathes slightly wider during "lampu sorot raksasa" beat
  const heroSpotlightBottomWidth =
    frame < 880
      ? 188
      : frame < 940
        ? interpolate(frame, [880, 940], [188, 260], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          })
        : frame < 1330
          ? 260
          : frame < 1412
            ? interpolate(frame, [1330, 1412], [260, 178], {
                ...clamp,
                easing: Easing.inOut(Easing.cubic),
              })
            : 178;

  const heroSpotlightTopY = stageY - 560;

  // =========================================================================
  // 4. BEAT 1: INITIAL OBSERVERS & DOTTED SIGHTLINES (Frames 190 - 420)
  // =========================================================================

  const initialObservers = [
    { x: 185, facing: 1 as const, delay: 0, scale: 0.92 },
    { x: 325, facing: 1 as const, delay: 14, scale: 0.96 },
    { x: 760, facing: -1 as const, delay: 8, scale: 0.95 },
    { x: 895, facing: -1 as const, delay: 20, scale: 0.9 },
  ];

  // =========================================================================
  // 5. BEAT 2: NIGHTTIME CRESCENT MOON & REPLAY LOOP (Frames 420 - 850)
  // =========================================================================

  const moonOpacity = smoothInOut(frame, 420, 475, 785, 845);
  const replayOpacity = smoothInOut(frame, 515, 555, 775, 815);
  const replayAngle = (frame - 515) * 1.45;

  // =========================================================================
  // 6. BEAT 3: SPOTLIGHT EFFECT LABEL & RIPPLE RINGS (Frames 870 - 1320)
  // =========================================================================

  const spotlightLabelOpacity = smoothInOut(frame, 875, 915, 1030, 1070);
  const rippleGroupOpacity = smoothInOut(frame, 955, 1005, 1280, 1325);

  // =========================================================================
  // 7. BEAT 4 & 5: T-SHIRT EXPERIMENT CROWD & 50% -> <25% (Frames 1465 - 2210)
  // =========================================================================

  const experimentCrowd = [
    { id: 0, x: 455, delay: 0, notices: true },
    { id: 1, x: 540, delay: 12, notices: false },
    { id: 2, x: 625, delay: 24, notices: false },
    { id: 3, x: 710, delay: 36, notices: false },
    { id: 4, x: 795, delay: 48, notices: false },
    { id: 5, x: 880, delay: 60, notices: false },
  ];

  const doorwayOpacity = smoothInOut(frame, 1430, 1465, 1550, 1605);
  const crowdQuestionOpacity = smoothInOut(frame, 1710, 1745, 1915, 1945);
  const guess50Opacity = smoothInOut(frame, 1946, 1978, 2035, 2058);
  const reality25Opacity = smoothInOut(frame, 2058, 2088, 2170, 2205);

  // =========================================================================
  // 8. BEAT 6: BIG ZOOM-OUT REVEAL — EVERYONE HAS THEIR OWN SPOTLIGHT!
  // (Frames 2370 - 3135)
  // =========================================================================

  const neighbors: Array<{
    id: string;
    x: number;
    facing: 1 | -1;
    pose: SilhouetteArmPose;
    enterFrame: number;
    lightFrame: number;
    hasSquiggle?: boolean;
  }> = [
    {
      id: "n-l1",
      x: -145,
      facing: -1,
      pose: "look_up",
      enterFrame: 2405,
      lightFrame: 2635,
    },
    {
      id: "n-l2",
      x: 80,
      facing: -1,
      pose: "cross_arms",
      enterFrame: 2390,
      lightFrame: 2565,
      hasSquiggle: true,
    },
    {
      id: "n-l3",
      x: 310,
      facing: -1,
      pose: "look_shoes",
      enterFrame: 2375,
      lightFrame: 2495,
    },
    {
      id: "n-r1",
      x: 770,
      facing: 1,
      pose: "fix_hair",
      enterFrame: 2375,
      lightFrame: 2525,
      hasSquiggle: true,
    },
    {
      id: "n-r2",
      x: 1000,
      facing: 1,
      pose: "awkward_neck",
      enterFrame: 2390,
      lightFrame: 2600,
      hasSquiggle: true,
    },
    {
      id: "n-r3",
      x: 1225,
      facing: 1,
      pose: "hands_pocket",
      enterFrame: 2405,
      lightFrame: 2670,
    },
  ];

  // Subtle emphasis pulse on neighbor fixing hair when narration says "rambutnya sendiri"
  const hairNeighborPulse =
    frame >= 2840 && frame <= 3000
      ? 1 + 0.17 * Math.sin(((frame - 2840) / 160) * Math.PI)
      : 1;

  // =========================================================================
  // 9. OUTRO LOCKUP (Frames 3400 - 3560)
  // =========================================================================

  const lockupProgress = interpolate(frame, [3400, 3505], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const lockupOpacity = interpolate(frame, [3400, 3440], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const lockupScale = interpolate(frame, [3400, 3480], [0.96, 1.0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  // =========================================================================
  // 10. ACTIVE SUBTITLE CUE LOOKUP
  // =========================================================================

  const activeCue = SUBTITLE_CUES.find(
    (c) => frame >= c.start && frame <= c.end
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
    <AbsoluteFill>
      {/* Signature Airy Dusty Powder-Blue Sky + Grounded Slate Plane */}
      <SurrealBlueCanvas frame={frame} nightAmount={nightAmount} stageY={stageY} />

      {/* ================================================================= */}
      {/* SINGLE CONTINUOUS 2D VECTOR STAGE (1080 x 1920)                   */}
      {/* ================================================================= */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Nighttime Crescent Moon (stays cleanly in upper right sky) */}
        {moonOpacity > 0.01 && (
          <g
            transform={`translate(835, ${interpolate(moonOpacity, [0, 1], [375, 345])})`}
            opacity={moonOpacity}
          >
            <path
              d="M 14 -34 A 34 34 0 1 0 34 18 A 26 26 0 1 1 14 -34 Z"
              fill={SURREAL_PALETTE.ivory}
              opacity={0.92}
            />
          </g>
        )}

        {/* Spotlight Effect Minimalist Title Marker (frames 875 - 1070) */}
        {spotlightLabelOpacity > 0.01 && (
          <g opacity={spotlightLabelOpacity}>
            <text
              x={540}
              y={350}
              textAnchor="middle"
              fill={SURREAL_PALETTE.charcoal}
              fontFamily={SURREAL_FONTS.sans}
              fontSize={16}
              fontWeight={800}
              letterSpacing={6}
              opacity={0.85}
            >
              THE SPOTLIGHT EFFECT
            </text>
            <line
              x1={470}
              y1={370}
              x2={610}
              y2={370}
              stroke={SURREAL_PALETTE.amber}
              strokeWidth={1.8}
              opacity={0.9}
            />
          </g>
        )}

        {/* UNIFIED 2D CAMERA GROUP (Pure 2D Scale & Translate around stage center) */}
        <g
          transform={`translate(540, ${stageY}) scale(${cameraScale}) translate(-540, ${-stageY})`}
        >
          {/* Thin Horizontal Horizon / Stage Ground Line */}
          <line
            x1={540 - stageHalfWidth}
            y1={stageY}
            x2={540 + stageHalfWidth}
            y2={stageY}
            stroke={SURREAL_PALETTE.ivory}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={stageLineOpacity}
          />

          {/* Subtle tick marks along the ground line for spatial motion feel */}
          {Array.from({ length: 21 }, (_, idx) => {
            const tickX = (idx - 10) * 85 + 540;
            const visible =
              Math.abs(tickX - 540) < stageHalfWidth - 15 && stageLineOpacity > 0.2;
            if (!visible) return null;
            return (
              <circle
                key={idx}
                cx={tickX}
                cy={stageY + 13}
                r={1.4}
                fill={SURREAL_PALETTE.ivory}
                opacity={stageLineOpacity * 0.42}
              />
            );
          })}

          {/* ============================================================= */}
          {/* BEAT 1: INITIAL OBSERVERS & DOTTED SIGHTLINES                 */}
          {/* ============================================================= */}
          {initialObservers.map((obs, idx) => {
            const obsOpacity =
              smoothInOut(frame, 190 + obs.delay, 228 + obs.delay, 385, 425) *
              0.55;
            if (obsOpacity <= 0.01) return null;

            const sightProgress = smoothInOut(
              frame,
              235 + obs.delay,
              270 + obs.delay,
              378,
              415
            );
            const startX = obs.x + obs.facing * 18;
            const startY = stageY - 144 * obs.scale;
            const targetX = heroX - obs.facing * 26;
            const targetY = stageY - 125;
            const curX = interpolate(sightProgress, [0, 1], [startX, targetX]);
            const curY = interpolate(sightProgress, [0, 1], [startY, targetY]);

            return (
              <g key={idx}>
                <HumanSilhouette
                  x={obs.x}
                  y={stageY}
                  scale={obs.scale}
                  facing={obs.facing}
                  opacity={obsOpacity}
                  color={SURREAL_PALETTE.charcoalSoft}
                  armPose="hands_pocket"
                  idlePhase={frame * 0.04 + idx}
                />
                {sightProgress > 0.02 && (
                  <line
                    x1={startX}
                    y1={startY}
                    x2={curX}
                    y2={curY}
                    stroke={SURREAL_PALETTE.charcoal}
                    strokeWidth={1.7}
                    strokeDasharray="5 7"
                    strokeLinecap="round"
                    opacity={sightProgress * 0.52}
                  />
                )}
              </g>
            );
          })}

          {/* ============================================================= */}
          {/* BEAT 3: OVER-CONSCIOUSNESS RIPPLE RINGS AROUND HERO           */}
          {/* ============================================================= */}
          {rippleGroupOpacity > 0.01 && (
            <g opacity={rippleGroupOpacity}>
              {[0, 1, 2].map((ringIdx) => {
                const cycle = (frame * 0.015 + ringIdx * 0.33) % 1;
                const r = interpolate(cycle, [0, 1], [35, 165]);
                const alpha = interpolate(cycle, [0, 0.25, 1], [0, 0.42, 0]);
                return (
                  <circle
                    key={ringIdx}
                    cx={heroX}
                    cy={stageY - 105}
                    r={r}
                    fill="none"
                    stroke={SURREAL_PALETTE.ivory}
                    strokeWidth={1.6}
                    strokeDasharray="6 8"
                    opacity={alpha}
                  />
                );
              })}
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 4 & 5: T-SHIRT EXPERIMENT DOORWAY, CROWD & 50% -> <25%   */}
          {/* ============================================================= */}
          {doorwayOpacity > 0.01 && (
            <rect
              x={335}
              y={stageY - 230}
              width={86}
              height={230}
              fill="none"
              stroke={SURREAL_PALETTE.charcoal}
              strokeWidth={1.6}
              strokeDasharray="4 6"
              opacity={doorwayOpacity * 0.45}
            />
          )}

          {experimentCrowd.map((person) => {
            const pOpacity =
              smoothInOut(
                frame,
                1465 + person.delay,
                1505 + person.delay,
                2175,
                2210
              ) * 0.68;
            if (pOpacity <= 0.01) return null;

            // Before frame 2055, first 3 people face left (toward hero's shirt);
            // After frame 2055, only person #0 still notices — others turn away!
            const turnsAwayAtReality = !person.notices && frame >= 2055;
            const facing: 1 | -1 =
              person.id < 3 && !turnsAwayAtReality ? -1 : 1;

            const pose: SilhouetteArmPose =
              person.id === 0
                ? "relaxed"
                : person.id === 1
                  ? "fix_hair"
                  : person.id === 2
                    ? "look_shoes"
                    : person.id === 3
                      ? "cross_arms"
                      : person.id === 4
                        ? "hands_pocket"
                        : "look_up";

            // Sightline from person to hero's loud shirt
            const showSightline =
              (person.id < 3 && guess50Opacity > 0.01) ||
              (person.id === 0 && reality25Opacity > 0.01);
            const sightAlpha =
              person.id === 0
                ? Math.max(guess50Opacity, reality25Opacity)
                : guess50Opacity;

            return (
              <g key={person.id}>
                <HumanSilhouette
                  x={person.x}
                  y={stageY}
                  scale={0.92}
                  facing={facing}
                  opacity={pOpacity}
                  color={SURREAL_PALETTE.charcoalSoft}
                  armPose={pose}
                  idlePhase={frame * 0.045 + person.id * 1.1}
                />

                {/* Subtle floating question marks during narrator's question */}
                {crowdQuestionOpacity > 0.02 && person.id % 2 === 0 && (
                  <text
                    x={person.x}
                    y={
                      stageY -
                      192 -
                      Math.sin(frame * 0.06 + person.id) * 4
                    }
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.charcoal}
                    fontFamily={SURREAL_FONTS.serif}
                    fontSize={22}
                    fontWeight={700}
                    opacity={crowdQuestionOpacity * 0.65}
                  >
                    ?
                  </text>
                )}

                {showSightline && sightAlpha > 0.02 && (
                  <line
                    x1={person.x - 16}
                    y1={stageY - 140}
                    x2={heroX + 18}
                    y2={stageY - 108}
                    stroke={
                      person.id === 0
                        ? SURREAL_PALETTE.amber
                        : SURREAL_PALETTE.charcoal
                    }
                    strokeWidth={1.8}
                    strokeDasharray="4 7"
                    opacity={sightAlpha * 0.65}
                  />
                )}
              </g>
            );
          })}

          {/* Expectation Bracket: 50% (covers first 3 of 6 people: x = 432..648) */}
          {guess50Opacity > 0.01 && (
            <g opacity={guess50Opacity}>
              <path
                d={`M 432 ${stageY - 210} Q 540 ${stageY - 252} 648 ${stageY - 210}`}
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth={1.8}
                opacity={0.72}
              />
              <text
                x={540}
                y={stageY - 275}
                textAnchor="middle"
                fill={SURREAL_PALETTE.charcoal}
                fontFamily={SURREAL_FONTS.sans}
                fontSize={46}
                fontWeight={800}
              >
                50%
              </text>
              <text
                x={540}
                y={stageY - 320}
                textAnchor="middle"
                fill={SURREAL_PALETTE.charcoalSoft}
                fontFamily={SURREAL_FONTS.sans}
                fontSize={13}
                fontWeight={700}
                letterSpacing={3.5}
                opacity={0.75}
              >
                TEBAKAN
              </text>
            </g>
          )}

          {/* Reality Marker: < 25% (shrinks to just person #0 at x = 455) */}
          {reality25Opacity > 0.01 && (
            <g opacity={reality25Opacity}>
              <path
                d={`M 426 ${stageY - 210} Q 455 ${stageY - 236} 484 ${stageY - 210}`}
                fill="none"
                stroke={SURREAL_PALETTE.amber}
                strokeWidth={2.4}
              />
              <text
                x={455}
                y={stageY - 262}
                textAnchor="middle"
                fill={SURREAL_PALETTE.ivory}
                fontFamily={SURREAL_FONTS.sans}
                fontSize={46}
                fontWeight={800}
              >
                &lt; 25%
              </text>
              <text
                x={455}
                y={stageY - 308}
                textAnchor="middle"
                fill={SURREAL_PALETTE.charcoal}
                fontFamily={SURREAL_FONTS.sans}
                fontSize={13}
                fontWeight={800}
                letterSpacing={3.5}
              >
                KENYATAAN
              </text>
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 6: BIG ZOOM-OUT REVEAL — NEIGHBORS & THEIR SPOTLIGHTS    */}
          {/* ============================================================= */}
          {neighbors.map((n, idx) => {
            const nOpacity = smoothInOut(
              frame,
              n.enterFrame,
              n.enterFrame + 45,
              3035,
              3115
            );
            if (nOpacity <= 0.01) return null;

            const coneOpacity = smoothInOut(
              frame,
              n.lightFrame,
              n.lightFrame + 32,
              3025,
              3100
            );
            const isHairNeighbor = n.id === "n-r1";
            const coneWidth = isHairNeighbor ? 178 * hairNeighborPulse : 172;

            return (
              <g key={n.id}>
                {/* Neighbor's own individual Terracotta-Amber Spotlight Cone */}
                <SpotlightCone
                  id={n.id}
                  x={n.x}
                  topY={heroSpotlightTopY}
                  bottomY={stageY}
                  topWidth={22}
                  bottomWidth={coneWidth}
                  opacity={coneOpacity * 0.94}
                />

                {/* Neighbor Silhouette (busy in their own head) */}
                <HumanSilhouette
                  x={n.x}
                  y={stageY}
                  scale={0.98}
                  facing={n.facing}
                  opacity={nOpacity}
                  color={SURREAL_PALETTE.charcoal}
                  armPose={n.pose}
                  hunch={
                    n.pose === "cross_arms" || n.pose === "awkward_neck"
                      ? 0.45
                      : 0.15
                  }
                  idlePhase={frame * 0.05 + idx * 1.3}
                />

                {/* Tiny overthinking squiggle above some neighbors */}
                {n.hasSquiggle && (
                  <WorrySquiggle
                    x={n.x}
                    y={stageY - 198}
                    opacity={coneOpacity * 0.85}
                    frame={frame + idx * 25}
                    scale={0.98}
                  />
                )}
              </g>
            );
          })}

          {/* ============================================================= */}
          {/* HERO'S MAIN SPOTLIGHT CONE (tracks heroX seamlessly)          */}
          {/* ============================================================= */}
          <SpotlightCone
            id="hero"
            x={heroX}
            topY={heroSpotlightTopY}
            bottomY={stageY}
            topWidth={26}
            bottomWidth={heroSpotlightBottomWidth}
            opacity={heroSpotlightOpacity}
          />

          {/* ============================================================= */}
          {/* HERO SILHOUETTE (THE CONTINUOUS PROTAGONIST)                  */}
          {/* ============================================================= */}
          <HumanSilhouette
            x={heroX}
            y={stageY}
            scale={1.0}
            facing={heroFacing}
            opacity={interpolate(frame, [0, 15], [0, 1], clamp)}
            color={SURREAL_PALETTE.charcoal}
            walkPhase={frame * 0.24}
            walkAmount={heroWalkAmount}
            stumble={heroStumble}
            hunch={heroHunch}
            lieDown={heroLieDown}
            armPose={heroArmPose}
            idlePhase={frame * 0.05}
            shirtBadgeOpacity={shirtBadgeOpacity}
          />

          {/* Hero worry squiggle right after stumble */}
          <WorrySquiggle
            x={heroX}
            y={stageY - 198}
            opacity={smoothInOut(frame, 175, 205, 385, 415)}
            frame={frame}
          />

          {/* ============================================================= */}
          {/* BEAT 2: NIGHTTIME REPLAY LOOP SYMBOL ABOVE LYING HERO         */}
          {/* ============================================================= */}
          {replayOpacity > 0.01 && (
            <g
              transform={`translate(${heroX}, ${stageY - 138})`}
              opacity={replayOpacity}
            >
              {/* Thought bubble stepping dots rising straight from hero's head */}
              <circle
                cx={-38}
                cy={72}
                r={3}
                fill={SURREAL_PALETTE.ivory}
                opacity={0.55}
              />
              <circle
                cx={-26}
                cy={52}
                r={4.5}
                fill={SURREAL_PALETTE.ivory}
                opacity={0.68}
              />

              {/* Rotating minimalist circular replay arrow */}
              <g transform={`rotate(${replayAngle})`}>
                <path
                  d="M 24 -8 A 26 26 0 1 1 12 -23"
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
                <polyline
                  points="6,-27 14,-23 10,-15"
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              <circle
                cx={0}
                cy={0}
                r={3.5}
                fill={SURREAL_PALETTE.ivory}
                opacity={0.85}
              />
            </g>
          )}
        </g>
      </svg>

      {/* ================================================================= */}
      {/* MINIMALIST EDITORIAL SUBTITLES (Toggleable for CapCut workflow)   */}
      {/* ================================================================= */}
      {showSubtitles && activeCue && (
        <MinimalSubtitle
          parts={activeCue.parts}
          opacity={subtitleOpacity}
          translateY={subtitleTranslateY}
        />
      )}

      {/* ================================================================= */}
      {/* OFFICIAL AOERVERSE V2.0 OUTRO LOCKUP                              */}
      {/* ================================================================= */}
      <AOERVERSEMinimalLockup
        opacity={lockupOpacity}
        scale={lockupScale}
        progress={lockupProgress}
        frame={frame}
      />

      {/* ================================================================= */}
      {/* AUDIO ARCHITECTURE: INDONESIAN VO + SOFT PIANO + TACTILE SFX      */}
      {/* ================================================================= */}

      {/* Track 1: Indonesian Human-Tone Voice-Over (Charon, 100%, zero overlap) */}
      <Sequence
        from={AOERVERSE_009_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_009_CONFIG.audio.vo01.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse009/audio/vo-01-hook.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_009_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_009_CONFIG.audio.vo02.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse009/audio/vo-02-night.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_009_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_009_CONFIG.audio.vo03.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse009/audio/vo-03-spotlight.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_009_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_009_CONFIG.audio.vo04.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse009/audio/vo-04-experiment.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_009_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_009_CONFIG.audio.vo05.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse009/audio/vo-05-result.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_009_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_009_CONFIG.audio.vo06.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse009/audio/vo-06-reveal.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_009_CONFIG.audio.vo07.from}
        durationInFrames={AOERVERSE_009_CONFIG.audio.vo07.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse009/audio/vo-07-closing.wav")}
          volume={1.0}
        />
      </Sequence>

      {/* Track 2: Gentle Minimalist Piano BGM (ducked gently beneath VO) */}
      {enableMusic && (
        <Sequence durationInFrames={totalFrames}>
          <Audio
            src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
            loop
            volume={(f) =>
              interpolate(
                f,
                [0, 45, 3410, totalFrames],
                [0, 0.14, 0.16, 0],
                clamp
              )
            }
          />
        </Sequence>
      )}

      {/* Track 3: Subtle Tactile SFX (Spotlight switches + Night replay ticking) */}
      {/* Hero spotlight switch-on click */}
      <Sequence from={148} durationInFrames={35}>
        <Audio
          src={staticFile("assets/aoerverse004/audio/sfx-shutter-click.mp3")}
          volume={0.26}
        />
      </Sequence>

      {/* Soft quiet clock tick during nighttime overthinking loop */}
      <Sequence from={520} durationInFrames={280}>
        <Audio
          src={staticFile("assets/aoerverse004/audio/sfx-clock-tick.mp3")}
          volume={(f) =>
            interpolate(f, [0, 30, 240, 280], [0, 0.08, 0.08, 0], clamp)
          }
        />
      </Sequence>

      {/* Delicate staggered clicks as neighbors' spotlights turn on */}
      {[2495, 2525, 2565, 2600, 2635, 2670].map((clickFrame, i) => (
        <Sequence key={i} from={clickFrame} durationInFrames={30}>
          <Audio
            src={staticFile("assets/aoerverse004/audio/sfx-shutter-click.mp3")}
            volume={0.13}
          />
        </Sequence>
      ))}

      {/* Optional Platform-Aware Safe Zone Overlay for QA */}
      {showSafeZoneGuide && <SafeZoneGuide platform="universal" />}
    </AbsoluteFill>
  );
};
