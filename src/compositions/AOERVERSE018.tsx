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
  SURREAL_FONTS,
  SURREAL_PALETTE,
  SurrealBlueCanvas,
} from "../shared/Surreal2D";

/**
 * AOERVERSE EP018 — "Kenapa Kepalamu Terasa Capek Banget, Padahal Seharian Cuma Rebahan?"
 * Official Master Creative Standard (Story-First, Continuous 2D Motion Storytelling).
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Duration: 2700 frames (90.00 seconds @ 30 FPS)
 *
 * Visual Core:
 * - Emotive Human Silhouette / Character anchored on cozy bedroom bed at Y=1040
 * - Holding glowing smartphone in the dark, scrolling endlessly
 * - Mental Marathon: Translucent ghost runner sprinting 42km in the mind while body is still
 * - Default Mode Network: 3 surreal floating thought windows (Tomorrow's worry, Yesterday's talk, Unfinished tasks)
 * - Cognitive Energy Drain: Brain consuming 20% of body calories, heavy mental stone
 * - Closing Tabs & Breath Waves: Putting phone face-down, concentric calming breath wave dissolving worries
 * - Deep Rest: Starry blanket, glowing crescent moon, sleeping in peace
 * - Official Vector Outro Lockup: AOERVERSE Minimal Lockup
 */

