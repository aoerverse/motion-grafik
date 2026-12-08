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
 * AOERVERSE EPISODE 030: ALLOSTATIC OVERLOAD
 * =============================================================================
 * Topic: Allostatic Overload, The "Paper-Cut" Effect & When Repression Breaks
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 4250 frames (~141.67s @ 30 FPS)
 *
 * Story Arc (Continuous 2D Canvas & Completely Fresh Visuals):
 * - Act 1 (The Micro-Trigger Collapse: 20 - 750): Falling spoon, dining ripple, sudden overwhelm.
 * - Act 2 (The Pillar of Repression: 760 - 1400): Carrying giant stone boulders of invisible burdens.
 * - Act 3 (The Overflowing Glass Vessel: 1410 - 2290): The full water vessel, last droplet, rupture.
 * - Act 4 (The Emergency Pressure Valve: 2300 - 3000): Tears as an organic safety valve for survival.
 * - Act 5 (Permission to be Human: 3010 - 3560): Putting the boulder down, breathing in open space.
 * - Act 6 (Dawn of Self-Compassion: 3570 - 4010): Tears of recovery under the morning sky.
 * - Act 7 (Silent Official Outro: 4020 - 4250): Pure piano & chime with official lockup (NO spoken VO).
 */

export const AOERVERSE_030_CONFIG = {
  id: "AOERVERSE-030",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 4250,
  stageY: 1080,
  audio: {
    vo01: { from: 20, duration: 712 }, // 20 - 732 (Hook: Menangis karena hal sepele & sendok jatuh)
    vo02: { from: 760, duration: 624 }, // 760 - 1384 (Mekanisme: Allostatic Overload & Kapasitas Otak)
    vo03: { from: 1410, duration: 861 }, // 1410 - 2271 (Psikologi: Bejana Penuh & Tetesan Terakhir)
    vo04: { from: 2300, duration: 684 }, // 2300 - 2984 (Reframe: Mekanisme Darurat & Katup Pelepas)
    vo05: { from: 3010, duration: 532 }, // 3010 - 3542 (Digital Therapy: Bukan Tiang Beton & Izin Lelah)
    vo06: { from: 3570, duration: 428 }, // 3570 - 3998 (Closing: Air Mata Menyembuhkan)
    // vo07 REMOVED per user directive: no spoken VO on outro
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Segment 1 (Hook: 20 - 732)
  {
    start: 20,
    end: 180,
    parts: [
      { text: "Pernah nggak, lu tiba-tiba " },
      { text: "menangis sesenggukan...", accent: true },
    ],
  },
  {
    start: 185,
    end: 350,
    parts: [
      { text: "...cuma gara-gara " },
      { text: "hal yang sangat sepele?", accent: true },
    ],
  },
  {
    start: 355,
    end: 540,
    parts: [
      { text: "Gara-gara " },
      { text: "sendok jatuh ke lantai,", accent: true },
      { text: " tali sepatu lepas, atau salah belok jalan pas pulang kerja." },
    ],
  },
  {
    start: 545,
    end: 732,
    parts: [
      { text: "Masalah besar lu hadapi dengan tegar, tapi hal sekecil itu... " },
      { text: "meruntuhkan seluruh pertahanan lu.", accent: true },
    ],
  },

  // Segment 2 (Mechanism: 760 - 1384)
  {
    start: 760,
    end: 940,
    parts: [
      { text: "Di dalam dunia psikologi, fenomena ini disebut " },
      { text: "Allostatic Overload.", accent: true },
    ],
  },
  {
    start: 945,
    end: 1140,
    parts: [
      { text: "Otak dan tubuh kita punya " },
      { text: "batas kapasitas maksimal", accent: true },
      { text: " untuk menahan beban stres." },
    ],
  },
  {
    start: 1145,
    end: 1384,
    parts: [
      { text: "Saat masalah besar datang beruntun, lu memaksakan diri dan " },
      { text: "menelan semuanya bulat-bulat.", accent: true },
    ],
  },

  // Segment 3 (Psychology: 1410 - 2271)
  {
    start: 1410,
    end: 1620,
    parts: [
      { text: "Secara tidak sadar, lu sedang mengisi " },
      { text: "bejana emosimu", accent: true },
      { text: " hingga ke titik paling penuh." },
    ],
  },
  {
    start: 1625,
    end: 1830,
    parts: [
      { text: "Lu pikir lu baik-baik saja karena masih bisa tersenyum. Tapi " },
      { text: "tubuh tidak pernah lupa.", accent: true },
    ],
  },
  {
    start: 1835,
    end: 2050,
    parts: [
      { text: "Ketika bejana itu penuh, " },
      { text: "satu tetes air kecil", accent: true },
      { text: " sudah cukup untuk membuat semuanya tumpah ruah." },
    ],
  },
  {
    start: 2055,
    end: 2271,
    parts: [
      { text: "Tangisan itu bukan karena sendok jatuh, tapi jeritan dari " },
      { text: "seribu luka kecil yang lu abaikan.", accent: true },
    ],
  },

  // Segment 4 (Reframe: 2300 - 2984)
  {
    start: 2300,
    end: 2520,
    parts: [
      { text: "Banyak orang langsung merasa malu atau " },
      { text: "menganggap dirinya cengeng", accent: true },
      { text: " saat hal ini terjadi." },
    ],
  },
  {
    start: 2525,
    end: 2750,
    parts: [
      { text: "Padahal, tangisan itu adalah " },
      { text: "mekanisme darurat tubuh", accent: true },
      { text: " untuk bertahan hidup." },
    ],
  },
  {
    start: 2755,
    end: 2984,
    parts: [
      { text: "Ketika kata-kata tak sanggup lagi, air mata hadir sebagai " },
      { text: "katup pelepas tekanan batin.", accent: true },
    ],
  },

  // Segment 5 (Therapy: 3010 - 3542)
  {
    start: 3010,
    end: 3260,
    parts: [
      { text: "Mulai sekarang, jangan tunggu sampai sendok jatuh baru lu " },
      { text: "izinkan dirimu merasa lelah.", accent: true },
    ],
  },
  {
    start: 3265,
    end: 3542,
    parts: [
      { text: "Mengakui sedang lelah bukanlah kelemahan. Lu " },
      { text: "bukan tiang beton", accent: true },
      { text: " yang harus menopang segalanya sendirian." },
    ],
  },

  // Segment 6 (Closing: 3570 - 3998)
  {
    start: 3570,
    end: 3780,
    parts: [
      { text: "Kalau hari ini air matamu jatuh... " },
      { text: "biarkan ia mengalir.", accent: true },
      { text: " Itu bukan tanda lu gagal." },
    ],
  },
  {
    start: 3785,
    end: 3998,
    parts: [
      { text: "Itu adalah bukti bahwa tubuhmu begitu menyayangimu, dan sedang " },
      { text: "menuntut haknya untuk pulih.", accent: true },
    ],
  },
];

export interface AOERVERSE030Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE030: React.FC<AOERVERSE030Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();

  // Background nightAmount interpolation for visual atmosphere
  const nightAmount = interpolate(
    frame,
    [0, 100, 750, 850, 2300, 2400, 3600, 3750, 4100],
    [0, 0.45, 0.45, 0.7, 0.65, 0.35, 0.15, 0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Active subtitle
  const activeCue = SUBTITLE_CUES.find(
    (cue) => frame >= cue.start && frame <= cue.end
  );

  // =========================================================================
  // ACT 1: THE MICRO-TRIGGER COLLAPSE (20 - 750)
  // Spoon drops from table, ripples on floor, character stooping in tears
  // =========================================================================
  const act1Opacity = interpolate(
    frame,
    [20, 60, 700, 750],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const spoonDropY = interpolate(
    frame,
    [100, 150, 170, 185, 195],
    [920, 1080, 1055, 1080, 1078],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const spoonRotation = interpolate(
    frame,
    [100, 150, 195],
    [-15, 55, 45],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const rippleScale = interpolate(
    frame,
    [150, 260],
    [0.1, 2.4],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const rippleOpacity = interpolate(
    frame,
    [150, 170, 260],
    [0, 0.8, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const shoulderTremble = frame > 180 && frame < 720
    ? Math.sin(frame * 0.45) * 2.2
    : 0;

  // =========================================================================
  // ACT 2: THE REPRESSION PILLAR & STRESS BOULDERS (760 - 1400)
  // Stacking stone blocks of responsibilities, character acting as a pillar
  // =========================================================================
  const act2Opacity = interpolate(
    frame,
    [760, 800, 1350, 1400],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const boulder1Y = interpolate(frame, [800, 850], [380, 560], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const boulder1Op = interpolate(frame, [800, 830], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const boulder2Y = interpolate(frame, [880, 930], [320, 475], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const boulder2Op = interpolate(frame, [880, 910], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const boulder3Y = interpolate(frame, [960, 1010], [260, 400], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const boulder3Op = interpolate(frame, [960, 990], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const boulder4Y = interpolate(frame, [1040, 1090], [220, 337], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const boulder4Op = interpolate(frame, [1040, 1070], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const stressMeterFill = interpolate(
    frame,
    [780, 1200],
    [25, 96],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 3: THE OVERFLOWING GLASS VESSEL (1410 - 2290)
  // Full glass vessel, slow-motion last droplet, overflow cascade
  // =========================================================================
  const act3Opacity = interpolate(
    frame,
    [1410, 1460, 2240, 2290],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const waterLevel = interpolate(
    frame,
    [1440, 1780],
    [180, 20], // 20 is near top brim of vessel
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const dropFallingY = interpolate(
    frame,
    [1790, 1860],
    [480, 720], // drops right into brim
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const overflowProgress = interpolate(
    frame,
    [1860, 2150],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 4: THE EMERGENCY PRESSURE VALVE (2300 - 3000)
  // Pressure gauge, venting warm golden steam, releasing tension
  // =========================================================================
  const act4Opacity = interpolate(
    frame,
    [2300, 2350, 2950, 3000],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const needleAngle = interpolate(
    frame,
    [2320, 2450, 2750],
    [110, 130, 25], // shifts from dangerously high to serene low
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const steamExpansion = interpolate(
    frame,
    [2450, 2800],
    [0.4, 1.8],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 5: PERMISSION TO BE HUMAN & OPEN EARTH (3010 - 3560)
  // Character laying the stone down on the earth, walking freely
  // =========================================================================
  const act5Opacity = interpolate(
    frame,
    [3010, 3060, 3510, 3560],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const walkerX = interpolate(
    frame,
    [3060, 3500],
    [420, 560],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 6: DAWN OF SELF-COMPASSION (3570 - 4010)
  // Soft horizon, warm ember aura, looking upward
  // =========================================================================
  const act6Opacity = interpolate(
    frame,
    [3570, 3620, 3970, 4010],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const auraGlow = interpolate(
    frame,
    [3600, 3800, 4000],
    [0.3, 0.75, 0.5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 7: SILENT OFFICIAL OUTRO (4020 - 4250)
  // =========================================================================
  const act7Opacity = interpolate(
    frame,
    [4020, 4070, 4220, 4250],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#14181E" }}>
      {/* 1. Base Surreal 2D Two-Tone Horizon Canvas */}
      <SurrealBlueCanvas frame={frame} nightAmount={nightAmount} stageY={1080} />

      {/* Persistent Channel Header Badge */}
      <div
        style={{
          position: "absolute",
          top: 86,
          left: 72,
          right: 72,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: 0.85,
          fontFamily: SURREAL_FONTS.sans,
          fontSize: 19,
          fontWeight: 600,
          letterSpacing: "0.22em",
          color: SURREAL_PALETTE.ivoryMuted,
          textTransform: "uppercase",
          zIndex: 50,
        }}
      >
        <span>• AOERVERSE // PSIKOLOGI BATIN</span>
        <span>EP. 030 • ALLOSTATIC OVERLOAD</span>
      </div>

      {/* =====================================================================
          ACT 1: THE MICRO-TRIGGER COLLAPSE (20 - 750)
          ===================================================================== */}
      {frame >= 20 && frame <= 750 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: act1Opacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          {/* Concept Header Card */}
          <div
            style={{
              marginTop: 175,
              width: 936,
              backgroundColor: "rgba(20, 24, 30, 0.72)",
              borderRadius: 24,
              border: "1px solid rgba(247, 242, 232, 0.14)",
              padding: "36px 40px",
              boxShadow: "0 20px 48px rgba(0,0,0,0.35)",
              backdropFilter: "blur(16px)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  fontFamily: SURREAL_FONTS.sans,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: SURREAL_PALETTE.amberBright,
                  textTransform: "uppercase",
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: SURREAL_PALETTE.amberBright,
                  }}
                />
                BEBAN EMOSI • THE "PAPER-CUT" EFFECT
              </div>
              <div
                style={{
                  fontFamily: SURREAL_FONTS.sans,
                  fontSize: 15,
                  letterSpacing: "0.18em",
                  color: "rgba(247, 242, 232, 0.55)",
                  textTransform: "uppercase",
                }}
              >
                MICRO-TRIGGER
              </div>
            </div>

            <p
              style={{
                margin: 0,
                fontFamily: SURREAL_FONTS.serif,
                fontStyle: "italic",
                fontSize: 27,
                lineHeight: 1.5,
                color: SURREAL_PALETTE.ivory,
              }}
            >
              "Masalah terbesar kau hadapi dengan senyap dan tegar. Tapi sendok
              kecil yang terjatuh... meruntuhkan seluruh dinding pertahananmu."
            </p>
          </div>

          {/* SVG Visual: Minimalist Table, Falling Spoon, and Trembling Silhouette */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <defs>
              <radialGradient id="spoonGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F5BE7C" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#D97F3E" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Table Profile */}
            <rect x="220" y="880" width="320" height="14" rx="4" fill="#222B36" opacity="0.8" />
            <line x1="260" y1="894" x2="260" y2="1080" stroke="#222B36" strokeWidth="6" opacity="0.6" />
            <line x1="500" y1="894" x2="500" y2="1080" stroke="#222B36" strokeWidth="6" opacity="0.6" />

            {/* Water Glass on Table */}
            <rect x="300" y="820" width="45" height="60" rx="3" fill="none" stroke="#A6BFCE" strokeWidth="3" opacity="0.5" />
            <rect x="305" y="845" width="35" height="32" rx="2" fill="#7793AA" opacity="0.4" />

            {/* Floor Impact Ripple */}
            {frame >= 150 && (
              <ellipse
                cx="420"
                cy="1080"
                rx={60 * rippleScale}
                ry={18 * rippleScale}
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="2.5"
                opacity={rippleOpacity}
              />
            )}

            {/* The Falling Spoon */}
            <g
              transform={`translate(420, ${spoonDropY}) rotate(${spoonRotation})`}
              style={{ filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.5))" }}
            >
              <ellipse cx="0" cy="-35" rx="14" ry="24" fill="#F7F2E8" opacity="0.9" />
              <rect x="-3" y="-20" width="6" height="50" rx="3" fill="#F7F2E8" opacity="0.9" />
            </g>

            {/* Trembling Stooping Human Silhouette */}
            <g transform={`translate(640, ${1080 + shoulderTremble})`}>
              {/* Floor Shadow */}
              <ellipse cx="0" cy="0" rx="90" ry="16" fill="rgba(20, 24, 30, 0.45)" />

              {/* Legs stooping / kneeling */}
              <path
                d="M -30 0 L -45 -90 L -15 -170"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="24"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 20 0 L 10 -90 L 15 -170"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="22"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Bent Torso */}
              <path
                d="M 0 -170 Q -45 -250 -100 -290"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="38"
                strokeLinecap="round"
              />

              {/* Head bowed down */}
              <circle cx="-135" cy="-310" r="32" fill={SURREAL_PALETTE.charcoal} />

              {/* Reaching arm toward the spoon */}
              <path
                d="M -70 -260 L -140 -200 L -210 -110"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="18"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Floating Tear Embers (rising against gravity) */}
              {frame > 180 && (
                <>
                  <circle
                    cx="-160"
                    cy={-250 - ((frame * 1.5) % 180)}
                    r="4"
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={0.8}
                  />
                  <circle
                    cx="-140"
                    cy={-270 - (((frame + 45) * 1.8) % 190)}
                    r="3"
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={0.65}
                  />
                  <circle
                    cx="-180"
                    cy={-230 - (((frame + 90) * 1.3) % 170)}
                    r="4.5"
                    fill={SURREAL_PALETTE.ivory}
                    opacity={0.75}
                  />
                </>
              )}
            </g>
          </svg>

          {/* Status Label Pill */}
          <div
            style={{
              position: "absolute",
              top: 1140,
              backgroundColor: "rgba(20, 24, 30, 0.82)",
              padding: "12px 30px",
              borderRadius: 30,
              border: `1px solid ${SURREAL_PALETTE.amberSoft}`,
              fontFamily: SURREAL_FONTS.sans,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: SURREAL_PALETTE.amberBright,
              textTransform: "uppercase",
            }}
          >
            BEBAN AKUMULATIF: BATAS MAKSIMAL TERCAPAI
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 2: THE REPRESSION PILLAR & STRESS BOULDERS (760 - 1400)
          ===================================================================== */}
      {frame >= 760 && frame <= 1400 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: act2Opacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          {/* Header Typography */}
          <div style={{ marginTop: 160, textAlign: "center", width: 920 }}>
            <span
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.26em",
                color: SURREAL_PALETTE.amberBright,
                textTransform: "uppercase",
              }}
            >
              KAPASITAS ADAPTASI TUBUH
            </span>
            <h2
              style={{
                margin: "12px 0 0 0",
                fontFamily: SURREAL_FONTS.serif,
                fontSize: 42,
                fontWeight: 400,
                color: SURREAL_PALETTE.ivory,
                lineHeight: 1.35,
              }}
            >
              Otak dan Tubuh Memiliki Batas Beban yang Kerap Kau Abaikan.
            </h2>
          </div>

          {/* Stacked Stress Boulders and Pillar Graphic */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* The Concrete Column / Silhouette as Pillar */}
            <g transform="translate(540, 1080)">
              {/* Floor Base */}
              <rect x="-240" y="-10" width="480" height="20" rx="4" fill="#222B36" />
              <rect x="-180" y="-30" width="360" height="20" rx="3" fill="#273748" />

              {/* Upright Human Silhouette holding the stone slab */}
              <circle cx="0" cy="-380" r="32" fill={SURREAL_PALETTE.charcoal} />
              <rect x="-14" y="-340" width="28" height="210" rx="14" fill={SURREAL_PALETTE.charcoal} />
              {/* Arms holding the top slab */}
              <path
                d="M -14 -320 L -90 -390 L -120 -440"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="20"
                strokeLinecap="round"
              />
              <path
                d="M 14 -320 L 90 -390 L 120 -440"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="20"
                strokeLinecap="round"
              />
              {/* Legs rigid like columns */}
              <line x1="-35" y1="-130" x2="-45" y2="-30" stroke={SURREAL_PALETTE.charcoal} strokeWidth="24" strokeLinecap="round" />
              <line x1="35" y1="-130" x2="45" y2="-30" stroke={SURREAL_PALETTE.charcoal} strokeWidth="24" strokeLinecap="round" />

              {/* Stress architrave beam */}
              <rect x="-260" y="-460" width="520" height="24" rx="4" fill="#1C2836" />
            </g>

            {/* Boulder 1: Tekanan Pekerjaan */}
            {frame >= 800 && (
              <g transform={`translate(540, ${boulder1Y})`} opacity={boulder1Op}>
                <rect x="-220" y="-45" width="440" height="90" rx="12" fill="#2E4054" stroke="#526C83" strokeWidth="2" />
                <text x="0" y="8" fill="#F7F2E8" fontFamily={SURREAL_FONTS.sans} fontSize="20" fontWeight="700" letterSpacing="0.14em" textAnchor="middle">
                  TEKANAN PEKERJAAN & TANGGUNG JAWAB
                </text>
              </g>
            )}

            {/* Boulder 2: Ekspektasi Sosial */}
            {frame >= 880 && (
              <g transform={`translate(540, ${boulder2Y})`} opacity={boulder2Op}>
                <rect x="-190" y="-40" width="380" height="80" rx="12" fill="#273748" stroke="#526C83" strokeWidth="2" />
                <text x="0" y="7" fill="#D8D3C8" fontFamily={SURREAL_FONTS.sans} fontSize="19" fontWeight="700" letterSpacing="0.12em" textAnchor="middle">
                  EKSPEKTASI KELUARGA & LINGKUNGAN
                </text>
              </g>
            )}

            {/* Boulder 3: Konflik Batin */}
            {frame >= 960 && (
              <g transform={`translate(540, ${boulder3Y})`} opacity={boulder3Op}>
                <rect x="-160" y="-35" width="320" height="70" rx="12" fill="#1C2836" stroke="#D97F3E" strokeWidth="2" />
                <text x="0" y="6" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="18" fontWeight="700" letterSpacing="0.12em" textAnchor="middle">
                  KONFLIK BATIN YANG DIPENDAM
                </text>
              </g>
            )}

            {/* Boulder 4: Sendok Jatuh (The Micro Trigger on Top) */}
            {frame >= 1040 && (
              <g transform={`translate(540, ${boulder4Y})`} opacity={boulder4Op}>
                <rect x="-110" y="-28" width="220" height="56" rx="28" fill="#D97F3E" />
                <text x="0" y="6" fill="#14181E" fontFamily={SURREAL_FONTS.sans} fontSize="17" fontWeight="800" letterSpacing="0.16em" textAnchor="middle">
                  SENDOK JATUH
                </text>
              </g>
            )}
          </svg>

          {/* Critical Load Gauge */}
          <div
            style={{
              position: "absolute",
              top: 1140,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              width: 580,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.16em",
                color: SURREAL_PALETTE.ivoryMuted,
              }}
            >
              <span>ALLOSTATIC LOAD</span>
              <span style={{ color: SURREAL_PALETTE.amberBright }}>
                {Math.round(stressMeterFill)}% KAPASITAS
              </span>
            </div>
            <div
              style={{
                width: "100%",
                height: 10,
                backgroundColor: "rgba(20, 24, 30, 0.7)",
                borderRadius: 5,
                overflow: "hidden",
                border: "1px solid rgba(247, 242, 232, 0.2)",
              }}
            >
              <div
                style={{
                  width: `${stressMeterFill}%`,
                  height: "100%",
                  backgroundColor: SURREAL_PALETTE.amberBright,
                  borderRadius: 5,
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 3: THE OVERFLOWING GLASS VESSEL (1410 - 2290)
          ===================================================================== */}
      {frame >= 1410 && frame <= 2290 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: act3Opacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          {/* Header Typography */}
          <div style={{ marginTop: 160, textAlign: "center", width: 920 }}>
            <span
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.26em",
                color: SURREAL_PALETTE.amberBright,
                textTransform: "uppercase",
              }}
            >
              METAFORA BEJANA EMOSI
            </span>
            <h2
              style={{
                margin: "12px 0 0 0",
                fontFamily: SURREAL_FONTS.serif,
                fontSize: 42,
                fontWeight: 400,
                color: SURREAL_PALETTE.ivory,
                lineHeight: 1.35,
              }}
            >
              Bukan Soal Sendok yang Jatuh, Tapi Bejana yang Telah Penuh.
            </h2>
          </div>

          {/* SVG: Minimalist Glass Vessel with Rising Water & Falling Droplet */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <defs>
              <linearGradient id="vesselWater" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5BE7C" stopOpacity="0.85" />
                <stop offset="40%" stopColor="#7793AA" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3B5166" stopOpacity="0.95" />
              </linearGradient>
              <clipPath id="vesselClip">
                <path d="M 450 680 L 450 1020 Q 450 1060 490 1060 L 590 1060 Q 630 1060 630 1020 L 630 680 Z" />
              </clipPath>
            </defs>

            {/* Stand / Pedestal */}
            <rect x="410" y="1060" width="260" height="24" rx="4" fill="#222B36" />
            <rect x="430" y="1084" width="220" height="16" rx="3" fill="#1C2836" />

            {/* Glass Vessel Contour */}
            <path
              d="M 450 680 L 450 1020 Q 450 1060 490 1060 L 590 1060 Q 630 1060 630 1020 L 630 680"
              fill="none"
              stroke="#A6BFCE"
              strokeWidth="5"
              opacity="0.65"
            />

            {/* Measurement Ticks */}
            <line x1="435" y1="720" x2="445" y2="720" stroke="#F5BE7C" strokeWidth="3" />
            <text x="425" y="726" fill="#F5BE7C" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="700" textAnchor="end">100%</text>

            <line x1="435" y1="840" x2="445" y2="840" stroke="#A6BFCE" strokeWidth="2" opacity="0.6" />
            <text x="425" y="845" fill="#A6BFCE" fontFamily={SURREAL_FONTS.sans} fontSize="13" textAnchor="end">60%</text>

            <line x1="435" y1="960" x2="445" y2="960" stroke="#A6BFCE" strokeWidth="2" opacity="0.6" />
            <text x="425" y="965" fill="#A6BFCE" fontFamily={SURREAL_FONTS.sans} fontSize="13" textAnchor="end">20%</text>

            {/* Filled Water inside Vessel */}
            <g clipPath="url(#vesselClip)">
              <rect
                x="440"
                y={680 + waterLevel}
                width="200"
                height={400}
                fill="url(#vesselWater)"
              />
            </g>

            {/* The Last Droplet falling in slow motion */}
            {frame >= 1790 && frame <= 1870 && (
              <circle
                cx="540"
                cy={dropFallingY}
                r="7"
                fill={SURREAL_PALETTE.amberBright}
              />
            )}

            {/* Overflowing Liquid Cascades */}
            {overflowProgress > 0 && (
              <>
                {/* Left Cascade */}
                <path
                  d="M 450 690 Q 430 730 430 840 Q 430 960 410 1060"
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="5"
                  strokeDasharray="400"
                  strokeDashoffset={400 * (1 - overflowProgress)}
                  opacity="0.85"
                />
                {/* Right Cascade */}
                <path
                  d="M 630 690 Q 650 730 650 840 Q 650 960 670 1060"
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="5"
                  strokeDasharray="400"
                  strokeDashoffset={400 * (1 - overflowProgress)}
                  opacity="0.85"
                />
                {/* Impact Rings at Base */}
                <ellipse cx="410" cy="1060" rx="25" ry="8" fill="none" stroke="#F5BE7C" strokeWidth="2" opacity="0.8" />
                <ellipse cx="670" cy="1060" rx="25" ry="8" fill="none" stroke="#F5BE7C" strokeWidth="2" opacity="0.8" />
              </>
            )}

            {/* Human Silhouette watching the vessel */}
            <g transform="translate(820, 1080)">
              <ellipse cx="0" cy="0" rx="50" ry="12" fill="rgba(20,24,30,0.4)" />
              <line x1="-15" y1="-140" x2="-15" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="18" strokeLinecap="round" />
              <line x1="15" y1="-140" x2="15" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="18" strokeLinecap="round" />
              <rect x="-18" y="-300" width="36" height="170" rx="16" fill={SURREAL_PALETTE.charcoal} />
              <circle cx="0" cy="-340" r="28" fill={SURREAL_PALETTE.charcoal} />
              {/* Arm pointing slightly at the overflowing vessel */}
              <path d="M -15 -270 L -60 -240 L -90 -230" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="14" strokeLinecap="round" />
            </g>
          </svg>

          {/* Explanatory Badge */}
          <div
            style={{
              position: "absolute",
              top: 1140,
              backgroundColor: "rgba(20, 24, 30, 0.82)",
              padding: "14px 34px",
              borderRadius: 30,
              border: `1px solid ${SURREAL_PALETTE.amberSoft}`,
              fontFamily: SURREAL_FONTS.sans,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: SURREAL_PALETTE.amberBright,
              textTransform: "uppercase",
            }}
          >
            JERITAN DARI SERIBU LUKA KECIL YANG DIABAIKAN
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 4: THE EMERGENCY PRESSURE VALVE (2300 - 3000)
          ===================================================================== */}
      {frame >= 2300 && frame <= 3000 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: act4Opacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          {/* Header Typography */}
          <div style={{ marginTop: 160, textAlign: "center", width: 920 }}>
            <span
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.26em",
                color: SURREAL_PALETTE.amberBright,
                textTransform: "uppercase",
              }}
            >
              MEKANISME PERTAHANAN ALAMI
            </span>
            <h2
              style={{
                margin: "12px 0 0 0",
                fontFamily: SURREAL_FONTS.serif,
                fontSize: 42,
                fontWeight: 400,
                color: SURREAL_PALETTE.ivory,
                lineHeight: 1.35,
              }}
            >
              Air Mata adalah Katup Pengaman Agar Batinmu Tidak Meledak.
            </h2>
          </div>

          {/* SVG Pressure Gauge & Release Steam */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Minimalist Pressure Dial */}
            <g transform="translate(540, 780)">
              {/* Outer Ring */}
              <circle cx="0" cy="0" r="160" fill="#1C2836" stroke="#526C83" strokeWidth="8" />
              <circle cx="0" cy="0" r="140" fill="#222B36" />

              {/* Gauge Arc: Safe to Danger */}
              <path
                d="M -100 50 A 110 110 0 1 1 100 50"
                fill="none"
                stroke="#526C83"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M 50 -95 A 110 110 0 0 1 100 50"
                fill="none"
                stroke="#D97F3E"
                strokeWidth="12"
                strokeLinecap="round"
              />

              {/* Dial Pivot */}
              <circle cx="0" cy="0" r="16" fill="#F7F2E8" />

              {/* Dial Needle */}
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-105"
                stroke="#F5BE7C"
                strokeWidth="6"
                strokeLinecap="round"
                transform={`rotate(${needleAngle})`}
              />

              {/* Label */}
              <text x="0" y="70" fill="#D8D3C8" fontFamily={SURREAL_FONTS.sans} fontSize="16" fontWeight="700" letterSpacing="0.16em" textAnchor="middle">
                PRESSURE VALVE
              </text>
            </g>

            {/* Releasing Golden Steam / Mists */}
            <g transform="translate(540, 620)">
              <circle
                cx={Math.sin(frame * 0.1) * 20}
                cy={-40 * steamExpansion}
                r={35 * steamExpansion}
                fill="rgba(245, 190, 124, 0.18)"
              />
              <circle
                cx={Math.cos(frame * 0.12) * 35}
                cy={-90 * steamExpansion}
                r={50 * steamExpansion}
                fill="rgba(245, 190, 124, 0.12)"
              />
              <circle
                cx={Math.sin(frame * 0.08) * 45}
                cy={-150 * steamExpansion}
                r={70 * steamExpansion}
                fill="rgba(166, 191, 206, 0.15)"
              />
            </g>

            {/* Silhouette with Luminous Heart Center Breathing Deeply */}
            <g transform="translate(540, 1080)">
              <ellipse cx="0" cy="0" rx="70" ry="14" fill="rgba(20,24,30,0.4)" />
              <line x1="-20" y1="-140" x2="-20" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <line x1="20" y1="-140" x2="20" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <rect x="-24" y="-310" width="48" height="180" rx="20" fill={SURREAL_PALETTE.charcoal} />
              <circle cx="0" cy="-350" r="30" fill={SURREAL_PALETTE.charcoal} />

              {/* Glowing Heart Center (Relief & Catharsis) */}
              <circle
                cx="0"
                cy="-230"
                r={16 + Math.sin(frame * 0.1) * 3}
                fill={SURREAL_PALETTE.amberBright}
                opacity="0.9"
              />
              <circle
                cx="0"
                cy="-230"
                r={34 + Math.sin(frame * 0.1) * 6}
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="2"
                opacity="0.5"
              />
            </g>
          </svg>

          {/* Reframe Pill */}
          <div
            style={{
              position: "absolute",
              top: 1140,
              backgroundColor: "rgba(20, 24, 30, 0.82)",
              padding: "12px 30px",
              borderRadius: 30,
              border: `1px solid ${SURREAL_PALETTE.amberSoft}`,
              fontFamily: SURREAL_FONTS.sans,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: SURREAL_PALETTE.amberBright,
              textTransform: "uppercase",
            }}
          >
            MENANGIS BUKAN CENGENG • ITU MEKANISME SURVIVAL
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 5: PERMISSION TO BE HUMAN & OPEN EARTH (3010 - 3560)
          ===================================================================== */}
      {frame >= 3010 && frame <= 3560 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: act5Opacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          {/* Header Typography */}
          <div style={{ marginTop: 160, textAlign: "center", width: 920 }}>
            <span
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.26em",
                color: SURREAL_PALETTE.amberBright,
                textTransform: "uppercase",
              }}
            >
              HAK UNTUK MERASA LELAH
            </span>
            <h2
              style={{
                margin: "12px 0 0 0",
                fontFamily: SURREAL_FONTS.serif,
                fontSize: 42,
                fontWeight: 400,
                color: SURREAL_PALETTE.ivory,
                lineHeight: 1.35,
              }}
            >
              Lu Tidak Harus Selalu Menjadi Tiang Beton yang Menopang Segalanya.
            </h2>
          </div>

          {/* SVG Visual: Boulder Put Down on the Earth & Walking Free */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* The Heavy Boulder Safely Placed on Earth */}
            <g transform="translate(260, 1080)">
              <ellipse cx="0" cy="0" rx="90" ry="16" fill="rgba(20,24,30,0.5)" />
              <rect x="-80" y="-120" width="160" height="120" rx="16" fill="#2E4054" stroke="#526C83" strokeWidth="3" />
              <text x="0" y="-55" fill="#D8D3C8" fontFamily={SURREAL_FONTS.sans} fontSize="15" fontWeight="700" letterSpacing="0.14em" textAnchor="middle">
                BEBAN LAMA
              </text>
              <text x="0" y="-30" fill="#A6BFCE" fontFamily={SURREAL_FONTS.sans} fontSize="13" letterSpacing="0.1em" textAnchor="middle">
                (DILETAKKAN)
              </text>
            </g>

            {/* Silhouette walking peacefully away into open space */}
            <g transform={`translate(${walkerX}, 1080)`}>
              <ellipse cx="0" cy="0" rx="60" ry="14" fill="rgba(20,24,30,0.4)" />
              {/* Legs in natural relaxed stride */}
              <line x1="-15" y1="-140" x2="-35" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="18" strokeLinecap="round" />
              <line x1="15" y1="-140" x2="30" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="18" strokeLinecap="round" />
              <rect x="-18" y="-300" width="36" height="170" rx="16" fill={SURREAL_PALETTE.charcoal} />
              <circle cx="0" cy="-340" r="28" fill={SURREAL_PALETTE.charcoal} />
              {/* Arms swinging relaxed */}
              <line x1="-15" y1="-270" x2="-35" y2="-180" stroke={SURREAL_PALETTE.charcoal} strokeWidth="14" strokeLinecap="round" />
              <line x1="15" y1="-270" x2="35" y2="-180" stroke={SURREAL_PALETTE.charcoal} strokeWidth="14" strokeLinecap="round" />
            </g>
          </svg>

          {/* Validation Pill */}
          <div
            style={{
              position: "absolute",
              top: 1140,
              backgroundColor: "rgba(20, 24, 30, 0.82)",
              padding: "12px 30px",
              borderRadius: 30,
              border: `1px solid ${SURREAL_PALETTE.amberSoft}`,
              fontFamily: SURREAL_FONTS.sans,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: SURREAL_PALETTE.amberBright,
              textTransform: "uppercase",
            }}
          >
            MENGAKUI LELAH BUKAN TANDA LEMAH
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 6: DAWN OF SELF-COMPASSION (3570 - 4010)
          ===================================================================== */}
      {frame >= 3570 && frame <= 4010 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: act6Opacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          {/* Header Typography */}
          <div style={{ marginTop: 170, textAlign: "center", width: 920 }}>
            <span
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.26em",
                color: SURREAL_PALETTE.amberBright,
                textTransform: "uppercase",
              }}
            >
              KEDAMAIAN BATIN
            </span>
            <h2
              style={{
                margin: "12px 0 0 0",
                fontFamily: SURREAL_FONTS.serif,
                fontSize: 44,
                fontWeight: 400,
                color: SURREAL_PALETTE.ivory,
                lineHeight: 1.35,
              }}
            >
              Biarkan Air Matamu Mengalir. Tubuhmu Sedang Pulih.
            </h2>
          </div>

          {/* SVG Visual: Silhouette Looking Upward into Dawn Sky with Soft Amber Glow */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <defs>
              <radialGradient id="dawnAura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F5BE7C" stopOpacity={auraGlow} />
                <stop offset="100%" stopColor="#D97F3E" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Warm Dawn Glow behind Character */}
            <circle cx="540" cy="880" r="280" fill="url(#dawnAura)" />

            <g transform="translate(540, 1080)">
              <ellipse cx="0" cy="0" rx="75" ry="15" fill="rgba(20,24,30,0.45)" />
              <line x1="-18" y1="-140" x2="-18" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <line x1="18" y1="-140" x2="18" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <rect x="-22" y="-300" width="44" height="170" rx="18" fill={SURREAL_PALETTE.charcoal} />
              {/* Head tilted upward towards dawn sky */}
              <circle cx="10" cy="-345" r="28" fill={SURREAL_PALETTE.charcoal} />
              {/* Arms resting gently at sides */}
              <line x1="-18" y1="-280" x2="-35" y2="-170" stroke={SURREAL_PALETTE.charcoal} strokeWidth="15" strokeLinecap="round" />
              <line x1="18" y1="-280" x2="35" y2="-170" stroke={SURREAL_PALETTE.charcoal} strokeWidth="15" strokeLinecap="round" />
            </g>
          </svg>

          {/* Resolution Badge */}
          <div
            style={{
              position: "absolute",
              top: 1140,
              backgroundColor: "rgba(20, 24, 30, 0.82)",
              padding: "14px 34px",
              borderRadius: 30,
              border: `1px solid ${SURREAL_PALETTE.amberSoft}`,
              fontFamily: SURREAL_FONTS.sans,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: SURREAL_PALETTE.amberBright,
              textTransform: "uppercase",
            }}
          >
            TUBUHMU MENUNTUT HAKNYA UNTUK BERISTIRAHAT
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 7: SILENT OFFICIAL OUTRO LOCKUP (4020 - 4250)
          Tanpa narasi suara VO sama sekali. Hanya piano Scott Buckley & logo.
          ===================================================================== */}
      {frame >= 4020 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: act7Opacity,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          <AOERVERSEMinimalLockup frame={frame - 4020} opacity={1} />
        </div>
      )}

      {/* =====================================================================
          SUBTITLE CONTAINER (Crisp Typography within Safe Zone)
          ===================================================================== */}
      {showSubtitles && activeCue && frame < 4010 && (
        <div
          style={{
            position: "absolute",
            bottom: 165,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 100,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(20, 24, 30, 0.88)",
              border: "1px solid rgba(247, 242, 232, 0.16)",
              borderRadius: 22,
              padding: "24px 36px",
              boxShadow: "0 16px 40px rgba(0,0,0,0.4)",
              backdropFilter: "blur(14px)",
              textAlign: "center",
              maxWidth: 920,
            }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 32,
                fontWeight: 600,
                lineHeight: 1.45,
                color: SURREAL_PALETTE.ivory,
                letterSpacing: "-0.01em",
              }}
            >
              {activeCue.parts.map((p, idx) => (
                <span
                  key={idx}
                  style={
                    p.accent
                      ? {
                          color: SURREAL_PALETTE.amberText,
                          fontWeight: 700,
                        }
                      : {}
                  }
                >
                  {p.text}
                </span>
              ))}
            </p>
          </div>
        </div>
      )}

      {/* =====================================================================
          AUDIO SEQUENCES (Voiceover + BGM + SFX)
          ===================================================================== */}

      {/* 1. Background Music: Scott Buckley - Elementary (CC-BY 4.0) */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.22], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const fadeOut = interpolate(f, [4180, 4250], [0.22, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* Deep Calming Room Ambience */}
      <Audio
        src={staticFile("assets/aoerverse007/audio/ambience-gentle-wind.wav")}
        volume={0.08}
        loop
      />

      {/* 2. Voiceover Segments (Charon) */}
      <Sequence
        from={AOERVERSE_030_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_030_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse030/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_030_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_030_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse030/audio/vo-02-mechanism.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_030_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_030_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse030/audio/vo-03-psychology.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_030_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_030_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse030/audio/vo-04-reframe.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_030_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_030_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse030/audio/vo-05-therapy.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_030_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_030_CONFIG.audio.vo06.duration}
      >
        <Audio src={staticFile("assets/aoerverse030/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      {/* 3. Musical Pluck & Soft Transition SFX */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={760} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={1410} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={2300} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={3010} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={3570} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.3} />
      </Sequence>

      {/* Outro Logo Lockup Chime at 4020 */}
      <Sequence from={4020} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.32} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
