import React from "react";
import {
  AbsoluteFill,
  Audio,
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
 * AOERVERSE EP021 — "Kenapa Kita Bisa Ketawa Lepas Seharian, Tapi Pas Masuk Kamar dan Kunci Pintu Langsung Ngerasa Hampa?"
 * Master Creative Standard: Story-First, Continuous 2D Motion Storytelling.
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 3060 frames (~102.00s @ 30 FPS)
 *
 * Visual Core:
 * - Act 1 (Hook & Scene): Bedroom door shuts, key clicks (*klik*), backpack drops, silhouette slides down against door
 * - Act 2 (The Vanishing Mask): Glowing smiling persona mask gently detaches from face, battery drains to empty embers
 * - Act 3 (Self-Doubt): "Apakah tawa gue tadi palsu?" in quiet dim bedroom
 * - Act 4 (Science: Persona Exhaustion): Social armor dissolves into stardust, cognitive battery depleted
 * - Act 5 (The Sanctuary): Concentric breath ripples expanding across room, soul exhaling after holding breath all day
 * - Act 6 (The Bed & Permission to Rest): "Di sini kamu tidak berutang senyuman", cozy blanket, warm lamp, crescent moon
 * - Act 7 (Official Outro): AOERVERSE Minimal Lockup
 */

export const AOERVERSE_021_CONFIG = {
  id: "AOERVERSE-021",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3060,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 323 }, // 20 - 343 (Hook)
    vo02: { from: 378, duration: 345 }, // 378 - 723 (Scene: Door, bag, silence)
    vo03: { from: 758, duration: 272 }, // 758 - 1030 (Doubt: Apakah palsu?)
    vo04: { from: 1065, duration: 460 }, // 1065 - 1525 (Science: Persona exhaustion)
    vo05: { from: 1560, duration: 468 }, // 1560 - 2028 (Sanctuary: Jiwa menghela napas)
    vo06: { from: 2063, duration: 372 }, // 2063 - 2435 (Reframe: Tidak berutang senyuman)
    vo07: { from: 2470, duration: 395 }, // 2470 - 2865 (Closing: Istirahat dalam hening yang aman)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 343)
  {
    start: 20,
    end: 180,
    parts: [
      { text: "Pernah nggak, seharian kamu di luar bisa " },
      { text: "ketawa lepas bareng teman", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 185,
    end: 343,
    parts: [
      { text: "...tapi begitu sampai rumah, masuk kamar dan mengunci pintu... mendadak " },
      { text: "terasa hampa dan kosong", accent: true },
      { text: "?" },
    ],
  },

  // Act 2: Scene & Drop (378 - 723)
  {
    start: 378,
    end: 540,
    parts: [
      { text: "Tas tergeletak di lantai, sepatu dilepas, dan kamu " },
      { text: "duduk bersandar di balik pintu", accent: true },
      { text: " dalam hening." },
    ],
  },
  {
    start: 545,
    end: 723,
    parts: [
      { text: "Senyum yang tadi merekah seharian " },
      { text: "hilang seketika tanpa sisa", accent: true },
      { text: "." },
    ],
  },

  // Act 3: Self-Doubt (758 - 1030)
  {
    start: 758,
    end: 885,
    parts: [
      { text: "Refleks pertama kita biasanya langsung menghakimi diri: " },
      { text: "'Apakah tawa gue tadi palsu?'", accent: true },
    ],
  },
  {
    start: 890,
    end: 1030,
    parts: [
      { text: "Apakah selama ini gue " },
      { text: "cuma pura-pura bahagia", accent: true },
      { text: "?" },
    ],
  },

  // Act 4: Science / Persona Exhaustion (1065 - 1525)
  {
    start: 1065,
    end: 1280,
    parts: [
      { text: "Padahal secara psikologi, tawamu tidak palsu. Fenomena ini disebut " },
      { text: "Persona Exhaustion", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1285,
    end: 1525,
    parts: [
      { text: "Menjadi sosok ceria dan baik-baik saja di depan orang lain membutuhkan " },
      { text: "energi mental yang sangat besar", accent: true },
      { text: "." },
    ],
  },

  // Act 5: Sanctuary / The Exhale (1560 - 2028)
  {
    start: 1560,
    end: 1790,
    parts: [
      { text: "Saat pintu kamarmu terkunci, alam bawah sadarmu tahu bahwa " },
      { text: "panggung sudah selesai", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1795,
    end: 2028,
    parts: [
      { text: "Rasa hampa itu bukanlah kesedihan... melainkan jiwamu yang sedang " },
      { text: "menghela napas panjang", accent: true },
      { text: "." },
    ],
  },

  // Act 6: Reframe / You Owe Nothing (2063 - 2435)
  {
    start: 2063,
    end: 2240,
    parts: [
      { text: "Di dalam ruangan ini, kamu " },
      { text: "tidak berutang senyuman", accent: true },
      { text: " pada siapa pun." },
    ],
  },
  {
    start: 2245,
    end: 2435,
    parts: [
      { text: "Kamu tidak perlu menjadi sosok sempurna. " },
      { text: "Cukup jadi dirimu yang apa adanya", accent: true },
      { text: "." },
    ],
  },

  // Act 7: Closing / Rest (2470 - 2865)
  {
    start: 2470,
    end: 2660,
    parts: [
      { text: "Tarik napas pelan-pelan. Hari ini kamu sudah " },
      { text: "bertahan dengan sangat baik", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2665,
    end: 2865,
    parts: [
      { text: "Sekarang, izinkan dirimu " },
      { text: "beristirahat dalam hening yang aman", accent: true },
      { text: "." },
    ],
  },
];

export interface AOERVERSE021Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE021: React.FC<AOERVERSE021Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const stageY = AOERVERSE_021_CONFIG.stageY;

  const clamp = {
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
  };

  // =========================================================================
  // 1. GLOBAL LIGHTING & NIGHT SHIFT
  // =========================================================================
  const nightAmount = interpolate(
    frame,
    [0, 340, 750, 1065, 1560, 2063, 2500],
    [0.4, 0.55, 0.65, 0.7, 0.8, 0.9, 0.96],
    clamp
  );

  // =========================================================================
  // 2. TIMELINE & ACT VISIBILITY PHASES
  // =========================================================================
  // Act 1: Hook & Door Lock (Entering room, sliding down door) [0 - 370]
  const act1Opacity = interpolate(frame, [0, 20, 345, 375], [0, 1, 1, 0], clamp);

  // Act 2: Scene & Mask Detaching (Sitting by door, smile dissolves) [370 - 750]
  const act2Opacity = interpolate(
    frame,
    [370, 400, 725, 755],
    [0, 1, 1, 0],
    clamp
  );

  // Act 3: Self-Doubt (Apakah tawa palsu?) [750 - 1060]
  const act3Opacity = interpolate(
    frame,
    [750, 780, 1035, 1065],
    [0, 1, 1, 0],
    clamp
  );

  // Act 4: Science / Persona Exhaustion (Walking to bed, armor dissolves) [1060 - 1555]
  const act4Opacity = interpolate(
    frame,
    [1060, 1090, 1525, 1555],
    [0, 1, 1, 0],
    clamp
  );

  // Act 5: Sanctuary & Breath Waves (Sitting on bed, deep exhale) [1555 - 2055]
  const act5Opacity = interpolate(
    frame,
    [1555, 1585, 2025, 2055],
    [0, 1, 1, 0],
    clamp
  );

  // Act 6: Permission to Rest & Peaceful Sleep [2055 - 2875]
  const act6Opacity = interpolate(
    frame,
    [2055, 2085, 2855, 2875],
    [0, 1, 1, 0],
    clamp
  );

  // Act 7: Official Vector Outro Lockup [2870 - 3060]
  const outroOpacity = interpolate(
    frame,
    [2870, 2905, 3030, 3060],
    [0, 1, 1, 0],
    clamp
  );

  // Bedroom stage visibility
  const bedroomStageOpacity = interpolate(
    frame,
    [0, 20, 2865, 2885],
    [0, 1, 1, 0],
    clamp
  );

  // Mask detaching & floating up in Act 2 (frame 450 to 650)
  const maskFlyY = interpolate(frame, [450, 620], [0, -75], clamp);
  const maskOpacity = interpolate(frame, [450, 480, 580, 640], [0, 0.85, 0.85, 0], clamp);

  // Battery Drain in Act 2 & 3
  const batteryWidth = interpolate(frame, [380, 520, 700], [90, 25, 6], clamp);

  // Concentric breath ripples in Act 5
  const breathProgress = (frame - 1560) % 115;
  const breathRing1 = interpolate(breathProgress, [0, 115], [20, 380], clamp);
  const breathAlpha1 =
    interpolate(breathProgress, [0, 30, 115], [0, 0.6, 0], clamp) *
    act5Opacity;

  // Lamp warm glow breathing
  const lampGlow = 0.75 + 0.15 * Math.sin(frame * 0.08);

  // Crescent Moon Descent in Act 6
  const crescentMoonY = interpolate(frame, [2063, 2220], [350, 470], clamp);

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
            {/* Lamp Warm Ambient Glow */}
            <radialGradient id="lampGlowEp21" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.amberBright}
                stopOpacity="0.7"
              />
              <stop
                offset="45%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0.22"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0"
              />
            </radialGradient>

            {/* Glowing Smiling Mask Aura */}
            <radialGradient id="maskGlow" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.amberBright}
                stopOpacity="0.8"
              />
              <stop
                offset="60%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0.2"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0"
              />
            </radialGradient>

            {/* Glass Card Gradient */}
            <linearGradient id="cardGlassEp21" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.nightGroundTop}
                stopOpacity="0.9"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.nightGroundBottom}
                stopOpacity="0.96"
              />
            </linearGradient>

            {/* Battery Level Gradient */}
            <linearGradient id="batteryGradEp21" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.amber} />
              <stop offset="100%" stopColor={SURREAL_PALETTE.amberBright} />
            </linearGradient>
          </defs>

          {/* ================================================================= */}
          {/* THE BEDROOM ENVIRONMENT (Horizon, Door, Bed, Lamp, Nightstand)    */}
          {/* ================================================================= */}
          {bedroomStageOpacity > 0.001 && (
            <g opacity={bedroomStageOpacity}>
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

              {/* Minimalist Bedroom Door Frame on Far Left (X=180, Y=1040) */}
              <g transform={`translate(180, ${stageY})`}>
                {/* Door Frame */}
                <rect
                  x={-60}
                  y={-280}
                  width={120}
                  height={280}
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="4"
                />
                {/* Door Panel */}
                <rect
                  x={-56}
                  y={-276}
                  width={112}
                  height={276}
                  fill={SURREAL_PALETTE.nightGroundTop}
                  opacity={0.4}
                />
                {/* Doorknob & Lock */}
                <circle cx={42} cy={-135} r={5} fill={SURREAL_PALETTE.amberBright} />
                <line
                  x1={36}
                  y1={-135}
                  x2={48}
                  y2={-135}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="2"
                />
                {/* Keyhole / Deadbolt */}
                <rect
                  x={38}
                  y={-155}
                  width={8}
                  height={12}
                  rx={2}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <circle cx={42} cy={-150} r={2} fill={SURREAL_PALETTE.ivory} />
              </g>

              {/* Cozy Bed on Center-Right (Anchored at X=650, Y=1040) */}
              <g transform={`translate(650, ${stageY})`}>
                {/* Headboard */}
                <rect
                  x={160}
                  y={-130}
                  width={18}
                  height={130}
                  rx={4}
                  fill={SURREAL_PALETTE.charcoal}
                />
                {/* Mattress base */}
                <rect
                  x={-200}
                  y={-40}
                  width={370}
                  height={40}
                  rx={5}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <line
                  x1={-195}
                  y1={-40}
                  x2={165}
                  y2={-40}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="2.2"
                  opacity={0.7}
                />
                {/* Pillow */}
                <ellipse
                  cx={120}
                  cy={-54}
                  rx={40}
                  ry={16}
                  fill={SURREAL_PALETTE.ivory}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1.2"
                />
                {/* Blanket folded or spread */}
                <path
                  d="M -190 -45 Q -20 -52 80 -45 L 80 -40 L -190 -40 Z"
                  fill={SURREAL_PALETTE.groundTop}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1.5"
                  opacity={0.9}
                />
              </g>

              {/* Nightstand Table on Right with Warm Lamp (X=890, Y=1040) */}
              <g transform={`translate(890, ${stageY})`}>
                <rect
                  x={-30}
                  y={-85}
                  width={60}
                  height={85}
                  rx={3}
                  fill={SURREAL_PALETTE.charcoal}
                />
                {/* Table Lamp */}
                <path
                  d="M -16 -125 L 16 -125 L 10 -98 L -10 -98 Z"
                  fill={SURREAL_PALETTE.ivory}
                />
                <line
                  x1={0}
                  y1={-98}
                  x2={0}
                  y2={-85}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="3"
                />
                {/* Lamp Glow */}
                <circle
                  cx={0}
                  cy={-112}
                  r={65 * lampGlow}
                  fill="url(#lampGlowEp21)"
                  opacity={0.65}
                />
                <circle
                  cx={0}
                  cy={-112}
                  r={3.5}
                  fill={SURREAL_PALETTE.amberBright}
                />
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 1: HOOK & DOOR LOCK (Sliding Down Against Closed Door)        */}
          {/* ================================================================= */}
          {act1Opacity > 0.001 && (
            <g opacity={act1Opacity}>
              {/* Silhouette Sitting Slumped on Floor Against the Door */}
              <g transform={`translate(260, ${stageY})`}>
                {/* Back resting against door frame */}
                {/* Slumped spine against door */}
                <path
                  d="M -25 -25 C -25 -60 -20 -95 -8 -115"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="15"
                  strokeLinecap="round"
                />
                {/* Legs pulled up, knees bent */}
                <path
                  d="M -20 -20 L 25 -20 L 35 -65 L 15 -75"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Head resting low on knees */}
                <circle
                  cx={5}
                  cy={-125}
                  r={18}
                  fill={SURREAL_PALETTE.charcoal}
                />
                {/* Arms wrapped around knees */}
                <path
                  d="M -10 -105 L 15 -80 L 35 -65"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Dropped Backpack on Floor beside Character */}
                <g transform="translate(65, 0)">
                  <rect
                    x={-18}
                    y={-38}
                    width={36}
                    height={38}
                    rx={6}
                    fill={SURREAL_PALETTE.charcoal}
                    stroke={SURREAL_PALETTE.ivoryLine}
                    strokeWidth="1.2"
                  />
                  <line x1={-10} y1={-25} x2={10} y2={-25} stroke={SURREAL_PALETTE.amberBright} strokeWidth="1.5" />
                  <path d="M -8 -38 Q 0 -48 8 -38" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="2.5" />
                </g>

                {/* Shoes Taken Off on Floor */}
                <ellipse cx={-12} cy={-4} rx={12} ry={5} fill={SURREAL_PALETTE.charcoal} />
                <ellipse cx={8} cy={-4} rx={12} ry={5} fill={SURREAL_PALETTE.charcoal} />
              </g>

              {/* Translucent Fading Memory of Daytime Laughter in Sky */}
              <g
                transform="translate(680, 560)"
                opacity={interpolate(frame, [20, 50, 260, 320], [0, 0.75, 0.75, 0], clamp)}
              >
                {/* Memory Aura */}
                <circle cx={0} cy={0} r={110} fill="url(#maskGlow)" opacity={0.3} />

                {/* Echo Silhouette Laughing in the Crowd */}
                <circle cx={0} cy={-60} r={22} fill={SURREAL_PALETTE.ivory} opacity={0.65} />
                <path d="M 0 -38 L 0 45" stroke={SURREAL_PALETTE.ivory} strokeWidth="12" strokeLinecap="round" opacity={0.6} />
                <path d="M -25 -25 L 0 -32 L 25 -25" stroke={SURREAL_PALETTE.ivory} strokeWidth="8" strokeLinecap="round" opacity={0.6} />

                {/* Floating Laughing Speech Bubbles */}
                <g transform="translate(55, -85)">
                  <rect x={-28} y={-14} width={56} height={28} rx={14} fill={SURREAL_PALETTE.charcoal} stroke={SURREAL_PALETTE.amberBright} strokeWidth="1.2" />
                  <text x={0} y={4} textAnchor="middle" fill={SURREAL_PALETTE.amberBright} fontSize="12" fontFamily={SURREAL_FONTS.sans} fontWeight="700">
                    HAHA!
                  </text>
                </g>

                <text
                  x={0}
                  y={85}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.amberText}
                  fontSize="13"
                  fontFamily={SURREAL_FONTS.serif}
                  fontStyle="italic"
                  letterSpacing="1"
                >
                  "tertawa lepas di luar..."
                </text>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 2: SCENE & MASK DETACHING (Smile Dissolves into Embers)       */}
          {/* ================================================================= */}
          {act2Opacity > 0.001 && (
            <g opacity={act2Opacity}>
              {/* Silhouette Sitting by Door in Deep Stillness */}
              <g transform={`translate(260, ${stageY})`}>
                <path
                  d="M -25 -25 C -25 -60 -20 -95 -8 -115"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="15"
                  strokeLinecap="round"
                />
                <path
                  d="M -20 -20 L 25 -20 L 35 -65 L 15 -75"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx={5} cy={-125} r={18} fill={SURREAL_PALETTE.charcoal} />
                <path d="M -10 -105 L 15 -80 L 35 -65" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

                {/* Glowing Smiling Mask Gently Detaching & Floating Away */}
                {maskOpacity > 0.001 && (
                  <g transform={`translate(8, ${-125 + maskFlyY})`} opacity={maskOpacity}>
                    <circle cx={0} cy={0} r={18} fill="none" stroke={SURREAL_PALETTE.amberBright} strokeWidth="1.8" strokeDasharray="4 4" />
                    {/* Smiling Curve on Mask */}
                    <path d="M -8 2 Q 0 10 8 2" fill="none" stroke={SURREAL_PALETTE.amberBright} strokeWidth="2.2" strokeLinecap="round" />
                    {/* Two Happy Eyes */}
                    <circle cx={-5} cy={-4} r={2} fill={SURREAL_PALETTE.amberBright} />
                    <circle cx={5} cy={-4} r={2} fill={SURREAL_PALETTE.amberBright} />
                  </g>
                )}

                {/* Battery Meter Above Chest (Draining to 0%) */}
                <g transform="translate(45, -165)">
                  <rect x={-50} y={-14} width={100} height={28} rx={6} fill={SURREAL_PALETTE.charcoal} stroke={SURREAL_PALETTE.ivoryLine} strokeWidth="1.8" />
                  <rect x={50} y={-6} width={6} height={12} rx={2} fill={SURREAL_PALETTE.ivoryLine} />
                  <rect x={-46} y={-10} width={batteryWidth} height={20} rx={4} fill="url(#batteryGradEp21)" />
                  <text x={0} y={32} textAnchor="middle" fill={SURREAL_PALETTE.amberText} fontSize="11" fontFamily={SURREAL_FONTS.sans} fontWeight="700" letterSpacing="1">
                    ENERGI EMOSI: 0%
                  </text>
                </g>
              </g>

              {/* Label: KESUNYIAN YANG MENYENTAK */}
              <g transform="translate(680, 520)">
                <rect x={-170} y={-24} width={340} height={48} rx={24} fill={SURREAL_PALETTE.charcoal} stroke={SURREAL_PALETTE.amberBright} strokeWidth="1.8" />
                <text x={0} y={7} textAnchor="middle" fill={SURREAL_PALETTE.ivory} fontSize="15" fontFamily={SURREAL_FONTS.sans} fontWeight="700" letterSpacing="3">
                  TOPENG SOSIAL TERLEPAS
                </text>
                <text x={0} y={55} textAnchor="middle" fill={SURREAL_PALETTE.amberText} fontSize="14" fontFamily={SURREAL_FONTS.serif} fontStyle="italic" letterSpacing="1">
                  senyum seharian hilang seketika tanpa sisa
                </text>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 3: SELF-DOUBT (Apakah tawa gue tadi palsu?)                    */}
          {/* ================================================================= */}
          {act3Opacity > 0.001 && (
            <g opacity={act3Opacity}>
              {/* Silhouette Still Sitting Quietly */}
              <g transform={`translate(260, ${stageY})`}>
                <path d="M -25 -25 C -25 -60 -20 -95 -8 -115" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="15" strokeLinecap="round" />
                <path d="M -20 -20 L 25 -20 L 35 -65 L 15 -75" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={5} cy={-125} r={18} fill={SURREAL_PALETTE.charcoal} />
                <path d="M -10 -105 L 15 -80 L 35 -65" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              {/* The Self-Accusing Thought Bubble (Frames 758 - 1030) */}
              <g transform="translate(560, 640)">
                <rect x={-200} y={-45} width={400} height={76} rx={22} fill={SURREAL_PALETTE.charcoal} stroke={SURREAL_PALETTE.amberBright} strokeWidth="1.8" />
                {/* Bubble tail pointing toward character */}
                <polygon points="-90,31 -75,31 -115,65" fill={SURREAL_PALETTE.charcoal} stroke={SURREAL_PALETTE.amberBright} strokeWidth="1.8" />
                <line x1={-92} y1={31} x2={-73} y2={31} stroke={SURREAL_PALETTE.charcoal} strokeWidth="3" />

                <text x={0} y={-6} textAnchor="middle" fill={SURREAL_PALETTE.ivory} fontSize="19" fontFamily={SURREAL_FONTS.sans} fontWeight="600">
                  "Apakah tawa gue tadi palsu?"
                </text>
                <text x={0} y={18} textAnchor="middle" fill={SURREAL_PALETTE.amberText} fontSize="13" fontFamily={SURREAL_FONTS.serif} fontStyle="italic">
                  apakah selama ini cuma pura-pura bahagia?
                </text>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 4: SCIENCE (Persona Exhaustion • Bukan Pura-Pura)              */}
          {/* ================================================================= */}
          {act4Opacity > 0.001 && (
            <g opacity={act4Opacity}>
              {/* Character Standing, Walking Slowly to the Bed */}
              <g transform={`translate(480, ${stageY})`}>
                <line x1={0} y1={-80} x2={-12} y2={0} stroke={SURREAL_PALETTE.charcoal} strokeWidth="11" strokeLinecap="round" />
                <line x1={0} y1={-80} x2={12} y2={0} stroke={SURREAL_PALETTE.charcoal} strokeWidth="11" strokeLinecap="round" />
                <line x1={0} y1={-80} x2={4} y2={-150} stroke={SURREAL_PALETTE.charcoal} strokeWidth="14" strokeLinecap="round" />
                <circle cx={12} cy={-172} r={18} fill={SURREAL_PALETTE.charcoal} />
                <path d="M 0 -135 L 20 -105 L 15 -75" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="7" strokeLinecap="round" />
              </g>

              {/* Persona Exhaustion Badge & Wireframe Armor Shattering */}
              <g transform="translate(540, 520)">
                <rect x={-200} y={-26} width={400} height={52} rx={26} fill={SURREAL_PALETTE.charcoal} stroke={SURREAL_PALETTE.amberBright} strokeWidth="2" />
                <text x={0} y={8} textAnchor="middle" fill={SURREAL_PALETTE.ivory} fontSize="16" fontFamily={SURREAL_FONTS.sans} fontWeight="700" letterSpacing="4">
                  PERSONA EXHAUSTION
                </text>
                <text x={0} y={55} textAnchor="middle" fill={SURREAL_PALETTE.amberText} fontSize="14" fontFamily={SURREAL_FONTS.serif} fontStyle="italic" letterSpacing="1">
                  tawamu tidak palsu, energimu yang habis
                </text>

                {/* Floating Stardust Shards (Dissolving Social Armor) */}
                {[
                  { x: -160, y: -80 },
                  { x: -90, y: -120 },
                  { x: 90, y: -110 },
                  { x: 170, y: -70 },
                  { x: -110, y: 110 },
                  { x: 110, y: 110 },
                ].map((shard, i) => (
                  <circle
                    key={`shard-${i}`}
                    cx={shard.x + Math.sin(frame * 0.08 + i) * 8}
                    cy={shard.y + Math.cos(frame * 0.08 + i) * 8}
                    r={3}
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={0.6 + 0.3 * Math.sin(frame * 0.15 + i)}
                  />
                ))}
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 5: SANCTUARY & THE EXHALE (Acoustic Breath Ripples)            */}
          {/* ================================================================= */}
          {act5Opacity > 0.001 && (
            <g opacity={act5Opacity}>
              {/* Silhouette Sitting on Edge of Bed, Upright, Shoulders Dropped */}
              <g transform={`translate(610, ${stageY})`}>
                {/* Legs hanging over bed edge */}
                <path d="M 0 -40 L 25 -40 L 28 0" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
                {/* Upright aligned peaceful spine */}
                <path d="M -15 -40 L -5 -130" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="14" strokeLinecap="round" />
                {/* Head relaxed */}
                <circle cx={-2} cy={-152} r={18} fill={SURREAL_PALETTE.charcoal} />
                {/* Hands resting peacefully on lap */}
                <path d="M -10 -120 L 10 -80 L 22 -45" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />

                {/* Chest Breathing Center */}
                <circle cx={-5} cy={-100} r={16} fill="url(#lampGlowEp21)" opacity={0.6} />
              </g>

              {/* Concentric Acoustic Breath Ripples Radiating from Chest */}
              <ellipse
                cx={605}
                cy={stageY - 100}
                rx={breathRing1 * 1.3}
                ry={breathRing1 * 0.9}
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth="2.2"
                opacity={breathAlpha1}
              />
              <ellipse
                cx={605}
                cy={stageY - 100}
                rx={Math.max(0, breathRing1 - 50) * 1.3}
                ry={Math.max(0, breathRing1 - 50) * 0.9}
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="1.6"
                opacity={breathAlpha1 * 0.7}
              />

              {/* Label: PANGGUNG SUDAH SELESAI */}
              <g transform="translate(540, 480)">
                <rect x={-180} y={-24} width={360} height={48} rx={24} fill={SURREAL_PALETTE.charcoal} stroke={SURREAL_PALETTE.ivory} strokeWidth="1.8" />
                <text x={0} y={7} textAnchor="middle" fill={SURREAL_PALETTE.ivory} fontSize="15" fontFamily={SURREAL_FONTS.sans} fontWeight="700" letterSpacing="4">
                  PANGGUNG SUDAH SELESAI
                </text>
                <text x={0} y={55} textAnchor="middle" fill={SURREAL_PALETTE.amberText} fontSize="14" fontFamily={SURREAL_FONTS.serif} fontStyle="italic" letterSpacing="1">
                  jiwamu sedang menghela napas panjang
                </text>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 6: REFRAME & PERMISSION TO REST (Lying Down in Cozy Bed)       */}
          {/* ================================================================= */}
          {act6Opacity > 0.001 && (
            <g opacity={act6Opacity}>
              {/* Silhouette Deep in Restful Sleep Under Blanket */}
              <g transform={`translate(610, ${stageY})`}>
                {/* Head resting on soft pillow */}
                <circle cx={120} cy={-60} r={18} fill={SURREAL_PALETTE.charcoal} />
                {/* Horizontal relaxed body under blanket */}
                <path
                  d="M -180 -48 Q -30 -58 100 -45 L 100 -40 L -180 -40 Z"
                  fill={SURREAL_PALETTE.groundTop}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="2"
                  opacity={0.96}
                />
                {/* Gentle blanket fold highlights */}
                <path d="M -160 -45 Q -20 -52 80 -44" fill="none" stroke={SURREAL_PALETTE.amberBright} strokeWidth="1.2" opacity={0.6} />

                {/* Peaceful breath halo above head */}
                <ellipse
                  cx={120}
                  cy={-85}
                  rx={15 + Math.sin(frame * 0.1) * 3}
                  ry={8 + Math.sin(frame * 0.1) * 1.5}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="1.2"
                  opacity={0.65}
                />
              </g>

              {/* Liberating Banner: DI SINI, KAMU TIDAK BERUTANG SENYUMAN */}
              <g transform="translate(540, 360)">
                <rect x={-240} y={-26} width={480} height={52} rx={26} fill={SURREAL_PALETTE.charcoal} stroke={SURREAL_PALETTE.amberBright} strokeWidth="2" />
                <text x={0} y={8} textAnchor="middle" fill={SURREAL_PALETTE.amberText} fontSize="16" fontFamily={SURREAL_FONTS.sans} fontWeight="700" letterSpacing="3">
                  TIDAK BERUTANG SENYUMAN
                </text>
              </g>

              {/* Descending Crescent Moon */}
              <g transform={`translate(540, ${crescentMoonY})`}>
                <circle cx={0} cy={0} r={85} fill="url(#lampGlowEp21)" opacity={0.5} />
                <path d="M -32 -52 A 62 62 0 0 0 38 45 A 72 72 0 0 1 -32 -52 Z" fill={SURREAL_PALETTE.ivory} opacity={0.95} />
                <path d="M 28 -20 Q 36 -20 36 -28 Q 36 -20 44 -20 Q 36 -20 36 -12 Q 36 -20 28 -20 Z" fill={SURREAL_PALETTE.amberBright} opacity={0.9} />

                <text x={0} y={105} textAnchor="middle" fill={SURREAL_PALETTE.ivory} fontSize="22" fontFamily={SURREAL_FONTS.sans} fontWeight="600" letterSpacing="5">
                  ISTIRAHAT DALAM HENING
                </text>
                <text x={0} y={135} textAnchor="middle" fill={SURREAL_PALETTE.amberText} fontSize="15" fontFamily={SURREAL_FONTS.serif} fontStyle="italic" letterSpacing="2" opacity={0.85}>
                  hari ini sudah cukup
                </text>
              </g>

              {/* Twinkling Night Stars */}
              {[
                { x: 180, y: 320, r: 2.2, phase: 0.3 },
                { x: 340, y: 240, r: 1.8, phase: 1.7 },
                { x: 740, y: 280, r: 2.5, phase: 2.8 },
                { x: 880, y: 390, r: 1.9, phase: 4.1 },
                { x: 160, y: 520, r: 1.7, phase: 3.2 },
                { x: 910, y: 560, r: 2.1, phase: 0.9 },
              ].map((s, idx) => (
                <circle
                  key={`star-ep21-${idx}`}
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
      {/* 4. OFFICIAL AOERVERSE MINIMAL LOCKUP (Act 7: 2870 - 3060)             */}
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
            frame={frame - 2870}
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
        from={AOERVERSE_021_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_021_CONFIG.audio.vo01.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse021/audio/vo-01-hook.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_021_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_021_CONFIG.audio.vo02.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse021/audio/vo-02-scene.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_021_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_021_CONFIG.audio.vo03.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse021/audio/vo-03-doubt.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_021_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_021_CONFIG.audio.vo04.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse021/audio/vo-04-science.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_021_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_021_CONFIG.audio.vo05.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse021/audio/vo-05-sanctuary.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_021_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_021_CONFIG.audio.vo06.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse021/audio/vo-06-reframe.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_021_CONFIG.audio.vo07.from}
        durationInFrames={AOERVERSE_021_CONFIG.audio.vo07.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse021/audio/vo-07-closing.wav")}
          volume={1.0}
        />
      </Sequence>

      {/* Gentle Piano BGM (Ducked) */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.14], clamp);
            const fadeOut = interpolate(f, [2960, 3060], [0.14, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* Harmonic Subtle SFX Cues */}
      {/* Door click as key locks in Act 1 */}
      <Sequence from={25} durationInFrames={30}>
        <Audio
          src={staticFile("assets/aoerverse004/audio/sfx-shutter-click.mp3")}
          volume={0.25}
        />
      </Sequence>

      {/* Pluck as persona mask detaches in Act 2 */}
      <Sequence from={450} durationInFrames={40}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")}
          volume={0.25}
        />
      </Sequence>

      {/* Silky transition as Persona Exhaustion badge appears */}
      <Sequence from={1065} durationInFrames={60}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")}
          volume={0.28}
        />
      </Sequence>

      {/* Soft resolve as breath waves expand in Act 5 */}
      <Sequence from={1560} durationInFrames={90}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")}
          volume={0.34}
        />
      </Sequence>

      {/* Warm chime as crescent moon appears in Act 6 */}
      <Sequence from={2060} durationInFrames={90}>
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
