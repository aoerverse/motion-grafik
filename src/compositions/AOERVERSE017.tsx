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
 * AOERVERSE EP017 — THE PARADOX OF CHOICE & DECISION OVERLOAD
 * "Kenapa Punya Terlalu Banyak Pilihan Malah Bikin Kita Nggak Memilih Apa-Apa?"
 * Format: AOERVERSE V2.0 (Locked Standard) — Continuous 2D Motion Storytelling
 * Dynamic, Visually Bustling ("Lebih Rame") & Multi-Layered Surreal Canvas
 * Duration: 3455 frames (115.17 seconds @ 30 FPS) — Audio-First Synced to Sanitized VO
 * Resolution: 1080 x 1920 (Vertical 9:16)
 * Audio: Sanitized Charon VO + Intimate Piano BGM + Pure-Harmonic Transition SFX
 */
export const AOERVERSE_017_CONFIG = {
  id: "AOERVERSE-017",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3455,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 320 },   // 0:00.67 - 0:11.33 (Hook: Scrolling Paralysis)
    vo02: { from: 375, duration: 417 },  // 0:12.50 - 0:26.40 (The Illusion of Freedom)
    vo03: { from: 827, duration: 440 },  // 0:27.57 - 0:42.23 (Burden of Perfection / Tower)
    vo04: { from: 1302, duration: 514 }, // 0:43.40 - 1:00.53 (Ghost of Regret / Constellation)
    vo05: { from: 1851, duration: 468 }, // 1:01.70 - 1:17.30 (The Shield of Inaction / Freeze)
    vo06: { from: 2354, duration: 496 }, // 1:18.47 - 1:35.00 (The Liberating Truth / Amber Path)
    vo07: { from: 2885, duration: 359 }, // 1:36.17 - 1:48.13 (Single Path Forward / Payoff)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: SubtitlePart[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Beat 1: vo-01-paralysis (20 - 340)
  {
    start: 20,
    end: 175,
    parts: [
      { text: "Pernah nggak, kamu menghabiskan waktu sampai setengah jam cuma buat " },
      { text: "scrolling menu makanan", accent: true },
      { text: " atau milih film yang mau ditonton..." },
    ],
  },
  {
    start: 180,
    end: 340,
    parts: [
      { text: "...dan ujung-ujungnya kamu " },
      { text: "malah batal milih", accent: true },
      { text: " karena kepalamu " },
      { text: "keburu lelah", accent: true },
      { text: "?" },
    ],
  },

  // Beat 2: vo-02-illusion (375 - 792)
  {
    start: 375,
    end: 575,
    parts: [
      { text: "Secara logika, semakin banyak pilihan harusnya membuat kita " },
      { text: "merasa lebih bebas dan puas", accent: true },
      { text: "." },
    ],
  },
  {
    start: 580,
    end: 792,
    parts: [
      { text: "Tapi dalam psikologi, kenyataannya justru sebaliknya: " },
      { text: "kelimpahan pilihan tidak melahirkan kebebasan", accent: true },
      { text: ", melainkan " },
      { text: "kelumpuhan", accent: true },
      { text: "." },
    ],
  },

  // Beat 3: vo-03-perfection (827 - 1267)
  {
    start: 827,
    end: 1040,
    parts: [
      { text: "Ketika hanya ada dua pilihan, " },
      { text: "keputusan terasa mudah dan ringan", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1045,
    end: 1267,
    parts: [
      { text: "Tapi begitu ada puluhan opsi di depan mata, " },
      { text: "ekspektasi kita melonjak drastis", accent: true },
      { text: ". Kita menuntut diri sendiri menemukan satu pilihan yang " },
      { text: "sempurna", accent: true },
      { text: "." },
    ],
  },

  // Beat 4: vo-04-ghost-regret (1302 - 1816)
  {
    start: 1302,
    end: 1540,
    parts: [
      { text: "Dan inilah jebakan terbesarnya: " },
      { text: "memilih satu hal", accent: true },
      { text: " berarti kamu harus " },
      { text: "merelakan puluhan kemungkinan lainnya", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1545,
    end: 1816,
    parts: [
      { text: "Di alam bawah sadar, kita cuma takut dihantui pertanyaan: " },
      { text: "'Bagaimana kalau opsi yang lain ternyata jauh lebih baik?'", accent: true },
    ],
  },

  // Beat 5: vo-05-shield-freeze (1851 - 2319)
  {
    start: 1851,
    end: 2075,
    parts: [
      { text: "Akhirnya, otak kita memilih " },
      { text: "jalan pintas yang paling aman", accent: true },
      { text: ": " },
      { text: "menunda", accent: true },
      { text: ". Tidak memilih apa pun terasa jauh lebih menenangkan." },
    ],
  },
  {
    start: 2080,
    end: 2319,
    parts: [
      { text: "Kebuntuan itu adalah cara bawah sadar kita " },
      { text: "melindungi diri dari rasa bersalah", accent: true },
      { text: " dan kecewa." },
    ],
  },

  // Beat 6: vo-06-liberating-truth (2354 - 2850)
  {
    start: 2354,
    end: 2585,
    parts: [
      { text: "Padahal rahasianya sederhana: " },
      { text: "tidak pernah ada pilihan hidup yang seratus persen sempurna", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2590,
    end: 2850,
    parts: [
      { text: "Yang membuat sebuah keputusan bermakna adalah " },
      { text: "keberanian kita untuk berkomitmen", accent: true },
      { text: " dan menjalaninya dengan " },
      { text: "sepenuh hati", accent: true },
      { text: "." },
    ],
  },

  // Beat 7: vo-07-single-path (2885 - 3244)
  {
    start: 2885,
    end: 3060,
    parts: [
      { text: "Kamu tidak perlu menjalani semua kemungkinan. " },
      { text: "Lepaskan tuntutan untuk memilih yang paling sempurna", accent: true },
      { text: "." },
    ],
  },
  {
    start: 3065,
    end: 3244,
    parts: [
      { text: "Cukup ambil satu langkah, " },
      { text: "pilih satu pintu", accent: true },
      { text: "... dan biarkan " },
      { text: "jalanmu bermula dari sana", accent: true },
      { text: "." },
    ],
  },
];

export interface AOERVERSE017Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE017: React.FC<AOERVERSE017Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const totalFrames = AOERVERSE_017_CONFIG.durationInFrames;
  const stageY = AOERVERSE_017_CONFIG.stageY; // 1040

  const clamp = {
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
  };

  // =========================================================================
  // 1. DYNAMIC ATMOSPHERE & SKY SHIFT
  // =========================================================================
  // Day-time airy powder blue with subtle overcast tension during overload
  const nightAmount = interpolate(
    frame,
    [0, 827, 1302, 1851, 2354, 2885, 3455],
    [0.08, 0.15, 0.32, 0.45, 0.12, 0.05, 0.05],
    clamp
  );

  // =========================================================================
  // 2. HERO SILHOUETTE CHOREOGRAPHY
  // =========================================================================
  const heroX = interpolate(
    frame,
    [0, 375, 460, 827, 1302, 1851, 1920, 2354, 2885, 3050, 3244],
    [540, 540, 510, 510, 540, 540, 530, 530, 540, 580, 680],
    clamp
  );

  let heroFacing: 1 | -1 = 1;
  if (frame >= 375 && frame < 827) {
    // Looks back and forth in confusion at the crossroads
    heroFacing = Math.sin(frame * 0.04) > 0 ? 1 : -1;
  } else if (frame >= 827 && frame < 1302) {
    heroFacing = 1;
  } else if (frame >= 1302 && frame < 1851) {
    heroFacing = 1;
  } else {
    heroFacing = 1;
  }

  let heroArmPose: SilhouetteArmPose = "relaxed";
  if (frame < 375) {
    heroArmPose = "awkward_neck";
  } else if (frame >= 375 && frame < 827) {
    heroArmPose = "look_shoes";
  } else if (frame >= 827 && frame < 1302) {
    heroArmPose = "look_up";
  } else if (frame >= 1302 && frame < 1851) {
    heroArmPose = "awkward_neck";
  } else if (frame >= 1851 && frame < 2354) {
    heroArmPose = "relaxed";
  } else if (frame >= 2354 && frame < 2885) {
    heroArmPose = "relaxed";
  } else {
    heroArmPose = "relaxed";
  }

  const heroHeadTilt = interpolate(
    frame,
    [0, 160, 375, 550, 827, 1100, 1302, 1600, 1851, 2354, 2885],
    [8, -8, 14, -14, -20, -15, 6, 12, 16, 0, -4],
    clamp
  );

  const heroHunch = interpolate(
    frame,
    [0, 375, 827, 1302, 1851, 2000, 2354, 2885],
    [0.15, 0.22, 0.08, 0.18, 0.32, 0.35, 0.05, 0.0],
    clamp
  );

  const heroWalkAmount = interpolate(
    frame,
    [375, 410, 460, 480, 2885, 2920, 3244, 3270],
    [0, 0.65, 0.65, 0, 0, 0.75, 0.75, 0],
    clamp
  );
  const heroWalkPhase = frame * 0.32;

  // Hero sits in exhaustion during Act 5 (Overload Freeze)
  const heroLieDown = interpolate(
    frame,
    [1870, 1940, 2330, 2380],
    [0, 0.75, 0.75, 0],
    {
      easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const heroOpacity = interpolate(
    frame,
    [3260, 3290],
    [1, 0],
    clamp
  );

  // =========================================================================
  // 3. ACT-SPECIFIC VISUAL METAPHORS (LEBIH RAMAI & MULTI-LAYERED 2D)
  // =========================================================================

  // --- ACT 1: Swirling Floating Catalog & Media Cards Parallax (20 - 375) ---
  const act1Opacity = interpolate(frame, [0, 40, 340, 375], [0, 1, 1, 0], clamp);
  const catalogCards = [
    { x: 190, y: 520, w: 170, h: 105, r: 8, label: "OPTION #01", tag: "TRENDING", speed: 0.12, rot: -6 },
    { x: 880, y: 460, w: 180, h: 110, r: 8, label: "CHOICE #14", tag: "RECOMMENDED", speed: -0.15, rot: 5 },
    { x: 280, y: 350, w: 150, h: 95, r: 6, label: "PLAN A", tag: "POPULAR", speed: 0.09, rot: 3 },
    { x: 780, y: 340, w: 160, h: 100, r: 6, label: "STREAM 4K", tag: "MUST WATCH", speed: -0.11, rot: -4 },
    { x: 140, y: 720, w: 160, h: 100, r: 8, label: "MENU #88", tag: "TOP PICK", speed: 0.14, rot: 8 },
    { x: 920, y: 680, w: 165, h: 105, r: 8, label: "CAREER B", tag: "HIGHEST RATED", speed: -0.13, rot: -7 },
    { x: 440, y: 220, w: 190, h: 90, r: 6, label: "PATH X", tag: "SAFE CHOICE", speed: 0.08, rot: 1 },
    { x: 620, y: 230, w: 175, h: 88, r: 6, label: "PATH Y", tag: "HIGH REWARD", speed: -0.07, rot: -2 },
  ];

  // --- ACT 2: Crowded Crossroads, Subway Metro Circuit, Rushing Figures (375 - 827) ---
  const act2Opacity = interpolate(frame, [360, 400, 792, 827], [0, 1, 1, 0], clamp);
  const crowd1X = interpolate(frame, [375, 792], [-140, 1220], clamp);
  const crowd2X = interpolate(frame, [375, 792], [1200, -160], clamp);
  const crowd3X = interpolate(frame, [440, 792], [-80, 1160], clamp);

  const signArrows = [
    { x: 260, y: 620, rot: -25, label: "ROUTE A ↗" },
    { x: 820, y: 600, rot: 30, label: "↖ ROUTE B" },
    { x: 380, y: 480, rot: 10, label: "ALTERNATIVE C →" },
    { x: 700, y: 470, rot: -15, label: "← SAFE BET" },
    { x: 540, y: 360, rot: 0, label: "↑ IDEAL PATH?" },
    { x: 200, y: 780, rot: 45, label: "↩ TURN BACK" },
    { x: 880, y: 760, rot: -40, label: "SHORTCUT ↯" },
  ];

  // --- ACT 3: Towering Option Stacks & Overheating Brain Clockwork (827 - 1302) ---
  const act3Opacity = interpolate(frame, [810, 850, 1267, 1302], [0, 1, 1, 0], clamp);
  const gearRot1 = frame * 1.8;
  const gearRot2 = -frame * 1.2;
  const gearRot3 = frame * 2.4;
  const stackSway = Math.sin(frame * 0.08) * 6;

  // --- ACT 4: The 99 Multiverse Constellation & Alternate Selves (1302 - 1851) ---
  const act4Opacity = interpolate(frame, [1280, 1320, 1816, 1851], [0, 1, 1, 0], clamp);
  const constellationNodes = [
    { x: 180, y: 320 }, { x: 310, y: 260 }, { x: 440, y: 360 }, { x: 560, y: 280 },
    { x: 690, y: 340 }, { x: 820, y: 250 }, { x: 940, y: 350 }, { x: 240, y: 480 },
    { x: 380, y: 560 }, { x: 700, y: 540 }, { x: 840, y: 490 }, { x: 150, y: 650 },
    { x: 930, y: 640 }, { x: 500, y: 460 }, { x: 580, y: 470 }, { x: 330, y: 700 },
    { x: 750, y: 690 }, { x: 480, y: 620 }, { x: 600, y: 620 }
  ];

  // --- ACT 5: "Bullet Time" Frozen Overload (1851 - 2354) ---
  const act5Opacity = interpolate(frame, [1830, 1870, 2319, 2354], [0, 1, 1, 0], clamp);
  // In bullet time, all dynamic speeds freeze (frame clamped to 1851)
  const freezeVignette = interpolate(frame, [1851, 1930], [0, 0.42], clamp);

  // --- ACT 6: The Great Dissolution & The Singular Radiant Amber Path (2354 - 2885) ---
  const act6Opacity = interpolate(frame, [2340, 2380, 2850, 2885], [0, 1, 1, 0], clamp);
  const dissolutionProgress = interpolate(frame, [2360, 2520], [0, 1], clamp);
  const amberPathGlow = interpolate(frame, [2480, 2660], [0, 1], clamp);

  // --- ACT 7: Single Path Forward & Gateway (2885 - 3270) ---
  const act7Opacity = interpolate(frame, [2865, 2910, 3244, 3270], [0, 1, 1, 0], clamp);
  const doorLightScale = interpolate(frame, [2885, 3100], [0.8, 1.15], clamp);

  // --- ACT 8: Official Vector Brand Closing (3270 - 3455) ---
  const outroOpacity = interpolate(frame, [3270, 3315, 3425, 3455], [0, 1, 1, 0], clamp);

  // =========================================================================
  // 4. SUBTITLE ENGINE (Universal Safe Zone, Y=1215)
  // =========================================================================
  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);
  let subtitleOpacity = 0;
  let subtitleTranslateY = 0;

  if (activeCue) {
    const cueDuration = activeCue.end - activeCue.start;
    const elapsed = frame - activeCue.start;
    const remaining = activeCue.end - frame;

    const fadeIn = interpolate(elapsed, [0, Math.min(10, cueDuration / 3)], [0, 1], clamp);
    const fadeOut = interpolate(remaining, [0, Math.min(10, cueDuration / 3)], [0, 1], clamp);
    subtitleOpacity = Math.min(fadeIn, fadeOut);

    subtitleTranslateY = interpolate(
      elapsed,
      [0, Math.min(10, cueDuration / 3)],
      [6, 0],
      clamp
    );
  }

  const stageHalfWidth = 470;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: SURREAL_PALETTE.charcoal }}>
      {/* ===================================================================== */}
      {/* 1. SIGNATURE BLUE HORIZON CANVAS                                      */}
      {/* ===================================================================== */}
      <SurrealBlueCanvas frame={frame} nightAmount={nightAmount} stageY={stageY} />

      {/* ===================================================================== */}
      {/* 2. DYNAMIC & BUSTLING 2D SVG METAPHOR CANVAS (LEBIH RAMAI)            */}
      {/* ===================================================================== */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ width: "1080px", height: "1920px", overflow: "visible" }}
        >
          <defs>
            {/* Gradients */}
            <radialGradient id="amberGlowCircle" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.amberBright} stopOpacity="0.85" />
              <stop offset="50%" stopColor={SURREAL_PALETTE.amber} stopOpacity="0.4" />
              <stop offset="100%" stopColor={SURREAL_PALETTE.amber} stopOpacity="0" />
            </radialGradient>

            <linearGradient id="amberPathGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.amberBright} stopOpacity="0.9" />
              <stop offset="60%" stopColor={SURREAL_PALETTE.amber} stopOpacity="0.8" />
              <stop offset="100%" stopColor={SURREAL_PALETTE.amber} stopOpacity="0.4" />
            </linearGradient>

            <linearGradient id="cardBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.ivory} stopOpacity="0.18" />
              <stop offset="100%" stopColor={SURREAL_PALETTE.groundTop} stopOpacity="0.4" />
            </linearGradient>

            <linearGradient id="gatewayBeam" x1="50%" y1="100%" x2="50%" y2="0%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.amberBright} stopOpacity="0.75" />
              <stop offset="70%" stopColor={SURREAL_PALETTE.ivory} stopOpacity="0.35" />
              <stop offset="100%" stopColor={SURREAL_PALETTE.ivory} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* ================================================================= */}
          {/* ACT 1: FLOATING CATALOG & MEDIA CARDS PARALLAX (20 - 375)         */}
          {/* ================================================================= */}
          {act1Opacity > 0.001 && (
            <g opacity={act1Opacity}>
              {catalogCards.map((c, i) => {
                const floatY = Math.sin(frame * c.speed + i) * 16;
                const floatX = Math.cos(frame * c.speed * 0.8 + i) * 10;
                return (
                  <g
                    key={`card-${i}`}
                    transform={`translate(${c.x + floatX}, ${c.y + floatY}) rotate(${c.rot})`}
                  >
                    {/* Card Surface */}
                    <rect
                      x={-c.w / 2}
                      y={-c.h / 2}
                      width={c.w}
                      height={c.h}
                      rx={c.r}
                      fill="url(#cardBgGrad)"
                      stroke={SURREAL_PALETTE.ivoryLine}
                      strokeWidth="1.6"
                    />
                    {/* Thumbnail outline placeholder */}
                    <rect
                      x={-c.w / 2 + 10}
                      y={-c.h / 2 + 10}
                      width={c.w - 20}
                      height={c.h * 0.44}
                      rx={4}
                      fill={SURREAL_PALETTE.charcoal}
                      opacity={0.35}
                    />
                    {/* Tag badge pill */}
                    <rect
                      x={-c.w / 2 + 14}
                      y={-c.h / 2 + 14}
                      width={c.tag.length * 6.5 + 10}
                      height={14}
                      rx={7}
                      fill={SURREAL_PALETTE.amber}
                      opacity={0.85}
                    />
                    <text
                      x={-c.w / 2 + 19}
                      y={-c.h / 2 + 24}
                      fill={SURREAL_PALETTE.ivory}
                      fontSize="9"
                      fontFamily={SURREAL_FONTS.sans}
                      fontWeight="700"
                    >
                      {c.tag}
                    </text>
                    {/* Title label */}
                    <text
                      x={-c.w / 2 + 12}
                      y={c.h / 2 - 18}
                      fill={SURREAL_PALETTE.ivory}
                      fontSize="12"
                      fontFamily={SURREAL_FONTS.sans}
                      fontWeight="600"
                      letterSpacing="0.5"
                    >
                      {c.label}
                    </text>
                    {/* Star rating icons */}
                    <text
                      x={-c.w / 2 + 12}
                      y={c.h / 2 - 6}
                      fill={SURREAL_PALETTE.amberBright}
                      fontSize="10"
                      fontFamily={SURREAL_FONTS.sans}
                    >
                      ★★★★★
                    </text>
                    {/* Animated tiny loading bar */}
                    <rect
                      x={c.w / 2 - 46}
                      y={c.h / 2 - 12}
                      width={34}
                      height={4}
                      rx={2}
                      fill={SURREAL_PALETTE.ivory}
                      opacity={0.3}
                    />
                    <rect
                      x={c.w / 2 - 46}
                      y={c.h / 2 - 12}
                      width={(frame * 0.8 + i * 10) % 34}
                      height={4}
                      rx={2}
                      fill={SURREAL_PALETTE.amberBright}
                    />
                  </g>
                );
              })}

              {/* Data stream dots around protagonist */}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
                const px = 540 + Math.sin(frame * 0.05 + k) * 320;
                const py = 640 + Math.cos(frame * 0.06 + k) * 220;
                return (
                  <circle
                    key={`dot-${k}`}
                    cx={px}
                    cy={py}
                    r={2.4}
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={0.7}
                  />
                );
              })}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 2: CROSSROADS, SUBWAY METRO CIRCUIT & RUSHING CROWD           */}
          {/* ================================================================= */}
          {act2Opacity > 0.001 && (
            <g opacity={act2Opacity}>
              {/* Complex Subway Metro Lines on Floor (Below Y=1040) */}
              <g strokeWidth="2.5" strokeDasharray="6 8" opacity={0.65}>
                {/* Branch 1 Left Diagonal */}
                <path d={`M 540 ${stageY} L 180 1340`} stroke={SURREAL_PALETTE.amber} />
                {/* Branch 2 Right Diagonal */}
                <path d={`M 540 ${stageY} L 900 1340`} stroke={SURREAL_PALETTE.amberBright} />
                {/* Branch 3 Far Left */}
                <path d={`M 540 ${stageY} L 60 1200`} stroke={SURREAL_PALETTE.ivory} />
                {/* Branch 4 Far Right */}
                <path d={`M 540 ${stageY} L 1020 1200`} stroke={SURREAL_PALETTE.ivory} />
                {/* Branch 5 Straight Down */}
                <path d={`M 540 ${stageY} L 540 1480`} stroke={SURREAL_PALETTE.skyHorizon} />
              </g>

              {/* Station junction nodes */}
              {[
                { x: 180, y: 1340 }, { x: 900, y: 1340 }, { x: 60, y: 1200 },
                { x: 1020, y: 1200 }, { x: 540, y: 1480 }
              ].map((pt, idx) => (
                <circle
                  key={`node-${idx}`}
                  cx={pt.x}
                  cy={pt.y}
                  r={5}
                  fill={SURREAL_PALETTE.ivory}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="2"
                />
              ))}

              {/* Confusing Signposts & Direction Arrows hovering around */}
              {signArrows.map((sa, i) => {
                const bounceY = Math.sin(frame * 0.12 + i) * 8;
                return (
                  <g
                    key={`sign-${i}`}
                    transform={`translate(${sa.x}, ${sa.y + bounceY}) rotate(${sa.rot})`}
                  >
                    <rect
                      x={-75}
                      y={-18}
                      width={150}
                      height={36}
                      rx={6}
                      fill={SURREAL_PALETTE.charcoal}
                      stroke={SURREAL_PALETTE.ivory}
                      strokeWidth="2"
                    />
                    <text
                      x={0}
                      y={5}
                      textAnchor="middle"
                      fill={SURREAL_PALETTE.ivory}
                      fontSize="13"
                      fontFamily={SURREAL_FONTS.sans}
                      fontWeight="700"
                      letterSpacing="1"
                    >
                      {sa.label}
                    </text>
                  </g>
                );
              })}

              {/* Rushing Crowd Silhouettes in the Background and Foreground */}
              <HumanSilhouette
                x={crowd1X}
                y={stageY - 8}
                scale={0.85}
                facing={1}
                opacity={0.4}
                color={SURREAL_PALETTE.charcoalSoft}
                walkAmount={0.85}
                walkPhase={frame * 0.35}
              />
              <HumanSilhouette
                x={crowd2X}
                y={stageY + 4}
                scale={0.92}
                facing={-1}
                opacity={0.5}
                color={SURREAL_PALETTE.charcoalSoft}
                walkAmount={0.9}
                walkPhase={frame * 0.4}
              />
              <HumanSilhouette
                x={crowd3X}
                y={stageY - 14}
                scale={0.78}
                facing={1}
                opacity={0.35}
                color={SURREAL_PALETTE.charcoalSoft}
                walkAmount={0.8}
                walkPhase={frame * 0.38}
              />
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 3: TOWERING OPTION STACKS & OVERHEATING BRAIN GEARS           */}
          {/* ================================================================= */}
          {act3Opacity > 0.001 && (
            <g opacity={act3Opacity}>
              {/* Left Tower of Option Blocks */}
              <g transform={`translate(220, ${stageY}) skewX(${stackSway * 0.5})`}>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((b) => (
                  <g key={`lb-${b}`}>
                    <rect
                      x={-45 + (b % 2) * 6}
                      y={-b * 44 - 44}
                      width={90 - b * 4}
                      height={38}
                      rx={4}
                      fill={b % 2 === 0 ? SURREAL_PALETTE.charcoal : SURREAL_PALETTE.groundTop}
                      stroke={SURREAL_PALETTE.ivoryLine}
                      strokeWidth="1.5"
                    />
                    <text
                      x={0}
                      y={-b * 44 - 20}
                      textAnchor="middle"
                      fill={SURREAL_PALETTE.amberText}
                      fontSize="10"
                      fontFamily={SURREAL_FONTS.sans}
                      fontWeight="600"
                    >
                      {`OPTI-${b + 1}`}
                    </text>
                  </g>
                ))}
              </g>

              {/* Right Tower of Option Blocks */}
              <g transform={`translate(860, ${stageY}) skewX(${-stackSway * 0.5})`}>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((b) => (
                  <g key={`rb-${b}`}>
                    <rect
                      x={-50 + ((b + 1) % 2) * 8}
                      y={-b * 42 - 42}
                      width={100 - b * 5}
                      height={36}
                      rx={4}
                      fill={b % 2 === 0 ? SURREAL_PALETTE.groundTop : SURREAL_PALETTE.charcoal}
                      stroke={SURREAL_PALETTE.ivoryLine}
                      strokeWidth="1.5"
                    />
                    <text
                      x={0}
                      y={-b * 42 - 19}
                      textAnchor="middle"
                      fill={SURREAL_PALETTE.ivory}
                      fontSize="10"
                      fontFamily={SURREAL_FONTS.sans}
                      fontWeight="600"
                    >
                      {`SPEC-${b + 1}`}
                    </text>
                  </g>
                ))}
              </g>

              {/* Surreal Interlocking Clockwork Cogwheels Above Hero Head */}
              <g transform="translate(540, 520)">
                {/* Large Gear 1 */}
                <g transform={`rotate(${gearRot1})`}>
                  <circle cx={0} cy={0} r={58} fill="none" stroke={SURREAL_PALETTE.ivoryLine} strokeWidth="3" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
                    <rect
                      key={`g1-${ang}`}
                      x={-6}
                      y={-64}
                      width={12}
                      height={12}
                      rx={2}
                      fill={SURREAL_PALETTE.ivory}
                      transform={`rotate(${ang})`}
                    />
                  ))}
                </g>

                {/* Medium Gear 2 */}
                <g transform={`translate(74, -40) rotate(${gearRot2})`}>
                  <circle cx={0} cy={0} r={40} fill="none" stroke={SURREAL_PALETTE.amberBright} strokeWidth="2.5" />
                  {[0, 60, 120, 180, 240, 300].map((ang) => (
                    <rect
                      key={`g2-${ang}`}
                      x={-5}
                      y={-45}
                      width={10}
                      height={10}
                      rx={2}
                      fill={SURREAL_PALETTE.amber}
                      transform={`rotate(${ang})`}
                    />
                  ))}
                </g>

                {/* Small Fast Gear 3 */}
                <g transform={`translate(-64, 38) rotate(${gearRot3})`}>
                  <circle cx={0} cy={0} r={28} fill="none" stroke={SURREAL_PALETTE.ivory} strokeWidth="2" />
                  {[0, 72, 144, 216, 288].map((ang) => (
                    <rect
                      key={`g3-${ang}`}
                      x={-4}
                      y={-32}
                      width={8}
                      height={8}
                      rx={2}
                      fill={SURREAL_PALETTE.ivory}
                      transform={`rotate(${ang})`}
                    />
                  ))}
                </g>

                {/* Overheating Badges & Percentages */}
                <g transform="translate(-110, -80)">
                  <rect x={-40} y={-14} width={80} height={28} rx={14} fill={SURREAL_PALETTE.amber} />
                  <text x={0} y={4} textAnchor="middle" fill={SURREAL_PALETTE.ivory} fontSize="12" fontWeight="700">
                    99.8% ?
                  </text>
                </g>
                <g transform="translate(120, -70)">
                  <rect x={-40} y={-14} width={80} height={28} rx={14} fill={SURREAL_PALETTE.charcoal} stroke={SURREAL_PALETTE.ivory} strokeWidth="1.5" />
                  <text x={0} y={4} textAnchor="middle" fill={SURREAL_PALETTE.ivory} fontSize="12" fontWeight="700">
                    50 / 50
                  </text>
                </g>
                <g transform="translate(0, 105)">
                  <text
                    x={0}
                    y={0}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.amberText}
                    fontSize="13"
                    fontFamily={SURREAL_FONTS.serif}
                    fontStyle="italic"
                    letterSpacing="1"
                  >
                    seeking the non-existent perfection
                  </text>
                </g>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 4: THE 99 MULTIVERSE CONSTELLATION & ALTERNATE SELVES         */}
          {/* ================================================================= */}
          {act4Opacity > 0.001 && (
            <g opacity={act4Opacity}>
              {/* Connecting Constellation Lines */}
              <g stroke={SURREAL_PALETTE.ivoryLine} strokeWidth="1.2" strokeDasharray="3 4" opacity={0.5}>
                {constellationNodes.map((n, idx) => {
                  if (idx < constellationNodes.length - 1) {
                    const next = constellationNodes[idx + 1];
                    return <line key={`cline-${idx}`} x1={n.x} y1={n.y} x2={next.x} y2={next.y} />;
                  }
                  return null;
                })}
              </g>

              {/* Constellation Star Nodes */}
              {constellationNodes.map((n, idx) => {
                const pulse = 0.5 + 0.5 * Math.sin(frame * 0.09 + idx);
                return (
                  <circle
                    key={`cnode-${idx}`}
                    cx={n.x}
                    cy={n.y}
                    r={3.2}
                    fill={idx % 3 === 0 ? SURREAL_PALETTE.amberBright : SURREAL_PALETTE.ivory}
                    opacity={pulse}
                  />
                );
              })}

              {/* Faint Alternate Selves at different heights (Parallel Possibilities) */}
              {/* Alternate Self A on Left Platform */}
              <g transform="translate(260, 680)">
                <line x1={-50} y1={0} x2={50} y2={0} stroke={SURREAL_PALETTE.ivoryLine} strokeWidth="2" />
                <HumanSilhouette
                  x={0}
                  y={0}
                  scale={0.75}
                  facing={1}
                  opacity={0.35}
                  color={SURREAL_PALETTE.skyHorizon}
                  armPose="look_up"
                />
                {/* Golden thread from Main Hero chest to Alternate Self A */}
                <path
                  d={`M ${heroX - 20} 920 Q 380 820 260 620`}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="1.4"
                  strokeDasharray="4 6"
                  opacity={0.65}
                />
              </g>

              {/* Alternate Self B on Right Platform */}
              <g transform="translate(820, 640)">
                <line x1={-50} y1={0} x2={50} y2={0} stroke={SURREAL_PALETTE.ivoryLine} strokeWidth="2" />
                <HumanSilhouette
                  x={0}
                  y={0}
                  scale={0.78}
                  facing={-1}
                  opacity={0.38}
                  color={SURREAL_PALETTE.skyHorizon}
                  armPose="cross_arms"
                />
                {/* Golden thread from Main Hero chest to Alternate Self B */}
                <path
                  d={`M ${heroX + 20} 920 Q 700 800 820 580`}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="1.4"
                  strokeDasharray="4 6"
                  opacity={0.65}
                />
              </g>

              {/* Regret Question Label hovering in Center Sky */}
              <text
                x={540}
                y={390}
                textAnchor="middle"
                fill={SURREAL_PALETTE.ivory}
                fontSize="18"
                fontFamily={SURREAL_FONTS.serif}
                fontStyle="italic"
                letterSpacing="1"
                opacity={0.85}
              >
                &ldquo;What if the other road was better?&rdquo;
              </text>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 5: "BULLET TIME" FROZEN OVERLOAD (1851 - 2354)                */}
          {/* ================================================================= */}
          {act5Opacity > 0.001 && (
            <g opacity={act5Opacity}>
              {/* Soft Frozen Bullet-Time Vignette Overlay */}
              <rect
                x={0}
                y={0}
                width={1080}
                height={1920}
                fill={SURREAL_PALETTE.charcoal}
                opacity={freezeVignette * 0.35}
              />

              {/* Frozen cards and arrows hovering motionless around seated hero */}
              {catalogCards.slice(0, 6).map((c, i) => (
                <g
                  key={`fcard-${i}`}
                  transform={`translate(${c.x}, ${c.y}) rotate(${c.rot})`}
                  opacity={0.5}
                >
                  <rect
                    x={-c.w / 2}
                    y={-c.h / 2}
                    width={c.w}
                    height={c.h}
                    rx={c.r}
                    fill={SURREAL_PALETTE.charcoal}
                    stroke={SURREAL_PALETTE.skyHorizon}
                    strokeWidth="1.4"
                  />
                  <text
                    x={0}
                    y={4}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.skyHorizon}
                    fontSize="11"
                    fontFamily={SURREAL_FONTS.sans}
                    fontWeight="700"
                  >
                    PAUSED
                  </text>
                </g>
              ))}

              {/* Protective Inaction Dome / Cocoon */}
              <circle
                cx={heroX}
                cy={stageY}
                r={160}
                fill="none"
                stroke={SURREAL_PALETTE.ivoryLine}
                strokeWidth="1.8"
                strokeDasharray="5 5"
                opacity={0.55}
              />
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 6: THE GREAT DISSOLUTION & SINGULAR RADIANT AMBER PATH         */}
          {/* ================================================================= */}
          {act6Opacity > 0.001 && (
            <g opacity={act6Opacity}>
              {/* Dissolving particles floating away into nothingness */}
              {dissolutionProgress < 0.99 &&
                [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((p) => {
                  const px = 180 + (p * 64) + Math.sin(frame * 0.1 + p) * 20;
                  const py = 600 - dissolutionProgress * 300 - p * 15;
                  return (
                    <circle
                      key={`dissolve-${p}`}
                      cx={px}
                      cy={py}
                      r={3 * (1 - dissolutionProgress)}
                      fill={SURREAL_PALETTE.amberBright}
                      opacity={(1 - dissolutionProgress) * 0.8}
                    />
                  );
                })}

              {/* The Singular Radiant Amber Path Appearing on Floor (Y > 1040) */}
              {amberPathGlow > 0.01 && (
                <g opacity={amberPathGlow}>
                  {/* Perspective road trapezoid stretching forward */}
                  <polygon
                    points={`510,${stageY} 570,${stageY} 640,1920 440,1920`}
                    fill="url(#amberPathGrad)"
                  />
                  {/* Clean glowing road centerline */}
                  <line
                    x1={540}
                    y1={stageY}
                    x2={540}
                    y2={1920}
                    stroke={SURREAL_PALETTE.ivory}
                    strokeWidth="3.5"
                    strokeDasharray="16 20"
                  />
                  {/* Road edge glow */}
                  <line x1={510} y1={stageY} x2={440} y2={1920} stroke={SURREAL_PALETTE.amberBright} strokeWidth="2.5" />
                  <line x1={570} y1={stageY} x2={640} y2={1920} stroke={SURREAL_PALETTE.amberBright} strokeWidth="2.5" />
                </g>
              )}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 7: SINGLE PATH FORWARD & ILLUMINATED GATEWAY                  */}
          {/* ================================================================= */}
          {act7Opacity > 0.001 && (
            <g opacity={act7Opacity}>
              {/* Minimalist Gateway Arch on the Stage Line (X=780, Y=stageY) */}
              <g transform={`translate(780, ${stageY}) scale(${doorLightScale})`}>
                {/* Gateway Light Beam */}
                <polygon
                  points="-45,0 45,0 80,-380 -80,-380"
                  fill="url(#gatewayBeam)"
                />
                {/* Portal Archway Frame */}
                <path
                  d="M -45 0 L -45 -180 A 45 45 0 0 1 45 -180 L 45 0"
                  fill="none"
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth="3.5"
                />
                {/* Apex Star on Gateway */}
                <circle cx={0} cy={-230} r={4.5} fill={SURREAL_PALETTE.amberBright} />
                <path
                  d="M -12 -230 Q 0 -230 0 -242 Q 0 -230 12 -230 Q 0 -230 0 -218 Z"
                  fill={SURREAL_PALETTE.amberBright}
                />
              </g>

              {/* Footstep stardust particles behind hero */}
              {[0, 1, 2, 3].map((fidx) => (
                <circle
                  key={`step-${fidx}`}
                  cx={heroX - 25 - fidx * 28}
                  cy={stageY - 2}
                  r={2.5}
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={0.65}
                />
              ))}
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

          {/* ================================================================= */}
          {/* HERO CHARACTER SILHOUETTE                                         */}
          {/* ================================================================= */}
          {heroOpacity > 0.001 && (
            <HumanSilhouette
              x={heroX}
              y={stageY}
              scale={1.05}
              facing={heroFacing}
              opacity={heroOpacity}
              armPose={heroArmPose}
              headTilt={heroHeadTilt}
              hunch={heroHunch}
              walkAmount={heroWalkAmount}
              walkPhase={heroWalkPhase}
              lieDown={heroLieDown}
            />
          )}
        </svg>
      </AbsoluteFill>

      {/* ===================================================================== */}
      {/* 4. MINIMALIST EDITORIAL SUBTITLES                                     */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && (
        <MinimalSubtitle
          parts={activeCue.parts}
          opacity={subtitleOpacity}
          translateY={subtitleTranslateY}
        />
      )}

      {/* ===================================================================== */}
      {/* 5. OUTRO: OFFICIAL AOERVERSE MINIMAL LOCKUP (3270 - 3455)             */}
      {/* ===================================================================== */}
      {outroOpacity > 0.001 && (
        <AOERVERSEMinimalLockup frame={frame - 3270} opacity={outroOpacity} />
      )}

      {/* ===================================================================== */}
      {/* 6. AUDIO STACK: SANITIZED VO + PIANO BGM + HARMONIC SFX              */}
      {/* ===================================================================== */}

      {/* Track 1: Sanitized Indonesian Voice-Over (Charon 24kHz, 0% pop/kresek) */}
      <Sequence from={20} durationInFrames={320}>
        <Audio src={staticFile("assets/aoerverse017/audio/vo-01-paralysis.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={375} durationInFrames={417}>
        <Audio src={staticFile("assets/aoerverse017/audio/vo-02-illusion.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={827} durationInFrames={440}>
        <Audio src={staticFile("assets/aoerverse017/audio/vo-03-perfection.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={1302} durationInFrames={514}>
        <Audio src={staticFile("assets/aoerverse017/audio/vo-04-ghost-regret.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={1851} durationInFrames={468}>
        <Audio src={staticFile("assets/aoerverse017/audio/vo-05-shield-freeze.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={2354} durationInFrames={496}>
        <Audio src={staticFile("assets/aoerverse017/audio/vo-06-liberating-truth.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={2885} durationInFrames={359}>
        <Audio src={staticFile("assets/aoerverse017/audio/vo-07-single-path.wav")} volume={1.0} />
      </Sequence>

      {/* Track 2: Elementary Piano BGM */}
      {enableMusic && (
        <Sequence durationInFrames={totalFrames}>
          <Audio
            src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
            loop
            volume={(f) =>
              interpolate(
                f,
                [0, 60, 375, 1302, 2354, 2885, 3270, totalFrames],
                [0, 0.12, 0.14, 0.16, 0.16, 0.14, 0.12, 0],
                clamp
              )
            }
          />
        </Sequence>
      )}

      {/* Track 3: Pure-Harmonic Musical Transition SFX (0% static / zero kresek!) */}
      {/* Silky transition before Crossroads beat */}
      <Sequence from={335} durationInFrames={24}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.24} />
      </Sequence>

      {/* Gentle pluck before Tower of Options beat */}
      <Sequence from={787} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.24} />
      </Sequence>

      {/* Warm chime before 99 Multiverse Constellation beat */}
      <Sequence from={1262} durationInFrames={30}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.26} />
      </Sequence>

      {/* Silky transition before Bullet Time Freeze beat */}
      <Sequence from={1810} durationInFrames={24}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.24} />
      </Sequence>

      {/* Gentle pluck before Dissolution & Radiant Path beat */}
      <Sequence from={2314} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.24} />
      </Sequence>

      {/* Warm chime before Single Doorway Forward beat */}
      <Sequence from={2845} durationInFrames={30}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.26} />
      </Sequence>

      {/* Soft resolve at peaceful closing reflection */}
      <Sequence from={3240} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.32} />
      </Sequence>

      {/* Optional Platform-Aware Safe Zone Overlay for QA */}
      {showSafeZoneGuide && <SafeZoneGuide platform="universal" />}
    </AbsoluteFill>
  );
};
