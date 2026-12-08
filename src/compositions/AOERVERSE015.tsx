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
 * AOERVERSE EP015 — THE ILLUSION OF THE SHARED TRACK
 * "Kenapa Kita Selalu Merasa Tertinggal, Padahal Jalur Setiap Orang Berbeda?"
 * Format: AOERVERSE V2.0 (Locked Standard) — Continuous 2D Motion Storytelling
 * Duration: 3290 frames (109.67 seconds @ 30 FPS) — Audio-First Synced to Sanitized VO
 * Resolution: 1080 x 1920 (Vertical 9:16)
 * Audio: Sanitized Charon VO + Scott Buckley "The Distant Sun" Cinematic Strings BGM + Pure-Harmonic Transition SFX
 */
export const AOERVERSE_015_CONFIG = {
  id: "AOERVERSE-015",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3290,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 370 },   // 0:00.67 - 0:13.00
    vo02: { from: 425, duration: 375 },  // 0:14.17 - 0:26.67
    vo03: { from: 835, duration: 440 },  // 0:27.83 - 0:42.50
    vo04: { from: 1310, duration: 428 }, // 0:43.67 - 0:57.93
    vo05: { from: 1775, duration: 438 }, // 0:59.17 - 1:13.77
    vo06: { from: 2250, duration: 376 }, // 1:15.00 - 1:27.53
    vo07: { from: 2660, duration: 424 }, // 1:28.67 - 1:42.80
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: SubtitlePart[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Beat 1: vo-01-hook (20 - 390)
  {
    start: 20,
    end: 195,
    parts: [
      { text: "Pernah nggak, kamu membuka media sosial di malam hari... lalu mendadak " },
      { text: "dadamu sesak", accent: true },
      { text: " melihat teman seumuran" },
    ],
  },
  {
    start: 200,
    end: 390,
    parts: [
      { text: "sudah punya rumah, menikah, atau " },
      { text: "karirnya melesat jauh di depan", accent: true },
      { text: "?" },
    ],
  },
  // Beat 2: vo-02-panic (425 - 800)
  {
    start: 425,
    end: 610,
    parts: [
      { text: "Seketika kepalamu panik. Kamu merasa " },
      { text: "jalanmu terlalu lambat", accent: true },
      { text: ", usiamu terbuang sia-sia," },
    ],
  },
  {
    start: 615,
    end: 800,
    parts: [
      { text: "dan kamu memaksakan diri berlari terengah-engah " },
      { text: "mengejar ritme hidup orang lain", accent: true },
      { text: "." },
    ],
  },
  // Beat 3: vo-03-comparison (835 - 1275)
  {
    start: 835,
    end: 1050,
    parts: [
      { text: "Dalam psikologi, ini adalah jebakan " },
      { text: "Social Comparison", accent: true },
      { text: ". Kita sering lupa bahwa kita membandingkan" },
    ],
  },
  {
    start: 1055,
    end: 1275,
    parts: [
      { text: "seluruh " },
      { text: "dapur berantakan", accent: true },
      { text: " di hidup kita... dengan etalase " },
      { text: "ruang tamu orang lain", accent: true },
      { text: " yang sudah ditata rapi." },
    ],
  },
  // Beat 4: vo-04-absurd (1310 - 1738)
  {
    start: 1310,
    end: 1520,
    parts: [
      { text: "Kita memperlakukan hidup seolah ini lomba lari seratus meter di stadion yang sama." },
    ],
  },
  {
    start: 1525,
    end: 1738,
    parts: [
      { text: "Padahal " },
      { text: "garis start kita berbeda", accent: true },
      { text: ", beban ransel kita tidak sama, dan tujuan kita " },
      { text: "tak pernah serupa", accent: true },
      { text: "." },
    ],
  },
  // Beat 5: vo-05-roots (1775 - 2213)
  {
    start: 1775,
    end: 1990,
    parts: [
      { text: "Pohon bambu butuh lima tahun di bawah tanah hanya untuk " },
      { text: "menumbuhkan akar", accent: true },
      { text: ", sebelum melesat puluhan meter." },
    ],
  },
  {
    start: 1995,
    end: 2213,
    parts: [
      { text: "Hidup bukan tentang siapa yang " },
      { text: "paling cepat melesat", accent: true },
      { text: " di tikungan pertama." },
    ],
  },
  // Beat 6: vo-06-reframe (2250 - 2626)
  {
    start: 2250,
    end: 2435,
    parts: [
      { text: "Begitu kamu berhenti menoleh ke kanan dan ke kiri... kamu akan menyadari" },
    ],
  },
  {
    start: 2440,
    end: 2626,
    parts: [
      { text: "bahwa kamu tidak pernah terlambat sedetik pun. Kamu berjalan di " },
      { text: "zona waktumu sendiri", accent: true },
      { text: "." },
    ],
  },
  // Beat 7: vo-07-closing (2660 - 3084)
  {
    start: 2660,
    end: 2860,
    parts: [
      { text: "Maka " },
      { text: "pelankan langkahmu", accent: true },
      { text: ". Tarik napas panjang. Ini bukan perlombaan untuk mendahului siapa pun..." },
    ],
  },
  {
    start: 2865,
    end: 3084,
    parts: [
      { text: "melainkan perjalanan untuk " },
      { text: "sampai utuh ke dirimu sendiri", accent: true },
      { text: "." },
    ],
  },
];

