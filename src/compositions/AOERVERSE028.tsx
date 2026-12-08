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
 * AOERVERSE EPISODE 028: PERNAH SEDEKAT NADI, SEKARANG CUMA SALING NONTON STORY
 * =============================================================================
 * Topic: Relational Drift, Ambiguous Loss & Seasonal Connections
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 4100 frames (~136.67s @ 30 FPS)
 *
 * Brand New Dynamic Story Arc (Completely Fresh Visuals):
 * - Act 1 (Hook: 20 - 685): Balcony night terrace, glowing social story with animated memory polaroid, hesitant draft.
 * - Act 2 (The Fork in the Road: 690 - 1455): Two friends walking to a diverging Y-junction + Chat Frequency Decay Chart!
 * - Act 3 (Psychology - Binary Star Orbit: 1460 - 2160): Two celestial bodies whose orbits spiral out into different galaxies (Ambiguous Loss).
 * - Act 4 (The Reframe - The Open Memory Journal: 2165 - 2775): Open sketchbook with sketched memories & golden hourglass.
 * - Act 5 (Digital Therapy - Rooftop Release: 2780 - 3575): High open rooftop, sent closure text, warm dawn breeze sweeping.
 * - Act 6 (Closing Reflection: 3580 - 3860): Wide bridge walking into dawn, soaring birds, peace of gratitude.
 * - Act 7 (Silent Official Outro: 3860 - 4100): Pure piano music & chime with official vector lockup (NO spoken VO).
 */

