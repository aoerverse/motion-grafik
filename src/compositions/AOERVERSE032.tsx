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
 * AOERVERSE EPISODE 032: ALEXITHYMIA
 * =============================================================================
 * Topic: Alexithymia, Refleks 'Gak Apa-Apa' & Lupa Cara Menamai Perasaan
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 4050 frames (~135.00s @ 30 FPS)
 *
 * Story Arc (Continuous 2D Canvas & Completely Fresh Visuals):
 * - Act 1 (The "Gak Apa-Apa" Reflex: 20 - 640): Dialogue bubbles, tangled chest knots, numbness reflex.
 * - Act 2 (The Broken Compass: 650 - 1270): Spinning compass needle, broken wire between heart & vocabulary.
 * - Act 3 (The Armor of Childhood: 1280 - 2005): Protective ice shell, childhood invalidation roots.
 * - Act 4 (The Buried Volcano: 2015 - 2670): Somatic symptoms of unexpressed feelings (fatigue, tension).
 * - Act 5 (Hand on the Chest: 2680 - 3375): Listening to heartbeats, melting the numbness with self-compassion.
 * - Act 6 (Not a Robot: 3385 - 3820): Breathing human presence, validating emotions.
 * - Act 7 (Silent Official Outro: 3830 - 4050): Pure piano & chime with official lockup (NO spoken VO).
 */

