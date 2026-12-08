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
 * AOERVERSE EPISODE 031: THE PHANTOM LIFE
 * =============================================================================
 * Topic: The Phantom Life, Counterfactual Thinking & Grieving Unlived Choices
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 4420 frames (~147.33s @ 30 FPS)
 *
 * Story Arc (Continuous 2D Canvas & Completely Fresh Visuals):
 * - Act 1 (The Window of Counterfactuals: 20 - 770): Looking through window, floating ghost choices.
 * - Act 2 (The Forking Celestial Paths: 780 - 1525): 3 diverging cosmic paths, comparing reality.
 * - Act 3 (The Flawless Crystal Bubble: 1535 - 2370): The fantasy untouched by bills or heartbreaks.
 * - Act 4 (The Closing Doors: 2380 - 2960): Accepting that choosing one path means closing others.
 * - Act 5 (Grounded Presence: 2970 - 3680): Dissolving the ghost silhouettes, barefoot on earth.
 * - Act 6 (Dawn of Acceptance: 3690 - 4190): Embracing the imperfect present, warm sunrise aura.
 * - Act 7 (Silent Official Outro: 4200 - 4420): Pure piano & chime with official lockup (NO spoken VO).
 */

export const AOERVERSE_031_CONFIG = {
  id: "AOERVERSE-031",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 4420,
  stageY: 1080,
  audio: {
    vo01: { from: 20, duration: 734 }, // 20 - 754 (Hook: Menatap jendela & melamunkan versi hidup lain)
    vo02: { from: 780, duration: 725 }, // 780 - 1505 (Mekanisme: The Phantom Life & Counterfactual Thinking)
    vo03: { from: 1535, duration: 818 }, // 1535 - 2353 (Psikologi: Fantasi Sempurna Karena Belum Teruji)
    vo04: { from: 2380, duration: 561 }, // 2380 - 2941 (Reframe: Menutup Pintu Lain & Nilai Kehadiran)
    vo05: { from: 2970, duration: 689 }, // 2970 - 3659 (Digital Therapy: Berdamai & Diri yang Bernapas Hari Ini)
    vo06: { from: 3690, duration: 490 }, // 3690 - 4180 (Closing: Mencintai Hidup yang Nyata)
    // vo07 REMOVED per user directive: no spoken VO on outro
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Segment 1 (Hook: 20 - 754)
  {
    start: 20,
    end: 200,
    parts: [
      { text: "Pernah nggak, lu duduk diam " },
      { text: "menatap jendela...", accent: true },
    ],
  },
  {
    start: 205,
    end: 380,
    parts: [
      { text: "...lalu melamunkan " },
      { text: "versi hidup yang tidak pernah terjadi?", accent: true },
    ],
  },
  {
    start: 385,
    end: 580,
    parts: [
      { text: "'Gimana ya kalau dulu " },
      { text: "ambil beasiswa itu?", accent: true },
      { text: " Kalau nggak putus? Kalau berani pindah kota?'" },
    ],
  },
  {
    start: 585,
    end: 754,
    parts: [
      { text: "Lu merasa ada rindu yang aneh... pada " },
      { text: "kehidupan yang tak pernah lu jalani.", accent: true },
    ],
  },

  // Segment 2 (Mechanism: 780 - 1505)
  {
    start: 780,
    end: 980,
    parts: [
      { text: "Di dalam psikologi, fenomena ini disebut " },
      { text: "The Phantom Life.", accent: true },
    ],
  },
  {
    start: 985,
    end: 1220,
    parts: [
      { text: "Otak manusia punya kemampuan bernama " },
      { text: "Counterfactual Thinking,", accent: true },
      { text: " menciptakan simulasi realitas alternatif." },
    ],
  },
  {
    start: 1225,
    end: 1505,
    parts: [
      { text: "Kita terjebak membandingkan hari nyata yang lelah dengan " },
      { text: "bayangan hidup yang tampak sempurna.", accent: true },
    ],
  },

  // Segment 3 (Psychology: 1535 - 2353)
  {
    start: 1535,
    end: 1760,
    parts: [
      { text: "Tapi sadarkah lu " },
      { text: "kenapa hidup alternatif itu begitu indah?", accent: true },
    ],
  },
  {
    start: 1765,
    end: 2020,
    parts: [
      { text: "Karena ia " },
      { text: "tidak pernah nyata.", accent: true },
      { text: " Di sana tak ada tagihan, tak ada konflik, dan tak ada rasa hampa." },
    ],
  },
  {
    start: 2025,
    end: 2353,
    parts: [
      { text: "Lu jatuh cinta pada fantasi yang kebal terhadap luka... hanya karena " },
      { text: "tidak pernah teruji oleh kenyataan.", accent: true },
    ],
  },

  // Segment 4 (Reframe: 2380 - 2941)
  {
    start: 2380,
    end: 2630,
    parts: [
      { text: "Berduka untuk pilihan yang ditinggalkan itu " },
      { text: "sangat manusiawi.", accent: true },
    ],
  },
  {
    start: 2635,
    end: 2941,
    parts: [
      { text: "Tapi terus meratapi jalan masa lalu... perlahan mencuri " },
      { text: "kehadiranmu di dunia nyata.", accent: true },
    ],
  },

  // Segment 5 (Therapy: 2970 - 3659)
  {
    start: 2970,
    end: 3250,
    parts: [
      { text: "Mulai hari ini, " },
      { text: "berdamailah dengan jalan yang lu pilih.", accent: true },
    ],
  },
  {
    start: 3255,
    end: 3460,
    parts: [
      { text: "Versi di kepala itu tidak nyata. Yang nyata adalah " },
      { text: "dirimu yang bernapas hari ini.", accent: true },
    ],
  },
  {
    start: 3465,
    end: 3659,
    parts: [
      { text: "Masih ada ribuan peluang di depan sana. " },
      { text: "Lepaskan hantu masa lalu dengan rasa syukur.", accent: true },
    ],
  },

  // Segment 6 (Closing: 3690 - 4180)
  {
    start: 3690,
    end: 3920,
    parts: [
      { text: "Tarik napas panjang, dan " },
      { text: "lihatlah sekelilingmu.", accent: true },
    ],
  },
  {
    start: 3925,
    end: 4180,
    parts: [
      { text: "Hidup ini mungkin tidak sempurna... tapi inilah satu-satunya yang nyata, dan " },
      { text: "menunggu untuk kau cintai seutuhnya.", accent: true },
    ],
  },
];

export interface AOERVERSE031Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE031: React.FC<AOERVERSE031Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();

  // Background atmosphere interpolation
  const nightAmount = interpolate(
    frame,
    [0, 100, 770, 880, 2370, 2480, 3680, 3800, 4200],
    [0, 0.45, 0.45, 0.72, 0.65, 0.35, 0.15, 0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Active subtitle
  const activeCue = SUBTITLE_CUES.find(
    (cue) => frame >= cue.start && frame <= cue.end
  );

  // =========================================================================
  // ACT 1: THE WINDOW OF COUNTERFACTUALS (20 - 770)
  // Character seated by a window, floating glowing choice trails
  // =========================================================================
  const act1Opacity = interpolate(
    frame,
    [20, 60, 720, 770],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const ghostTrailOffset = (frame * 1.5) % 360;

  // =========================================================================
  // ACT 2: THE FORKING CELESTIAL PATHS (780 - 1525)
  // Diverging luminous branches in space (career, lover, reality)
  // =========================================================================
  const act2Opacity = interpolate(
    frame,
    [780, 830, 1475, 1525],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const pathProgress = interpolate(
    frame,
    [820, 1100],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 3: THE FLAWLESS CRYSTAL BUBBLE (1535 - 2370)
  // Floating sphere containing an idealized, sterile dreamworld
  // =========================================================================
  const act3Opacity = interpolate(
    frame,
    [1535, 1585, 2320, 2370],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const bubbleFloatY = Math.sin(frame * 0.05) * 14;

  // =========================================================================
  // ACT 4: THE CLOSING DOORS (2380 - 2960)
  // Corridors with closing translucent portals, one golden doorway remaining
  // =========================================================================
  const act4Opacity = interpolate(
    frame,
    [2380, 2430, 2910, 2960],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const doorCloseLeft = interpolate(
    frame,
    [2430, 2600],
    [0, 85],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const doorCloseRight = interpolate(
    frame,
    [2430, 2600],
    [0, 85],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 5: GROUNDED PRESENCE (2970 - 3680)
  // Footsteps on solid earth, releasing the ghost silhouettes to the stars
  // =========================================================================
  const act5Opacity = interpolate(
    frame,
    [2970, 3020, 3630, 3680],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const ghostDissolve = interpolate(
    frame,
    [3100, 3350],
    [0.75, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const ghostFloatUp = interpolate(
    frame,
    [3100, 3450],
    [0, -180],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 6: DAWN OF ACCEPTANCE (3690 - 4190)
  // Warm horizon, loving the real imperfect life
  // =========================================================================
  const act6Opacity = interpolate(
    frame,
    [3690, 3740, 4150, 4190],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const sunriseGlow = interpolate(
    frame,
    [3720, 3950, 4180],
    [0.35, 0.8, 0.55],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 7: SILENT OFFICIAL OUTRO (4200 - 4420)
  // =========================================================================
  const act7Opacity = interpolate(
    frame,
    [4200, 4250, 4390, 4420],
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
        <span>EP. 031 • THE PHANTOM LIFE</span>
      </div>

      {/* =====================================================================
          ACT 1: THE WINDOW OF COUNTERFACTUALS (20 - 770)
          ===================================================================== */}
      {frame >= 20 && frame <= 770 && (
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
                FANTASI REALITAS • COUNTERFACTUAL THINKING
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
                UNLIVED CHOICES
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
              "Gimana ya kalau dulu ambil beasiswa itu? Kalau dulu nggak putus?
              Merasa ada rindu yang ganjil... pada hidup yang tak pernah dijalani."
            </p>
          </div>

          {/* SVG Visual: Minimalist Window Arch, Sitting Silhouette, Diverging Celestial Trails */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* The Great Window Arch */}
            <path
              d="M 280 1080 L 280 650 Q 280 500 440 500 L 640 500 Q 800 500 800 650 L 800 1080 Z"
              fill="rgba(34, 43, 54, 0.3)"
              stroke="#526C83"
              strokeWidth="4"
            />
            {/* Window Sill */}
            <rect x="240" y="1065" width="600" height="24" rx="4" fill="#222B36" />

            {/* Ghost Light Trails Drifting Out of Window */}
            <path
              d={`M 540 650 Q 420 540 340 ${420 - (ghostTrailOffset % 120)}`}
              fill="none"
              stroke={SURREAL_PALETTE.amberBright}
              strokeWidth="2.5"
              strokeDasharray="8 12"
              opacity="0.75"
            />
            <path
              d={`M 540 650 Q 660 540 740 ${420 - ((ghostTrailOffset + 60) % 120)}`}
              fill="none"
              stroke="#A6BFCE"
              strokeWidth="2.5"
              strokeDasharray="8 12"
              opacity="0.65"
            />

            {/* Silhouette seated on Window Sill leaning forward */}
            <g transform="translate(500, 1070)">
              <ellipse cx="0" cy="0" rx="60" ry="12" fill="rgba(20,24,30,0.5)" />
              {/* Crossed / seated legs */}
              <path
                d="M -30 0 L -60 -40 L -20 -70"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 10 0 L -20 -30 L 20 -70"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Torso leaning towards window pane */}
              <path
                d="M 0 -70 Q 30 -160 50 -240"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="34"
                strokeLinecap="round"
              />
              {/* Head resting chin on hand */}
              <circle cx="65" cy="-285" r="30" fill={SURREAL_PALETTE.charcoal} />
              {/* Arm propped up */}
              <path
                d="M 35 -210 L 80 -180 L 70 -265"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Floating Choice Labels in the Sky */}
            <g transform="translate(320, 480)">
              <rect x="-80" y="-18" width="160" height="36" rx="18" fill="rgba(20, 24, 30, 0.75)" stroke="#D97F3E" strokeWidth="1.5" />
              <text x="0" y="5" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="13" fontWeight="700" letterSpacing="0.1em" textAnchor="middle">
                PILIAN A: PINDAH KOTA
              </text>
            </g>

            <g transform="translate(760, 480)">
              <rect x="-80" y="-18" width="160" height="36" rx="18" fill="rgba(20, 24, 30, 0.75)" stroke="#A6BFCE" strokeWidth="1.5" />
              <text x="0" y="5" fill="#F7F2E8" fontFamily={SURREAL_FONTS.sans} fontSize="13" fontWeight="700" letterSpacing="0.1em" textAnchor="middle">
                PILIHAN B: BEASISWA
              </text>
            </g>
          </svg>

          {/* Status Badge */}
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
            MERINDUKAN HIDUP YANG TAK PERNAH TERJADI
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 2: THE FORKING CELESTIAL PATHS (780 - 1525)
          ===================================================================== */}
      {frame >= 780 && frame <= 1525 && (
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
              SIMULASI PIKIRAN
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
              The Phantom Life: Membandingkan Realitas dengan Ilusi Sempurna.
            </h2>
          </div>

          {/* SVG Visual: Central Pathway Diverging into 3 Branches */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Trunk Path (Reality Ground) */}
            <path
              d="M 540 1080 L 540 850"
              fill="none"
              stroke="#F7F2E8"
              strokeWidth="10"
              strokeLinecap="round"
            />

            {/* Left Branch: Ghost Career in Alternate City */}
            <path
              d="M 540 850 Q 420 720 280 560"
              fill="none"
              stroke="#D97F3E"
              strokeWidth="5"
              strokeDasharray="600"
              strokeDashoffset={600 * (1 - pathProgress)}
              strokeLinecap="round"
            />
            {pathProgress > 0.8 && (
              <g transform="translate(280, 530)">
                <circle cx="0" cy="0" r="16" fill="#D97F3E" opacity="0.8" />
                <rect x="-90" y="-45" width="180" height="34" rx="17" fill="rgba(20,24,30,0.85)" stroke="#D97F3E" strokeWidth="1.5" />
                <text x="0" y="-23" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="12" fontWeight="700" letterSpacing="0.1em" textAnchor="middle">
                  JALAN KARIER LAIN
                </text>
              </g>
            )}

            {/* Center Branch: The Real Grounded Life */}
            <path
              d="M 540 850 L 540 500"
              fill="none"
              stroke="#F7F2E8"
              strokeWidth="8"
              strokeDasharray="400"
              strokeDashoffset={400 * (1 - pathProgress)}
              strokeLinecap="round"
            />
            {pathProgress > 0.8 && (
              <g transform="translate(540, 460)">
                <circle cx="0" cy="0" r="18" fill="#F7F2E8" />
                <rect x="-105" y="-45" width="210" height="34" rx="17" fill="#D97F3E" />
                <text x="0" y="-23" fill="#14181E" fontFamily={SURREAL_FONTS.sans} fontSize="13" fontWeight="800" letterSpacing="0.12em" textAnchor="middle">
                  REALITAS SAAT INI (NYATA)
                </text>
              </g>
            )}

            {/* Right Branch: Ghost Relationship */}
            <path
              d="M 540 850 Q 660 720 800 560"
              fill="none"
              stroke="#A6BFCE"
              strokeWidth="5"
              strokeDasharray="600"
              strokeDashoffset={600 * (1 - pathProgress)}
              strokeLinecap="round"
            />
            {pathProgress > 0.8 && (
              <g transform="translate(800, 530)">
                <circle cx="0" cy="0" r="16" fill="#A6BFCE" opacity="0.8" />
                <rect x="-95" y="-45" width="190" height="34" rx="17" fill="rgba(20,24,30,0.85)" stroke="#A6BFCE" strokeWidth="1.5" />
                <text x="0" y="-23" fill="#F7F2E8" fontFamily={SURREAL_FONTS.sans} fontSize="12" fontWeight="700" letterSpacing="0.1em" textAnchor="middle">
                  HUBUNGAN ALTERNATIF
                </text>
              </g>
            )}

            {/* Silhouette standing at the origin of choice */}
            <g transform="translate(540, 1080)">
              <ellipse cx="0" cy="0" rx="60" ry="14" fill="rgba(20,24,30,0.45)" />
              <line x1="-16" y1="-140" x2="-16" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <line x1="16" y1="-140" x2="16" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <rect x="-22" y="-300" width="44" height="170" rx="18" fill={SURREAL_PALETTE.charcoal} />
              <circle cx="0" cy="-340" r="28" fill={SURREAL_PALETTE.charcoal} />
            </g>
          </svg>

          {/* Bottom Metaphor Card */}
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
            MEMBANDINGKAN REALITAS DENGAN ILUSI TANPA CELA
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 3: THE FLAWLESS CRYSTAL BUBBLE (1535 - 2370)
          ===================================================================== */}
      {frame >= 1535 && frame <= 2370 && (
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
              ILUSI KESEMPURNAAN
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
              Hidup Alternatif Terasa Sempurna Hanya Karena Tidak Pernah Nyata.
            </h2>
          </div>

          {/* SVG Visual: Floating Crystal Sphere with Idealized Miniature Horizon */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <defs>
              <radialGradient id="crystalGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F5BE7C" stopOpacity="0.45" />
                <stop offset="70%" stopColor="#7793AA" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#222B36" stopOpacity="0.8" />
              </radialGradient>
            </defs>

            {/* Floating Crystalline Sphere */}
            <g transform={`translate(540, ${760 + bubbleFloatY})`}>
              {/* Outer Glow Halo */}
              <circle cx="0" cy="0" r="185" fill="none" stroke={SURREAL_PALETTE.amberBright} strokeWidth="1.5" strokeDasharray="6 8" opacity="0.6" />
              {/* Sphere Body */}
              <circle cx="0" cy="0" r="160" fill="url(#crystalGlow)" stroke="#A6BFCE" strokeWidth="4" />

              {/* Miniature flawless sun inside the bubble */}
              <circle cx="-30" cy="-40" r="28" fill="#F8C98E" opacity="0.85" />
              <path d="M -160 50 Q 0 20 160 50 Z" fill="#2E4054" opacity="0.9" />

              {/* Labels circling the bubble */}
              <g transform="translate(0, 110)">
                <rect x="-110" y="-16" width="220" height="32" rx="16" fill="rgba(20,24,30,0.85)" stroke="#526C83" strokeWidth="1" />
                <text x="0" y="4" fill="#D8D3C8" fontFamily={SURREAL_FONTS.sans} fontSize="13" fontWeight="700" letterSpacing="0.1em" textAnchor="middle">
                  TANPA BIAYA • TANPA KONFLIK
                </text>
              </g>
            </g>

            {/* Silhouette reaching hand toward the bubble */}
            <g transform="translate(320, 1080)">
              <ellipse cx="0" cy="0" rx="60" ry="14" fill="rgba(20,24,30,0.45)" />
              <line x1="-16" y1="-140" x2="-16" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <line x1="16" y1="-140" x2="16" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <rect x="-22" y="-300" width="44" height="170" rx="18" fill={SURREAL_PALETTE.charcoal} />
              <circle cx="0" cy="-340" r="28" fill={SURREAL_PALETTE.charcoal} />
              {/* Reaching arm toward crystal sphere */}
              <path d="M 18 -260 L 90 -240 L 170 -260" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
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
            KEBAL KARENA BELUM PERNAH DIUJI REALITAS
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 4: THE CLOSING DOORS (2380 - 2960)
          ===================================================================== */}
      {frame >= 2380 && frame <= 2960 && (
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
              KONSEKUENSI PILIHAN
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
              Memilih Satu Pintu Berarti Merelakan Pintu Lainnya Tertutup.
            </h2>
          </div>

          {/* SVG Visual: Corridors of Portals with Shutter Doors */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Left Doorway (Closing) */}
            <g transform="translate(260, 840)">
              <text x="0" y="-200" fill="#A6BFCE" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="700" letterSpacing="0.1em" textAnchor="middle">
                PINTU MASA LALU
              </text>
              <rect x="-85" y="-180" width="170" height="320" rx="16" fill="#1C2836" stroke="#526C83" strokeWidth="3" />
              {/* Shutter sliding shut */}
              <rect x="-85" y="-180" width={doorCloseLeft * 2} height="320" rx="16" fill="#222B36" opacity="0.9" />
            </g>

            {/* Right Doorway (Closing) */}
            <g transform="translate(820, 840)">
              <text x="0" y="-200" fill="#A6BFCE" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="700" letterSpacing="0.1em" textAnchor="middle">
                PINTU ALTERNATIF
              </text>
              <rect x="-85" y="-180" width="170" height="320" rx="16" fill="#1C2836" stroke="#526C83" strokeWidth="3" />
              {/* Shutter sliding shut */}
              <rect x={85 - doorCloseRight * 2} y="-180" width={doorCloseRight * 2} height="320" rx="16" fill="#222B36" opacity="0.9" />
            </g>

            {/* Center Golden Portal (The Single Chosen Real Doorway) */}
            <g transform="translate(540, 820)">
              <text x="0" y="-230" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="15" fontWeight="800" letterSpacing="0.14em" textAnchor="middle">
                PINTU YANG KAU JALANI
              </text>
              <rect x="-105" y="-210" width="210" height="360" rx="20" fill="rgba(245, 190, 124, 0.2)" stroke="#F5BE7C" strokeWidth="5" />
              {/* Inner Radiant Light */}
              <rect x="-85" y="-190" width="170" height="320" rx="14" fill="rgba(245, 190, 124, 0.35)" />
            </g>

            {/* Silhouette walking forward toward the golden doorway */}
            <g transform="translate(540, 1080)">
              <ellipse cx="0" cy="0" rx="60" ry="14" fill="rgba(20,24,30,0.5)" />
              <line x1="-16" y1="-140" x2="-24" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="18" strokeLinecap="round" />
              <line x1="16" y1="-140" x2="24" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="18" strokeLinecap="round" />
              <rect x="-20" y="-300" width="40" height="170" rx="18" fill={SURREAL_PALETTE.charcoal} />
              <circle cx="0" cy="-340" r="28" fill={SURREAL_PALETTE.charcoal} />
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
            JANGAN BIARKAN MASA LALU MENCURI KEHADIRANMU
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 5: GROUNDED PRESENCE (2970 - 3680)
          ===================================================================== */}
      {frame >= 2970 && frame <= 3680 && (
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
              KEHADIRAN DI MASA KINI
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
              Yang Nyata Adalah Dirimu yang Sedang Bernapas Hari Ini.
            </h2>
          </div>

          {/* SVG Visual: Ghost Silhouettes Floating Up into Stars & Real Human Standing Firm */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Dissolving Ghost 1 (Left) */}
            {ghostDissolve > 0.05 && (
              <g
                transform={`translate(320, ${900 + ghostFloatUp})`}
                opacity={ghostDissolve}
              >
                <circle cx="0" cy="-220" r="22" fill="#A6BFCE" />
                <line x1="0" y1="-190" x2="0" y2="-60" stroke="#A6BFCE" strokeWidth="14" strokeLinecap="round" />
                <line x1="-12" y1="-60" x2="-25" y2="40" stroke="#A6BFCE" strokeWidth="12" strokeLinecap="round" />
                <line x1="12" y1="-60" x2="25" y2="40" stroke="#A6BFCE" strokeWidth="12" strokeLinecap="round" />
              </g>
            )}

            {/* Dissolving Ghost 2 (Right) */}
            {ghostDissolve > 0.05 && (
              <g
                transform={`translate(760, ${900 + ghostFloatUp})`}
                opacity={ghostDissolve}
              >
                <circle cx="0" cy="-220" r="22" fill="#D97F3E" />
                <line x1="0" y1="-190" x2="0" y2="-60" stroke="#D97F3E" strokeWidth="14" strokeLinecap="round" />
                <line x1="-12" y1="-60" x2="-25" y2="40" stroke="#D97F3E" strokeWidth="12" strokeLinecap="round" />
                <line x1="12" y1="-60" x2="25" y2="40" stroke="#D97F3E" strokeWidth="12" strokeLinecap="round" />
              </g>
            )}

            {/* Central Grounded Real Human with Luminous Heart */}
            <g transform="translate(540, 1080)">
              <ellipse cx="0" cy="0" rx="80" ry="16" fill="rgba(20,24,30,0.5)" />
              <line x1="-18" y1="-140" x2="-18" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <line x1="18" y1="-140" x2="18" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <rect x="-22" y="-300" width="44" height="170" rx="18" fill={SURREAL_PALETTE.charcoal} />
              <circle cx="0" cy="-340" r="28" fill={SURREAL_PALETTE.charcoal} />

              {/* Glowing Heart Center */}
              <circle cx="0" cy="-220" r="14" fill={SURREAL_PALETTE.amberBright} />
              <circle cx="0" cy="-220" r="28" fill="none" stroke={SURREAL_PALETTE.amberBright} strokeWidth="2" opacity="0.6" />
            </g>
          </svg>

          {/* Catharsis Pill */}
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
            LEPASKAN HANTU MASA LALU DENGAN RASA SYUKUR
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 6: DAWN OF ACCEPTANCE (3690 - 4190)
          ===================================================================== */}
      {frame >= 3690 && frame <= 4190 && (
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
              SATU-SATUNYA HIDUP YANG NYATA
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
              Mencintai Hidup yang Sedang Ada di Depan Matamu.
            </h2>
          </div>

          {/* SVG Visual: Warm Sunrise Atmosphere over Horizon */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <defs>
              <radialGradient id="phantomSunrise" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F5BE7C" stopOpacity={sunriseGlow} />
                <stop offset="100%" stopColor="#D97F3E" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Sunrise Halo on Horizon */}
            <circle cx="540" cy="980" r="320" fill="url(#phantomSunrise)" />

            <g transform="translate(540, 1080)">
              <ellipse cx="0" cy="0" rx="75" ry="15" fill="rgba(20,24,30,0.45)" />
              <line x1="-18" y1="-140" x2="-18" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <line x1="18" y1="-140" x2="18" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <rect x="-22" y="-300" width="44" height="170" rx="18" fill={SURREAL_PALETTE.charcoal} />
              {/* Head tilted forward peacefully */}
              <circle cx="0" cy="-345" r="28" fill={SURREAL_PALETTE.charcoal} />
              {/* Hands resting peacefully in front */}
              <path d="M -18 -260 L -30 -200 L 0 -185 L 30 -200 L 18 -260" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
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
            MENUNGGU UNTUK KAU CINTAI SEUTUHNYA
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 7: SILENT OFFICIAL OUTRO LOCKUP (4200 - 4420)
          Tanpa narasi suara VO sama sekali. Hanya piano Scott Buckley & logo.
          ===================================================================== */}
      {frame >= 4200 && (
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
          <AOERVERSEMinimalLockup frame={frame - 4200} opacity={1} />
        </div>
      )}

      {/* =====================================================================
          SUBTITLE CONTAINER (Crisp Typography within Safe Zone)
          ===================================================================== */}
      {showSubtitles && activeCue && frame < 4190 && (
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
            const fadeOut = interpolate(f, [4350, 4420], [0.22, 0], {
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
        from={AOERVERSE_031_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_031_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse031/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_031_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_031_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse031/audio/vo-02-mechanism.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_031_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_031_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse031/audio/vo-03-psychology.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_031_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_031_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse031/audio/vo-04-reframe.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_031_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_031_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse031/audio/vo-05-therapy.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_031_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_031_CONFIG.audio.vo06.duration}
      >
        <Audio src={staticFile("assets/aoerverse031/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      {/* 3. Musical Pluck & Soft Transition SFX */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={780} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={1535} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={2380} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={2970} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={3690} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.3} />
      </Sequence>

      {/* Outro Logo Lockup Chime at 4200 */}
      <Sequence from={4200} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.32} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
