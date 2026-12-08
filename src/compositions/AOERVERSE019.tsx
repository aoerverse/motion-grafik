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
 * AOERVERSE EP019 — "Kenapa Tugas yang Cuma Butuh 5 Menit Malah Kita Tunda Berhari-hari?"
 * Master Creative Standard: Story-First, Continuous 2D Motion Storytelling.
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 3020 frames (~100.67s @ 30 FPS)
 *
 * Visual Core:
 * - Minimalist Desk & Chair at stage line Y = 1040
 * - Tiny 5-minute task paper note on desk with calendar days flipping past
 * - Slumped self-criticism ("Kenapa sih aku malas banget?") & 3 micro-task cards
 * - Neurosains: Amygdala & Emotional Regulation (bukan masalah malas, tapi takut tidak nyaman)
 * - The Shadow Monster: Paper's shadow rises and morphs into a colossal intimidating titan of perfectionism
 * - The Reframe: "Izinkan dirimu memulai seburuk mungkin"
 * - The 2-Minute Touch: Pen touches paper, spark of light, giant monster instantly deflates/pops into stardust
 * - The Peaceful Exhale: Stretching in chair, warm lamp, crescent moon, and official AOERVERSE Vector Lockup
 */

export const AOERVERSE_019_CONFIG = {
  id: "AOERVERSE-019",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3020,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 272 }, // 20 - 292 (Hook)
    vo02: { from: 327, duration: 409 }, // 327 - 736 (Irony / Self-blame)
    vo03: { from: 771, duration: 333 }, // 771 - 1104 (Science: Emotional regulation)
    vo04: { from: 1139, duration: 531 }, // 1139 - 1670 (The Monster of Perfectionism)
    vo05: { from: 1705, duration: 387 }, // 1705 - 2092 (The Reframe: Lower the bar)
    vo06: { from: 2127, duration: 332 }, // 2127 - 2459 (The 2-Minute Touch & Deflation)
    vo07: { from: 2494, duration: 334 }, // 2494 - 2828 (Permission to breathe / One small step)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Beat 1: Hook (20 - 292)
  {
    start: 20,
    end: 150,
    parts: [
      { text: "Pernah nggak, kamu punya satu " },
      { text: "tugas sepele", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 155,
    end: 292,
    parts: [
      { text: "...yang sebenarnya " },
      { text: "cuma butuh lima menit", accent: true },
      { text: ", tapi anehnya kamu tunda berhari-hari?" },
    ],
  },

  // Beat 2: Irony & Self-Blame (327 - 736)
  {
    start: 327,
    end: 520,
    parts: [
      { text: "Membalas pesan penting, merapikan meja, atau klik " },
      { text: "tombol bayar tagihan", accent: true },
      { text: "." },
    ],
  },
  {
    start: 525,
    end: 736,
    parts: [
      { text: "Setiap kali terlintas, dadamu berat dan kamu menghakimi diri: " },
      { text: "'Kenapa malas banget?'", accent: true },
    ],
  },

  // Beat 3: Science / Emotional Regulation (771 - 1104)
  {
    start: 771,
    end: 925,
    parts: [
      { text: "Tapi secara sains, kamu sama sekali " },
      { text: "bukan pemalas", accent: true },
      { text: "." },
    ],
  },
  {
    start: 930,
    end: 1104,
    parts: [
      { text: "Prokrastinasi bukanlah masalah waktu, melainkan " },
      { text: "masalah regulasi emosi", accent: true },
      { text: "." },
    ],
  },

  // Beat 4: The Monster of Perfectionism (1139 - 1670)
  {
    start: 1139,
    end: 1380,
    parts: [
      { text: "Otakmu tidak takut pada tindakannya, tapi takut pada " },
      { text: "emosi tidak nyaman", accent: true },
      { text: ": takut salah, takut dihakimi." },
    ],
  },
  {
    start: 1385,
    end: 1670,
    parts: [
      { text: "Di alam bawah sadar, secarik kertas kecil itu bermutasi menjadi " },
      { text: "monster raksasa", accent: true },
      { text: " yang menakutkan." },
    ],
  },

  // Beat 5: The Reframe / Lower The Bar (1705 - 2092)
  {
    start: 1705,
    end: 1885,
    parts: [
      { text: "Kuncinya bukan memaksa disiplin keras, melainkan " },
      { text: "menurunkan ekspektasimu", accent: true },
      { text: " serendah mungkin." },
    ],
  },
  {
    start: 1890,
    end: 2092,
    parts: [
      { text: "Izinkan dirimu " },
      { text: "memulai seburuk mungkin", accent: true },
      { text: ". Nggak harus sempurna, yang penting ada wujudnya." },
    ],
  },

  // Beat 6: The 2-Minute Touch & Deflation (2127 - 2459)
  {
    start: 2127,
    end: 2290,
    parts: [
      { text: "Begitu jemarimu mulai bergerak menyentuh pekerjaan itu selama " },
      { text: "dua menit saja", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 2295,
    end: 2459,
    parts: [
      { text: "...monster di kepalamu langsung menyadari bahwa " },
      { text: "ketakutan itu tidak pernah nyata", accent: true },
      { text: "." },
    ],
  },

  // Beat 7: Closing / Permission to Rest (2494 - 2828)
  {
    start: 2494,
    end: 2650,
    parts: [
      { text: "Tarik napas pelan-pelan. Hari ini, kamu " },
      { text: "nggak perlu menyelesaikan segalanya", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2655,
    end: 2828,
    parts: [
      { text: "Cukup ambil " },
      { text: "satu langkah paling kecil", accent: true },
      { text: ", dan biarkan sisanya mengalir dengan tenang." },
    ],
  },
];

export interface AOERVERSE019Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE019: React.FC<AOERVERSE019Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const stageY = AOERVERSE_019_CONFIG.stageY;

  const clamp = {
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
  };

  // =========================================================================
  // 1. GLOBAL LIGHTING & NIGHT GRADIENTS
  // =========================================================================
  const nightAmount = interpolate(
    frame,
    [0, 290, 770, 1139, 1670, 2127, 2600],
    [0.25, 0.4, 0.5, 0.75, 0.5, 0.35, 0.95],
    clamp
  );

  // =========================================================================
  // 2. TIMELINE & ACT VISIBILITY PHASES
  // =========================================================================
  // Act 1: Hook (The Desk + 5-Min Note + Calendar Days Passing) [0 - 325]
  const act1Opacity = interpolate(frame, [0, 20, 295, 325], [0, 1, 1, 0], clamp);

  // Act 2: Irony & Self-Blame (Slumped in chair + 3 Micro Task Cards) [325 - 765]
  const act2Opacity = interpolate(
    frame,
    [325, 350, 740, 765],
    [0, 1, 1, 0],
    clamp
  );

  // Act 3: Science (Amygdala Emotional Alarm Brain Wireframe) [765 - 1130]
  const act3Opacity = interpolate(
    frame,
    [765, 795, 1105, 1135],
    [0, 1, 1, 0],
    clamp
  );

  // Act 4: The Colossal Shadow Monster (1135 - 1700)
  const act4Opacity = interpolate(
    frame,
    [1135, 1170, 1670, 1700],
    [0, 1, 1, 0],
    clamp
  );

  // Act 5: The Reframe / Lower The Bar (1700 - 2120)
  const act5Opacity = interpolate(
    frame,
    [1700, 1735, 2095, 2125],
    [0, 1, 1, 0],
    clamp
  );

  // Act 6: The 2-Minute Touch & Monster Deflation (2120 - 2490)
  const act6Opacity = interpolate(
    frame,
    [2120, 2150, 2460, 2490],
    [0, 1, 1, 0],
    clamp
  );

  // Act 7: Permission to Rest (2490 - 2835)
  const act7Opacity = interpolate(
    frame,
    [2490, 2520, 2815, 2835],
    [0, 1, 1, 0],
    clamp
  );

  // Act 8: Official Vector Outro Lockup (2830 - 3020)
  const outroOpacity = interpolate(
    frame,
    [2830, 2865, 2990, 3020],
    [0, 1, 1, 0],
    clamp
  );

  // Desk & Stage visibility (present throughout acts 1 - 7, fades for outro)
  const deskStageOpacity = interpolate(
    frame,
    [0, 20, 2820, 2845],
    [0, 1, 1, 0],
    clamp
  );

  // Ambient Desk Lamp Glow Breathing
  const lampGlow = 0.75 + 0.15 * Math.sin(frame * 0.08);

  // Floating Calendar Flip Offset for Act 1
  const calendarScrollY = (frame * 1.5) % 360;

  // Monster Looming Breath & Tendrils in Act 4
  const monsterBreath = Math.sin(frame * 0.09) * 12;
  const monsterEyeGlow = 0.8 + 0.2 * Math.sin(frame * 0.2);

  // Monster Deflation Pop in Act 6 (frame 2127 to 2260)
  const monsterDeflateScale = interpolate(
    frame,
    [2127, 2175, 2220],
    [1.0, 0.4, 0.0],
    {
      easing: Easing.bezier(0.36, 0, 0.66, -0.56),
      ...clamp,
    }
  );
  const monsterDeflateOpacity = interpolate(
    frame,
    [2127, 2210, 2225],
    [1, 0.8, 0],
    clamp
  );
  // Stardust burst expanding upon monster pop
  const popStardustRadius = interpolate(frame, [2210, 2300], [0, 180], clamp);
  const popStardustAlpha = interpolate(frame, [2210, 2230, 2300], [0, 0.8, 0], clamp);

  // Concentric Breath Ripples in Act 7
  const breathProgress = (frame - 2494) % 110;
  const breathRing = interpolate(breathProgress, [0, 110], [20, 360], clamp);
  const breathAlpha =
    interpolate(breathProgress, [0, 30, 110], [0, 0.55, 0], clamp) *
    act7Opacity;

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
            <radialGradient id="deskLampGlow" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.amberBright}
                stopOpacity="0.75"
              />
              <stop
                offset="45%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0.25"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0"
              />
            </radialGradient>

            {/* Glowing Paper Note Aura */}
            <radialGradient id="paperGlow" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.amberBright}
                stopOpacity="0.8"
              />
              <stop
                offset="60%"
                stopColor={SURREAL_PALETTE.ivory}
                stopOpacity="0.2"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.ivory}
                stopOpacity="0"
              />
            </radialGradient>

            {/* Shadow Titan Core Gradient */}
            <radialGradient id="shadowMonsterCore" cx="50%" cy="40%" r="60%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.charcoalSoft}
                stopOpacity="0.95"
              />
              <stop
                offset="60%"
                stopColor={SURREAL_PALETTE.charcoal}
                stopOpacity="0.9"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.charcoal}
                stopOpacity="0"
              />
            </radialGradient>

            {/* Amygdala Alarm Core */}
            <radialGradient id="amygdalaAlarmGlow" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.amberBright}
                stopOpacity="0.95"
              />
              <stop
                offset="40%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0.45"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0"
              />
            </radialGradient>

            {/* Floating Card Glass Background */}
            <linearGradient id="cardGlass" x1="0%" y1="0%" x2="0%" y2="100%">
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

            {/* Golden Spark Touch Gradient */}
            <radialGradient id="goldenSpark" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={SURREAL_PALETTE.ivory}
                stopOpacity="1"
              />
              <stop
                offset="30%"
                stopColor={SURREAL_PALETTE.amberBright}
                stopOpacity="0.85"
              />
              <stop
                offset="100%"
                stopColor={SURREAL_PALETTE.amber}
                stopOpacity="0"
              />
            </radialGradient>
          </defs>

          {/* ================================================================= */}
          {/* THE DESK ENVIRONMENT (Stage Horizon, Desk, Chair, Lamp, Note)     */}
          {/* ================================================================= */}
          {deskStageOpacity > 0.001 && (
            <g opacity={deskStageOpacity}>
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

              {/* Minimalist Desk Structure (Anchored at X=540, Y=1040) */}
              <g transform={`translate(540, ${stageY})`}>
                {/* Desk Legs */}
                <line
                  x1={-180}
                  y1={-110}
                  x2={-195}
                  y2={0}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <line
                  x1={180}
                  y1={-110}
                  x2={195}
                  y2={0}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                {/* Crossbar */}
                <line
                  x1={-170}
                  y1={-40}
                  x2={170}
                  y2={-40}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Desk Tabletop Surface */}
                <rect
                  x={-210}
                  y={-124}
                  width={420}
                  height={14}
                  rx={4}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <line
                  x1={-205}
                  y1={-124}
                  x2={205}
                  y2={-124}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="2.2"
                  opacity={0.7}
                />

                {/* Desk Lamp on Right End */}
                <g transform="translate(145, -124)">
                  <line
                    x1={0}
                    y1={0}
                    x2={-10}
                    y2={-45}
                    stroke={SURREAL_PALETTE.charcoal}
                    strokeWidth="3.5"
                  />
                  <line
                    x1={-10}
                    y1={-45}
                    x2={-25}
                    y2={-55}
                    stroke={SURREAL_PALETTE.charcoal}
                    strokeWidth="3"
                  />
                  {/* Lamp Shade */}
                  <path
                    d="M -38 -64 L -14 -64 L -20 -44 L -32 -44 Z"
                    fill={SURREAL_PALETTE.ivory}
                  />
                  {/* Lamp Glow */}
                  <circle
                    cx={-26}
                    cy={-48}
                    r={68 * lampGlow}
                    fill="url(#deskLampGlow)"
                  />
                  <circle
                    cx={-26}
                    cy={-48}
                    r={3.5}
                    fill={SURREAL_PALETTE.amberBright}
                  />
                </g>

                {/* The Innocent Tiny 5-Minute Paper Note on Table */}
                <g transform="translate(-15, -126)">
                  {/* Note Glow */}
                  <circle
                    cx={0}
                    cy={-14}
                    r={26}
                    fill="url(#paperGlow)"
                    opacity={0.65}
                  />
                  {/* Paper Sheet */}
                  <rect
                    x={-18}
                    y={-24}
                    width={36}
                    height={24}
                    rx={2.5}
                    fill={SURREAL_PALETTE.ivory}
                    stroke={SURREAL_PALETTE.charcoalSoft}
                    strokeWidth="1.2"
                  />
                  {/* 3 tiny handwritten lines */}
                  <line
                    x1={-12}
                    y1={-18}
                    x2={10}
                    y2={-18}
                    stroke={SURREAL_PALETTE.charcoal}
                    strokeWidth="1.2"
                  />
                  <line
                    x1={-12}
                    y1={-13}
                    x2={6}
                    y2={-13}
                    stroke={SURREAL_PALETTE.amber}
                    strokeWidth="1.2"
                  />
                  <line
                    x1={-12}
                    y1={-8}
                    x2={8}
                    y2={-8}
                    stroke={SURREAL_PALETTE.charcoal}
                    strokeWidth="1.2"
                  />

                  {/* "5m" Micro Badge */}
                  <rect
                    x={-14}
                    y={-38}
                    width={28}
                    height={12}
                    rx={6}
                    fill={SURREAL_PALETTE.charcoal}
                    stroke={SURREAL_PALETTE.amberBright}
                    strokeWidth="1"
                  />
                  <text
                    x={0}
                    y={-29}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.amberBright}
                    fontSize="9"
                    fontFamily={SURREAL_FONTS.sans}
                    fontWeight="700"
                  >
                    5 MIN
                  </text>
                </g>

                {/* Pencil on Desk */}
                <g transform="translate(42, -125) rotate(-15)">
                  <rect
                    x={-2}
                    y={-20}
                    width={4}
                    height={20}
                    fill={SURREAL_PALETTE.amber}
                  />
                  <polygon
                    points="-2,-20 2,-20 0,-26"
                    fill={SURREAL_PALETTE.charcoal}
                  />
                </g>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 1: HOOK (Silhouette Looking at Note + Flipping Calendar Days) */}
          {/* ================================================================= */}
          {act1Opacity > 0.001 && (
            <g opacity={act1Opacity}>
              {/* Silhouette Sitting at Desk Looking Down at Note */}
              <g transform={`translate(470, ${stageY})`}>
                {/* Chair */}
                <line
                  x1={-35}
                  y1={-150}
                  x2={-35}
                  y2={0}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <rect
                  x={-42}
                  y={-90}
                  width={42}
                  height={8}
                  rx={2}
                  fill={SURREAL_PALETTE.charcoal}
                />

                {/* Body & Legs sitting */}
                <path
                  d="M -30 -85 L 0 -85 L 0 0"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Torso leaning forward toward desk */}
                <path
                  d="M -25 -85 C -20 -120 -5 -145 25 -155"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="15"
                  strokeLinecap="round"
                />
                {/* Head tilted down looking at the tiny paper */}
                <circle
                  cx={42}
                  cy={-172}
                  r={18}
                  fill={SURREAL_PALETTE.charcoal}
                />
                {/* Arm resting on desk */}
                <path
                  d="M 10 -140 L 40 -125 L 52 -125"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Floating Calendar Cards Flipping Past (Senin, Rabu, Jumat, Minggu Depan) */}
              <g transform="translate(800, 580)">
                {["SENIN", "SELASA", "KAMIS", "SABTU", "MINGGU DEPAN"].map(
                  (day, idx) => {
                    const cardY = ((idx * 85 - calendarScrollY + 450) % 450) - 180;
                    const cardAlpha = Math.max(
                      0,
                      1 - Math.abs(cardY) / 160
                    );

                    return (
                      <g
                        key={`cal-${idx}`}
                        transform={`translate(0, ${cardY})`}
                        opacity={cardAlpha * 0.85}
                      >
                        <rect
                          x={-85}
                          y={-28}
                          width={170}
                          height={56}
                          rx={12}
                          fill="url(#cardGlass)"
                          stroke={
                            idx === 4
                              ? SURREAL_PALETTE.amberBright
                              : SURREAL_PALETTE.ivoryLine
                          }
                          strokeWidth="1.5"
                        />
                        <text
                          x={0}
                          y={6}
                          textAnchor="middle"
                          fill={
                            idx === 4
                              ? SURREAL_PALETTE.amberBright
                              : SURREAL_PALETTE.ivory
                          }
                          fontSize="15"
                          fontFamily={SURREAL_FONTS.sans}
                          fontWeight="700"
                          letterSpacing="2"
                        >
                          {day}
                        </text>
                      </g>
                    );
                  }
                )}
                <text
                  x={0}
                  y={170}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.amberText}
                  fontSize="13"
                  fontFamily={SURREAL_FONTS.serif}
                  fontStyle="italic"
                  letterSpacing="1"
                >
                  "nanti aja deh..."
                </text>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 2: IRONY & SELF-BLAME (Slumped Posture + 3 Micro Task Cards)   */}
          {/* ================================================================= */}
          {act2Opacity > 0.001 && (
            <g opacity={act2Opacity}>
              {/* Silhouette Slumped in Chair Clutching Forehead */}
              <g transform={`translate(470, ${stageY})`}>
                <line
                  x1={-35}
                  y1={-150}
                  x2={-35}
                  y2={0}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <rect
                  x={-42}
                  y={-90}
                  width={42}
                  height={8}
                  rx={2}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <path
                  d="M -30 -85 L 0 -85 L 0 0"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Slumped spine */}
                <path
                  d="M -25 -85 C -40 -120 -30 -140 -5 -150"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="15"
                  strokeLinecap="round"
                />
                {/* Head hanging low */}
                <circle
                  cx={-2}
                  cy={-165}
                  r={18}
                  fill={SURREAL_PALETTE.charcoal}
                />
                {/* Arm holding forehead */}
                <path
                  d="M -15 -135 L -8 -155 L -3 -168"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Speech Bubble: "Kenapa sih aku malas banget?" (Frames 525 - 736) */}
              <g
                transform="translate(360, 720)"
                opacity={interpolate(
                  frame,
                  [480, 520, 720, 750],
                  [0, 1, 1, 0],
                  clamp
                )}
              >
                <rect
                  x={-170}
                  y={-45}
                  width={340}
                  height={68}
                  rx={20}
                  fill={SURREAL_PALETTE.charcoal}
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="1.8"
                />
                <polygon
                  points="20,23 35,23 50,60"
                  fill={SURREAL_PALETTE.charcoal}
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="1.8"
                />
                <line
                  x1={18}
                  y1={23}
                  x2={37}
                  y2={23}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="3"
                />
                <text
                  x={0}
                  y={-4}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.ivory}
                  fontSize="20"
                  fontFamily={SURREAL_FONTS.sans}
                  fontWeight="600"
                >
                  "Kenapa sih aku malas banget?"
                </text>
                <text
                  x={0}
                  y={16}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.amberText}
                  fontSize="12"
                  fontFamily={SURREAL_FONTS.serif}
                  fontStyle="italic"
                >
                  the inner self-judgment
                </text>
              </g>

              {/* 3 Floating Micro Task Cards (Balas Pesan, Rapikan Meja, Bayar Tagihan) */}
              {[
                {
                  label: "Balas 1 Email Penting",
                  sub: "butuh 2 menit",
                  x: 230,
                  y: 520,
                  icon: "✉",
                },
                {
                  label: "Rapikan Meja Kerja",
                  sub: "butuh 3 menit",
                  x: 540,
                  y: 430,
                  icon: "⌂",
                },
                {
                  label: "Klik Bayar Tagihan",
                  sub: "butuh 1 menit",
                  x: 840,
                  y: 510,
                  icon: "💳",
                },
              ].map((card, idx) => (
                <g
                  key={`micro-t-${idx}`}
                  transform={`translate(${card.x}, ${card.y + Math.sin(frame * 0.08 + idx) * 7})`}
                >
                  <rect
                    x={-125}
                    y={-45}
                    width={250}
                    height={90}
                    rx={14}
                    fill="url(#cardGlass)"
                    stroke={SURREAL_PALETTE.amberBright}
                    strokeWidth="1.5"
                  />
                  <text
                    x={-95}
                    y={12}
                    fill={SURREAL_PALETTE.amberBright}
                    fontSize="28"
                  >
                    {card.icon}
                  </text>
                  <text
                    x={-55}
                    y={-5}
                    fill={SURREAL_PALETTE.ivory}
                    fontSize="15"
                    fontFamily={SURREAL_FONTS.sans}
                    fontWeight="700"
                  >
                    {card.label}
                  </text>
                  <text
                    x={-55}
                    y={18}
                    fill={SURREAL_PALETTE.amberText}
                    fontSize="12"
                    fontFamily={SURREAL_FONTS.serif}
                    fontStyle="italic"
                  >
                    {card.sub}
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 3: SCIENCE (Emotional Regulation & Amygdala Radar)             */}
          {/* ================================================================= */}
          {act3Opacity > 0.001 && (
            <g opacity={act3Opacity}>
              {/* Brain Cross-Section with Pulsing Emotional Core */}
              <g transform="translate(540, 560)">
                {/* Brain Silhouette Wireframe */}
                <path
                  d="M -90 30 C -120 -20 -105 -85 -55 -115 C -15 -140 55 -130 95 -95 C 130 -60 125 15 85 55 C 55 80 -10 85 -45 68 Z"
                  fill="none"
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth="2.5"
                  strokeDasharray="6 8"
                  opacity={0.8}
                />

                {/* Amygdala Alarm Core (Emotional Threat Detector) */}
                <circle
                  cx={15}
                  cy={-25}
                  r={85}
                  fill="url(#amygdalaAlarmGlow)"
                  opacity={0.8 + 0.2 * Math.sin(frame * 0.25)}
                />
                <circle
                  cx={15}
                  cy={-25}
                  r={18}
                  fill={SURREAL_PALETTE.amberBright}
                />
                <circle
                  cx={15}
                  cy={-25}
                  r={7}
                  fill={SURREAL_PALETTE.ivory}
                />

                {/* Radar Waves radiating out from Amygdala */}
                {[0, 1, 2].map((i) => {
                  const rPhase = ((frame * 1.8 + i * 40) % 120);
                  const rAlpha = Math.max(0, 1 - rPhase / 120);
                  return (
                    <circle
                      key={`radar-${i}`}
                      cx={15}
                      cy={-25}
                      r={rPhase}
                      fill="none"
                      stroke={SURREAL_PALETTE.amberBright}
                      strokeWidth="1.8"
                      opacity={rAlpha * 0.7}
                    />
                  );
                })}

                {/* Labels */}
                <g transform="translate(0, 125)">
                  <rect
                    x={-190}
                    y={-22}
                    width={380}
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
                    REGULASI EMOSI • BUKAN MALAS
                  </text>
                </g>
                <text
                  x={0}
                  y={185}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.amberText}
                  fontSize="14"
                  fontFamily={SURREAL_FONTS.serif}
                  fontStyle="italic"
                  letterSpacing="1"
                >
                  otak memandang tugas sebagai ancaman rasa tidak nyaman
                </text>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 4: THE COLOSSAL SHADOW MONSTER OF PERFECTIONISM               */}
          {/* ================================================================= */}
          {act4Opacity > 0.001 && (
            <g opacity={act4Opacity}>
              {/* Silhouette Small in Chair Looking Up in Awe */}
              <g transform={`translate(470, ${stageY})`}>
                <line
                  x1={-35}
                  y1={-150}
                  x2={-35}
                  y2={0}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="4"
                />
                <rect
                  x={-42}
                  y={-90}
                  width={42}
                  height={8}
                  rx={2}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <path
                  d="M -30 -85 L 0 -85 L 0 0"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="13"
                />
                {/* Leaning back looking up */}
                <path
                  d="M -25 -85 C -45 -115 -40 -140 -20 -155"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="15"
                />
                {/* Head tilted high up */}
                <circle
                  cx={-10}
                  cy={-175}
                  r={18}
                  fill={SURREAL_PALETTE.charcoal}
                />
              </g>

              {/* Shadow rising from desk note into the sky */}
              <path
                d={`M 525 ${stageY - 124} Q 460 850 540 ${620 + monsterBreath}`}
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="12"
                opacity={0.65}
              />

              {/* The Colossal Shadow Titan / Monster */}
              <g
                transform={`translate(540, ${580 + monsterBreath})`}
              >
                {/* Giant Misty Monster Body */}
                <path
                  d="M -160 140 C -240 60 -210 -110 -120 -170 C -40 -220 40 -220 120 -170 C 210 -110 240 60 160 140 C 90 200 -90 200 -160 140 Z"
                  fill="url(#shadowMonsterCore)"
                  stroke={SURREAL_PALETTE.charcoalSoft}
                  strokeWidth="4"
                />

                {/* Intimidating Spiky Crown / Horns */}
                <polygon
                  points="-110,-165 -135,-230 -80,-185"
                  fill={SURREAL_PALETTE.charcoal}
                />
                <polygon
                  points="110,-165 135,-230 80,-185"
                  fill={SURREAL_PALETTE.charcoal}
                />
                <polygon
                  points="-30,-195 0,-255 30,-195"
                  fill={SURREAL_PALETTE.charcoal}
                />

                {/* Glowing Piercing Amber Eyes */}
                <ellipse
                  cx={-55}
                  cy={-95}
                  rx={20}
                  ry={9}
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={monsterEyeGlow}
                />
                <ellipse
                  cx={55}
                  cy={-95}
                  rx={20}
                  ry={9}
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={monsterEyeGlow}
                />
                <circle cx={-55} cy={-95} r={5} fill={SURREAL_PALETTE.ivory} />
                <circle cx={55} cy={-95} r={5} fill={SURREAL_PALETTE.ivory} />

                {/* Monster Name & Floating Fear Badges */}
                <text
                  x={0}
                  y={-280}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.amberText}
                  fontSize="22"
                  fontFamily={SURREAL_FONTS.sans}
                  fontWeight="800"
                  letterSpacing="6"
                >
                  THE MONSTER OF PERFECTIONISM
                </text>

                {/* 3 Fear Badges orbiting shoulders */}
                {[
                  { text: "TAKUT GAGAL", x: -210, y: -40 },
                  { text: "HARUS SEMPURNA", x: 0, y: 190 },
                  { text: "TAKUT DIHAKIMI", x: 210, y: -40 },
                ].map((b, i) => (
                  <g key={`fb-${i}`} transform={`translate(${b.x}, ${b.y})`}>
                    <rect
                      x={-85}
                      y={-18}
                      width={170}
                      height={36}
                      rx={18}
                      fill={SURREAL_PALETTE.charcoal}
                      stroke={SURREAL_PALETTE.amberBright}
                      strokeWidth="1.5"
                    />
                    <text
                      x={0}
                      y={5}
                      textAnchor="middle"
                      fill={SURREAL_PALETTE.ivory}
                      fontSize="12"
                      fontFamily={SURREAL_FONTS.sans}
                      fontWeight="700"
                      letterSpacing="2"
                    >
                      {b.text}
                    </text>
                  </g>
                ))}
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 5: THE REFRAME (Lower The Bar & Warm Dawn Light)              */}
          {/* ================================================================= */}
          {act5Opacity > 0.001 && (
            <g opacity={act5Opacity}>
              {/* Silhouette Sitting Upright Calmly, Ready to Grab Pencil */}
              <g transform={`translate(470, ${stageY})`}>
                <line
                  x1={-35}
                  y1={-150}
                  x2={-35}
                  y2={0}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="4"
                />
                <rect
                  x={-42}
                  y={-90}
                  width={42}
                  height={8}
                  rx={2}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <path
                  d="M -30 -85 L 0 -85 L 0 0"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="13"
                />
                {/* Straight calm spine */}
                <path
                  d="M -25 -85 L 0 -150"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="15"
                />
                <circle
                  cx={5}
                  cy={-170}
                  r={18}
                  fill={SURREAL_PALETTE.charcoal}
                />
                {/* Hand reaching out toward pencil on desk */}
                <path
                  d="M 0 -130 L 35 -115 L 75 -125"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Liberating Banner: "IZINKAN MEMULAI SEBURUK MUNGKIN" */}
              <g transform="translate(540, 520)">
                <rect
                  x={-240}
                  y={-32}
                  width={480}
                  height={64}
                  rx={32}
                  fill={SURREAL_PALETTE.charcoal}
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="2.4"
                />
                <text
                  x={0}
                  y={8}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.amberText}
                  fontSize="20"
                  fontFamily={SURREAL_FONTS.sans}
                  fontWeight="800"
                  letterSpacing="3"
                >
                  MULAI SEBURUK MUNGKIN
                </text>
                <text
                  x={0}
                  y={65}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.ivory}
                  fontSize="15"
                  fontFamily={SURREAL_FONTS.serif}
                  fontStyle="italic"
                  letterSpacing="1"
                >
                  nggak harus sempurna, yang penting ada wujudnya
                </text>
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 6: THE 2-MINUTE TOUCH & MONSTER DEFLATION                     */}
          {/* ================================================================= */}
          {act6Opacity > 0.001 && (
            <g opacity={act6Opacity}>
              {/* Silhouette Holding Pen Touching Note */}
              <g transform={`translate(470, ${stageY})`}>
                <line
                  x1={-35}
                  y1={-150}
                  x2={-35}
                  y2={0}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="4"
                />
                <rect
                  x={-42}
                  y={-90}
                  width={42}
                  height={8}
                  rx={2}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <path
                  d="M -30 -85 L 0 -85 L 0 0"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="13"
                />
                <path
                  d="M -25 -85 L 5 -150"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="15"
                />
                <circle
                  cx={12}
                  cy={-170}
                  r={18}
                  fill={SURREAL_PALETTE.charcoal}
                />
                {/* Hand writing on desk note */}
                <path
                  d="M 5 -130 L 40 -115 L 55 -126"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Spark of Golden Light on Paper Tip */}
              <g transform={`translate(525, ${stageY - 128})`}>
                <circle cx={0} cy={0} r={28} fill="url(#goldenSpark)" />
                {/* Drawn Golden Checkmark */}
                <path
                  d="M -12 -2 L -3 8 L 14 -10"
                  fill="none"
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* The Monster Rapidly Deflating & Popping */}
              {monsterDeflateOpacity > 0.001 && (
                <g
                  transform={`translate(540, 560) scale(${monsterDeflateScale})`}
                  opacity={monsterDeflateOpacity}
                >
                  <path
                    d="M -160 140 C -240 60 -210 -110 -120 -170 C -40 -220 40 -220 120 -170 C 210 -110 240 60 160 140 C 90 200 -90 200 -160 140 Z"
                    fill="url(#shadowMonsterCore)"
                    stroke={SURREAL_PALETTE.amberBright}
                    strokeWidth="4"
                  />
                  <ellipse
                    cx={-55}
                    cy={-95}
                    rx={20}
                    ry={9}
                    fill={SURREAL_PALETTE.amberBright}
                  />
                  <ellipse
                    cx={55}
                    cy={-95}
                    rx={20}
                    ry={9}
                    fill={SURREAL_PALETTE.amberBright}
                  />
                </g>
              )}

              {/* Pop Stardust Burst Effect */}
              {popStardustAlpha > 0.001 && (
                <g transform="translate(540, 560)" opacity={popStardustAlpha}>
                  <circle
                    cx={0}
                    cy={0}
                    r={popStardustRadius}
                    fill="none"
                    stroke={SURREAL_PALETTE.amberBright}
                    strokeWidth="2.5"
                  />
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                    const ang = (i * Math.PI) / 4;
                    const sx = Math.cos(ang) * popStardustRadius;
                    const sy = Math.sin(ang) * popStardustRadius;
                    return (
                      <circle
                        key={`spk-${i}`}
                        cx={sx}
                        cy={sy}
                        r={3.5}
                        fill={SURREAL_PALETTE.ivory}
                      />
                    );
                  })}
                </g>
              )}

              {/* Resolution Label */}
              <text
                x={540}
                y={460}
                textAnchor="middle"
                fill={SURREAL_PALETTE.ivory}
                fontSize="24"
                fontFamily={SURREAL_FONTS.sans}
                fontWeight="700"
                letterSpacing="4"
              >
                KETAKUTAN ITU TIDAK PERNAH NYATA
              </text>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 7: PERMISSION TO REST (Stretching in Chair + Crescent Moon)    */}
          {/* ================================================================= */}
          {act7Opacity > 0.001 && (
            <g opacity={act7Opacity}>
              {/* Silhouette Leaning Back Resting / Stretching Satisfied */}
              <g transform={`translate(470, ${stageY})`}>
                <line
                  x1={-35}
                  y1={-150}
                  x2={-35}
                  y2={0}
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="4"
                />
                <rect
                  x={-42}
                  y={-90}
                  width={42}
                  height={8}
                  rx={2}
                  fill={SURREAL_PALETTE.charcoal}
                />
                <path
                  d="M -30 -85 L 0 -85 L 0 0"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="13"
                />
                {/* Reclining peaceful spine */}
                <path
                  d="M -25 -85 C -45 -110 -35 -145 -15 -160"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="15"
                />
                <circle
                  cx={-5}
                  cy={-175}
                  r={18}
                  fill={SURREAL_PALETTE.charcoal}
                />
                {/* Arms relaxed behind head or on lap */}
                <path
                  d="M -25 -145 L -45 -160 L -18 -168"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Concentric Calming Breath Wave Radiating Across Room */}
              <ellipse
                cx={465}
                cy={stageY - 140}
                rx={breathRing * 1.3}
                ry={breathRing * 0.9}
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="2"
                opacity={breathAlpha}
              />
              <ellipse
                cx={465}
                cy={stageY - 140}
                rx={Math.max(0, breathRing - 50) * 1.3}
                ry={Math.max(0, breathRing - 50) * 0.9}
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth="1.5"
                opacity={breathAlpha * 0.7}
              />

              {/* Serene Crescent Moon Floating in Night Sky */}
              <g transform="translate(540, 480)">
                <circle
                  cx={0}
                  cy={0}
                  r={85}
                  fill="url(#paperGlow)"
                  opacity={0.5}
                />
                <path
                  d="M -32 -52 A 62 62 0 0 0 38 45 A 72 72 0 0 1 -32 -52 Z"
                  fill={SURREAL_PALETTE.ivory}
                  opacity={0.95}
                />
                <path
                  d="M 28 -20 Q 36 -20 36 -28 Q 36 -20 44 -20 Q 36 -20 36 -12 Q 36 -20 28 -20 Z"
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={0.9}
                />

                <text
                  x={0}
                  y={100}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.ivory}
                  fontSize="22"
                  fontFamily={SURREAL_FONTS.sans}
                  fontWeight="600"
                  letterSpacing="5"
                >
                  SATU LANGKAH SUDAH CUKUP
                </text>
                <text
                  x={0}
                  y={130}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.amberText}
                  fontSize="15"
                  fontFamily={SURREAL_FONTS.serif}
                  fontStyle="italic"
                  letterSpacing="2"
                  opacity={0.8}
                >
                  biarkan sisanya mengalir dengan tenang
                </text>
              </g>

              {/* Twinkling Stars */}
              {[
                { x: 200, y: 360, r: 2.2, phase: 0.3 },
                { x: 360, y: 260, r: 1.8, phase: 1.7 },
                { x: 720, y: 310, r: 2.4, phase: 2.9 },
                { x: 880, y: 420, r: 1.9, phase: 4.2 },
                { x: 160, y: 550, r: 1.7, phase: 3.1 },
                { x: 910, y: 590, r: 2.0, phase: 0.8 },
              ].map((s, idx) => (
                <circle
                  key={`star-ep19-${idx}`}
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
      {/* 4. OFFICIAL AOERVERSE MINIMAL LOCKUP (Act 8: 2830 - 3020)             */}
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
            frame={frame - 2830}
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
        from={AOERVERSE_019_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_019_CONFIG.audio.vo01.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse019/audio/vo-01-hook.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_019_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_019_CONFIG.audio.vo02.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse019/audio/vo-02-irony.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_019_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_019_CONFIG.audio.vo03.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse019/audio/vo-03-science.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_019_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_019_CONFIG.audio.vo04.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse019/audio/vo-04-monster.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_019_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_019_CONFIG.audio.vo05.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse019/audio/vo-05-reframe.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_019_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_019_CONFIG.audio.vo06.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse019/audio/vo-06-action.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_019_CONFIG.audio.vo07.from}
        durationInFrames={AOERVERSE_019_CONFIG.audio.vo07.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse019/audio/vo-07-closing.wav")}
          volume={1.0}
        />
      </Sequence>

      {/* Gentle Piano BGM */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.14], clamp);
            const fadeOut = interpolate(f, [2920, 3020], [0.14, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* Harmonic SFX Cues */}
      {/* Pluck as calendar flips */}
      <Sequence from={80} durationInFrames={40}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")}
          volume={0.25}
        />
      </Sequence>

      {/* Silky transition as Shadow Monster emerges */}
      <Sequence from={1135} durationInFrames={60}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")}
          volume={0.28}
        />
      </Sequence>

      {/* Soft resolve as pen touches paper & monster deflates */}
      <Sequence from={2210} durationInFrames={90}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")}
          volume={0.34}
        />
      </Sequence>

      {/* Warm chime as crescent moon appears */}
      <Sequence from={2490} durationInFrames={90}>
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