export const AOERVERSE_028_CONFIG = {
  id: "AOERVERSE-028",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 4100,
  stageY: 1080,
  audio: {
    vo01: { from: 20, duration: 635 }, // 20 - 655 (Hook: Scroll Story & Canggung)
    vo02: { from: 690, duration: 734 }, // 690 - 1424 (The Drift: Tidak Hancur, Hanya Menguap)
    vo03: { from: 1460, duration: 671 }, // 1460 - 2131 (Psikologi: Relational Drift & Ambiguous Loss)
    vo04: { from: 2165, duration: 578 }, // 2165 - 2743 (Reframe: Seasonal People & Journal)
    vo05: { from: 2780, duration: 765 }, // 2780 - 3545 (Digital Therapy: Mengikhlaskan Jarak)
    vo06: { from: 3580, duration: 279 }, // 3580 - 3859 (Closing: Syukur, Bukan Penyesalan)
    // vo07 REMOVED per user request: no spoken closing line
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 655)
  {
    start: 20,
    end: 330,
    parts: [
      { text: "Pernah nggak, lu lagi scroll story di media sosial, lalu " },
      { text: "jempol lu berhenti di satu nama", accent: true },
      { text: "?" },
    ],
  },
  {
    start: 335,
    end: 655,
    parts: [
      { text: "Seseorang yang dulu tahu rahasia terkecilmu, nongkrong sampai subuh... tapi hari ini, " },
      { text: "lu merasa canggung cuma untuk sekadar mengetik: apa kabar", accent: true },
      { text: "." },
    ],
  },

  // Act 2: The Drift (690 - 1424)
  {
    start: 690,
    end: 1020,
    parts: [
      { text: "Lucunya, nggak pernah ada pertengkaran besar di antara kalian. " },
      { text: "Nggak ada kata kasar, nggak ada pengkhianatan", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1025,
    end: 1424,
    parts: [
      { text: "Kehidupan cuma berjalan maju... kesibukan mengambil alih, hingga chat berhenti sama sekali. " },
      { text: "Hubungan kalian tidak hancur, ia hanya perlahan menguap", accent: true },
      { text: "." },
    ],
  },

  // Act 3: Psychology - Relational Drift & Ambiguous Loss (1460 - 2131)
  {
    start: 1460,
    end: 1780,
    parts: [
      { text: "Di dalam psikologi, fenomena ini disebut " },
      { text: "Relational Drift", accent: true },
      { text: ". Kita mengira perpisahan harus selalu diiringi ledakan amarah..." },
    ],
  },
  {
    start: 1785,
    end: 2131,
    parts: [
      { text: "...padahal sebagian besar orang pergi karena jalur hidup tak lagi bersinggungan. " },
      { text: "Ada rasa duka tanpa upacara yang disebut Ambiguous Loss", accent: true },
      { text: "." },
    ],
  },

  // Act 4: The Reframe - Seasonal People (2165 - 2743)
  {
    start: 2165,
    end: 2440,
    parts: [
      { text: "Fakta bahwa hubungan itu berakhir, " },
      { text: "bukan berarti apa yang kalian lewati itu sia-sia", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2445,
    end: 2743,
    parts: [
      { text: "Ada orang yang hadir bukan untuk tinggal selamanya, melainkan " },
      { text: "menemanimu melewati satu musim tertentu", accent: true },
      { text: ". Mereka adalah bab penting pembentuk dirimu hari ini." },
    ],
  },

  // Act 5: Digital Therapy - The Gentle Release (2780 - 3545)
  {
    start: 2780,
    end: 3120,
    parts: [
      { text: "Malam ini, kalau lu rindu... kirimkan sapaan sederhana tanpa ekspektasi. " },
      { text: "Dan kalau obrolan tak lagi sama, tersenyumlah", accent: true },
      { text: "." },
    ],
  },
  {
    start: 3125,
    end: 3545,
    parts: [
      { text: "Ucapkan terima kasih di dalam hatimu karena mereka pernah menjadi tempat bersandar. " },
      { text: "Mengikhlaskan jarak adalah bentuk kedewasaan tertinggi dalam mencintai", accent: true },
      { text: "." },
    ],
  },

  // Act 6: Closing Reflection (3580 - 3859)
  {
    start: 3580,
    end: 3859,
    parts: [
      { text: "Simpan kenangan manis itu dengan rasa syukur, bukan penyesalan. " },
      { text: "Orang boleh beranjak, tapi jejak kebaikan mereka abadi di dalam jiwamu", accent: true },
      { text: "." },
    ],
  },
];

export const AOERVERSE028: React.FC<{
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  // Subtitles
  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);

  // Transitions between Acts
  const act1Opacity = interpolate(frame, [0, 20, 660, 690], [0, 1, 1, 0], clamp);
  const act2Opacity = interpolate(frame, [685, 710, 1424, 1460], [0, 1, 1, 0], clamp);
  const act3Opacity = interpolate(frame, [1450, 1475, 2131, 2165], [0, 1, 1, 0], clamp);
  const act4Opacity = interpolate(frame, [2155, 2180, 2743, 2780], [0, 1, 1, 0], clamp);
  const act5Opacity = interpolate(frame, [2770, 2795, 3545, 3580], [0, 1, 1, 0], clamp);
  const act6Opacity = interpolate(frame, [3570, 3595, 3859, 3880], [0, 1, 1, 0], clamp);
  // Dedicated Silent Outro from 3860 to 4100
  const outroOpacity = interpolate(frame, [3860, 3880, 4060, 4100], [0, 1, 1, 0], clamp);

  const stageY = AOERVERSE_028_CONFIG.stageY;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0C131D", color: "#FFFFFF", overflow: "hidden" }}>
      {/* 2D Canvas with Dawn Awakening */}
      <SurrealBlueCanvas
        frame={frame}
        nightAmount={interpolate(frame, [2600, 3600], [1, 0.25], clamp)}
      />

      {/* SVG Definitions */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <linearGradient id="story-ring-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D97F3E" />
            <stop offset="50%" stopColor="#F5BE7C" />
            <stop offset="100%" stopColor="#D97F3E" />
          </linearGradient>

          <linearGradient id="city-bokeh" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(245, 190, 124, 0.3)" />
            <stop offset="100%" stopColor="rgba(217, 127, 62, 0.0)" />
          </linearGradient>

          <linearGradient id="warm-bridge-glow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D97F3E" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#F5BE7C" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D97F3E" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient id="orbit-trail" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5BE7C" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8EA8C3" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      {/* ===================================================================== */}
      {/* ACT 1: HOOK — BALCONY NIGHT TERRACE & SOCIAL STORY VIEWER (20 - 685)  */}
      {/* ===================================================================== */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity, pointerEvents: "none" }}>
          {/* Top Series Badge */}
          <div
            style={{
              position: "absolute",
              top: 130,
              left: 70,
              right: 70,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: SURREAL_FONTS.sans,
              fontSize: 16,
              letterSpacing: 3,
              color: "#8EA8C3",
              textTransform: "uppercase",
            }}
          >
            <span>● AOERVERSE // REFLEKSI BATIN</span>
            <span>Ep. 028 • The Quiet Fade</span>
          </div>

          {/* Floating Social Media Story & Polaroid Card */}
          <div
            style={{
              position: "absolute",
              top: 220,
              left: 90,
              right: 90,
              backgroundColor: "rgba(18, 25, 34, 0.96)",
              border: "1.5px solid rgba(142, 168, 195, 0.3)",
              borderRadius: 24,
              padding: "24px 28px",
              boxShadow: "0 24px 64px rgba(0, 0, 0, 0.75), 0 0 30px rgba(142, 168, 195, 0.08)",
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            {/* Story Top Bar */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
                paddingBottom: 12,
                borderBottom: "1px solid rgba(142, 168, 195, 0.15)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                {/* Glowing Story Ring */}
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "50%",
                    padding: 3,
                    background: "linear-gradient(45deg, #D97F3E, #F5BE7C)",
                    boxShadow: "0 0 14px rgba(245, 190, 124, 0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      backgroundColor: "#18202A",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#F7F2E8",
                      fontFamily: SURREAL_FONTS.sans,
                      fontSize: 14,
                      fontWeight: "bold",
                    }}
                  >
                    SL
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: SURREAL_FONTS.sans,
                      fontSize: 16,
                      fontWeight: 600,
                      color: "#F7F2E8",
                    }}
                  >
                    @sahabat_lama
                  </div>
                  <div
                    style={{
                      fontFamily: SURREAL_FONTS.sans,
                      fontSize: 12,
                      color: "#8EA8C3",
                      marginTop: 2,
                    }}
                  >
                    Melihat story • 18 jam lalu
                  </div>
                </div>
              </div>

              <div
                style={{
                  fontFamily: SURREAL_FONTS.sans,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  padding: "4px 10px",
                  borderRadius: 6,
                  backgroundColor: "rgba(245, 190, 124, 0.15)",
                  color: "#F5BE7C",
                  textTransform: "uppercase",
                }}
              >
                ● Story Active
              </div>
            </div>

            {/* Unsent Hesitant Reply Box */}
            <div
              style={{
                backgroundColor: "rgba(28, 38, 52, 0.75)",
                border: "1px solid rgba(142, 168, 195, 0.2)",
                borderRadius: 16,
                padding: "18px 22px",
                minHeight: 85,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  fontFamily: SURREAL_FONTS.sans,
                  fontSize: 22,
                  lineHeight: 1.5,
                  color: "#F7F2E8",
                  wordBreak: "break-word",
                  overflowWrap: "break-word",
                }}
              >
                "Apa kabar bro...? Kapan ada waktu luang mau ngobrol..."
                <span
                  style={{
                    display: "inline-block",
                    width: 3,
                    height: "1.15em",
                    backgroundColor: "#F5BE7C",
                    marginLeft: 4,
                    verticalAlign: "text-bottom",
                    opacity: Math.sin(frame * 0.35) > 0 ? 1 : 0,
                  }}
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 14,
              }}
            >
              <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, color: "#8EA8C3" }}>
                Status: Jempol ragu menekan kirim
              </span>
              <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, color: "#F5BE7C", fontWeight: 600 }}>
                Hanya menjadi penonton
              </span>
            </div>
          </div>

          {/* Emotional Callout Tag */}
          <div
            style={{
              position: "absolute",
              top: 515,
              left: 90,
              right: 90,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(18, 25, 34, 0.9)",
                border: "1px solid rgba(245, 190, 124, 0.35)",
                borderRadius: 20,
                padding: "8px 22px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: SURREAL_FONTS.sans,
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: 1,
                  color: "#F5BE7C",
                  textTransform: "uppercase",
                }}
              >
                CANGGUNG PADA ORANG YANG DULU PALING DEKAT
              </span>
            </div>
          </div>

          {/* Visual: Stickman standing by modern balcony railing overlooking city bokeh */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Distant City Skyline Silhouette with glowing dots */}
              <rect x="180" y="820" width="90" height="260" fill="#141E2B" opacity="0.6" />
              <rect x="290" y="760" width="110" height="320" fill="#111822" opacity="0.7" />
              <rect x="720" y="780" width="100" height="300" fill="#111822" opacity="0.7" />
              <rect x="840" y="840" width="80" height="240" fill="#141E2B" opacity="0.6" />
              {/* City Bokeh glowing dots */}
              <circle cx="230" cy="860" r="3" fill="#F5BE7C" opacity="0.7" />
              <circle cx="340" cy="800" r="4" fill="#F5BE7C" opacity="0.8" />
              <circle cx="760" cy="820" r="3" fill="#F5BE7C" opacity="0.7" />
              <circle cx="870" cy="890" r="4" fill="#F5BE7C" opacity="0.6" />

              {/* Balcony Floor & Glass Railing */}
              <line x1="120" y1="1080" x2="960" y2="1080" stroke="#1F2A38" strokeWidth="6" />
              <line x1="240" y1="920" x2="840" y2="920" stroke="#8EA8C3" strokeWidth="4" />
              <line x1="280" y1="920" x2="280" y2="1080" stroke="#1F2A38" strokeWidth="4" />
              <line x1="540" y1="920" x2="540" y2="1080" stroke="#1F2A38" strokeWidth="4" />
              <line x1="800" y1="920" x2="800" y2="1080" stroke="#1F2A38" strokeWidth="4" />

              {/* Stickman Leaning gently against railing holding smartphone */}
              <g transform="translate(540, 0)">
                <line x1="-15" y1="880" x2="-20" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="15" y1="880" x2="20" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                {/* Torso leaning forward slightly */}
                <line x1="0" y1="880" x2="15" y2="720" stroke="#141A23" strokeWidth="36" strokeLinecap="round" />
                <circle cx="25" cy="650" r="30" fill="#141A23" />
                {/* Arms holding glowing phone */}
                <path d="M 10 735 L 35 805 L 75 830" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="72" y="818" width="14" height="26" rx="3" fill="#222C38" stroke="#F5BE7C" strokeWidth="1.2" transform="rotate(15 79 831)" />
                {/* Subtle screen light cone */}
                <polygon points="79,825 55,750 30,700 45,820" fill="url(#city-bokeh)" opacity="0.35" />
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 2: THE FORK IN THE ROAD & CHAT FREQUENCY DECAY CHART (690 - 1455) */}
      {/* ===================================================================== */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 240,
              left: 70,
              right: 70,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 16, color: "#F5BE7C", letterSpacing: 3, fontWeight: "bold" }}>
              THE QUIET FADE
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 40, color: "#F7F2E8", marginTop: 10, maxWidth: 900, lineHeight: 1.35 }}>
              Hubungan Kalian Tidak Pernah Hancur, Ia Hanya Perlahan Menguap.
            </div>
          </div>

          {/* Innovative Visual: Chat Frequency Decay Chart (Chronological Drift) */}
          <div
            style={{
              position: "absolute",
              top: 440,
              left: 100,
              right: 100,
              backgroundColor: "rgba(18, 25, 34, 0.94)",
              border: "1.5px solid rgba(142, 168, 195, 0.25)",
              borderRadius: 20,
              padding: "22px 28px 18px",
              boxShadow: "0 16px 40px rgba(0, 0, 0, 0.6)",
            }}
          >
            <div
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 13,
                color: "#8EA8C3",
                letterSpacing: 1.5,
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              Timeline Hubungan • Frekuensi Percakapan
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                height: 130,
                paddingBottom: 8,
                borderBottom: "1px solid rgba(142, 168, 195, 0.2)",
              }}
            >
              {/* Year 2018: Intense Peak */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: 110 }}>
                <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, color: "#F5BE7C", fontWeight: "bold" }}>
                  99+ chat/hari
                </span>
                <div
                  style={{
                    width: 32,
                    height: 75,
                    backgroundColor: "#D97F3E",
                    borderRadius: "6px 6px 0 0",
                    boxShadow: "0 0 12px rgba(217, 127, 62, 0.5)",
                  }}
                />
                <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, color: "#F7F2E8" }}>2018 (Dekat)</span>
              </div>

              {/* Year 2021: Gradual Drop */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: 110 }}>
                <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, color: "#8EA8C3" }}>
                  1 chat/minggu
                </span>
                <div style={{ width: 32, height: 40, backgroundColor: "#526C83", borderRadius: "6px 6px 0 0" }} />
                <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, color: "#8EA8C3" }}>2021 (Sibuk)</span>
              </div>

              {/* Year 2024: Just Story Views */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: 110 }}>
                <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, color: "#E06D53", fontWeight: "bold" }}>
                  Nonton story
                </span>
                <div style={{ width: 32, height: 16, backgroundColor: "rgba(224, 109, 83, 0.7)", borderRadius: "6px 6px 0 0" }} />
                <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, color: "#E06D53" }}>Hari ini</span>
              </div>
            </div>
          </div>

          {/* Visual: Two Paths diverging smoothly with two walking silhouettes */}
          {(() => {
            const divergeX = interpolate(frame, [720, 1380], [0, 100], clamp);
            return (
              <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
                <g transform={`translate(0, ${stageY - 1080})`}>
                  {/* Two diverging pathways drawn on ground */}
                  <path
                    d={`M 540 1080 Q 500 970 ${380 - divergeX} 880`}
                    fill="none"
                    stroke="#526C83"
                    strokeWidth="4"
                    strokeDasharray="6 4"
                  />
                  <path
                    d={`M 540 1080 Q 580 970 ${700 + divergeX} 880`}
                    fill="none"
                    stroke="#D97F3E"
                    strokeWidth="4"
                    strokeDasharray="6 4"
                  />

                  {/* Friend 1 (Left Path) */}
                  <g transform={`translate(${430 - divergeX}, 80)`}>
                    <line x1="-10" y1="880" x2="-15" y2="1080" stroke="#141A23" strokeWidth="22" strokeLinecap="round" />
                    <line x1="10" y1="880" x2="15" y2="1080" stroke="#141A23" strokeWidth="22" strokeLinecap="round" />
                    <line x1="0" y1="740" x2="0" y2="880" stroke="#141A23" strokeWidth="32" strokeLinecap="round" />
                    <circle cx="0" cy="670" r="26" fill="#141A23" />
                  </g>

                  {/* Friend 2 (Right Path) */}
                  <g transform={`translate(${650 + divergeX}, 80)`}>
                    <line x1="-10" y1="880" x2="-15" y2="1080" stroke="#141A23" strokeWidth="22" strokeLinecap="round" />
                    <line x1="10" y1="880" x2="15" y2="1080" stroke="#141A23" strokeWidth="22" strokeLinecap="round" />
                    <line x1="0" y1="740" x2="0" y2="880" stroke="#141A23" strokeWidth="32" strokeLinecap="round" />
                    <circle cx="0" cy="670" r="26" fill="#141A23" />
                  </g>

                  {/* Callout Pill */}
                  <rect x="330" y="1020" width="420" height="42" rx="21" fill="rgba(18, 25, 34, 0.95)" stroke="#F5BE7C" strokeWidth="1.2" />
                  <text x="540" y="1046" textAnchor="middle" fill="#F7F2E8" fontSize="14" fontFamily={SURREAL_FONTS.sans} letterSpacing="1">
                    TIDAK ADA PERTENGKARAN, HANYA ARAH YANG BERUBAH
                  </text>
                </g>
              </svg>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 3: PSYCHOLOGY — BINARY STAR ORBITS (1460 - 2160)                  */}
      {/* ===================================================================== */}
      {act3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 250,
              left: 80,
              right: 80,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 16, color: "#F5BE7C", letterSpacing: 3, fontWeight: "bold" }}>
              PSIKOLOGI SOSIAL
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 44, color: "#F7F2E8", marginTop: 10 }}>
              The Ambiguous Loss
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 17, color: "#8EA8C3", marginTop: 12, maxWidth: 820, lineHeight: 1.5 }}>
              Rasa duka tanpa pemakaman. Perpisahan hening yang terjadi karena orbit hidup tak lagi bersinggungan.
            </div>
          </div>

          {/* Cosmic Binary Star Orbits Spiraling Outward */}
          {(() => {
            const rot = frame * 0.6;
            const distance = interpolate(frame, [1460, 2100], [70, 210], clamp);
            const x1 = Math.cos((rot * Math.PI) / 180) * distance;
            const y1 = Math.sin((rot * Math.PI) / 180) * (distance * 0.45);
            return (
              <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
                <g transform={`translate(0, ${stageY - 1080})`}>
                  {/* Common Center of Gravity */}
                  <circle cx="540" cy="740" r="4" fill="rgba(247, 242, 232, 0.4)" />
                  <ellipse cx="540" cy="740" rx={distance} ry={distance * 0.45} fill="none" stroke="rgba(142, 168, 195, 0.2)" strokeWidth="2" strokeDasharray="6 4" />

                  {/* Star 1 (Ivory Cream) */}
                  <g transform={`translate(${540 + x1}, ${740 + y1})`}>
                    <circle cx="0" cy="0" r="14" fill="#F7F2E8" />
                    <circle cx="0" cy="0" r="26" fill="rgba(247, 242, 232, 0.2)" />
                    <text x="0" y="38" textAnchor="middle" fill="#F7F2E8" fontSize="13" fontFamily={SURREAL_FONTS.sans} fontWeight="600">
                      Dirimu
                    </text>
                  </g>

                  {/* Star 2 (Terracotta Amber) */}
                  <g transform={`translate(${540 - x1}, ${740 - y1})`}>
                    <circle cx="0" cy="0" r="14" fill="#F5BE7C" />
                    <circle cx="0" cy="0" r="26" fill="rgba(245, 190, 124, 0.25)" />
                    <text x="0" y="38" textAnchor="middle" fill="#F5BE7C" fontSize="13" fontFamily={SURREAL_FONTS.sans} fontWeight="600">
                      Dirinya
                    </text>
                  </g>

                  {/* Explanatory Infographic Pill */}
                  <rect x="290" y="960" width="500" height="44" rx="22" fill="rgba(18, 25, 34, 0.95)" stroke="#F5BE7C" strokeWidth="1.2" />
                  <text x="540" y="987" textAnchor="middle" fill="#F7F2E8" fontSize="14" fontFamily={SURREAL_FONTS.sans} letterSpacing="1">
                    DUKA TANPA UPACARA • AMBIGUOUS LOSS
                  </text>
                </g>
              </svg>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 4: THE REFRAME — OPEN MEMORY SKETCHBOOK (2165 - 2775)              */}
      {/* ===================================================================== */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 250,
              left: 70,
              right: 70,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 16, color: "#F5BE7C", letterSpacing: 3, fontWeight: "bold" }}>
              THE REFRAME
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 40, color: "#F7F2E8", marginTop: 10, maxWidth: 900, lineHeight: 1.35 }}>
              Ada Orang yang Hadir Hanya untuk Menemanimu di Satu Musim Tertentu.
            </div>
          </div>

          {/* Visual: Open Memory Sketchbook & Hourglass on Wooden Desk */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Open Book Cover & Pages */}
              <g transform="translate(540, 720)">
                {/* Book Spine */}
                <rect x="-160" y="-80" width="320" height="160" rx="8" fill="#141E2B" stroke="#8EA8C3" strokeWidth="2" />
                <line x1="0" y1="-80" x2="0" y2="80" stroke="#8EA8C3" strokeWidth="3" />

                {/* Left Page: Hand-drawn Silhouette Memory */}
                <text x="-80" y="-50" textAnchor="middle" fill="#F5BE7C" fontSize="12" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                  BAB 3 • BERSAMA
                </text>
                <circle cx="-100" cy="-10" r="10" fill="#F7F2E8" />
                <circle cx="-60" cy="-10" r="10" fill="#F7F2E8" />
                <line x1="-100" y1="0" x2="-100" y2="35" stroke="#F7F2E8" strokeWidth="8" strokeLinecap="round" />
                <line x1="-60" y1="0" x2="-60" y2="35" stroke="#F7F2E8" strokeWidth="8" strokeLinecap="round" />
                <line x1="-100" y1="8" x2="-60" y2="8" stroke="#F7F2E8" strokeWidth="5" strokeLinecap="round" />

                {/* Right Page: Hand-drawn Pathway Ahead */}
                <text x="80" y="-50" textAnchor="middle" fill="#8EA8C3" fontSize="12" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                  BAB BARU • MELANGKAH
                </text>
                <path d="M 40 40 Q 80 0 120 -20" fill="none" stroke="#F5BE7C" strokeWidth="3" strokeDasharray="4 4" />
                <circle cx="120" cy="-20" r="5" fill="#F5BE7C" />
              </g>

              {/* Minimal Hourglass Beside Book */}
              <g transform="translate(760, 720)">
                <polygon points="-16,-35 16,-35 0,0" fill="rgba(245, 190, 124, 0.4)" stroke="#F5BE7C" strokeWidth="2" />
                <polygon points="0,0 -16,35 16,35" fill="rgba(245, 190, 124, 0.7)" stroke="#F5BE7C" strokeWidth="2" />
                {/* Trickling sand particle */}
                <circle cx="0" cy="5" r="2" fill="#F5BE7C" />
              </g>

              {/* Drifting Autumn Golden Leaves */}
              {[0, 1, 2].map((idx) => {
                const leafY = 560 + ((frame * 1.5 + idx * 90) % 380);
                const leafX = 380 + idx * 130 + Math.sin(frame * 0.05 + idx) * 35;
                return (
                  <ellipse
                    key={idx}
                    cx={leafX}
                    cy={leafY}
                    rx="15"
                    ry="7"
                    fill="#D97F3E"
                    transform={`rotate(${frame * 1.5 + idx * 45} ${leafX} ${leafY})`}
                    opacity="0.85"
                  />
                );
              })}

              {/* Callout Pill */}
              <rect x="330" y="960" width="420" height="42" rx="21" fill="rgba(18, 25, 34, 0.95)" stroke="#F5BE7C" strokeWidth="1.2" />
              <text x="540" y="986" textAnchor="middle" fill="#F7F2E8" fontSize="14" fontFamily={SURREAL_FONTS.sans} letterSpacing="1">
                MEREKA MEMBANTU MEMBENTUK DIRIMU
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 5: DIGITAL THERAPY — ROOFTOP RELEASE & GENTLE BREEZE (2780 - 3575) */}
      {/* ===================================================================== */}
      {act5Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 250,
              left: 70,
              right: 70,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 16, color: "#F5BE7C", letterSpacing: 3, fontWeight: "bold" }}>
              LANGKAH KEDEWASAAN
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 40, color: "#F7F2E8", marginTop: 10, maxWidth: 900, lineHeight: 1.35 }}>
              Mengikhlaskan Jarak Adalah Bentuk Tertinggi dalam Mencintai.
            </div>
          </div>

          {/* Visual: Rooftop Terrace, Sent Text Bubble & Floating Lantern to Stars */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Rooftop Platform Line */}
              <line x1="160" y1="1080" x2="920" y2="1080" stroke="rgba(247, 242, 232, 0.25)" strokeWidth="3" />

              {/* Sent Warm Text Message Bubble */}
              <g transform="translate(360, 560)">
                <rect x="0" y="0" width="360" height="74" rx="18" fill="#D97F3E" />
                <text x="20" y="32" fill="#FFFFFF" fontSize="15" fontFamily={SURREAL_FONTS.sans} fontWeight="500">
                  "Semoga kabar lu sekeluarga baik ya.
                </text>
                <text x="20" y="54" fill="#FFFFFF" fontSize="15" fontFamily={SURREAL_FONTS.sans} fontWeight="500">
                  Makasih udah pernah ada..."
                </text>
                <text x="320" y="62" fill="rgba(255, 255, 255, 0.9)" fontSize="12" fontFamily={SURREAL_FONTS.sans}>
                  ✓✓
                </text>
              </g>

              {/* Stickman Standing Freely Looking Outward */}
              <g transform="translate(540, 0)">
                <line x1="-15" y1="880" x2="-20" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="15" y1="880" x2="20" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="0" y1="720" x2="0" y2="880" stroke="#141A23" strokeWidth="36" strokeLinecap="round" />
                <circle cx="0" cy="650" r="30" fill="#141A23" />
                {/* Arms relaxed at sides */}
                <path d="M 0 740 L 35 830 L 40 890" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" />
                <path d="M 0 740 L -35 830 L -40 890" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" />
              </g>

              {/* Floating Golden Sparks sweeping across the breeze */}
              {[0, 1, 2, 3].map((sIdx) => {
                const sX = 320 + ((frame * 2.5 + sIdx * 140) % 520);
                const sY = 820 - Math.sin((frame * 0.05) + sIdx) * 60 - sIdx * 35;
                return (
                  <circle key={sIdx} cx={sX} cy={sY} r={3 + (sIdx % 2)} fill="#F5BE7C" opacity="0.8" />
                );
              })}

              {/* Callout Pill */}
              <rect x="310" y="980" width="460" height="42" rx="21" fill="rgba(18, 25, 34, 0.95)" stroke="#F5BE7C" strokeWidth="1.2" />
              <text x="540" y="1006" textAnchor="middle" fill="#F7F2E8" fontSize="14" fontFamily={SURREAL_FONTS.sans} letterSpacing="1">
                TERIMA KASIH PERNAH MENJADI TEMPAT BERSANDAR
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 6: CLOSING MESSAGE — SYUKUR, BUKAN PENYESALAN (3580 - 3860)        */}
      {/* ===================================================================== */}
      {act6Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act6Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 260,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: SURREAL_FONTS.serif,
                fontSize: 40,
                color: "#F7F2E8",
                lineHeight: 1.35,
                maxWidth: 880,
              }}
            >
              Simpan Kenangan Manis Itu dengan Rasa Syukur.
            </div>

            <div
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 18,
                color: SURREAL_PALETTE.amberBright,
                marginTop: 20,
                letterSpacing: 2,
              }}
            >
              Orang-orang boleh beranjak... tapi jejak kebaikan mereka akan selalu abadi.
            </div>
          </div>

          {/* Visual: Wide Suspension Bridge into Dawn Horizon with Soaring Birds */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Golden Dawn Horizon Line */}
              <line x1="120" y1="1080" x2="960" y2="1080" stroke="rgba(245, 190, 124, 0.55)" strokeWidth="3" />

              {/* Suspension Cables */}
              <path d="M 120 720 Q 540 1020 960 720" fill="none" stroke="rgba(142, 168, 195, 0.25)" strokeWidth="3" />

              {/* Soaring Birds in open sky */}
              {[0, 1, 2].map((bIdx) => {
                const bX = 360 + bIdx * 160 + ((frame * 1.2) % 240);
                const bY = 540 - bIdx * 45 + Math.sin(frame * 0.08 + bIdx) * 12;
                return (
                  <path
                    key={bIdx}
                    d={`M ${bX - 14} ${bY + 4} Q ${bX - 7} ${bY - 6} ${bX} ${bY} Q ${bX + 7} ${bY - 6} ${bX + 14} ${bY + 4}`}
                    fill="none"
                    stroke="#F7F2E8"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.75"
                  />
                );
              })}

              {/* Stickman Walking Calmly Forward into the Dawn */}
              <g transform="translate(540, 0)">
                <line x1="-15" y1="880" x2="-25" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="15" y1="880" x2="25" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="0" y1="720" x2="0" y2="880" stroke="#141A23" strokeWidth="36" strokeLinecap="round" />
                <circle cx="0" cy="650" r="30" fill="#141A23" />
                <path d="M 0 740 Q 60 760 110 740" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" />
                <path d="M 0 740 Q -60 760 -110 740" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 7: SILENT DEDICATED OFFICIAL AOERVERSE CLOSING OUTRO (3860 - 4100) */}
      {/* (Zero spoken VO per user request; pure musical resolve & vector logo)  */}
      {/* ===================================================================== */}
      {outroOpacity > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: outroOpacity,
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AOERVERSEMinimalLockup frame={frame - 3860} scale={1.15} />
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* SYNCHRONIZED SUBTITLES LAYER                                          */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && (
        <div
          style={{
            position: "absolute",
            bottom: 230,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 40,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(18, 25, 34, 0.94)",
              border: "1px solid rgba(164, 184, 196, 0.3)",
              borderRadius: 20,
              padding: "24px 36px",
              maxWidth: 920,
              boxShadow: "0 16px 48px rgba(0, 0, 0, 0.8), 0 0 20px rgba(245, 190, 124, 0.1)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 29,
                lineHeight: 1.45,
                fontWeight: 600,
                color: "#F7F2E8",
                fontFamily: SURREAL_FONTS.sans,
                letterSpacing: "-0.01em",
              }}
            >
              {activeCue.parts.map((p, idx) => (
                <span
                  key={idx}
                  style={
                    p.accent
                      ? {
                          color: "#F5BE7C",
                          fontWeight: 700,
                          textShadow: "0 0 16px rgba(245, 190, 124, 0.4)",
                        }
                      : {}
                  }
                >
                  {p.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* AUDIO ENGINE: VO, SIGNATURE PIANO BGM, CALM AMBIENCE, & SFX           */}
      {/* ===================================================================== */}
      {/* 1. Charon Voiceover Pipeline (6 Segments, NO VO on Outro per request) */}
      <Sequence from={AOERVERSE_028_CONFIG.audio.vo01.from} durationInFrames={AOERVERSE_028_CONFIG.audio.vo01.duration}>
        <Audio src={staticFile("assets/aoerverse028/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_028_CONFIG.audio.vo02.from} durationInFrames={AOERVERSE_028_CONFIG.audio.vo02.duration}>
        <Audio src={staticFile("assets/aoerverse028/audio/vo-02-drift.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_028_CONFIG.audio.vo03.from} durationInFrames={AOERVERSE_028_CONFIG.audio.vo03.duration}>
        <Audio src={staticFile("assets/aoerverse028/audio/vo-03-psychology.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_028_CONFIG.audio.vo04.from} durationInFrames={AOERVERSE_028_CONFIG.audio.vo04.duration}>
        <Audio src={staticFile("assets/aoerverse028/audio/vo-04-reframe.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_028_CONFIG.audio.vo05.from} durationInFrames={AOERVERSE_028_CONFIG.audio.vo05.duration}>
        <Audio src={staticFile("assets/aoerverse028/audio/vo-05-therapy.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_028_CONFIG.audio.vo06.from} durationInFrames={AOERVERSE_028_CONFIG.audio.vo06.duration}>
        <Audio src={staticFile("assets/aoerverse028/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      {/* 2. Signature Scott Buckley Piano Track ("Elementary") */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.22], clamp);
            const fadeOut = interpolate(f, [4020, 4100], [0.22, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* 3. Deep Calming Room Ambience */}
      <Audio
        src={staticFile("assets/aoerverse007/audio/ambience-gentle-wind.wav")}
        volume={0.1}
        loop
      />

      {/* 4. Musical Pluck & Soft Transition SFX */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={690} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={1460} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={2165} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={2780} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={3580} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.3} />
      </Sequence>

      {/* Outro Logo Lockup Chime at 3880 */}
      <Sequence from={3880} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.32} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