export const AOERVERSE_018_CONFIG = {
  id: "AOERVERSE-018",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 2700,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 301 }, // 20 - 321
    vo02: { from: 351, duration: 416 }, // 351 - 767
    vo03: { from: 797, duration: 590 }, // 797 - 1387
    vo04: { from: 1417, duration: 408 }, // 1417 - 1825
    vo05: { from: 1855, duration: 392 }, // 1855 - 2247
    vo06: { from: 2277, duration: 247 }, // 2277 - 2524
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 321)
  {
    start: 20,
    end: 165,
    parts: [
      { text: "Pernah nggak, seharian kamu " },
      { text: "cuma rebahan di kamar", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 170,
    end: 321,
    parts: [
      { text: "...tapi malamnya badan lemas dan kepalamu " },
      { text: "capek seperti habis lari maraton", accent: true },
      { text: "?" },
    ],
  },

  // Act 2: Validation (351 - 767)
  {
    start: 351,
    end: 550,
    parts: [
      { text: "Refleks pertama kita biasanya langsung " },
      { text: "menyalahkan diri", accent: true },
      { text: ": 'Kok malas banget ya?'" },
    ],
  },
  {
    start: 555,
    end: 767,
    parts: [
      { text: "Padahal secara sains, tubuhmu memang diam... tapi " },
      { text: "otakmu sama sekali tidak istirahat", accent: true },
      { text: "." },
    ],
  },

  // Act 3: DMN Science (797 - 1387)
  {
    start: 797,
    end: 980,
    parts: [
      { text: "Saat kita diam tanpa tujuan, otak menyalakan fitur " },
      { text: "Default Mode Network", accent: true },
      { text: "." },
    ],
  },
  {
    start: 985,
    end: 1180,
    parts: [
      { text: "Tanpa sadar, kepalamu membuka " },
      { text: "puluhan aplikasi di latar belakang", accent: true },
      { text: ":" },
    ],
  },
  {
    start: 1185,
    end: 1387,
    parts: [
      { text: "mencemaskan " },
      { text: "hari esok", accent: true },
      { text: ", mengingat " },
      { text: "omongan kemarin", accent: true },
      { text: ", dan urusan yang belum selesai." },
    ],
  },

  // Act 4: Cognitive Drain (1417 - 1825)
  {
    start: 1417,
    end: 1610,
    parts: [
      { text: "Aplikasi tak kasat mata inilah yang diam-diam " },
      { text: "menyedot seluruh energimu", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1615,
    end: 1825,
    parts: [
      { text: "Otak mengonsumsi " },
      { text: "20% energi tubuh", accent: true },
      { text: ", dan overthinking membakar energi sama banyaknya." },
    ],
  },

  // Act 5: Close Tabs (1855 - 2247)
  {
    start: 1855,
    end: 2045,
    parts: [
      { text: "Jadi kalau malam ini kepalamu terasa penuh, " },
      { text: "jangan paksa untuk terus berpikir", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2050,
    end: 2247,
    parts: [
      { text: "Tarik napas pelan-pelan, turunkan bahumu... dan tekan tombol " },
      { text: "'tutup semua tab'", accent: true },
      { text: "." },
    ],
  },

  // Act 6: Permission to Rest (2277 - 2524)
  {
    start: 2277,
    end: 2400,
    parts: [
      { text: "Izinkan dirimu benar-benar beristirahat " },
      { text: "tanpa rasa bersalah", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2405,
    end: 2524,
    parts: [
      { text: "Hari ini sudah cukup, dan kamu sudah berusaha " },
      { text: "sebaik yang kamu bisa", accent: true },
      { text: "." },
    ],
  },
];

export interface AOERVERSE018Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE018: React.FC<AOERVERSE018Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const stageY = AOERVERSE_018_CONFIG.stageY;

  const clamp = {
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
  };

  // =========================================================================
  // 1. GLOBAL LIGHTING & NIGHT GRADIENTS
  // =========================================================================
  const nightAmount = interpolate(
    frame,
    [0, 200, 797, 1400, 1855, 2277, 2450],
    [0.35, 0.45, 0.55, 0.7, 0.8, 0.95, 0.98],
    clamp
  );

  // =========================================================================
  // 2. TIMELINE & ACT PHASES
  // =========================================================================
  // Act 1: Hook (Bed + Glowing Phone + Ghost Marathon Runner) [0 - 340]
  const act1Opacity = interpolate(frame, [0, 20, 325, 345], [0, 1, 1, 0], clamp);
  const marathonRunnerOpacity = interpolate(
    frame,
    [160, 185, 320, 345],
    [0, 1, 1, 0],
    clamp
  );

  // Act 2: Validation (Self-blame quote bubble + Synaptic Brain Sparks) [340 - 785]
  const act2Opacity = interpolate(
    frame,
    [340, 365, 765, 790],
    [0, 1, 1, 0],
    clamp
  );

  // Act 3: DMN Science (3 Floating Surreal Thought Portals + Mental Threads) [785 - 1405]
  const act3Opacity = interpolate(
    frame,
    [785, 815, 1385, 1410],
    [0, 1, 1, 0],
    clamp
  );

  // Act 4: Cognitive Drain (Slumped Sitting Silhouette + Battery Drain + Celestial Stone) [1405 - 1845]
  const act4Opacity = interpolate(
    frame,
    [1405, 1435, 1825, 1850],
    [0, 1, 1, 0],
    clamp
  );

  // Act 5: Close Tabs & Concentric Breath Waves [1845 - 2265]
  const act5Opacity = interpolate(
    frame,
    [1845, 1875, 2245, 2270],
    [0, 1, 1, 0],
    clamp
  );

  // Act 6: Permission to Rest (Cozy Sleep + Descending Crescent Moon) [2265 - 2530]
  const act6Opacity = interpolate(
    frame,
    [2265, 2295, 2515, 2535],
    [0, 1, 1, 0],
    clamp
  );

  // Act 7: Official Vector Outro Lockup [2520 - 2700]
  const outroOpacity = interpolate(
    frame,
    [2520, 2555, 2675, 2700],
    [0, 1, 1, 0],
    clamp
  );

  // Global Bedroom Bed Visibility (stays on stage through acts 1 to 6, fades for outro)
  const bedroomStageOpacity = interpolate(
    frame,
    [0, 20, 2515, 2540],
    [0, 1, 1, 0],
    clamp
  );

  // Phone screen light flickers gently
  const phoneFlicker = 0.88 + 0.12 * Math.sin(frame * 0.35);
  // Lamp warm glow breathing
  const lampGlow = 0.75 + 0.15 * Math.sin(frame * 0.08);

  // Running cycle for the Ghost Runner in Act 1
  const runPhase = frame * 0.45;
  const runnerX = 540 + Math.sin(frame * 0.04) * 30;

  // Concentric breath ripples in Act 5
  const breathProgress = (frame - 1855) % 120;
  const breathRing1 = interpolate(breathProgress, [0, 120], [20, 380], clamp);
  const breathAlpha1 =
    interpolate(breathProgress, [0, 30, 120], [0, 0.6, 0], clamp) *
    act5Opacity;
  const breathProgress2 = (frame - 1855 + 60) % 120;
  const breathRing2 = interpolate(breathProgress2, [0, 120], [20, 380], clamp);
  const breathAlpha2 =
    interpolate(breathProgress2, [0, 30, 120], [0, 0.45, 0], clamp) *
    act5Opacity;

  // Moon descent in Act 6
  const crescentMoonY = interpolate(
    frame,
    [2265, 2380],
    [320, 430],
    {
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      ...clamp,
    }
  );

  // Subtitle Engine
  const activeCue = SUBTITLE_CUES.find(
    (c) => frame >= c.start && frame <= c.end
  );
  let subtitleOpacity = 0;
  let subtitleTranslateY = 0;

  if (activeCue) {
    const cueDuration = activeCue.end - activeCue.start;
    const elapsed = frame - activeCue.start;
    const remaining = activeCue.end - frame;

    const fadeIn = interpolate(
      elapsed,
      [0, Math.min(10, cueDuration / 3)],
      [0, 1],
      clamp
    );
    const fadeOut = interpolate(
      remaining,
      [0, Math.min(10, cueDuration / 3)],
      [0, 1],
      clamp
    );
    subtitleOpacity = Math.min(fadeIn, fadeOut);

    subtitleTranslateY = interpolate(
      elapsed,
      [0, Math.min(10, cueDuration / 3)],
      [6, 0],
      clamp
    );
  }

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        backgroundColor: SURREAL_PALETTE.charcoal,
      }}
    >
      {/* ===================================================================== */}
      {/* 1. SIGNATURE BLUE CANVAS WITH MIDNIGHT TWILIGHT SHIFT                */}
      {/* ===================================================================== */}
      <SurrealBlueCanvas
        frame={frame}
        nightAmount={nightAmount}
        stageY={stageY}
      />

      {/* ===================================================================== */}
      {/* 2. MAIN 2D VECTOR SVG VISUAL SCENE                                   */}
      {/* ===================================================================== */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ width: "100%", height: "100%", overflow: "visible" }}
        >
          <defs>
            {/* Phone Screen Glow Cone Gradient */}
            <linearGradient
              id="phoneLightBeam"
              x1="0%"
              y1="100%"
              x2="0%"
              y2="0%"
            >
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.ivory}
                stopOpacity="0.75"
              />
              <stop
                offset="40%"
                stopColor={SURREAL_PALETTE.amberBright}
                stopOpacity="0.32"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.amberBright}
                stopOpacity="0"
              />
            </linearGradient>

            {/* Lamp Warm Ambient Glow */}
            <radialGradient id="lampWarmGlow" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.amberBright}
                stopOpacity="0.65"
              />
              <stop
                offset="50%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0.22"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0"
              />
            </radialGradient>

            {/* Ghost Marathon Runner Aura */}
            <radialGradient id="ghostRunnerGlow" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.amberBright}
                stopOpacity="0.5"
              />
              <stop
                offset="70%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0.15"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0"
              />
            </radialGradient>

            {/* Brain Spark Synaptic Core */}
            <radialGradient id="brainCoreGlow" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.amberBright}
                stopOpacity="0.9"
              />
              <stop
                offset="40%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0.4"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0"
              />
            </radialGradient>

            {/* Floating Window Glass Backdrop */}
            <linearGradient id="windowGlass" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.nightGroundTop}
                stopOpacity="0.88"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.nightGroundBottom}
                stopOpacity="0.95"
              />
            </linearGradient>

            {/* Battery Level Gradient */}
            <linearGradient id="batteryGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.amber} />
              <stop offset="100%" stopColor={SURREAL_PALETTE.amberBright} />
            </linearGradient>

            {/* Crescent Moon Ambient Glow */}
            <radialGradient id="moonSoftGlow" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.amberBright}
                stopOpacity="0.45"
              />
              <stop
                offset="60%"
                stopColor={SURREAL_PALETTE.ivory}
                stopOpacity="0.1"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.ivory}
                stopOpacity="0"
              />
            </radialGradient>
          </defs>

          {/* ================================================================= */}
          {/* THE BEDROOM ENVIRONMENT (Bed, Mattress, Lamp, Nightstand)         */}
          {/* ================================================================= */}
          {bedroomStageOpacity > 0.001 && (
            <g opacity={bedroomStageOpacity}>
              {/* Bedside Table / Nightstand on the right */}
              <g transform={`translate(770, ${stageY})`}>
                {/* Nightstand Table Body */}
                <rect
                  x={-35}
                  y={-95}
                  width={70}
                  height={95}
                  rx={4}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <line
                  x1={-30}
                  y1={-55}
                  x2={30}
                  y2={-55}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1.2"
                  opacity={0.4}
                />
                <circle
                  cx={0}
                  cy={-75}
                  r={2.5}
                  fill={SURREAL_PALETTE.ivory}
                  opacity={0.7}
                />
                <circle
                  cx={0}
                  cy={-35}
                  r={2.5}
                  fill={SURREAL_PALETTE.ivory}
                  opacity={0.7}
                />

                {/* Minimalist Cozy Lamp on Table */}
                <path
                  d="M -18 -135 L 18 -135 L 12 -105 L -12 -105 Z"
                  fill={SURREAL_PALETTE.ivory}
                  opacity={0.92}
                />
                <line
                  x1={0}
                  y1={-105}
                  x2={0}
                  y2={-95}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="3.5"
                />
                {/* Lamp Light Aura */}
                <circle
                  cx={0}
                  cy={-120}
                  r={70 * lampGlow}
                  fill="url(#lampWarmGlow)"
                  opacity={0.65}
                />
                <circle
                  cx={0}
                  cy={-120}
                  r={4}
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={0.9}
                />

                {/* Resting Phone on Nightstand (visible when placed down in Act 5 & 6) */}
                {frame >= 1950 && (
                  <g
                    transform="translate(-10, -98)"
                    opacity={interpolate(frame, [1950, 1980], [0, 1], clamp)}
                  >
                    <rect
                      x={-12}
                      y={-3}
                      width={24}
                      height={6}
                      rx={2}
                      fill={SURREAL_PALETTE.charcoalSoft}
                      stroke={SURREAL_PALETTE.ivoryLine}
                      strokeWidth="1"
                    />
                    {/* Screen off / faint reflection line */}
                    <line
                      x1={-8}
                      y1={0}
                      x2={8}
                      y2={0}
                      stroke={SURREAL_PALETTE.ivory}
                      strokeWidth="1"
                      opacity={0.3}
                    />
                  </g>
                )}
              </g>

              {/* The Cozy Bed Structure (Anchored at X=510, Y=1040) */}
              <g transform={`translate(490, ${stageY})`}>
                {/* Headboard on left */}
                <rect
                  x={-240}
                  y={-140}
                  width={22}
                  height={140}
                  rx={5}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <line
                  x1={-230}
                  y1={-135}
                  x2={-230}
                  y2={0}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1.2"
                  opacity={0.35}
                />

                {/* Mattress base / frame */}
                <rect
                  x={-225}
                  y={-45}
                  width={420}
                  height={45}
                  rx={6}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <line
                  x1={-220}
                  y1={-45}
                  x2={190}
                  y2={-45}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="2.5"
                  opacity={0.8}
                />

                {/* Cozy White/Ivory Pillow on left */}
                <ellipse
                  cx={-170}
                  cy={-60}
                  rx={46}
                  ry={18}
                  fill={SURREAL_PALETTE.ivory}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1.5"
                  opacity={0.95}
                />

                {/* Mattress soft shadow/underglow */}
                <ellipse
                  cx={-15}
                  cy={4}
                  rx={210}
                  ry={12}
                  fill={SURREAL_PALETTE.nightGroundTop}
                  opacity={0.4}
                />
              </g>

              {/* Baseline Stage Horizon Line */}
              <line
                x1={60}
                y1={stageY}
                x2={1020}
                y2={stageY}
                stroke={SURREAL_PALETTE.ivoryLine}
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 1: REBAHAN + GLOWING PHONE + GHOST MARATHON RUNNER            */}
          {/* ================================================================= */}
          {act1Opacity > 0.001 && (
            <g opacity={act1Opacity}>
              {/* Stickman Lying Down on Bed Holding Phone (Frames 0 - 340) */}
              <g transform={`translate(490, ${stageY})`}>
                {/* Silhouette lying down on back */}
                {/* Head on pillow */}
                <circle
                  cx={-165}
                  cy={-72}
                  r={19}
                  fill={SURREAL_PALETTE.charcoal}
                />

                {/* Neck & Torso resting horizontally */}
                <path
                  d="M -146 -65 Q -100 -52 -10 -52 L -10 -40 L -146 -40 Z"
                  fill={SURREAL_PALETTE.charcoal}
                />

                {/* Legs extended under the blanket */}
                <path
                  d="M -10 -50 L 140 -48 L 140 -40 L -10 -40 Z"
                  fill={SURREAL_PALETTE.charcoal}
                />

                {/* Blanket covering lower body with cozy folds */}
                <path
                  d="M -80 -56 Q 30 -62 155 -52 L 160 -40 L -80 -40 Z"
                  fill={SURREAL_PALETTE.groundTop}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1.8"
                  opacity={0.9}
                />
                <path
                  d="M -80 -56 Q -20 -60 40 -56"
                  fill="none"
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth="1.2"
                  opacity={0.6}
                />

                {/* Arms raised up holding the smartphone */}
                {/* Upper arm & forearm */}
                <path
                  d="M -115 -52 Q -95 -80 -75 -102"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                <path
                  d="M -90 -50 Q -80 -78 -65 -100"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* The Smartphone */}
                <g transform="translate(-70, -112) rotate(18)">
                  <rect
                    x={-10}
                    y={-22}
                    width={20}
                    height={38}
                    rx={3.5}
                    fill={SURREAL_PALETTE.charcoalSoft}
                    stroke={SURREAL_PALETTE.ivoryLine}
                    strokeWidth="1.2"
                  />
                  {/* Glowing Screen */}
                  <rect
                    x={-8}
                    y={-19}
                    width={16}
                    height={32}
                    rx={2}
                    fill={SURREAL_PALETTE.ivory}
                    opacity={phoneFlicker * 0.9}
                  />

                  {/* Tiny scrolling feed lines on screen */}
                  <line
                    x1={-5}
                    y1={-12}
                    x2={4}
                    y2={-12}
                    stroke={SURREAL_PALETTE.amber}
                    strokeWidth="1.5"
                  />
                  <line
                    x1={-5}
                    y1={-7}
                    x2={2}
                    y2={-7}
                    stroke={SURREAL_PALETTE.slateBlue || "#526C83"}
                    strokeWidth="1.5"
                  />
                  <line
                    x1={-5}
                    y1={-2}
                    x2={5}
                    y2={-2}
                    stroke={SURREAL_PALETTE.amber}
                    strokeWidth="1.5"
                  />
                  <line
                    x1={-5}
                    y1={3}
                    x2={1}
                    y2={3}
                    stroke={SURREAL_PALETTE.slateBlue || "#526C83"}
                    strokeWidth="1.5"
                  />

                  {/* Light Beam casting up onto face */}
                  <polygon
                    points="-12,-18 -95,45 -35,52 12,-18"
                    fill="url(#phoneLightBeam)"
                    opacity={phoneFlicker * 0.55}
                  />
                </g>

                {/* Face highlighted by screen glow */}
                <circle
                  cx={-165}
                  cy={-72}
                  r={12}
                  fill="url(#lampWarmGlow)"
                  opacity={0.35 * phoneFlicker}
                />

                {/* Floating micro-particles rising from phone (infinite scroll illusion) */}
                {[0, 1, 2, 3].map((i) => {
                  const py = -120 - ((frame * 1.4 + i * 28) % 90);
                  const px = -70 + Math.sin(frame * 0.12 + i) * 12;
                  return (
                    <circle
                      key={`scroll-p-${i}`}
                      cx={px}
                      cy={py}
                      r={2}
                      fill={SURREAL_PALETTE.amberBright}
                      opacity={0.7 * (1 - Math.abs(py + 120) / 90)}
                    />
                  );
                })}
              </g>

              {/* The Mental Marathon: Ethereal Ghost Runner (160 - 340) */}
              {marathonRunnerOpacity > 0.001 && (
                <g opacity={marathonRunnerOpacity}>
                  {/* Floating Glowing Running Track */}
                  <g transform="translate(540, 680)">
                    {/* Track Horizon Line */}
                    <line
                      x1={-360}
                      y1={0}
                      x2={360}
                      y2={0}
                      stroke={SURREAL_PALETTE.amberBright}
                      strokeWidth="2"
                      strokeDasharray="14 10"
                      opacity={0.7}
                    />
                    <line
                      x1={-280}
                      y1={16}
                      x2={280}
                      y2={16}
                      stroke={SURREAL_PALETTE.ivoryLine}
                      strokeWidth="1.2"
                      opacity={0.4}
                    />

                    {/* Track Mileage / Marathon HUD Label */}
                    <text
                      x={0}
                      y={-170}
                      textAnchor="middle"
                      fill={SURREAL_PALETTE.amberText}
                      fontSize="20"
                      fontFamily={SURREAL_FONTS.sans}
                      fontWeight="700"
                      letterSpacing="6"
                      opacity={0.95}
                    >
                      MENTAL MARATHON • KM 42.195
                    </text>
                    <text
                      x={0}
                      y={-140}
                      textAnchor="middle"
                      fill={SURREAL_PALETTE.ivory}
                      fontSize="14"
                      fontFamily={SURREAL_FONTS.serif}
                      fontStyle="italic"
                      letterSpacing="2"
                      opacity={0.8}
                    >
                      "badannya rebahan... kepalanya sprint"
                    </text>

                    {/* Runner Ambient Speed Burst Behind */}
                    {[-1, 1, 2, 3].map((idx) => {
                      const lx = -60 - idx * 26 - ((frame * 6) % 50);
                      const ly = -45 + idx * 8;
                      return (
                        <line
                          key={`wind-${idx}`}
                          x1={lx}
                          y1={ly}
                          x2={lx + 38}
                          y2={ly}
                          stroke={SURREAL_PALETTE.amberBright}
                          strokeWidth="2"
                          strokeLinecap="round"
                          opacity={0.6}
                        />
                      );
                    })}

                    {/* Running Ghost Silhouette */}
                    <g transform={`translate(${runnerX - 540}, 0)`}>
                      {/* Glow Aura */}
                      <circle
                        cx={0}
                        cy={-75}
                        r={65}
                        fill="url(#ghostRunnerGlow)"
                      />

                      {/* Head heaving forward */}
                      <circle
                        cx={22}
                        cy={-135 + Math.sin(runPhase * 2) * 4}
                        r={16}
                        fill={SURREAL_PALETTE.ivory}
                      />
                      {/* Sweat drops flying back */}
                      <circle
                        cx={-2}
                        cy={-140}
                        r={2.5}
                        fill={SURREAL_PALETTE.amberBright}
                        opacity={0.8}
                      />
                      <circle
                        cx={-12}
                        cy={-134}
                        r={2}
                        fill={SURREAL_PALETTE.amberBright}
                        opacity={0.6}
                      />

                      {/* Torso leaning forward aggressively (running posture) */}
                      <line
                        x1={18}
                        y1={-120 + Math.sin(runPhase * 2) * 4}
                        x2={-4}
                        y2={-65 + Math.sin(runPhase * 2) * 4}
                        stroke={SURREAL_PALETTE.ivory}
                        strokeWidth="10"
                        strokeLinecap="round"
                      />

                      {/* Arms pumping fast */}
                      {/* Front Arm */}
                      <path
                        d={`M 14 ${-110 + Math.sin(runPhase * 2) * 4} L ${34 + Math.cos(runPhase) * 24} ${-90 - Math.sin(runPhase) * 18} L ${50 + Math.cos(runPhase) * 32} ${-105 - Math.sin(runPhase) * 14}`}
                        fill="none"
                        stroke={SURREAL_PALETTE.ivory}
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Back Arm */}
                      <path
                        d={`M 12 ${-110 + Math.sin(runPhase * 2) * 4} L ${-14 - Math.cos(runPhase) * 24} ${-90 + Math.sin(runPhase) * 18} L ${-30 - Math.cos(runPhase) * 28} ${-70 + Math.sin(runPhase) * 14}`}
                        fill="none"
                        stroke={SURREAL_PALETTE.ivoryMuted}
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={0.8}
                      />

                      {/* Legs cycling high speed */}
                      {/* Front Leg */}
                      <path
                        d={`M -4 ${-65 + Math.sin(runPhase * 2) * 4} L ${24 + Math.sin(runPhase) * 36} ${-35 + Math.cos(runPhase) * 20} L ${38 + Math.sin(runPhase) * 42} ${Math.max(0, -Math.cos(runPhase) * 24)}`}
                        fill="none"
                        stroke={SURREAL_PALETTE.ivory}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Back Leg */}
                      <path
                        d={`M -4 ${-65 + Math.sin(runPhase * 2) * 4} L ${-20 - Math.sin(runPhase) * 36} ${-35 - Math.cos(runPhase) * 20} L ${-36 - Math.sin(runPhase) * 40} ${Math.max(0, Math.cos(runPhase) * 24)}`}
                        fill="none"
                        stroke={SURREAL_PALETTE.ivoryMuted}
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={0.8}
                      />
                    </g>
                  </g>
                </g>
              )}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 2: VALIDATION (Self-Blame Quote + Overtime Synaptic Sparks)     */}
          {/* ================================================================= */}
          {act2Opacity > 0.001 && (
            <g opacity={act2Opacity}>
              {/* Stickman in Bed Clutching Head in Distress */}
              <g transform={`translate(490, ${stageY})`}>
                <circle
                  cx={-165}
                  cy={-72}
                  r={19}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <path
                  d="M -146 -65 Q -100 -52 -10 -52 L -10 -40 L -146 -40 Z"
                  fill={SURREAL_PALETTE.charcoal}
                />
                <path
                  d="M -80 -56 Q 30 -62 155 -52 L 160 -40 L -80 -40 Z"
                  fill={SURREAL_PALETTE.groundTop}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1.8"
                  opacity={0.9}
                />
                {/* Arm holding forehead */}
                <path
                  d="M -115 -52 Q -130 -85 -152 -78"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
                {/* Phone laid flat beside body */}
                <rect
                  x={-60}
                  y={-54}
                  width={28}
                  height={12}
                  rx={2}
                  fill={SURREAL_PALETTE.charcoalSoft}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1"
                />
              </g>

              {/* The Self-Blame Dialogue Cloud (Frames 351 - 550) */}
              {frame <= 560 && (
                <g
                  transform="translate(420, 720)"
                  opacity={interpolate(
                    frame,
                    [351, 380, 520, 555],
                    [0, 1, 1, 0],
                    clamp
                  )}
                >
                  <rect
                    x={-170}
                    y={-50}
                    width={340}
                    height={72}
                    rx={20}
                    fill={SURREAL_PALETTE.charcoal}
                    stroke={SURREAL_PALETTE.amberBright}
                    strokeWidth="1.8"
                  />
                  {/* Speech bubble tail pointing to head */}
                  <polygon
                    points="-10,22 10,22 -30,65"
                    fill={SURREAL_PALETTE.charcoal}
                    stroke={SURREAL_PALETTE.amberBright}
                    strokeWidth="1.8"
                  />
                  {/* Clean seam */}
                  <line
                    x1={-12}
                    y1={22}
                    x2={12}
                    y2={22}
                    stroke={SURREAL_PALETTE.charcoal}
                    strokeWidth="3"
                  />

                  <text
                    x={0}
                    y={-6}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.ivory}
                    fontSize="21"
                    fontFamily={SURREAL_FONTS.sans}
                    fontWeight="600"
                  >
                    "Kok gue malas banget ya...?"
                  </text>
                  <text
                    x={0}
                    y={16}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.amberText}
                    fontSize="13"
                    fontFamily={SURREAL_FONTS.serif}
                    fontStyle="italic"
                  >
                    the internal self-criticism
                  </text>
                </g>
              )}

              {/* The Science Revelation: Synaptic Firing Brain (555 - 785) */}
              {frame >= 540 && (
                <g
                  transform="translate(540, 580)"
                  opacity={interpolate(
                    frame,
                    [555, 585, 765, 785],
                    [0, 1, 1, 0],
                    clamp
                  )}
                >
                  {/* Outer Pulsing Brain Wireframe Shell */}
                  <circle cx={0} cy={0} r={120} fill="url(#brainCoreGlow)" />
                  <path
                    d="M -75 25 C -105 -10 -95 -70 -45 -95 C -10 -115 50 -105 85 -75 C 115 -45 110 20 70 50 C 45 70 -5 75 -35 60 Z"
                    fill="none"
                    stroke={SURREAL_PALETTE.ivory}
                    strokeWidth="2.5"
                    strokeDasharray="6 8"
                    opacity={0.85}
                  />

                  {/* Neural Synaptic Network (Active Sparks Firing) */}
                  {[
                    { x1: -50, y1: -50, x2: 0, y2: -70 },
                    { x1: 0, y1: -70, x2: 55, y2: -40 },
                    { x1: 55, y1: -40, x2: 45, y2: 20 },
                    { x1: 45, y1: 20, x2: -15, y2: 30 },
                    { x1: -15, y1: 30, x2: -60, y2: 5 },
                    { x1: -60, y1: 5, x2: -50, y2: -50 },
                    { x1: -50, y1: -50, x2: 15, y2: -15 },
                    { x1: 15, y1: -15, x2: 55, y2: -40 },
                    { x1: 15, y1: -15, x2: -15, y2: 30 },
                  ].map((node, i) => (
                    <line
                      key={`synapse-${i}`}
                      x1={node.x1}
                      y1={node.y1}
                      x2={node.x2}
                      y2={node.y2}
                      stroke={SURREAL_PALETTE.amberBright}
                      strokeWidth="1.8"
                      opacity={0.7 + 0.3 * Math.sin(frame * 0.3 + i)}
                    />
                  ))}

                  {/* Synaptic Nodes */}
                  {[
                    { x: -50, y: -50 },
                    { x: 0, y: -70 },
                    { x: 55, y: -40 },
                    { x: 45, y: 20 },
                    { x: -15, y: 30 },
                    { x: -60, y: 5 },
                    { x: 15, y: -15 },
                  ].map((pt, i) => (
                    <g key={`node-${i}`} transform={`translate(${pt.x}, ${pt.y})`}>
                      <circle
                        cx={0}
                        cy={0}
                        r={4.5 + Math.sin(frame * 0.4 + i) * 1.5}
                        fill={SURREAL_PALETTE.ivory}
                      />
                      <circle
                        cx={0}
                        cy={0}
                        r={12}
                        fill={SURREAL_PALETTE.amberBright}
                        opacity={0.4 + 0.3 * Math.sin(frame * 0.4 + i)}
                      />
                    </g>
                  ))}

                  {/* Editorial Tag */}
                  <text
                    x={0}
                    y={110}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.amberText}
                    fontSize="18"
                    fontFamily={SURREAL_FONTS.sans}
                    fontWeight="700"
                    letterSpacing="5"
                  >
                    NEURAL SHIFT: OVERTIME
                  </text>
                  <text
                    x={0}
                    y={134}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.ivory}
                    fontSize="14"
                    fontFamily={SURREAL_FONTS.serif}
                    fontStyle="italic"
                    letterSpacing="1"
                    opacity={0.8}
                  >
                    tubuhmu diam, tapi otakmu bekerja tanpa jeda
                  </text>
                </g>
              )}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 3: DEFAULT MODE NETWORK (3 Surreal Floating Thought Windows)   */}
          {/* ================================================================= */}
          {act3Opacity > 0.001 && (
            <g opacity={act3Opacity}>
              {/* Stickman Lying in Bed with Tangled Thoughts Rising */}
              <g transform={`translate(490, ${stageY})`}>
                <circle
                  cx={-165}
                  cy={-72}
                  r={19}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <path
                  d="M -146 -65 Q -100 -52 -10 -52 L -10 -40 L -146 -40 Z"
                  fill={SURREAL_PALETTE.charcoal}
                />
                <path
                  d="M -80 -56 Q 30 -62 155 -52 L 160 -40 L -80 -40 Z"
                  fill={SURREAL_PALETTE.groundTop}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1.8"
                  opacity={0.9}
                />
              </g>

              {/* Tangled Mental Wires connecting head to each floating window */}
              <g>
                {/* Wire to Window 1 (Tomorrow) */}
                <path
                  d={`M 325 ${stageY - 72} Q 280 750 250 630`}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="2"
                  strokeDasharray="5 7"
                  opacity={0.7}
                />
                {/* Wire to Window 2 (Yesterday) */}
                <path
                  d={`M 325 ${stageY - 72} Q 520 700 810 610`}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="2"
                  strokeDasharray="5 7"
                  opacity={0.7}
                />
                {/* Wire to Window 3 (Unfinished tasks) */}
                <path
                  d={`M 325 ${stageY - 72} Q 400 560 540 430`}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="2"
                  strokeDasharray="5 7"
                  opacity={0.7}
                />
              </g>

              {/* Window 1 (Left, X=250, Y=560): "Mencemaskan Hari Esok" */}
              <g
                transform={`translate(250, ${560 + Math.sin(frame * 0.06) * 6})`}
              >
                {/* Glass Card */}
                <rect
                  x={-140}
                  y={-90}
                  width={280}
                  height={180}
                  rx={16}
                  fill="url(#windowGlass)"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="1.8"
                />
                {/* Window header dots */}
                <circle
                  cx={-115}
                  cy={-68}
                  r={4}
                  fill={SURREAL_PALETTE.amberBright}
                />
                <circle
                  cx={-102}
                  cy={-68}
                  r={4}
                  fill={SURREAL_PALETTE.ivoryLine}
                />
                <circle
                  cx={-89}
                  cy={-68}
                  r={4}
                  fill={SURREAL_PALETTE.ivoryLine}
                />
                <line
                  x1={-140}
                  y1={-52}
                  x2={140}
                  y2={-52}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1"
                  opacity={0.4}
                />

                {/* Clock / Tomorrow Alarm Icon */}
                <circle
                  cx={-60}
                  cy={15}
                  r={32}
                  fill="none"
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <line
                  x1={-60}
                  y1={15}
                  x2={-60}
                  y2={-2}
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <line
                  x1={-60}
                  y1={15}
                  x2={-42}
                  y2={15}
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <text
                  x={15}
                  y={5}
                  fill={SURREAL_PALETTE.ivory}
                  fontSize="16"
                  fontFamily={SURREAL_FONTS.sans}
                  fontWeight="700"
                >
                  HARI ESOK
                </text>
                <text
                  x={15}
                  y={28}
                  fill={SURREAL_PALETTE.amberText}
                  fontSize="13"
                  fontFamily={SURREAL_FONTS.serif}
                  fontStyle="italic"
                >
                  "besok gimana ya?"
                </text>
                <text
                  x={15}
                  y={48}
                  fill={SURREAL_PALETTE.ivoryMuted}
                  fontSize="11"
                  fontFamily={SURREAL_FONTS.sans}
                >
                  anxiety tab #1
                </text>
              </g>

              {/* Window 2 (Right, X=810, Y=540): "Mengingat Omongan Kemarin" */}
              <g
                transform={`translate(810, ${540 + Math.cos(frame * 0.07) * 7})`}
              >
                <rect
                  x={-140}
                  y={-90}
                  width={280}
                  height={180}
                  rx={16}
                  fill="url(#windowGlass)"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="1.8"
                />
                <circle
                  cx={-115}
                  cy={-68}
                  r={4}
                  fill={SURREAL_PALETTE.amberBright}
                />
                <circle
                  cx={-102}
                  cy={-68}
                  r={4}
                  fill={SURREAL_PALETTE.ivoryLine}
                />
                <circle
                  cx={-89}
                  cy={-68}
                  r={4}
                  fill={SURREAL_PALETTE.ivoryLine}
                />
                <line
                  x1={-140}
                  y1={-52}
                  x2={140}
                  y2={-52}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1"
                  opacity={0.4}
                />

                {/* Rewind / Speech Bubble Spiral */}
                <path
                  d="M -75 25 C -85 -5 -45 -15 -45 10 C -45 35 -75 40 -65 15"
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle
                  cx={-45}
                  cy={10}
                  r={3}
                  fill={SURREAL_PALETTE.ivory}
                />

                <text
                  x={0}
                  y={5}
                  fill={SURREAL_PALETTE.ivory}
                  fontSize="16"
                  fontFamily={SURREAL_FONTS.sans}
                  fontWeight="700"
                >
                  OMONGAN KEMARIN
                </text>
                <text
                  x={0}
                  y={28}
                  fill={SURREAL_PALETTE.amberText}
                  fontSize="13"
                  fontFamily={SURREAL_FONTS.serif}
                  fontStyle="italic"
                >
                  "kenapa ngomong gitu?"
                </text>
                <text
                  x={0}
                  y={48}
                  fill={SURREAL_PALETTE.ivoryMuted}
                  fontSize="11"
                  fontFamily={SURREAL_FONTS.sans}
                >
                  replay tab #2
                </text>
              </g>

              {/* Window 3 (Center High, X=540, Y=370): "Urusan Belum Selesai" */}
              <g
                transform={`translate(540, ${370 + Math.sin(frame * 0.05 + 1) * 6})`}
              >
                <rect
                  x={-160}
                  y={-75}
                  width={320}
                  height={150}
                  rx={16}
                  fill="url(#windowGlass)"
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth="1.8"
                />
                <circle
                  cx={-135}
                  cy={-53}
                  r={4}
                  fill={SURREAL_PALETTE.amberBright}
                />
                <circle
                  cx={-122}
                  cy={-53}
                  r={4}
                  fill={SURREAL_PALETTE.ivoryLine}
                />
                <circle
                  cx={-109}
                  cy={-53}
                  r={4}
                  fill={SURREAL_PALETTE.ivoryLine}
                />
                <line
                  x1={-160}
                  y1={-37}
                  x2={160}
                  y2={-37}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1"
                  opacity={0.4}
                />

                {/* To-Do Checklist with unchecked boxes */}
                {[-10, 18, 46].map((ly, idx) => (
                  <g key={`task-${idx}`} transform={`translate(-120, ${ly})`}>
                    <rect
                      x={0}
                      y={-9}
                      width={12}
                      height={12}
                      rx={2}
                      fill="none"
                      stroke={SURREAL_PALETTE.amberBright}
                      strokeWidth="1.5"
                    />
                    <line
                      x1={22}
                      y1={-3}
                      x2={180 - idx * 25}
                      y2={-3}
                      stroke={SURREAL_PALETTE.ivory}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </g>
                ))}

                <text
                  x={110}
                  y={-50}
                  textAnchor="end"
                  fill={SURREAL_PALETTE.amberText}
                  fontSize="12"
                  fontFamily={SURREAL_FONTS.sans}
                  fontWeight="600"
                  letterSpacing="2"
                >
                  URUSAN TERTUNDA
                </text>
              </g>

              {/* Central Title Pill: DEFAULT MODE NETWORK */}
              <g transform="translate(540, 240)">
                <rect
                  x={-170}
                  y={-22}
                  width={340}
                  height={44}
                  rx={22}
                  fill={SURREAL_PALETTE.charcoal}
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="1.8"
                />
                <text
                  x={0}
                  y={6}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.ivory}
                  fontSize="16"
                  fontFamily={SURREAL_FONTS.sans}
                  fontWeight="700"
                  letterSpacing="4"
                >
                  DEFAULT MODE NETWORK
                </text>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 4: COGNITIVE DRAIN (Slumped Sitting + 20% Energy Meter)        */}
          {/* ================================================================= */}
          {act4Opacity > 0.001 && (
            <g opacity={act4Opacity}>
              {/* Silhouette Sitting on Edge of Bed Slumped Over */}
              <g transform={`translate(520, ${stageY})`}>
                {/* Sitting Posture */}
                {/* Legs hanging down over bed edge */}
                <path
                  d="M 0 -45 L 35 -45 L 42 0"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Torso curved forward in heavy fatigue */}
                <path
                  d="M -10 -45 C -25 -80 -15 -115 15 -130"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="15"
                  strokeLinecap="round"
                />
                {/* Head hanging low */}
                <circle
                  cx={30}
                  cy={-145}
                  r={18}
                  fill={SURREAL_PALETTE.charcoal}
                />
                {/* Arms resting limply on knees */}
                <path
                  d="M 5 -120 L 25 -80 L 38 -50"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Celestial Heavy Weight / Mental Boulder Resting on Shoulders */}
                <g transform="translate(10, -185)">
                  <ellipse
                    cx={0}
                    cy={0}
                    rx={65}
                    ry={48}
                    fill={SURREAL_PALETTE.charcoalSoft}
                    stroke={SURREAL_PALETTE.amberBright}
                    strokeWidth="2"
                    opacity={0.9}
                  />
                  {/* Gravitational Orbital Rings */}
                  <ellipse
                    cx={0}
                    cy={0}
                    rx={95}
                    ry={26}
                    fill="none"
                    stroke={SURREAL_PALETTE.ivoryLine}
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                    opacity={0.65}
                    transform="rotate(-15)"
                  />
                  <text
                    x={0}
                    y={5}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.amberText}
                    fontSize="13"
                    fontFamily={SURREAL_FONTS.sans}
                    fontWeight="700"
                    letterSpacing="3"
                  >
                    OVERTHINKING
                  </text>
                </g>

                {/* Battery Energy Drain Meter */}
                <g transform="translate(0, -320)">
                  {/* Battery Body Frame */}
                  <rect
                    x={-80}
                    y={-24}
                    width={160}
                    height={48}
                    rx={8}
                    fill={SURREAL_PALETTE.charcoal}
                    stroke={SURREAL_PALETTE.ivoryLine}
                    strokeWidth="2"
                  />
                  {/* Battery Terminal Pin */}
                  <rect
                    x={80}
                    y={-10}
                    width={10}
                    height={20}
                    rx={3}
                    fill={SURREAL_PALETTE.ivoryLine}
                  />

                  {/* Draining Battery Level Bar (Draining down to 20%) */}
                  <rect
                    x={-74}
                    y={-18}
                    width={interpolate(
                      frame,
                      [1417, 1620, 1800],
                      [148, 48, 30],
                      clamp
                    )}
                    height={36}
                    rx={5}
                    fill="url(#batteryGrad)"
                  />

                  {/* Percentage Indicator */}
                  <text
                    x={0}
                    y={65}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.amberText}
                    fontSize="32"
                    fontFamily={SURREAL_FONTS.sans}
                    fontWeight="800"
                    letterSpacing="2"
                  >
                    20% ENERGI
                  </text>
                  <text
                    x={0}
                    y={95}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.ivory}
                    fontSize="15"
                    fontFamily={SURREAL_FONTS.serif}
                    fontStyle="italic"
                    letterSpacing="1"
                    opacity={0.85}
                  >
                    otak menghabiskan energi sebesar lari fisik
                  </text>
                </g>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 5: CLOSE TABS & CONCENTRIC BREATH WAVES                       */}
          {/* ================================================================= */}
          {act5Opacity > 0.001 && (
            <g opacity={act5Opacity}>
              {/* Silhouette Sitting Upright in Peaceful Calm Posture on Bed */}
              <g transform={`translate(520, ${stageY})`}>
                {/* Legs crossed calmly */}
                <path
                  d="M -35 -40 Q 0 -45 35 -40"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                {/* Upright aligned spine */}
                <path
                  d="M 0 -42 L 0 -130"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                {/* Relaxed dropped shoulders */}
                <path
                  d="M -24 -120 L 0 -126 L 24 -120"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                {/* Peaceful Head upright */}
                <circle
                  cx={0}
                  cy={-150}
                  r={18}
                  fill={SURREAL_PALETTE.charcoal}
                />
                {/* Hands resting peacefully in lap */}
                <path
                  d="M -24 -120 L -12 -70 L 0 -60 L 12 -70 L 24 -120"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Soft Chest Breathing Core */}
                <circle
                  cx={0}
                  cy={-100}
                  r={18}
                  fill="url(#lampWarmGlow)"
                  opacity={0.7}
                />
                <circle
                  cx={0}
                  cy={-100}
                  r={4}
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={0.9}
                />
              </g>

              {/* Acoustic Concentric Breath Ripples Radiating from Chest */}
              <ellipse
                cx={520}
                cy={stageY - 100}
                rx={breathRing1 * 1.3}
                ry={breathRing1 * 0.9}
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth="2.4"
                opacity={breathAlpha1}
              />
              <ellipse
                cx={520}
                cy={stageY - 100}
                rx={breathRing2 * 1.3}
                ry={breathRing2 * 0.9}
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="1.8"
                opacity={breathAlpha2}
              />

              {/* Tangled thought threads untangling into straight calm lines */}
              {[-120, -60, 0, 60, 120].map((dy, idx) => {
                const untangleProgress = interpolate(
                  frame,
                  [1900 + idx * 20, 2040 + idx * 20],
                  [0, 1],
                  clamp
                );
                const waveY = 520 + dy;
                const waveAmp = (1 - untangleProgress) * 22;

                return (
                  <path
                    key={`calm-wave-${idx}`}
                    d={`M 180 ${waveY} Q 360 ${waveY - waveAmp * Math.sin(frame * 0.08 + idx)} 540 ${waveY} Q 720 ${waveY + waveAmp * Math.sin(frame * 0.08 + idx)} 900 ${waveY}`}
                    fill="none"
                    stroke={
                      idx % 2 === 0
                        ? SURREAL_PALETTE.amberBright
                        : SURREAL_PALETTE.ivoryLine
                    }
                    strokeWidth="1.6"
                    opacity={0.65}
                  />
                );
              })}

              {/* The "TUTUP SEMUA TAB" Master Interaction Pill (Frames 2050 - 2247) */}
              <g
                transform="translate(540, 360)"
                opacity={interpolate(
                  frame,
                  [2050, 2080, 2220, 2247],
                  [0, 1, 1, 0],
                  clamp
                )}
              >
                <rect
                  x={-160}
                  y={-28}
                  width={320}
                  height={56}
                  rx={28}
                  fill={SURREAL_PALETTE.charcoal}
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="2"
                />
                <circle
                  cx={-115}
                  cy={0}
                  r={12}
                  fill={SURREAL_PALETTE.amber}
                />
                <line
                  x1={-120}
                  y1={-5}
                  x2={-110}
                  y2={5}
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <line
                  x1={-110}
                  y1={-5}
                  x2={-120}
                  y2={5}
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <text
                  x={15}
                  y={7}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.ivory}
                  fontSize="17"
                  fontFamily={SURREAL_FONTS.sans}
                  fontWeight="700"
                  letterSpacing="3"
                >
                  TUTUP SEMUA TAB
                </text>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 6: PERMISSION TO REST (Peaceful Sleep + Crescent Moon)        */}
          {/* ================================================================= */}
          {act6Opacity > 0.001 && (
            <g opacity={act6Opacity}>
              {/* Silhouette Deep in Restful Sleep Under Blanket */}
              <g transform={`translate(490, ${stageY})`}>
                {/* Head resting softly on pillow */}
                <circle
                  cx={-170}
                  cy={-68}
                  r={18}
                  fill={SURREAL_PALETTE.charcoal}
                />
                {/* Horizontal relaxed body */}
                <path
                  d="M -152 -62 Q -100 -50 -10 -50 L -10 -40 L -152 -40 Z"
                  fill={SURREAL_PALETTE.charcoal}
                />
                {/* Cozy starry blanket pulled up right to chin */}
                <path
                  d="M -145 -62 Q 20 -68 165 -50 L 165 -40 L -145 -40 Z"
                  fill={SURREAL_PALETTE.nightGroundTop}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="2"
                  opacity={0.96}
                />
                {/* Gentle blanket fold highlights */}
                <path
                  d="M -140 -58 Q -40 -64 80 -56"
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="1.2"
                  opacity={0.65}
                />

                {/* Peaceful breath halo above head */}
                <ellipse
                  cx={-170}
                  cy={-95}
                  rx={16 + Math.sin(frame * 0.1) * 3}
                  ry={8 + Math.sin(frame * 0.1) * 1.5}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="1.2"
                  opacity={0.6}
                />
              </g>

              {/* Serene Crescent Moon Descending into Sky */}
              <g transform={`translate(540, ${crescentMoonY})`}>
                {/* Moon Glow Aura */}
                <circle cx={0} cy={0} r={95} fill="url(#moonSoftGlow)" />

                {/* Handcrafted Crescent Moon */}
                <path
                  d="M -35 -58 A 68 68 0 0 0 42 50 A 78 78 0 0 1 -35 -58 Z"
                  fill={SURREAL_PALETTE.ivory}
                  opacity={0.95}
                />
                {/* Inner Warm Amber Starlet */}
                <path
                  d="M 32 -22 Q 40 -22 40 -30 Q 40 -22 48 -22 Q 40 -22 40 -14 Q 40 -22 32 -22 Z"
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={0.9}
                />

                {/* Soft Midnight Verse Label */}
                <text
                  x={0}
                  y={105}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.ivory}
                  fontSize="22"
                  fontFamily={SURREAL_FONTS.sans}
                  fontWeight="600"
                  letterSpacing="5"
                  opacity={0.92}
                >
                  HARI INI SUDAH CUKUP
                </text>
                <text
                  x={0}
                  y={134}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.amberText}
                  fontSize="15"
                  fontFamily={SURREAL_FONTS.serif}
                  fontStyle="italic"
                  letterSpacing="2"
                  opacity={0.8}
                >
                  selamat beristirahat
                </text>
              </g>

              {/* Twinkling Peaceful Night Stars */}
              {[
                { x: 220, y: 380, r: 2.2, phase: 0.2 },
                { x: 340, y: 280, r: 1.8, phase: 1.5 },
                { x: 740, y: 320, r: 2.5, phase: 2.8 },
                { x: 860, y: 440, r: 1.9, phase: 4.1 },
                { x: 180, y: 560, r: 1.6, phase: 3.4 },
                { x: 890, y: 620, r: 2.1, phase: 0.9 },
              ].map((s, idx) => (
                <circle
                  key={`night-star-${idx}`}
                  cx={s.x}
                  cy={s.y}
                  r={s.r + Math.sin(frame * 0.12 + s.phase) * 0.6}
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={0.5 + 0.4 * Math.sin(frame * 0.12 + s.phase)}
                />
              ))}
            </g>
          )}
        </svg>
      </AbsoluteFill>

      {/* ===================================================================== */}
      {/* 3. OFFICIAL EDITORIAL SUBTITLES (Universal Safe Zone, Y=1215)          */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            justifyContent: "flex-start",
            alignItems: "center",
            paddingTop: 1215,
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleTranslateY}px)`,
          }}
        >
          <div
            style={{
              maxWidth: 900,
              padding: "16px 36px",
              backgroundColor: "rgba(18, 24, 32, 0.72)",
              borderRadius: 36,
              border: "1px solid rgba(247, 242, 232, 0.12)",
              backdropFilter: "blur(14px)",
              textAlign: "center",
              lineHeight: 1.45,
            }}
          >
            <span
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 34,
                fontWeight: 500,
                color: SURREAL_PALETTE.ivory,
                letterSpacing: "0.2px",
              }}
            >
              {activeCue.parts.map((p, i) =>
                p.accent ? (
                  <span
                    key={i}
                    style={{
                      fontFamily: SURREAL_FONTS.serif,
                      fontStyle: "italic",
                      fontWeight: 600,
                      color: SURREAL_PALETTE.amberBright,
                    }}
                  >
                    {p.text}
                  </span>
                ) : (
                  <span key={i}>{p.text}</span>
                )
              )}
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* 4. OFFICIAL AOERVERSE MINIMAL LOCKUP (Act 7: 2520 - 2700)             */}
      {/* ===================================================================== */}
      {outroOpacity > 0.001 && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            justifyContent: "center",
            alignItems: "center",
            opacity: outroOpacity,
          }}
        >
          <AOERVERSEMinimalLockup
            frame={frame - 2520}
            tagline="Cerita, visual, dan ruang untuk bernapas."
            scale={1.05}
          />
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* 5. AUDIO PIPELINE (Sanitized Charon VO + Piano BGM + Spatial SFX)     */}
      {/* ===================================================================== */}
      {/* Voiceover Sequences */}
      <Sequence
        from={AOERVERSE_018_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_018_CONFIG.audio.vo01.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse018/audio/vo-01-hook.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_018_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_018_CONFIG.audio.vo02.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse018/audio/vo-02-validation.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_018_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_018_CONFIG.audio.vo03.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse018/audio/vo-03-dmn-science.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_018_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_018_CONFIG.audio.vo04.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse018/audio/vo-04-cognitive-drain.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_018_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_018_CONFIG.audio.vo05.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse018/audio/vo-05-close-tabs.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_018_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_018_CONFIG.audio.vo06.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse018/audio/vo-06-permission-rest.wav")}
          volume={1.0}
        />
      </Sequence>

      {/* Gentle Piano BGM (Ducked) */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.14], clamp);
            const fadeOut = interpolate(f, [2600, 2700], [0.14, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* Harmonic Subtle SFX Cues */}
      {/* Pluck as the Ghost Marathon Runner appears */}
      <Sequence from={160} durationInFrames={40}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")}
          volume={0.25}
        />
      </Sequence>

      {/* Silky Transition as Default Mode Network windows open */}
      <Sequence from={795} durationInFrames={60}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")}
          volume={0.28}
        />
      </Sequence>

      {/* Phone set-down shutter click in Act 5 */}
      <Sequence from={1945} durationInFrames={30}>
        <Audio
          src={staticFile("assets/aoerverse004/audio/sfx-shutter-click.mp3")}
          volume={0.22}
        />
      </Sequence>

      {/* Soft Resolve as breath ripple expands and tabs close */}
      <Sequence from={2050} durationInFrames={90}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")}
          volume={0.32}
        />
      </Sequence>

      {/* Warm Chime as peaceful moon descends */}
      <Sequence from={2270} durationInFrames={90}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")}
          volume={0.28}
        />
      </Sequence>

      {/* Safe Zone Visual Guide in Dev Mode */}
      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
