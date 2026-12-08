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
 * =============================================================================
 * AOERVERSE EPISODE 033: ANHEDONIA
 * =============================================================================
 * Topic: Anhedonia & Saat Hal yang Dulu Dicintai Mendadak Terasa Hambar
 * Style: Animation-First (Rich continuous 2D motion, no bulky text cards,
 *        subtitles-only accompanying the voiceover, silent outro lockup).
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 4650 frames (~155.00s @ 30 FPS)
 *
 * Story Arc:
 * - Act 1 (The Game & The Color Drain: 20 - 760):
 *   Console spark, controller in hand, flatline waveform, colors draining to gray.
 * - Act 2 (The Tripped Circuit Breakers: 760 - 1550):
 *   Anhedonia mechanism, fuse box switches tripping down, dopamine flatline meter.
 * - Act 3 (The Automatic Safety Fuse: 1550 - 2470):
 *   Overworked internal engine slowing, protective quarantine dome, soft ember.
 * - Act 4 (The Trap of Forcing Fun: 2470 - 3320):
 *   Screen light bouncing off, trying to plant flower in parched cracked soil.
 * - Act 5 (Digital Therapy / Standby Mode: 3320 - 3985):
 *   Laying back on peaceful hill, breathing concentric rings, serene starlight.
 * - Act 6 (The Dawn Horizon & Ready to Bloom: 3985 - 4430):
 *   Cracks sealing, gentle golden sprout emerging, warm dawn sunrise.
 * - Act 7 (Silent Official Outro: 4430 - 4650):
 *   Pure Scott Buckley piano & chime with official vector lockup (NO spoken VO).
 */