export interface AOERVERSE015Props {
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

export const AOERVERSE015: React.FC<AOERVERSE015Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const stageY = AOERVERSE_015_CONFIG.stageY;
  const totalFrames = AOERVERSE_015_CONFIG.durationInFrames;

  // =========================================================================
  // 1. ATMOSPHERE & NIGHT / TWILIGHT TRANSITION
  // =========================================================================

  // Nighttime Comparison Panic (20 - 1300): Moody indigo twilight
  const comparisonNight = smoothInOut(frame, 20, 100, 1260, 1340) * 0.48;
  const nightAmount = comparisonNight;

  // Horizon width entrance
  const stageHalfWidth =
    frame < 40
      ? interpolate(frame, [0, 40], [0, 540], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })
      : 540;

  // Camera scale: close in during panic sprint, pulls wide as stadium track shatters
  const cameraScale =
    frame < 420
      ? 1.0
      : frame < 650
        ? interpolate(frame, [420, 650], [1.0, 1.15], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          })
        : frame < 1310
          ? 1.15
          : frame < 1440
            ? interpolate(frame, [1310, 1440], [1.15, 0.92], {
                ...clamp,
                easing: Easing.inOut(Easing.cubic),
              })
            : frame < 2250
              ? 0.92
              : frame < 2420
                ? interpolate(frame, [2250, 2420], [0.92, 1.0], {
                    ...clamp,
                    easing: Easing.out(Easing.cubic),
                  })
                : 1.0;

  // =========================================================================
  // 2. HERO KINEMATICS & GHOST SPRINT RUNNERS
  // =========================================================================

  // Hero kinematics
  let heroX = 400;
  let heroFacing: 1 | -1 = 1;
  let heroArmPose: SilhouetteArmPose = "relaxed";
  let heroHeadTilt = 0;
  let heroHunch = 0;
  let heroWalkAmount = 0;
  let heroWalkPhase = 0;

  if (frame < 425) {
    // Act 1: Standing in lane 2, checking phone/overhead notifications nervously
    heroX = 420;
    heroFacing = 1;
    heroArmPose = "awkward_neck";
    heroHeadTilt = 12;
    heroHunch = 0.35;
  } else if (frame < 820) {
    // Act 2: Sprinting frantically on track
    heroX = 420;
    heroFacing = 1;
    heroArmPose = "relaxed";
    heroHeadTilt = 22;
    heroHunch = 0.7;
    heroWalkAmount = 1.0;
    heroWalkPhase = frame * 0.38;
  } else if (frame < 1310) {
    // Act 3: Exhausted, stopped in place, looking at the contrast gallery
    heroX = 440;
    heroFacing = 1;
    heroArmPose = "look_shoes";
    heroHeadTilt = 18;
    heroHunch = 0.6;
  } else if (frame < 1775) {
    // Act 4: Track shatters, hero drops the rucksack and stands tall
    heroX = 480;
    heroFacing = 1;
    heroArmPose = "relaxed";
    heroHeadTilt = -8;
    heroHunch = 0;
  } else if (frame < 2250) {
    // Act 5: Standing calmly as bamboo roots deepen below
    heroX = 520;
    heroFacing = 1;
    heroArmPose = "relaxed";
    heroHeadTilt = -4;
    heroHunch = 0;
  } else if (frame < 2660) {
    // Act 6: Stepping into personal timezone, looking at sky compass
    heroX = 520;
    heroFacing = 1;
    heroArmPose = "relaxed";
    heroHeadTilt = -10;
  } else {
    // Act 7: Walking calmly, unhurried toward golden horizon
    heroFacing = 1;
    const walkProg = interpolate(frame, [2660, 3080], [0, 1], clamp);
    heroX = interpolate(walkProg, [0, 1], [500, 660]);
    heroArmPose = "relaxed";
    heroHeadTilt = 0;
    heroWalkAmount = 0.42;
    heroWalkPhase = frame * 0.14;
  }

  // Ghost sprint runners passing by in Act 1 & 2 (frame 80 - 780)
  const ghostRunnerActive = frame >= 80 && frame < 780;

  // Heavy geometric rucksack on hero's back (Act 2: 440 - 1380)
  const rucksackOpacity = smoothInOut(frame, 440, 520, 1340, 1420);
  const rucksackDropY =
    frame >= 1340 ? interpolate(frame, [1340, 1420], [0, 45], clamp) : 0;

  // =========================================================================
  // 3. METAPHOR OBJECTS: STADIUM LANES, COMPARISON FRAMES, BAMBOO ROOTS
  // =========================================================================

  // Track lanes (Act 1, 2, 3: frame 0 - 1440)
  const trackShatterProg =
    frame < 1310
      ? 0
      : interpolate(frame, [1310, 1440], [0, 1], {
          ...clamp,
          easing: Easing.inOut(Easing.cubic),
        });
  const trackOpacity = Math.max(0, 1 - trackShatterProg);

  // Gallery of Comparison (Act 3: 840 - 1280)
  const galleryOpacity = smoothInOut(frame, 840, 920, 1240, 1300);

  // Bamboo stalk & golden roots (Act 5: 1775 - 2250)
  const rootsGrowthProg =
    frame < 1775
      ? 0
      : interpolate(frame, [1775, 2040], [0, 1], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        });
  const bambooShootHeight =
    frame < 1920
      ? 0
      : interpolate(frame, [1920, 2210], [0, 380], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        });

  // Personal Timezone Dial / Compass in Sky (Act 6: 2260 - 2640)
  const compassOpacity = smoothInOut(frame, 2260, 2340, 2600, 2650);

  // Golden fireflies drifting in Act 7 (2660 - 3080)
  const firefliesOpacity = smoothInOut(frame, 2660, 2740, 3050, 3084);

  // Outro logo opacity (3084 - 3290)
  const outroOpacity =
    frame < 3084
      ? 0
      : frame < 3135
        ? interpolate(frame, [3084, 3135], [0, 1], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          })
        : frame > 3245
          ? interpolate(frame, [3245, 3285], [1, 0], clamp)
          : 1;

  // Main scene fade out for outro
  const sceneOpacity =
    frame < 3075
      ? 1
      : interpolate(frame, [3075, 3120], [1, 0], {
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
          transform: `scale(${cameraScale})`,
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
            <linearGradient id="ep015-gold-root" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.amberBright} />
              <stop offset="100%" stopColor={SURREAL_PALETTE.amber} />
            </linearGradient>

            <linearGradient id="ep015-track-fade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="25%" stopColor={SURREAL_PALETTE.ivoryLine} />
              <stop offset="75%" stopColor={SURREAL_PALETTE.ivoryLine} />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>

          {/* ================================================================= */}
          {/* ACT 1 & 2: STADIUM RUNNING LANES (0 - 1440)                       */}
          {/* ================================================================= */}
          {trackOpacity > 0.01 && (
            <g opacity={trackOpacity}>
              {/* 4 Parallel athletic running lanes */}
              {[stageY - 30, stageY - 10, stageY + 10, stageY + 30].map((ly, idx) => {
                const shiftX = trackShatterProg * (idx % 2 === 0 ? -45 : 45);
                return (
                  <line
                    key={idx}
                    x1={80 + shiftX}
                    y1={ly}
                    x2={1000 + shiftX}
                    y2={ly}
                    stroke="url(#ep015-track-fade)"
                    strokeWidth="1.6"
                    strokeDasharray={idx === 1 ? "12 8" : "none"}
                  />
                );
              })}

              {/* Lane Numbers */}
              <text
                x={180}
                y={stageY - 15}
                fill={SURREAL_PALETTE.ivoryLine}
                fontFamily={SURREAL_FONTS.sans}
                fontSize={18}
                fontWeight={700}
                opacity={0.65}
              >
                LANE 2
              </text>
            </g>
          )}

          {/* Ghost sprint runners rushing past in Act 1 & 2 */}
          {ghostRunnerActive && (
            <g>
              {[
                { speed: 1.6, laneY: stageY - 30, xOff: 180, scale: 0.95 },
                { speed: 2.1, laneY: stageY + 20, xOff: 520, scale: 1.02 },
              ].map((gr, idx) => {
                const gx = ((frame * gr.speed * 8 + gr.xOff) % 1380) - 150;
                return (
                  <g key={idx} opacity={0.35}>
                    <HumanSilhouette
                      x={gx}
                      y={gr.laneY}
                      scale={gr.scale}
                      facing={1}
                      walkAmount={1.0}
                      walkPhase={frame * 0.45}
                    />
                    {/* Motion blur streak behind ghost runner */}
                    <line
                      x1={gx - 60}
                      y1={gr.laneY - 70}
                      x2={gx}
                      y2={gr.laneY - 70}
                      stroke={SURREAL_PALETTE.ivoryLine}
                      strokeWidth="2"
                      opacity={0.3}
                    />
                  </g>
                );
              })}
            </g>
          )}

          {/* Wind motion lines during panic sprint (440 - 800) */}
          {frame >= 440 && frame < 800 && (
            <g opacity={smoothInOut(frame, 440, 490, 750, 800) * 0.5}>
              {[0, 1, 2, 3].map((w) => {
                const wx = 1080 - ((frame * 18 + w * 260) % 1200);
                const wy = stageY - 120 + w * 40;
                return (
                  <line
                    key={w}
                    x1={wx}
                    y1={wy}
                    x2={wx + 80}
                    y2={wy}
                    stroke={SURREAL_PALETTE.ivoryLine}
                    strokeWidth="1.5"
                    strokeDasharray="15 25"
                  />
                );
              })}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 2: HEAVY RUCKSACK / WIREFRAME BURDEN (440 - 1420)             */}
          {/* ================================================================= */}
          {rucksackOpacity > 0.01 && (
            <g
              opacity={rucksackOpacity}
              transform={`translate(${heroX - 22}, ${stageY - 95 + rucksackDropY})`}
            >
              {/* Geometric load on back */}
              <rect
                x={-28}
                y={-28}
                width={28}
                height={42}
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="1.8"
                rx={4}
              />
              <line x1={-28} y1={-12} x2={0} y2={-12} stroke={SURREAL_PALETTE.amberSoft} strokeWidth="1.4" />
              <line x1={-28} y1={4} x2={0} y2={4} stroke={SURREAL_PALETTE.amberSoft} strokeWidth="1.4" />
              {/* Ticking chronological weight indicator */}
              <text
                x={-14}
                y={-34}
                textAnchor="middle"
                fill={SURREAL_PALETTE.amberText}
                fontFamily={SURREAL_FONTS.sans}
                fontSize={14}
                fontWeight={700}
                letterSpacing={2}
              >
                LOAD: 100%
              </text>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 3: GALLERY OF COMPARISON (840 - 1300)                          */}
          {/* ================================================================= */}
          {galleryOpacity > 0.01 && (
            <g opacity={galleryOpacity}>
              {/* Frame A: RUANG TAMU ORANG LAIN (Right: 720, 620) */}
              <g transform="translate(730, 640)">
                <rect
                  x={-90}
                  y={-75}
                  width={180}
                  height={150}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberSoft}
                  strokeWidth="2"
                  rx={8}
                />
                {/* Trophy & Star inside */}
                <circle cx={0} cy={-15} r={22} fill={SURREAL_PALETTE.amberSoft} opacity={0.4} />
                <circle cx={0} cy={-15} r={9} fill={SURREAL_PALETTE.amberBright} />
                <text
                  x={0}
                  y={42}
                  textAnchor="middle"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize={14}
                  fontWeight={700}
                  letterSpacing={2}
                  fill={SURREAL_PALETTE.amberText}
                >
                  RUANG TAMU LUAR
                </text>
              </g>

              {/* Frame B: DAPUR BERANTAKAN KITA (Left: 270, 640) */}
              <g transform="translate(270, 640)">
                <rect
                  x={-90}
                  y={-75}
                  width={180}
                  height={150}
                  fill="none"
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1.6"
                  strokeDasharray="4 6"
                  rx={8}
                />
                {/* Tangled work-in-progress scribbles */}
                <path
                  d="M -50 -10 Q -25 -35 0 -5 Q 25 25 50 -15"
                  fill="none"
                  stroke={SURREAL_PALETTE.ivoryMuted}
                  strokeWidth="1.6"
                />
                <circle cx={-25} cy={-15} r={3} fill={SURREAL_PALETTE.ivory} />
                <circle cx={25} cy={10} r={3} fill={SURREAL_PALETTE.ivory} />
                <text
                  x={0}
                  y={42}
                  textAnchor="middle"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize={14}
                  fontWeight={700}
                  letterSpacing={2}
                  fill={SURREAL_PALETTE.ivoryMuted}
                >
                  PROSES DI BELAKANG
                </text>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 5: BAMBOO ROOTS & SHOOT (1775 - 2250)                         */}
          {/* ================================================================= */}
          {rootsGrowthProg > 0.01 && (
            <g transform={`translate(${heroX}, ${stageY})`}>
              {/* Deep subterranean roots spreading downward */}
              <path
                d={`M 0 0 Q -35 ${60 * rootsGrowthProg} -70 ${140 * rootsGrowthProg} Q -110 ${220 * rootsGrowthProg} -150 ${300 * rootsGrowthProg}`}
                fill="none"
                stroke="url(#ep015-gold-root)"
                strokeWidth="2.8"
                opacity={0.85}
              />
              <path
                d={`M 0 0 Q 30 ${55 * rootsGrowthProg} 65 ${130 * rootsGrowthProg} Q 100 ${210 * rootsGrowthProg} 140 ${280 * rootsGrowthProg}`}
                fill="none"
                stroke="url(#ep015-gold-root)"
                strokeWidth="2.8"
                opacity={0.85}
              />
              <path
                d={`M 0 0 Q -5 ${70 * rootsGrowthProg} -10 ${160 * rootsGrowthProg} Q -15 ${260 * rootsGrowthProg} -20 ${340 * rootsGrowthProg}`}
                fill="none"
                stroke="url(#ep015-gold-root)"
                strokeWidth="3.2"
                opacity={0.9}
              />
              {/* Root lateral nodes */}
              {rootsGrowthProg > 0.4 && (
                <g opacity={rootsGrowthProg}>
                  <line x1={-35} y1={60} x2={-65} y2={85} stroke={SURREAL_PALETTE.amberSoft} strokeWidth="1.8" />
                  <line x1={30} y1={55} x2={60} y2={80} stroke={SURREAL_PALETTE.amberSoft} strokeWidth="1.8" />
                  <circle cx={-150} cy={300} r={4} fill={SURREAL_PALETTE.amberBright} />
                  <circle cx={140} cy={280} r={4} fill={SURREAL_PALETTE.amberBright} />
                </g>
              )}

              {/* Bamboo shoot emerging above ground */}
              {bambooShootHeight > 10 && (
                <g transform="translate(60, 0)">
                  <line
                    x1={0}
                    y1={0}
                    x2={0}
                    y2={-bambooShootHeight}
                    stroke={SURREAL_PALETTE.amberBright}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  {/* Bamboo nodes */}
                  {[0.25, 0.5, 0.75].map((pct, idx) => (
                    <line
                      key={idx}
                      x1={-8}
                      y1={-bambooShootHeight * pct}
                      x2={8}
                      y2={-bambooShootHeight * pct}
                      stroke={SURREAL_PALETTE.ivory}
                      strokeWidth="2"
                    />
                  ))}
                  {/* Top leaf */}
                  <path
                    d={`M 0 ${-bambooShootHeight} Q 15 ${-bambooShootHeight - 20} 35 ${-bambooShootHeight - 15}`}
                    fill="none"
                    stroke={SURREAL_PALETTE.amberBright}
                    strokeWidth="2.2"
                  />
                </g>
              )}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 6: PERSONAL TIMEZONE SKY COMPASS (2260 - 2640)                */}
          {/* ================================================================= */}
          {compassOpacity > 0.01 && (
            <g
              opacity={compassOpacity}
              transform={`translate(540, 560)`}
            >
              {/* Celestial compass dial */}
              <circle
                cx={0}
                cy={0}
                r={70}
                fill="none"
                stroke={SURREAL_PALETTE.ivoryLine}
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <circle cx={0} cy={0} r={82} fill="none" stroke={SURREAL_PALETTE.amberSoft} strokeWidth="1.4" />
              {/* Calibrated dial needle moving calmly at own pace */}
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={-52}
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="3"
                strokeLinecap="round"
                transform={`rotate(${(frame * 0.8) % 360})`}
              />
              <circle cx={0} cy={0} r={6} fill={SURREAL_PALETTE.ivory} />
              <text
                x={0}
                y={118}
                textAnchor="middle"
                fontFamily={SURREAL_FONTS.sans}
                fontSize={18}
                fontWeight={700}
                letterSpacing={5}
                fill={SURREAL_PALETTE.amberText}
              >
                ZONA WAKTU SENDIRI
              </text>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 7: PEACEFUL FLOATING FIREFLIES (2660 - 3084)                  */}
          {/* ================================================================= */}
          {firefliesOpacity > 0.01 && (
            <g opacity={firefliesOpacity}>
              {[0, 1, 2, 3, 4, 5, 6].map((k) => {
                const fx = 280 + ((k * 115 + frame * 0.6) % 650);
                const fy = stageY - 40 - ((k * 80 + frame * 0.7) % 450);
                const fPulse = 0.4 + 0.5 * Math.sin(frame * 0.12 + k);
                return (
                  <circle
                    key={k}
                    cx={fx}
                    cy={fy}
                    r={2.6}
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={fPulse}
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
            y={stageY}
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
      {/* 5. OUTRO: OFFICIAL AOERVERSE MINIMAL LOCKUP (3084 - 3290)             */}
      {/* ===================================================================== */}
      {outroOpacity > 0.001 && (
        <AOERVERSEMinimalLockup frame={frame - 3084} opacity={outroOpacity} />
      )}

      {/* ===================================================================== */}
      {/* 6. AUDIO STACK: SANITIZED VO + DISTANT SUN (STRINGS BGM) + SFX       */}
      {/* ===================================================================== */}

      {/* Track 1: Sanitized Indonesian Voice-Over (Charon 24kHz, 0% pop/kresek) */}
      <Sequence from={20} durationInFrames={370}>
        <Audio src={staticFile("assets/aoerverse015/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={425} durationInFrames={375}>
        <Audio src={staticFile("assets/aoerverse015/audio/vo-02-panic.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={835} durationInFrames={440}>
        <Audio src={staticFile("assets/aoerverse015/audio/vo-03-comparison.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={1310} durationInFrames={428}>
        <Audio src={staticFile("assets/aoerverse015/audio/vo-04-absurd.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={1775} durationInFrames={438}>
        <Audio src={staticFile("assets/aoerverse015/audio/vo-05-roots.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={2250} durationInFrames={376}>
        <Audio src={staticFile("assets/aoerverse015/audio/vo-06-reframe.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={2660} durationInFrames={424}>
        <Audio src={staticFile("assets/aoerverse015/audio/vo-07-closing.wav")} volume={1.0} />
      </Sequence>

      {/* Track 2: Cinematic Orchestral Strings BGM (Scott Buckley - The Distant Sun) */}
      {enableMusic && (
        <Sequence durationInFrames={totalFrames}>
          <Audio
            src={staticFile("assets/aoerverse005/audio/bgm-distant-sun.mp3")}
            loop
            volume={(f) =>
              interpolate(
                f,
                [0, 60, 420, 1310, 2250, 2660, 3120, totalFrames],
                [0, 0.12, 0.14, 0.18, 0.20, 0.22, 0.16, 0],
                clamp
              )
            }
          />
        </Sequence>
      )}

      {/* Track 3: Pure-Harmonic Musical Transition SFX (0% static / zero kresek!) */}
      {/* Silky transition on pause before Panic Sprint beat */}
      <Sequence from={395} durationInFrames={24}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Gentle pluck before Social Comparison Gallery */}
      <Sequence from={805} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.26} />
      </Sequence>

      {/* Warm chime before Shattering of Track */}
      <Sequence from={1280} durationInFrames={30}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      {/* Silky transition before Bamboo Roots beat */}
      <Sequence from={1742} durationInFrames={24}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Gentle pluck when roots deepen & shoot emerges */}
      <Sequence from={2218} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.28} />
      </Sequence>

      {/* Warm chime when sky compass aligns */}
      <Sequence from={2630} durationInFrames={32}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      {/* Soft resolve at peaceful closing reflection */}
      <Sequence from={3100} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.34} />
      </Sequence>

      {/* Optional Platform-Aware Safe Zone Overlay for QA */}
      {showSafeZoneGuide && <SafeZoneGuide platform="universal" />}
    </AbsoluteFill>
  );
};