export const AOERVERSE_032_CONFIG = {
  id: "AOERVERSE-032",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 4050,
  stageY: 1080,
  audio: {
    vo01: { from: 20, duration: 599 }, // 20 - 619 (Hook: Dada sesak & refleks 'gak apa-apa')
    vo02: { from: 650, duration: 601 }, // 650 - 1251 (Mekanisme: Alexithymia & Sambungan Terputus)
    vo03: { from: 1280, duration: 706 }, // 1280 - 1986 (Psikologi: Akar Masa Lalu & Lebih Aman Mati Rasa)
    vo04: { from: 2015, duration: 637 }, // 2015 - 2652 (Reframe: Emosi Terkubur Hidup-Hidup & Gejala Fisik)
    vo05: { from: 2680, duration: 678 }, // 2680 - 3358 (Digital Therapy: Tangan di Dada & Izin Belum Tahu)
    vo06: { from: 3385, duration: 416 }, // 3385 - 3801 (Closing: Bukan Robot & Perasaanmu Valid)
    // vo07 REMOVED per user directive: no spoken VO on outro
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Segment 1 (Hook: 20 - 619)
  {
    start: 20,
    end: 180,
    parts: [
      { text: "Pernah nggak, pas dada lu terasa sesak " },
      { text: "dan pikiran kacau...", accent: true },
    ],
  },
  {
    start: 185,
    end: 370,
    parts: [
      { text: "...lalu ada orang bertanya: 'Lu kenapa?' dan refleksmu selalu: " },
      { text: "'Gak apa-apa, kok'?", accent: true },
    ],
  },
  {
    start: 375,
    end: 619,
    parts: [
      { text: "Bukan ingin bohong. Tapi di dalam kepala, lu bingung: " },
      { text: "sebenarnya apa yang sedang gue rasakan?", accent: true },
    ],
  },

  // Segment 2 (Mechanism: 650 - 1251)
  {
    start: 650,
    end: 870,
    parts: [
      { text: "Di dalam psikologi, ketidakmampuan menamai emosi ini disebut " },
      { text: "Alexithymia.", accent: true },
    ],
  },
  {
    start: 875,
    end: 1060,
    parts: [
      { text: "Tubuhmu bereaksi—" },
      { text: "jantung berdegup, bahu tegang,", accent: true },
      { text: " atau tenggorokan tercekat." },
    ],
  },
  {
    start: 1065,
    end: 1251,
    parts: [
      { text: "Tapi sambungan antara sensasi fisik dengan kosa kata emosi... " },
      { text: "seolah terputus tanpa jejak.", accent: true },
    ],
  },

  // Segment 3 (Psychology: 1280 - 1986)
  {
    start: 1280,
    end: 1500,
    parts: [
      { text: "Kondisi ini bukan kebetulan. Ini adalah " },
      { text: "mekanisme bertahan hidup", accent: true },
      { text: " dari masa lalu." },
    ],
  },
  {
    start: 1505,
    end: 1740,
    parts: [
      { text: "Mungkin dulu saat menangis atau marah, lu " },
      { text: "disuruh diam", accent: true },
      { text: " atau dianggap merepotkan." },
    ],
  },
  {
    start: 1745,
    end: 1986,
    parts: [
      { text: "Otakmu menyimpulkan: daripada diabaikan, " },
      { text: "lebih aman untuk mati rasa.", accent: true },
    ],
  },

  // Segment 4 (Reframe: 2015 - 2652)
  {
    start: 2015,
    end: 2250,
    parts: [
      { text: "Masalahnya, emosi yang tak diberi nama " },
      { text: "tidak pernah benar-benar hilang.", accent: true },
    ],
  },
  {
    start: 2255,
    end: 2450,
    parts: [
      { text: "Ia tidak mati, ia hanya " },
      { text: "terkubur hidup-hidup", accent: true },
      { text: " di dalam tubuhmu." },
    ],
  },
  {
    start: 2455,
    end: 2652,
    parts: [
      { text: "Tubuhmu menampungnya dalam bentuk " },
      { text: "lelah kronis, migrain, dan rasa hampa.", accent: true },
    ],
  },

  // Segment 5 (Therapy: 2680 - 3358)
  {
    start: 2680,
    end: 2910,
    parts: [
      { text: "Mulai hari ini, lu " },
      { text: "nggak harus langsung paham", accent: true },
      { text: " segalanya." },
    ],
  },
  {
    start: 2915,
    end: 3150,
    parts: [
      { text: "Cukup " },
      { text: "letakkan tangan di dadamu,", accent: true },
      { text: " rasakan detaknya, dan akui rasa lelahmu." },
    ],
  },
  {
    start: 3155,
    end: 3358,
    parts: [
      { text: "'Gue belum tahu gue kenapa... tapi gue tahu gue sedang tidak baik-baik saja, " },
      { text: "dan itu wajar.'", accent: true },
    ],
  },

  // Segment 6 (Closing: 3385 - 3801)
  {
    start: 3385,
    end: 3590,
    parts: [
      { text: "Tarik napas perlahan, dan " },
      { text: "dengarkan tubuhmu kembali.", accent: true },
    ],
  },
  {
    start: 3595,
    end: 3801,
    parts: [
      { text: "Lu bukan robot. " },
      { text: "Perasaanmu valid...", accent: true },
      { text: " dan pantas diberi ruang untuk didengar." },
    ],
  },
];

export interface AOERVERSE032Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE032: React.FC<AOERVERSE032Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();

  // Background atmosphere interpolation
  const nightAmount = interpolate(
    frame,
    [0, 100, 640, 750, 2015, 2150, 3380, 3500, 3900],
    [0, 0.45, 0.45, 0.72, 0.65, 0.35, 0.15, 0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Active subtitle
  const activeCue = SUBTITLE_CUES.find(
    (cue) => frame >= cue.start && frame <= cue.end
  );

  // =========================================================================
  // ACT 1: THE "GAK APA-APA" REFLEX (20 - 640)
  // Question bubble vs reply bubble, swirling knot in the chest
  // =========================================================================
  const act1Opacity = interpolate(
    frame,
    [20, 60, 590, 640],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const chestKnotScale = interpolate(
    frame,
    [100, 400],
    [0.6, 1.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 2: THE BROKEN COMPASS & DISCONNECTED SIGNALS (650 - 1270)
  // Spinning compass needle unable to settle on an emotional label
  // =========================================================================
  const act2Opacity = interpolate(
    frame,
    [650, 700, 1220, 1270],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const needleRotation = interpolate(
    frame,
    [700, 950, 1150],
    [0, 620, 780],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 3: THE ARMOR OF CHILDHOOD (1280 - 2005)
  // Translucent ice/stone shield freezing the heart to stay safe
  // =========================================================================
  const act3Opacity = interpolate(
    frame,
    [1280, 1330, 1955, 2005],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const iceShieldThickness = interpolate(
    frame,
    [1350, 1650],
    [10, 28],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 4: THE BURIED VOLCANO (2015 - 2670)
  // Somatic cracks and symptoms rising from unexpressed emotions
  // =========================================================================
  const act4Opacity = interpolate(
    frame,
    [2015, 2065, 2620, 2670],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const fissureProgress = interpolate(
    frame,
    [2080, 2350],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 5: HAND ON THE CHEST (2680 - 3375)
  // Gentle touch on heart, rhythmic pulse ripples melting the numbness
  // =========================================================================
  const act5Opacity = interpolate(
    frame,
    [2680, 2730, 3325, 3375],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const heartbeatPulse = Math.sin((frame - 2680) * 0.18);
  const pulseScale = interpolate(heartbeatPulse, [-1, 1], [0.92, 1.15]);

  // =========================================================================
  // ACT 6: NOT A ROBOT & BREATHING HUMAN (3385 - 3820)
  // Warm dawn horizon, chest open to the air, validating self
  // =========================================================================
  const act6Opacity = interpolate(
    frame,
    [3385, 3435, 3780, 3820],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const dawnAura = interpolate(
    frame,
    [3400, 3600, 3800],
    [0.3, 0.75, 0.5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 7: SILENT OFFICIAL OUTRO (3830 - 4050)
  // =========================================================================
  const act7Opacity = interpolate(
    frame,
    [3830, 3880, 4020, 4050],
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
        <span>EP. 032 • ALEXITHYMIA</span>
      </div>

      {/* =====================================================================
          ACT 1: THE "GAK APA-APA" REFLEX (20 - 640)
          ===================================================================== */}
      {frame >= 20 && frame <= 640 && (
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
                REFLEKS BERTAHAN • EMOTIONAL INTELLECTUALIZATION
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
                NUMB REFLEX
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
              "Bukan karena berniat berbohong. Tapi di dalam kepalamu, kau benar-benar
              kehilangan kosa kata untuk menamai apa yang sedang bergolak."
            </p>
          </div>

          {/* SVG Visual: Dialogue Balloons & Silhouette with Tangled Chest Knot */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* External Question Speech Bubble */}
            <g transform="translate(320, 640)">
              <rect x="-100" y="-35" width="200" height="70" rx="20" fill="rgba(34, 43, 54, 0.85)" stroke="#526C83" strokeWidth="2" />
              <text x="0" y="8" fill="#D8D3C8" fontFamily={SURREAL_FONTS.sans} fontSize="20" fontWeight="700" letterSpacing="0.08em" textAnchor="middle">
                "Lu kenapa?"
              </text>
              <polygon points="40,35 60,55 50,35" fill="rgba(34, 43, 54, 0.85)" />
            </g>

            {/* Reflex Answer Speech Bubble */}
            <g transform="translate(740, 640)">
              <rect x="-130" y="-35" width="260" height="70" rx="20" fill="rgba(217, 127, 62, 0.25)" stroke="#D97F3E" strokeWidth="2.5" />
              <text x="0" y="8" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="20" fontWeight="800" letterSpacing="0.08em" textAnchor="middle">
                "Gak apa-apa, kok."
              </text>
              <polygon points="-40,35 -60,55 -50,35" fill="#D97F3E" opacity="0.6" />
            </g>

            {/* Silhouette standing in contemplation */}
            <g transform="translate(540, 1080)">
              <ellipse cx="0" cy="0" rx="65" ry="15" fill="rgba(20,24,30,0.5)" />
              <line x1="-16" y1="-140" x2="-16" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <line x1="16" y1="-140" x2="16" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <rect x="-22" y="-300" width="44" height="170" rx="18" fill={SURREAL_PALETTE.charcoal} />
              <circle cx="0" cy="-340" r="28" fill={SURREAL_PALETTE.charcoal} />

              {/* Tangled chest cluster inside the silhouette */}
              <g transform="translate(0, -220)">
                <circle
                  cx="0"
                  cy="0"
                  r={22 * chestKnotScale}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="3"
                  strokeDasharray="4 6"
                  opacity="0.85"
                />
                <circle
                  cx="0"
                  cy="0"
                  r={12 * chestKnotScale}
                  fill="none"
                  stroke="#A6BFCE"
                  strokeWidth="2.5"
                  opacity="0.75"
                />
              </g>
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
            SENSOR RASA TERPUTUS DARI KOSA KATA
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 2: THE BROKEN COMPASS & DISCONNECTED SIGNALS (650 - 1270)
          ===================================================================== */}
      {frame >= 650 && frame <= 1270 && (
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
              SINYAL YANG TERPUTUS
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
              Alexithymia: Tubuh Merasakan, Namun Bahasa Kehilangan Nama.
            </h2>
          </div>

          {/* SVG Visual: Large Compass with Erratic Spinning Needle & Quadrants */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* The Compass Dial (Shifted to Left-Center) */}
            <g transform="translate(420, 740)">
              {/* Outer Housing */}
              <circle cx="0" cy="0" r="160" fill="#1C2836" stroke="#526C83" strokeWidth="6" />
              <circle cx="0" cy="0" r="140" fill="#222B36" />

              {/* Cardinal Emotional Labels */}
              <text x="0" y="-105" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="800" letterSpacing="0.12em" textAnchor="middle">
                MARAH?
              </text>
              <text x="0" y="120" fill="#A6BFCE" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="800" letterSpacing="0.12em" textAnchor="middle">
                SEDIH?
              </text>
              <text x="-95" y="5" fill="#D8D3C8" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="800" letterSpacing="0.12em" textAnchor="middle">
                KECEWA?
              </text>
              <text x="95" y="5" fill="#D8D3C8" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="800" letterSpacing="0.12em" textAnchor="middle">
                LELAH?
              </text>

              {/* Crosshairs */}
              <line x1="0" y1="-90" x2="0" y2="90" stroke="#526C83" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="-90" y1="0" x2="90" y2="0" stroke="#526C83" strokeWidth="2" strokeDasharray="4 4" />

              {/* Needle pivot */}
              <circle cx="0" cy="0" r="14" fill="#F7F2E8" />

              {/* Spinning Needle */}
              <g transform={`rotate(${needleRotation})`}>
                <polygon points="0,-95 8,-10 0,0" fill="#D97F3E" />
                <polygon points="0,-95 -8,-10 0,0" fill="#F5BE7C" />
                <polygon points="0,95 8,10 0,0" fill="#526C83" />
                <polygon points="0,95 -8,10 0,0" fill="#3B5166" />
              </g>
            </g>

            {/* Silhouette standing to the right, looking left at the compass */}
            <g transform="translate(760, 1080)">
              <ellipse cx="0" cy="0" rx="60" ry="14" fill="rgba(20,24,30,0.5)" />
              <line x1="-16" y1="-140" x2="-26" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <line x1="16" y1="-140" x2="26" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <rect x="-22" y="-300" width="44" height="170" rx="18" fill={SURREAL_PALETTE.charcoal} />
              <circle cx="-12" cy="-340" r="28" fill={SURREAL_PALETTE.charcoal} />
              {/* Hand extended slightly towards the compass */}
              <path d="M -18 -260 L -60 -240 L -95 -250" fill="none" stroke={SURREAL_PALETTE.charcoal} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>

          {/* Pill Description */}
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
            JARUM KOMPAS BERPUTAR TANPA MENEMUKAN KATA
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 3: THE ARMOR OF CHILDHOOD (1280 - 2005)
          ===================================================================== */}
      {frame >= 1280 && frame <= 2005 && (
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
              AKAR PERLINDUNGAN DIRI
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
              Ketika Menangis Dianggap Lemah, Otak Memilih Mati Rasa.
            </h2>
          </div>

          {/* SVG Visual: Child Silhouette Inside a Thick Ice Shell */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* The Thick Ice / Crystalline Barrier */}
            <g transform="translate(540, 920)">
              <rect
                x="-140"
                y="-180"
                width="280"
                height="340"
                rx="30"
                fill="rgba(166, 191, 206, 0.18)"
                stroke="#A6BFCE"
                strokeWidth={iceShieldThickness}
              />

              {/* Frozen Words of Dismissal floating outside */}
              <text x="-190" y="-80" fill="rgba(247, 242, 232, 0.45)" fontFamily={SURREAL_FONTS.sans} fontSize="15" fontWeight="700" letterSpacing="0.1em" textAnchor="end">
                "JANGAN CENGENG"
              </text>
              <text x="190" y="20" fill="rgba(247, 242, 232, 0.45)" fontFamily={SURREAL_FONTS.sans} fontSize="15" fontWeight="700" letterSpacing="0.1em" textAnchor="start">
                "BERLEBIHAN"
              </text>
              <text x="-190" y="100" fill="rgba(247, 242, 232, 0.45)" fontFamily={SURREAL_FONTS.sans} fontSize="15" fontWeight="700" letterSpacing="0.1em" textAnchor="end">
                "DIAM SAJA"
              </text>

              {/* Small curled silhouette inside the ice block */}
              <g transform="translate(0, 50)">
                <ellipse cx="0" cy="50" rx="45" ry="12" fill="rgba(20,24,30,0.5)" />
                <circle cx="-10" cy="-60" r="22" fill={SURREAL_PALETTE.charcoal} />
                <path
                  d="M -10 -35 Q 20 10 -20 50"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth="28"
                  strokeLinecap="round"
                />
              </g>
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
            LEBIH AMAN MEMBEKU DARIPADA DITOLAK
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 4: THE BURIED VOLCANO (2015 - 2670)
          ===================================================================== */}
      {frame >= 2015 && frame <= 2670 && (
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
              AKIBAT DIABAIKAN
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
              Emosi yang Tak Dinamai Tak Pernah Mati—Ia Terkubur Hidup-Hidup.
            </h2>
          </div>

          {/* SVG Visual: Ground Fissures & Somatic Reaction Cards */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Glowing Amber Fissures in the Floor */}
            <path
              d="M 540 1080 L 480 1140 L 510 1200 L 420 1280"
              fill="none"
              stroke={SURREAL_PALETTE.amberBright}
              strokeWidth="3.5"
              strokeDasharray="300"
              strokeDashoffset={300 * (1 - fissureProgress)}
            />
            <path
              d="M 540 1080 L 610 1130 L 580 1210 L 670 1270"
              fill="none"
              stroke={SURREAL_PALETTE.amberBright}
              strokeWidth="3.5"
              strokeDasharray="300"
              strokeDashoffset={300 * (1 - fissureProgress)}
            />

            {/* Somatic Symptoms Floating Badges */}
            <g transform="translate(320, 680)">
              <rect x="-90" y="-22" width="180" height="44" rx="22" fill="#2E4054" stroke="#526C83" strokeWidth="2" />
              <text x="0" y="6" fill="#F7F2E8" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="700" letterSpacing="0.08em" textAnchor="middle">
                LELAH KRONIS
              </text>
            </g>

            <g transform="translate(760, 680)">
              <rect x="-90" y="-22" width="180" height="44" rx="22" fill="#273748" stroke="#526C83" strokeWidth="2" />
              <text x="0" y="6" fill="#D8D3C8" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="700" letterSpacing="0.08em" textAnchor="middle">
                MIGRAIN TANPA SEBAB
              </text>
            </g>

            <g transform="translate(540, 560)">
              <rect x="-110" y="-22" width="220" height="44" rx="22" fill="#1C2836" stroke="#D97F3E" strokeWidth="2" />
              <text x="0" y="6" fill="#F8C98E" fontFamily={SURREAL_FONTS.sans} fontSize="14" fontWeight="700" letterSpacing="0.08em" textAnchor="middle">
                HAMPA BERKEPANJANGAN
              </text>
            </g>

            {/* Silhouette feeling the burden in silence */}
            <g transform="translate(540, 1080)">
              <ellipse cx="0" cy="0" rx="60" ry="14" fill="rgba(20,24,30,0.5)" />
              <line x1="-16" y1="-140" x2="-16" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <line x1="16" y1="-140" x2="16" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <rect x="-22" y="-300" width="44" height="170" rx="18" fill={SURREAL_PALETTE.charcoal} />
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
            TUBUH MENAMPUNG APA YANG PIKIRAN DISANGKAL
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 5: HAND ON THE CHEST (2680 - 3375)
          ===================================================================== */}
      {frame >= 2680 && frame <= 3375 && (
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
              IZIN UNTUK TIDAK TAHU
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
              Kau Tidak Harus Langsung Paham. Cukup Rasakan Detaknya.
            </h2>
          </div>

          {/* SVG Visual: Hand over Heart with Warm Heartbeat Waves */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <g transform="translate(540, 1080)">
              <ellipse cx="0" cy="0" rx="75" ry="15" fill="rgba(20,24,30,0.5)" />
              <line x1="-18" y1="-140" x2="-18" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <line x1="18" y1="-140" x2="18" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <rect x="-22" y="-300" width="44" height="170" rx="18" fill={SURREAL_PALETTE.charcoal} />
              <circle cx="0" cy="-340" r="28" fill={SURREAL_PALETTE.charcoal} />

              {/* Hand gently placed over chest */}
              <path
                d="M 18 -260 L 50 -230 L 10 -220"
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Rhythmic glowing heartbeat pulse */}
              <circle
                cx="0"
                cy="-220"
                r={16 * pulseScale}
                fill={SURREAL_PALETTE.amberBright}
                opacity="0.95"
              />
              <circle
                cx="0"
                cy="-220"
                r={36 * pulseScale}
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="2.5"
                opacity="0.6"
              />
              <circle
                cx="0"
                cy="-220"
                r={60 * pulseScale}
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="1.5"
                opacity="0.3"
              />
            </g>
          </svg>

          {/* Therapy Validation Pill */}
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
            "GUE BELUM TAHU GUE KENAPA, DAN ITU TIDAK APA-APA"
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 6: NOT A ROBOT & BREATHING HUMAN (3385 - 3820)
          ===================================================================== */}
      {frame >= 3385 && frame <= 3820 && (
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
              KAU BUKAN ROBOT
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
              Perasaanmu Valid dan Berhak untuk Didengar.
            </h2>
          </div>

          {/* SVG Visual: Peaceful Silhouette with Dawn Aura */}
          <svg
            width="1080"
            height="1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <defs>
              <radialGradient id="dawnGlow32" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F5BE7C" stopOpacity={dawnAura} />
                <stop offset="100%" stopColor="#D97F3E" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Radiant Dawn Aura */}
            <circle cx="540" cy="940" r="300" fill="url(#dawnGlow32)" />

            <g transform="translate(540, 1080)">
              <ellipse cx="0" cy="0" rx="75" ry="15" fill="rgba(20,24,30,0.45)" />
              <line x1="-18" y1="-140" x2="-18" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <line x1="18" y1="-140" x2="18" y2="0" stroke={SURREAL_PALETTE.charcoal} strokeWidth="20" strokeLinecap="round" />
              <rect x="-22" y="-300" width="44" height="170" rx="18" fill={SURREAL_PALETTE.charcoal} />
              {/* Head tilted forward peacefully */}
              <circle cx="0" cy="-345" r="28" fill={SURREAL_PALETTE.charcoal} />
              {/* Arms relaxed at sides */}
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
            DENGARKAN TUBUHMU KEMBALI
          </div>
        </div>
      )}

      {/* =====================================================================
          ACT 7: SILENT OFFICIAL OUTRO LOCKUP (3830 - 4050)
          Tanpa narasi suara VO sama sekali. Hanya piano Scott Buckley & logo.
          ===================================================================== */}
      {frame >= 3830 && (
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
          <AOERVERSEMinimalLockup frame={frame - 3830} opacity={1} />
        </div>
      )}

      {/* =====================================================================
          SUBTITLE CONTAINER (Crisp Typography within Safe Zone)
          ===================================================================== */}
      {showSubtitles && activeCue && frame < 3820 && (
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
            const fadeOut = interpolate(f, [3980, 4050], [0.22, 0], {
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
        from={AOERVERSE_032_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_032_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse032/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_032_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_032_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse032/audio/vo-02-mechanism.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_032_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_032_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse032/audio/vo-03-psychology.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_032_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_032_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse032/audio/vo-04-reframe.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_032_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_032_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse032/audio/vo-05-therapy.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_032_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_032_CONFIG.audio.vo06.duration}
      >
        <Audio src={staticFile("assets/aoerverse032/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      {/* 3. Musical Pluck & Soft Transition SFX */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={650} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={1280} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={2015} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={2680} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={3385} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.3} />
      </Sequence>

      {/* Outro Logo Lockup Chime at 3830 */}
      <Sequence from={3830} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.32} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