export const AOERVERSE_033_CONFIG = {
  id: "AOERVERSE-033",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 4650,
  stageY: 1080,
  audio: {
    vo01: { from: 20, duration: 722 }, // 20 - 742 (Hook: Main game / musik tapi hambar total)
    vo02: { from: 770, duration: 766 }, // 770 - 1536 (Mekanisme: Anhedonia & Tombol Warna Padam)
    vo03: { from: 1560, duration: 895 }, // 1560 - 2455 (Psikologi: Sekring Pengaman Otomatis & Mode Hibernasi)
    vo04: { from: 2480, duration: 823 }, // 2480 - 3303 (Reframe: Jebakan Memaksa Diri & Tanah Kering)
    vo05: { from: 3330, duration: 640 }, // 3330 - 3970 (Digital Therapy: Izin Masuk Mode Standby)
    vo06: { from: 3995, duration: 418 }, // 3995 - 4413 (Closing: Tanah Siap Mekar Kembali)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Segment 1 (Hook: 20 - 745)
  {
    start: 20,
    end: 240,
    parts: [
      { text: "Pernah nggak, lu menyalakan game, memutar lagu favorit, " },
      { text: "atau hal yang dulu bikin lupa waktu...", accent: true },
    ],
  },
  {
    start: 245,
    end: 490,
    parts: [
      { text: "...tapi pas dijalankan, " },
      { text: "rasanya hambar total?", accent: true },
      { text: " Lu cuma menatap layar sebentar, lalu mematikannya lagi." },
    ],
  },
  {
    start: 495,
    end: 745,
    parts: [
      { text: "Bukan karena lu bosan. Tapi ada sesuatu di dalam diri lu yang " },
      { text: "mendadak terasa mati rasa.", accent: true },
    ],
  },

  // Segment 2 (Mechanism: 770 - 1536)
  {
    start: 770,
    end: 1010,
    parts: [
      { text: "Di dalam psikologi, kondisi ini dikenal sebagai " },
      { text: "Anhedonia—", accent: true },
      { text: "ketidakmampuan otak memproses rasa senang." },
    ],
  },
  {
    start: 1015,
    end: 1270,
    parts: [
      { text: "Lu nggak sedang menangis atau terluka. Lu cuma merasa datar. " },
      { text: "Seolah tombol warna di kepalamu dimatikan,", accent: true },
    ],
  },
  {
    start: 1275,
    end: 1536,
    parts: [
      { text: "...dan semua hal di sekitarmu berubah menjadi " },
      { text: "abu-abu kusam.", accent: true },
    ],
  },

  // Segment 3 (Psychology: 1560 - 2455)
  {
    start: 1560,
    end: 1840,
    parts: [
      { text: "Banyak yang mengira ini bukti kehilangan jati diri. " },
      { text: "Padahal ini adalah sekring pengaman otomatis.", accent: true },
    ],
  },
  {
    start: 1845,
    end: 2150,
    parts: [
      { text: "Saat lu dipaksa berfungsi terlalu lama di bawah stres, " },
      { text: "sistem dopaminmu mengalami kejenuhan.", accent: true },
    ],
  },
  {
    start: 2155,
    end: 2455,
    parts: [
      { text: "Kebas ini bukan kerusakan. Ini cara darurat tubuhmu mematikan lampu " },
      { text: "agar mesin di dalamnya tidak terbakar.", accent: true },
    ],
  },

  // Segment 4 (Reframe: 2480 - 3303)
  {
    start: 2480,
    end: 2740,
    parts: [
      { text: "Tragisnya, saat hambar, kita sering memaksa diri terhibur: " },
      { text: "scrolling berjam-jam, mencari dopamin instan.", accent: true },
    ],
  },
  {
    start: 2745,
    end: 3020,
    parts: [
      { text: "Tapi memaksa tanah kering untuk menumbuhkan bunga, " },
      { text: "hanya akan membuatnya semakin retak.", accent: true },
    ],
  },
  {
    start: 3025,
    end: 3305,
    parts: [
      { text: "Otakmu tidak butuh stimulasi baru. Ia hanya sedang meminta izin " },
      { text: "untuk berhenti sejenak.", accent: true },
    ],
  },

  // Segment 5 (Therapy: 3330 - 3970)
  {
    start: 3330,
    end: 3540,
    parts: [
      { text: "Mulai hari ini, beri izin pada dirimu berada di " },
      { text: "mode standby.", accent: true },
      { text: " Lu nggak harus selalu antusias." },
    ],
  },
  {
    start: 3545,
    end: 3760,
    parts: [
      { text: "Boleh banget untuk sekadar duduk tanpa target, " },
      { text: "membiarkan harimu hening tanpa rasa bersalah...", accent: true },
    ],
  },
  {
    start: 3765,
    end: 3970,
    parts: [
      { text: "...dan melepaskan tuntutan bahwa " },
      { text: "setiap detik harus terasa bermakna.", accent: true },
    ],
  },

  // Segment 6 (Closing: 3995 - 4413)
  {
    start: 3995,
    end: 4200,
    parts: [
      { text: "Tarik napas perlahan, dan biarkan jiwamu beristirahat. " },
      { text: "Warna-warna itu tidak hilang selamanya...", accent: true },
    ],
  },
  {
    start: 4205,
    end: 4415,
    parts: [
      { text: "...mereka hanya sedang menunggu tanah di dalam dirimu " },
      { text: "kembali siap untuk mekar.", accent: true },
    ],
  },
];

export interface AOERVERSE033Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE033: React.FC<AOERVERSE033Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();

  // Background atmosphere interpolation across acts
  const nightAmount = interpolate(
    frame,
    [0, 100, 740, 860, 2400, 2550, 3320, 3500, 3985, 4150, 4430],
    [0.1, 0.35, 0.4, 0.7, 0.6, 0.3, 0.2, 0.85, 0.8, 0.15, 0.25],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Active subtitle cue
  const activeCue = SUBTITLE_CUES.find(
    (cue) => frame >= cue.start && frame <= cue.end
  );

  // =========================================================================
  // ACT 1: THE GAME & THE COLOR DRAIN (20 - 760)
  // Human silhouette sitting with controller/guitar, vibrant sparks flatlining into monochrome
  // =========================================================================
  const act1Opacity = interpolate(
    frame,
    [20, 60, 710, 760],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Flatline transition around frame 360-460
  const act1Drain = interpolate(
    frame,
    [350, 460],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Subtle breathing of stickman
  const breathY = Math.sin(frame * 0.05) * 4;

  // =========================================================================
  // ACT 2: THE TRIPPED CIRCUIT BREAKERS (760 - 1550)
  // Fuse box inside body cross-section, switches snapping down, dopamine meter dropping
  // =========================================================================
  const act2Opacity = interpolate(
    frame,
    [760, 810, 1490, 1550],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Switches tripping sequentially
  const switch1Trip = interpolate(frame, [880, 910], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const switch2Trip = interpolate(frame, [970, 1000], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const switch3Trip = interpolate(frame, [1060, 1090], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const switch4Trip = interpolate(frame, [1150, 1180], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Needle meter dropping to zero
  const meterAngle = interpolate(
    frame,
    [850, 1220],
    [65, -60],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 3: THE AUTOMATIC SAFETY FUSE (1550 - 2470)
  // Overheated internal turbines slowing down, quarantine dome closing gently
  // =========================================================================
  const act3Opacity = interpolate(
    frame,
    [1550, 1600, 2410, 2470],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Gear rotation slowing down
  const gearSpeed = interpolate(
    frame,
    [1560, 1800, 2050],
    [3.0, 1.2, 0.05],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const gearRotation = (frame * gearSpeed) % 360;

  // Protective dome deployment - deploys smoothly and stays fully sheltering
  const domeScale = interpolate(
    frame,
    [1720, 1840],
    [0.1, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const domeOpacity = interpolate(
    frame,
    [1720, 1820],
    [0, 0.9],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Soft ember pulsing
  const emberPulse = Math.sin(frame * 0.08) * 0.25 + 0.75;

  // =========================================================================
  // ACT 4: THE TRAP OF FORCING FUN (2470 - 3320)
  // Screen light bouncing off without penetration, trying to plant flower in parched soil
  // =========================================================================
  const act4Opacity = interpolate(
    frame,
    [2470, 2520, 3260, 3320],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Screen strobe bouncing off
  const screenStrobe = Math.sin(frame * 0.45) > 0 ? 0.8 : 0.3;

  // Flower wilt animation
  const flowerDroop = interpolate(
    frame,
    [2820, 2980],
    [0, 50],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const flowerPetalScatter = interpolate(
    frame,
    [2900, 3100],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 5: DIGITAL THERAPY / STANDBY MODE (3320 - 3985)
  // Character resting on tranquil grassy hill, breathing concentric rings
  // =========================================================================
  const act5Opacity = interpolate(
    frame,
    [3320, 3370, 3930, 3985],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Breathing wave cycles (expanded circles)
  const breathCycle1 = (frame * 0.04) % 1;
  const breathCycle2 = ((frame * 0.04) + 0.5) % 1;

  // =========================================================================
  // ACT 6: THE DAWN HORIZON & READY TO BLOOM (3985 - 4430)
  // Golden sunrise glow, soil fissures sealing, new golden sprout emerging
  // =========================================================================
  const act6Opacity = interpolate(
    frame,
    [3985, 4030, 4380, 4430],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Sprout growth
  const sproutGrowth = interpolate(
    frame,
    [4120, 4280],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 7: SILENT OFFICIAL OUTRO (4430 - 4650)
  // Pure Scott Buckley piano, gentle chime, vector lockup (NO SPOKEN VO)
  // =========================================================================
  const outroOpacity = interpolate(
    frame,
    [4430, 4480, 4610, 4650],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: SURREAL_PALETTE.charcoal, overflow: "hidden" }}>
      {/* 1. Signature AOERVERSE Surreal 2D Two-Tone Horizon Canvas */}
      <SurrealBlueCanvas
        frame={frame}
        nightAmount={nightAmount}
        stageY={AOERVERSE_033_CONFIG.stageY}
      />

      {/* Subtle vignette for cinematic depth */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 58%, rgba(20, 24, 30, 0.45) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* =================================================================== */}
      {/* INTRO HOOK TITLE: Subtle 3-second editorial label only (20 - 110) */}
      {/* =================================================================== */}
      {frame >= 20 && frame <= 110 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: interpolate(frame, [20, 45, 85, 110], [0, 0.85, 0.85, 0]),
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: SURREAL_FONTS.sans,
              fontSize: 22,
              letterSpacing: "0.28em",
              color: SURREAL_PALETTE.amberText,
              textTransform: "uppercase",
              marginBottom: 10,
              fontWeight: 600,
            }}
          >
            AOERVERSE / EP033
          </div>
          <div
            style={{
              fontFamily: SURREAL_FONTS.serif,
              fontSize: 38,
              letterSpacing: "0.04em",
              color: SURREAL_PALETTE.ivory,
              fontStyle: "italic",
            }}
          >
            Anhedonia
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* ACT 1: THE GAME & THE COLOR DRAIN (20 - 760)                        */}
      {/* =================================================================== */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity }}>
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Monitor / Screen glow in front of character */}
            <defs>
              <radialGradient id="screenGlow033" cx="50%" cy="50%" r="50%">
                <stop
                  offset="0%"
                  stopColor={act1Drain > 0.5 ? "rgba(180, 195, 205, 0.35)" : SURREAL_PALETTE.amberGlow}
                  stopOpacity="1"
                />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="act1SparksGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor={SURREAL_PALETTE.amberBright} stopOpacity="0.9" />
                <stop offset="100%" stopColor={SURREAL_PALETTE.skyHorizon} stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* Glowing Screen Aura */}
            <circle
              cx="680"
              cy="980"
              r={160 + Math.sin(frame * 0.1) * 15}
              fill="url(#screenGlow033)"
              opacity={1 - act1Drain * 0.75}
            />

            {/* Floating Retro Monitor */}
            <rect
              x="620"
              y="910"
              width="140"
              height="110"
              rx="12"
              fill={SURREAL_PALETTE.charcoal}
              stroke={act1Drain > 0.5 ? "rgba(247, 242, 232, 0.25)" : SURREAL_PALETTE.amberBright}
              strokeWidth="3.5"
            />
            {/* Monitor Stand */}
            <path
              d="M 680 1020 L 680 1060 M 650 1060 L 730 1060"
              stroke={SURREAL_PALETTE.charcoal}
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Screen Content: Dynamic Waveform that flatlines */}
            {act1Drain < 0.95 ? (
              <path
                d={`M 635 965 Q 655 ${965 - Math.sin(frame * 0.2) * (24 * (1 - act1Drain))} 670 965 T 705 965 T 745 965`}
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="3"
                strokeLinecap="round"
                opacity={1 - act1Drain}
              />
            ) : (
              // Dead Flatline
              <line
                x1="635"
                y1="965"
                x2="745"
                y2="965"
                stroke="rgba(247, 242, 232, 0.45)"
                strokeWidth="2.5"
                strokeDasharray="4 4"
              />
            )}

            {/* Vibrant sparks dancing into the air (fading to dust) */}
            {act1Drain < 0.8 &&
              [...Array(12)].map((_, i) => {
                const angle = (i * 30 + frame * 0.8) * (Math.PI / 180);
                const dist = 70 + ((frame * 1.5 + i * 25) % 180);
                const sparkX = 690 + Math.cos(angle) * dist;
                const sparkY = 960 - Math.sin(angle) * dist * 0.8;
                const op = Math.max(0, 1 - (dist / 250)) * (1 - act1Drain);
                return (
                  <circle
                    key={i}
                    cx={sparkX}
                    cy={sparkY}
                    r={2.5 + (i % 3)}
                    fill={i % 2 === 0 ? SURREAL_PALETTE.amberBright : SURREAL_PALETTE.ivory}
                    opacity={op}
                  />
                );
              })}

            {/* Monochromatic Ground Desaturation Ring */}
            {act1Drain > 0.05 && (
              <ellipse
                cx="540"
                cy="1080"
                rx={act1Drain * 480}
                ry={act1Drain * 45}
                fill="none"
                stroke="rgba(166, 191, 206, 0.28)"
                strokeWidth="3"
                strokeDasharray="8 8"
              />
            )}

            {/* Stickman Character sitting cross-legged at stage (380, 1080) */}
            <g transform={`translate(420, ${1080 + breathY})`}>
              {/* Ground Shadow */}
              <ellipse cx="0" cy="0" rx="90" ry="18" fill="rgba(20, 24, 30, 0.35)" />

              {/* Legs (sitting cross-legged) */}
              <path
                d="M -30 -10 C -55 0, -65 15, -20 20 C 10 22, -10 -5, 0 -25"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 15 -10 C 45 0, 55 15, 10 20 C -20 22, 5 -5, 0 -25"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Torso leaning forward slightly */}
              <path
                d="M 0 -25 Q -10 -80 5 -135"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="13"
                strokeLinecap="round"
              />

              {/* Head with characteristic gap */}
              <circle
                cx={8 + (act1Drain > 0.5 ? 4 : 0)}
                cy={-178 + (act1Drain > 0.5 ? 8 : 0)}
                r="22"
                fill={SURREAL_PALETTE.charcoal}
              />

              {/* Arms holding controller */}
              <path
                d="M 2 -115 Q 40 -85 75 -90"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="8.5"
                strokeLinecap="round"
              />
              <path
                d="M 0 -115 Q 25 -75 70 -85"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="8.5"
                strokeLinecap="round"
              />

              {/* Miniature Game Controller in Hands */}
              <rect
                x="68"
                y="-96"
                width="28"
                height="16"
                rx="6"
                fill={SURREAL_PALETTE.charcoalSoft}
                stroke={act1Drain > 0.5 ? "rgba(247, 242, 232, 0.3)" : SURREAL_PALETTE.amberText}
                strokeWidth="2"
              />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 2: THE TRIPPED CIRCUIT BREAKERS (760 - 1550)                    */}
      {/* =================================================================== */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity }}>
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Surreal Minimal Fuse Box in Upper Center (540, 720) */}
            <g transform="translate(540, 720)">
              {/* Outer Housing Box */}
              <rect
                x="-260"
                y="-210"
                width="520"
                height="420"
                rx="24"
                fill={SURREAL_PALETTE.charcoal}
                stroke={SURREAL_PALETTE.ivoryLine}
                strokeWidth="4"
              />
              <rect
                x="-240"
                y="-190"
                width="480"
                height="380"
                rx="16"
                fill="#1C232B"
              />

              {/* Header Label: Circuit Board Indicator */}
              <line x1="-200" y1="-140" x2="200" y2="-140" stroke="rgba(247, 242, 232, 0.2)" strokeWidth="2" />
              <circle cx="-200" cy="-140" r="4" fill={SURREAL_PALETTE.amberBright} />
              <circle cx="200" cy="-140" r="4" fill={SURREAL_PALETTE.amberBright} />

              {/* 4 Breaker Switches */}
              {[
                { label: "SENANG", trip: switch1Trip, x: -150 },
                { label: "ANTUSIAS", trip: switch2Trip, x: -50 },
                { label: "FOKUS", trip: switch3Trip, x: 50 },
                { label: "WARNA", trip: switch4Trip, x: 150 },
              ].map((sw, idx) => {
                const switchY = sw.trip * 50; // drops down when tripped
                const isOn = sw.trip < 0.5;
                return (
                  <g key={idx} transform={`translate(${sw.x}, -80)`}>
                    {/* Switch Channel Slot */}
                    <rect
                      x="-20"
                      y="-10"
                      width="40"
                      height="120"
                      rx="8"
                      fill="#12171E"
                      stroke="rgba(247, 242, 232, 0.15)"
                      strokeWidth="2"
                    />

                    {/* Indicator Light */}
                    <circle
                      cx="0"
                      cy="-28"
                      r="7"
                      fill={isOn ? SURREAL_PALETTE.amberBright : "#3B4856"}
                      filter={isOn ? "drop-shadow(0 0 6px #F5BE7C)" : undefined}
                    />

                    {/* Switch Toggle Handle */}
                    <rect
                      x="-16"
                      y={switchY + 5}
                      width="32"
                      height="45"
                      rx="6"
                      fill={isOn ? SURREAL_PALETTE.ivory : "#2A3542"}
                      stroke={SURREAL_PALETTE.charcoal}
                      strokeWidth="2"
                    />
                    <line
                      x1="-10"
                      y1={switchY + 28}
                      x2="10"
                      y2={switchY + 28}
                      stroke={isOn ? SURREAL_PALETTE.charcoal : "rgba(247, 242, 232, 0.3)"}
                      strokeWidth="2.5"
                    />
                  </g>
                );
              })}

              {/* Circular Analog Meter (Dopamine Pressure) at Bottom */}
              <g transform="translate(0, 110)">
                <circle cx="0" cy="0" r="60" fill="#141A22" stroke="rgba(247, 242, 232, 0.3)" strokeWidth="3" />
                <path
                  d="M -42 0 A 42 42 0 0 1 42 0"
                  fill="none"
                  stroke={SURREAL_PALETTE.amberText}
                  strokeWidth="3.5"
                  strokeDasharray="4 6"
                />
                {/* Needle */}
                <line
                  x1="0"
                  y1="0"
                  x2={Math.cos((meterAngle - 90) * (Math.PI / 180)) * 48}
                  y2={Math.sin((meterAngle - 90) * (Math.PI / 180)) * 48}
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="0" cy="0" r="8" fill={SURREAL_PALETTE.amber} />
              </g>
            </g>

            {/* Standing Human Silhouette below the box (540, 1260) looking up */}
            <g transform="translate(540, 1280)">
              <ellipse cx="0" cy="0" rx="70" ry="14" fill="rgba(20, 24, 30, 0.35)" />
              {/* Legs */}
              <line x1="-18" y1="0" x2="-14" y2="-120" stroke={SURREAL_PALETTE.charcoal} strokeWidth="11" strokeLinecap="round" />
              <line x1="18" y1="0" x2="14" y2="-120" stroke={SURREAL_PALETTE.charcoal} strokeWidth="11" strokeLinecap="round" />
              {/* Torso */}
              <line x1="0" y1="-120" x2="0" y2="-250" stroke={SURREAL_PALETTE.charcoal} strokeWidth="13" strokeLinecap="round" />
              {/* Head tilted back looking at fuse box */}
              <circle cx="0" cy="-292" r="23" fill={SURREAL_PALETTE.charcoal} />
              {/* Arms relaxed at sides */}
              <path d="M 0 -235 Q -32 -180 -28 -125" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="8.5" strokeLinecap="round" />
              <path d="M 0 -235 Q 32 -180 28 -125" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="8.5" strokeLinecap="round" />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 3: THE AUTOMATIC SAFETY FUSE (1550 - 2470)                      */}
      {/* =================================================================== */}
      {act3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Opacity }}>
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Rotating Mechanical Engine Gears in Background (Slowing down) */}
            <g transform="translate(540, 800)">
              {/* Big Main Gear */}
              <g transform={`rotate(${gearRotation})`}>
                <circle cx="0" cy="0" r="170" fill="none" stroke="rgba(119, 147, 170, 0.45)" strokeWidth="12" />
                {[...Array(8)].map((_, i) => (
                  <rect
                    key={i}
                    x="-14"
                    y="-195"
                    width="28"
                    height="32"
                    rx="6"
                    fill="rgba(119, 147, 170, 0.45)"
                    transform={`rotate(${i * 45})`}
                  />
                ))}
                {/* Spokes */}
                <line x1="-160" y1="0" x2="160" y2="0" stroke="rgba(119, 147, 170, 0.3)" strokeWidth="6" />
                <line x1="0" y1="-160" x2="0" y2="160" stroke="rgba(119, 147, 170, 0.3)" strokeWidth="6" />
              </g>

              {/* Smaller Interlocking Gear */}
              <g transform={`translate(210, -120) rotate(${-gearRotation * 1.5})`}>
                <circle cx="0" cy="0" r="90" fill="none" stroke="rgba(119, 147, 170, 0.35)" strokeWidth="9" />
                {[...Array(6)].map((_, i) => (
                  <rect
                    key={i}
                    x="-10"
                    y="-105"
                    width="20"
                    height="20"
                    rx="4"
                    fill="rgba(119, 147, 170, 0.35)"
                    transform={`rotate(${i * 60})`}
                  />
                ))}
              </g>
            </g>

            {/* Protective Glass Quarantine Dome (540, 1140) */}
            <g transform="translate(540, 1140)">
              {/* Floor Base */}
              <ellipse cx="0" cy="20" rx="240" ry="32" fill="rgba(20, 24, 30, 0.45)" />

              {/* Protective Dome Shell (Roomy and protective) */}
              <path
                d="M -210 20 C -210 -280, 210 -280, 210 20 Z"
                fill="rgba(166, 191, 206, 0.16)"
                stroke={SURREAL_PALETTE.ivoryLine}
                strokeWidth="4"
                transform={`scale(${domeScale})`}
                opacity={domeOpacity}
              />
              {/* Glass Reflection Arc */}
              <path
                d="M -150 -140 Q 0 -240 130 -170"
                fill="none"
                stroke="rgba(247, 242, 232, 0.45)"
                strokeWidth="3.5"
                transform={`scale(${domeScale})`}
                opacity={domeOpacity}
              />

              {/* Character inside the dome resting safely */}
              <g transform="translate(0, 10)">
                {/* Sitting with knees bent up */}
                <path
                  d="M -25 0 Q -50 -55 -15 -85 Q 10 -40 0 0"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                {/* Curved protective spine */}
                <path
                  d="M 5 0 Q 30 -60 15 -115 Q -10 -105 -25 -85"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="13"
                  strokeLinecap="round"
                />
                {/* Head resting on knees comfortably inside dome */}
                <circle cx="-18" cy="-145" r="22" fill={SURREAL_PALETTE.charcoal} />

                {/* Soft ember pulsating gently in chest */}
                <circle
                  cx="0"
                  cy="-75"
                  r={15 * emberPulse}
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={0.88}
                  filter="drop-shadow(0 0 12px rgba(245, 190, 124, 0.85))"
                />
                <circle
                  cx="0"
                  cy="-75"
                  r={30 * emberPulse}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberText}
                  strokeWidth="2"
                  opacity={0.4}
                />
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 4: THE TRAP OF FORCING FUN (2470 - 3320)                        */}
      {/* =================================================================== */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity }}>
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Parched Cracked Soil Ground Lines (Stage at 1080) */}
            <g transform="translate(540, 1080)">
              {/* Deep Fissures in the Ground */}
              <path
                d="M -380 0 L -290 60 L -180 20 L -90 90 L 0 30 L 110 80 L 220 25 L 340 70 L 440 0"
                fill="none"
                stroke="rgba(20, 24, 30, 0.65)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M -180 20 L -140 140 M 0 30 L -20 180 M 110 80 L 160 190"
                fill="none"
                stroke="rgba(20, 24, 30, 0.5)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </g>

            {/* Standing Silhouette trying to plant flower while holding screen */}
            <g transform="translate(480, 1080)">
              {/* Ground Shadow */}
              <ellipse cx="0" cy="0" rx="85" ry="18" fill="rgba(20, 24, 30, 0.4)" />

              {/* Legs */}
              <line x1="-20" y1="0" x2="-12" y2="-120" stroke={SURREAL_PALETTE.charcoal} strokeWidth="11" strokeLinecap="round" />
              <line x1="20" y1="0" x2="16" y2="-120" stroke={SURREAL_PALETTE.charcoal} strokeWidth="11" strokeLinecap="round" />

              {/* Torso leaning forward slightly in exhaustion */}
              <line x1="0" y1="-120" x2="20" y2="-235" stroke={SURREAL_PALETTE.charcoal} strokeWidth="13" strokeLinecap="round" />

              {/* Head looking down at parched earth */}
              <circle cx="28" cy="-274" r="23" fill={SURREAL_PALETTE.charcoal} />

              {/* Left Arm holding glowing smartphone emitting bouncing rays */}
              <path d="M 16 -220 Q -24 -190 -55 -185" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="8.5" strokeLinecap="round" />
              <rect
                x="-78"
                y="-200"
                width="24"
                height="38"
                rx="4"
                fill={SURREAL_PALETTE.charcoal}
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth="2"
              />
              {/* Screen Strobe light rays bouncing off body without absorbing */}
              <path
                d="M -66 -180 L -126 -215 M -66 -180 L -126 -175 M -66 -180 L -116 -145"
                stroke="rgba(247, 242, 232, 0.6)"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                opacity={screenStrobe}
              />

              {/* Right Arm reaching down with flower towards cracked soil */}
              <path
                d={`M 22 -220 Q 55 -150 ${85 + flowerDroop * 0.2} ${-70 + flowerDroop}`}
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="8.5"
                strokeLinecap="round"
              />

              {/* Expressive Flower Stem & Petals in Soil */}
              <g transform={`translate(${110}, -5)`}>
                {/* Stem */}
                <path
                  d={`M 0 10 Q 8 ${-45 + flowerDroop * 0.4} ${-15 + flowerDroop * 0.6} ${-95 + flowerDroop}`}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberText}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Flower Head */}
                <circle
                  cx={-15 + flowerDroop * 0.6}
                  cy={-95 + flowerDroop}
                  r="14"
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={1 - flowerPetalScatter * 0.7}
                />
                {/* 4 Little Petals around head */}
                {[0, 90, 180, 270].map((deg, i) => (
                  <ellipse
                    key={i}
                    cx={-15 + flowerDroop * 0.6 + Math.cos(deg * (Math.PI / 180)) * 14}
                    cy={-95 + flowerDroop + Math.sin(deg * (Math.PI / 180)) * 14}
                    rx="8"
                    ry="5"
                    fill={SURREAL_PALETTE.amberText}
                    transform={`rotate(${deg}, ${-15 + flowerDroop * 0.6 + Math.cos(deg * (Math.PI / 180)) * 14}, ${-95 + flowerDroop + Math.sin(deg * (Math.PI / 180)) * 14})`}
                    opacity={1 - flowerPetalScatter * 0.85}
                  />
                ))}

                {/* Falling Petals drifting to ground */}
                {flowerPetalScatter > 0.05 && (
                  <>
                    <circle
                      cx={-5 + flowerPetalScatter * 35}
                      cy={-50 + flowerPetalScatter * 70}
                      r="4.5"
                      fill={SURREAL_PALETTE.amberText}
                      opacity={1 - flowerPetalScatter}
                    />
                    <circle
                      cx={-25 - flowerPetalScatter * 25}
                      cy={-30 + flowerPetalScatter * 50}
                      r="4"
                      fill={SURREAL_PALETTE.amberBright}
                      opacity={1 - flowerPetalScatter}
                    />
                  </>
                )}
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 5: DIGITAL THERAPY / STANDBY MODE (3320 - 3985)                 */}
      {/* =================================================================== */}
      {act5Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Opacity }}>
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Calm Rolling Hill Stage Line */}
            <path
              d="M 0 1140 Q 320 1060 540 1080 T 1080 1120 L 1080 1920 L 0 1920 Z"
              fill={SURREAL_PALETTE.nightGroundTop}
              opacity="0.85"
            />

            {/* Resting Human Silhouette reclining comfortably (540, 1080) */}
            <g transform="translate(520, 1070)">
              {/* Hill Shadow */}
              <ellipse cx="0" cy="15" rx="140" ry="24" fill="rgba(10, 15, 22, 0.45)" />

              {/* Body Reclining on elbows */}
              {/* Legs stretched out relaxedly */}
              <path
                d="M -30 10 L 80 12 L 130 10"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="11"
                strokeLinecap="round"
              />
              {/* Torso reclining backward at 35 degree angle */}
              <path
                d="M -30 10 Q -70 -20 -105 -55"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="13"
                strokeLinecap="round"
              />
              {/* Arm propping up body */}
              <path
                d="M -90 -45 L -100 12"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="8.5"
                strokeLinecap="round"
              />
              {/* Head resting back gazing at peaceful starlit sky */}
              <circle cx="-128" cy="-78" r="22" fill={SURREAL_PALETTE.charcoal} />

              {/* Breathing Concentric Wave Circles (Expanding outward from chest) */}
              <circle
                cx="-65"
                cy="-30"
                r={breathCycle1 * 320}
                fill="none"
                stroke="rgba(247, 242, 232, 0.35)"
                strokeWidth="2.5"
                opacity={Math.max(0, 1 - breathCycle1)}
              />
              <circle
                cx="-65"
                cy="-30"
                r={breathCycle2 * 320}
                fill="none"
                stroke={SURREAL_PALETTE.amberGlow}
                strokeWidth="2"
                opacity={Math.max(0, 1 - breathCycle2)}
              />

              {/* Warm heartbeat ember inside chest */}
              <circle
                cx="-65"
                cy="-30"
                r="10"
                fill={SURREAL_PALETTE.amberBright}
                opacity={0.8}
                filter="drop-shadow(0 0 8px #F5BE7C)"
              />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 6: THE DAWN HORIZON & READY TO BLOOM (3985 - 4430)              */}
      {/* =================================================================== */}
      {act6Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act6Opacity }}>
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Sunrise Warm Radial Bloom on Horizon */}
            <defs>
              <radialGradient id="sunriseBloom033" cx="50%" cy="100%" r="90%">
                <stop offset="0%" stopColor={SURREAL_PALETTE.amberBright} stopOpacity="0.45" />
                <stop offset="45%" stopColor={SURREAL_PALETTE.amber} stopOpacity="0.22" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect
              x="0"
              y="580"
              width="1080"
              height="500"
              fill="url(#sunriseBloom033)"
              opacity={interpolate(frame, [3985, 4120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
            />

            {/* Horizon Stage Line */}
            <line
              x1="0"
              y1={AOERVERSE_033_CONFIG.stageY}
              x2="1080"
              y2={AOERVERSE_033_CONFIG.stageY}
              stroke="rgba(247, 242, 232, 0.45)"
              strokeWidth="2.5"
            />

            {/* Standing Upright Silhouette Facing the Dawn Horizon (450, 1080) */}
            <g transform="translate(460, 1080)">
              {/* Shadow */}
              <ellipse cx="0" cy="0" rx="65" ry="14" fill="rgba(20, 24, 30, 0.35)" />
              {/* Legs standing tall and relaxed */}
              <line x1="-15" y1="0" x2="-10" y2="-125" stroke={SURREAL_PALETTE.charcoal} strokeWidth="11" strokeLinecap="round" />
              <line x1="15" y1="0" x2="10" y2="-125" stroke={SURREAL_PALETTE.charcoal} strokeWidth="11" strokeLinecap="round" />
              {/* Torso erect, shoulders down & relaxed */}
              <line x1="0" y1="-125" x2="0" y2="-255" stroke={SURREAL_PALETTE.charcoal} strokeWidth="13" strokeLinecap="round" />
              {/* Head looking forward toward the dawn */}
              <circle cx="2" cy="-296" r="23" fill={SURREAL_PALETTE.charcoal} />
              {/* Arms relaxed at sides */}
              <path d="M 0 -245 Q -25 -185 -20 -125" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="8.5" strokeLinecap="round" />
              <path d="M 0 -245 Q 25 -185 20 -125" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="8.5" strokeLinecap="round" />
            </g>

            {/* New Golden Sprout Growing from Healed Earth (640, 1080) */}
            <g transform="translate(640, 1080)">
              {/* Healed soil circle with gentle warmth glow */}
              <ellipse cx="0" cy="0" rx="45" ry="10" fill="rgba(217, 127, 62, 0.35)" />

              {/* Growing Stem (Taller and more elegant) */}
              <path
                d={`M 0 0 Q 12 ${-45 * sproutGrowth} 0 ${-95 * sproutGrowth}`}
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Two Prominent Glowing Leaves */}
              {sproutGrowth > 0.3 && (
                <>
                  <path
                    d={`M 0 ${-65 * sproutGrowth} C -32 ${-80 * sproutGrowth}, -32 ${-105 * sproutGrowth}, 0 ${-80 * sproutGrowth}`}
                    fill={SURREAL_PALETTE.amberText}
                    opacity={sproutGrowth}
                  />
                  <path
                    d={`M 0 ${-78 * sproutGrowth} C 32 ${-95 * sproutGrowth}, 32 ${-118 * sproutGrowth}, 0 ${-92 * sproutGrowth}`}
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={sproutGrowth}
                  />
                  {/* Floating dust glow near the sprout */}
                  <circle
                    cx="0"
                    cy={-100 * sproutGrowth}
                    r={14 * Math.sin(frame * 0.1) + 20}
                    fill="none"
                    stroke={SURREAL_PALETTE.amberGlow}
                    strokeWidth="2"
                  />
                  <circle
                    cx="0"
                    cy={-100 * sproutGrowth}
                    r={6}
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={0.8}
                    filter="drop-shadow(0 0 8px #F5BE7C)"
                  />
                </>
              )}
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 7: SILENT OFFICIAL OUTRO (4430 - 4650)                          */}
      {/* =================================================================== */}
      {outroOpacity > 0.001 && (
        <AbsoluteFill style={{ opacity: outroOpacity }}>
          <AOERVERSEMinimalLockup />
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* SUBTITLES ONLY (Clean, elegant typography, perfectly synchronized)  */}
      {/* =================================================================== */}
      {showSubtitles && activeCue && (
        <div
          style={{
            position: "absolute",
            bottom: 300,
            left: 90,
            right: 90,
            textAlign: "center",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 100,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              padding: "18px 36px",
              background: "rgba(20, 24, 30, 0.72)",
              backdropFilter: "blur(12px)",
              borderRadius: "22px",
              boxShadow: "0 12px 36px rgba(0, 0, 0, 0.35)",
              border: "1px solid rgba(247, 242, 232, 0.14)",
              maxWidth: "920px",
            }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 35,
                lineHeight: 1.45,
                letterSpacing: "-0.01em",
                color: SURREAL_PALETTE.ivory,
                fontWeight: 400,
              }}
            >
              {activeCue.parts.map((p, idx) => (
                <span
                  key={idx}
                  style={
                    p.accent
                      ? {
                          color: SURREAL_PALETTE.amberText,
                          fontWeight: 600,
                        }
                      : undefined
                  }
                >
                  {p.text}
                </span>
              ))}
            </p>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* AUDIO TRACKS: Scott Buckley Piano + VO                             */}
      {/* =================================================================== */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            // Fade in at start, duck during spoken VO, swell into peaceful resolve on outro
            if (f < 90) return interpolate(f, [0, 90], [0, 0.24]);
            if (f > 4380) return interpolate(f, [4380, 4480, 4610, 4650], [0.24, 0.42, 0.42, 0]);
            return 0.22;
          }}
        />
      )}

      {/* Voiceover Audio Segments (Charon) */}
      <Sequence
        from={AOERVERSE_033_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_033_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse033/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_033_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_033_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse033/audio/vo-02-mechanism.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_033_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_033_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse033/audio/vo-03-psychology.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_033_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_033_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse033/audio/vo-04-reframe.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_033_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_033_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse033/audio/vo-05-therapy.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_033_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_033_CONFIG.audio.vo06.duration}
      >
        <Audio src={staticFile("assets/aoerverse033/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
