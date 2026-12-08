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
 * AOERVERSE EPISODE 029: BUNGLON EMOSIONAL
 * =============================================================================
 * Topic: Emotional Chameleoning, Loss of Authentic Self & The Fear of Rejection
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 4500 frames (~150.00s @ 30 FPS)
 *
 * Story Arc (Continuous 2D Canvas & Completely Fresh Visuals):
 * - Act 1 (Hook: 20 - 850): Gallery of Mirrors & Tri-Fold reflections searching for the true self.
 * - Act 2 (The Masking Exhaustion: 865 - 1640): Rotating masks carousel under shifting theatrical spotlights.
 * - Act 3 (Psychology - Geometric Shape Fit: 1660 - 2380): Child silhouette contorting into rigid shapes (Fear of Rejection).
 * - Act 4 (The Reframe - Removing the Mask: 2395 - 3175): Taking off the porcelain mask, revealing the inner golden ember.
 * - Act 5 (Digital Therapy - The Courage to Be Disliked: 3195 - 3840): Hillside bench with authentic friends in peaceful tea silence.
 * - Act 6 (Closing Reflection: 3860 - 4277): Wide horizon, breathing free, release of imitation.
 * - Act 7 (Silent Official Outro: 4280 - 4500): Pure piano music & chime with official vector lockup (NO spoken VO).
 */

export const AOERVERSE_029_CONFIG = {
  id: "AOERVERSE-029",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 4500,
  stageY: 1080,
  audio: {
    vo01: { from: 20, duration: 808 }, // 20 - 828 (Hook: Kepribadian Berbeda & Cermin)
    vo02: { from: 865, duration: 760 }, // 865 - 1625 (The Masking: Emotional Chameleoning & Lelah)
    vo03: { from: 1660, duration: 699 }, // 1660 - 2359 (Psikologi: Takut Ditolak & Masa Lalu)
    vo04: { from: 2395, duration: 762 }, // 2395 - 3157 (Reframe: Melepas Topeng & Diri Asli)
    vo05: { from: 3195, duration: 629 }, // 3195 - 3824 (Digital Therapy: Berani Tidak Disukai)
    vo06: { from: 3860, duration: 417 }, // 3860 - 4277 (Closing: Dunia Punya Terlalu Banyak Tiruan)
    // vo07 REMOVED per user directive: no spoken VO on outro
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 828)
  {
    start: 20,
    end: 420,
    parts: [
      { text: "Pernah nggak, lu sadar kalau lu punya " },
      { text: "kepribadian yang berbeda di depan setiap orang", accent: true },
      { text: "? Di tongkrongan A lu jadi sosok yang paling heboh dan humoris..." },
    ],
  },
  {
    start: 425,
    end: 828,
    parts: [
      { text: "...di kantor lu jadi sosok tenang, di rumah jadi anak penurut. Tapi pas pintu kamar tertutup, lu terdiam: " },
      { text: "sebenarnya, diri gue yang asli itu yang mana", accent: true },
      { text: "?" },
    ],
  },

  // Act 2: Masking Exhaustion (865 - 1625)
  {
    start: 865,
    end: 1220,
    parts: [
      { text: "Di dalam psikologi, ini disebut " },
      { text: "Emotional Chameleoning", accent: true },
      { text: ", kebiasaan mengubah warna kepribadian demi menyesuaikan diri dengan lingkungan." },
    ],
  },
  {
    start: 1225,
    end: 1625,
    parts: [
      { text: "Awalnya terasa seperti keahlian sosial hebat. Tapi di baliknya ada harga mahal: " },
      { text: "kelelahan batin luar biasa karena harus terus bermain peran tanpa henti", accent: true },
      { text: "." },
    ],
  },

  // Act 3: Psychology - Fear of Rejection (1660 - 2359)
  {
    start: 1660,
    end: 2000,
    parts: [
      { text: "Kebiasaan menjadi bunglon ini berakar dari " },
      { text: "rasa takut mendalam akan penolakan", accent: true },
      { text: ". Mungkin dulu lu merasa dirimu apa adanya tidak cukup menarik..." },
    ],
  },
  {
    start: 2005,
    end: 2359,
    parts: [
      { text: "...atau hanya diterima saat menyenangkan orang lain. Lu belajar bahwa untuk aman, " },
      { text: "lu harus menjadi apa pun yang mereka inginkan", accent: true },
      { text: "." },
    ],
  },

  // Act 4: The Reframe - Removing the Mask (2395 - 3157)
  {
    start: 2395,
    end: 2760,
    parts: [
      { text: "Tapi ada batas tipis antara bersikap fleksibel dan kehilangan jati diri. " },
      { text: "Mengorbankan perasaanmu demi disukai orang lain adalah pengkhianatan diri", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2765,
    end: 3157,
    parts: [
      { text: "Orang yang tepat tidak butuh pertunjukanmu. " },
      { text: "Mereka ingin mengenal siapa yang ada di balik topeng itu", accent: true },
      { text: "." },
    ],
  },

  // Act 5: Digital Therapy - The Courage to Be Disliked (3195 - 3824)
  {
    start: 3195,
    end: 3500,
    parts: [
      { text: "Mulai hari ini, lu nggak harus selalu memuaskan ekspektasi semua orang. " },
      { text: "Kalau lagi lelah, lu berhak diam. Kalau nggak setuju, lu berhak menolak", accent: true },
      { text: "." },
    ],
  },
  {
    start: 3505,
    end: 3824,
    parts: [
      { text: "Izinkan dirimu untuk tidak disukai oleh sebagian orang, " },
      { text: "daripada dicintai untuk sosok yang sebenarnya bukan dirimu", accent: true },
      { text: "." },
    ],
  },

  // Act 6: Closing Reflection (3860 - 4277)
  {
    start: 3860,
    end: 4050,
    parts: [
      { text: "Tarik napas panjang, dan " },
      { text: "lepaskan topeng itu perlahan", accent: true },
      { text: ". Lu sudah cukup lelah berpura-pura." },
    ],
  },
  {
    start: 4055,
    end: 4277,
    parts: [
      { text: "Jadilah dirimu sendiri... " },
      { text: "karena dunia sudah punya terlalu banyak tiruan", accent: true },
      { text: "." },
    ],
  },
];

export const AOERVERSE029: React.FC<{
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
  const act1Opacity = interpolate(frame, [0, 20, 830, 865], [0, 1, 1, 0], clamp);
  const act2Opacity = interpolate(frame, [860, 885, 1625, 1660], [0, 1, 1, 0], clamp);
  const act3Opacity = interpolate(frame, [1650, 1675, 2359, 2395], [0, 1, 1, 0], clamp);
  const act4Opacity = interpolate(frame, [2385, 2410, 3157, 3195], [0, 1, 1, 0], clamp);
  const act5Opacity = interpolate(frame, [3185, 3210, 3824, 3860], [0, 1, 1, 0], clamp);
  const act6Opacity = interpolate(frame, [3850, 3875, 4277, 4290], [0, 1, 1, 0], clamp);
  // Dedicated Silent Outro from 4280 to 4500
  const outroOpacity = interpolate(frame, [4280, 4300, 4460, 4500], [0, 1, 1, 0], clamp);

  const stageY = AOERVERSE_029_CONFIG.stageY;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0C131D", color: "#FFFFFF", overflow: "hidden" }}>
      {/* 2D Canvas with Dawn Awakening */}
      <SurrealBlueCanvas
        frame={frame}
        nightAmount={interpolate(frame, [3000, 3900], [1, 0.2], clamp)}
      />

      {/* SVG Definitions */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <linearGradient id="mask-glow-left" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D97F3E" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D97F3E" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="mask-glow-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8EA8C3" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8EA8C3" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="ember-heart-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5BE7C" />
            <stop offset="100%" stopColor="#D97F3E" />
          </linearGradient>
        </defs>
      </svg>

      {/* ===================================================================== */}
      {/* ACT 1: HOOK — THE TRI-FOLD MIRROR OF IDENTITIES (20 - 850)            */}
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
            <span>● AOERVERSE // PSIKOLOGI BATIN</span>
            <span>Ep. 029 • The Emotional Chameleon</span>
          </div>

          {/* Floating Chameleon Paradox Card */}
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
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    backgroundColor: "#F5BE7C",
                    boxShadow: "0 0 10px #F5BE7C",
                  }}
                />
                <span
                  style={{
                    fontFamily: SURREAL_FONTS.sans,
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#F7F2E8",
                  }}
                >
                  Krisis Identitas • Krisis Diri
                </span>
              </div>
              <span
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
                ● Multiple Masks
              </span>
            </div>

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
                  lineHeight: 1.55,
                  color: "#F7F2E8",
                  wordBreak: "break-word",
                  overflowWrap: "break-word",
                }}
              >
                "Di depan setiap orang lu adalah sosok yang berbeda... tapi pas pintu kamar tertutup, lu bingung mana yang asli."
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
                Status: Menyesuaikan warna lingkungan
              </span>
              <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, color: "#F5BE7C", fontWeight: 600 }}>
                Kehilangan jati diri
              </span>
            </div>
          </div>

          {/* Emotional Tag Pill */}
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
                THE CHAMELEON PARADOX • MENJADI APA SAJA DEMI DISUKAI
              </span>
            </div>
          </div>

          {/* Visual: Tri-Fold Mirrors showing different persona reflections */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Floor Ground Line */}
              <line x1="140" y1="1080" x2="940" y2="1080" stroke="#1F2A38" strokeWidth="4" />

              {/* Mirror 1 (Left - The Comedian / Tongkrongan) */}
              <g transform="translate(280, 720)">
                <rect x="-80" y="-120" width="160" height="340" rx="14" fill="rgba(18, 25, 34, 0.85)" stroke="#D97F3E" strokeWidth="2.5" />
                <text x="0" y="-85" textAnchor="middle" fill="#D97F3E" fontSize="12" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                  TONGKRONGAN
                </text>
                <text x="0" y="-65" textAnchor="middle" fill="#F7F2E8" fontSize="11" fontFamily={SURREAL_FONTS.sans}>
                  "Si Paling Heboh"
                </text>
                {/* Silhouette with raised arms laughing */}
                <circle cx="0" cy="0" r="22" fill="#D97F3E" opacity="0.85" />
                <path d="M 0 25 L 0 110" stroke="#D97F3E" strokeWidth="24" strokeLinecap="round" opacity="0.85" />
                <path d="M 0 35 L -35 -10" stroke="#D97F3E" strokeWidth="14" strokeLinecap="round" opacity="0.85" />
                <path d="M 0 35 L 35 -10" stroke="#D97F3E" strokeWidth="14" strokeLinecap="round" opacity="0.85" />
              </g>

              {/* Mirror 3 (Right - The Serious Professional / Kantor) */}
              <g transform="translate(800, 720)">
                <rect x="-80" y="-120" width="160" height="340" rx="14" fill="rgba(18, 25, 34, 0.85)" stroke="#8EA8C3" strokeWidth="2.5" />
                <text x="0" y="-85" textAnchor="middle" fill="#8EA8C3" fontSize="12" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                  KANTOR / SOSIAL
                </text>
                <text x="0" y="-65" textAnchor="middle" fill="#F7F2E8" fontSize="11" fontFamily={SURREAL_FONTS.sans}>
                  "Si Paling Rasional"
                </text>
                {/* Silhouette folded arms upright */}
                <circle cx="0" cy="0" r="22" fill="#8EA8C3" opacity="0.85" />
                <path d="M 0 25 L 0 110" stroke="#8EA8C3" strokeWidth="24" strokeLinecap="round" opacity="0.85" />
                <path d="M -20 55 L 20 55" stroke="#8EA8C3" strokeWidth="14" strokeLinecap="round" opacity="0.85" />
              </g>

              {/* Center Real Stickman Looking Between Reflections */}
              <g transform="translate(540, 720)">
                {/* Center Mirror Frame */}
                <rect x="-100" y="-140" width="200" height="360" rx="18" fill="rgba(24, 34, 48, 0.9)" stroke="#F5BE7C" strokeWidth="3" />
                <text x="0" y="-105" textAnchor="middle" fill="#F5BE7C" fontSize="13" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                  DIRI ASLI?
                </text>

                {/* Central silhouette with question mark halo */}
                <circle cx="0" cy="0" r="26" fill="#141A23" />
                <path d="M 0 30 L 0 125" stroke="#141A23" strokeWidth="30" strokeLinecap="round" />
                {/* Question mark glowing above head */}
                <text x="0" y="-40" textAnchor="middle" fill="#F5BE7C" fontSize="26" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                  ?
                </text>
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 2: MASKING EXHAUSTION — ROTATING MASKS CAROUSEL (865 - 1640)      */}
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
              THE COST OF CHAMELEONING
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 40, color: "#F7F2E8", marginTop: 10, maxWidth: 900, lineHeight: 1.35 }}>
              Kelelahan Batin Karena Harus Terus Bermain Peran Tanpa Henti.
            </div>
          </div>

          {/* Interactive Visual: Mask Hanger / Rotating Carousel */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Clothesline / Rack of Social Masks */}
              <line x1="200" y1="520" x2="880" y2="520" stroke="#52657A" strokeWidth="3" strokeDasharray="8 6" />

              {/* 4 Hanging Masks with different persona labels */}
              {[
                { label: "Si Lucu", color: "#D97F3E", x: 300, offset: 0 },
                { label: "Si Penurut", color: "#8EA8C3", x: 460, offset: 1 },
                { label: "Si Kuat", color: "#F5BE7C", x: 620, offset: 2 },
                { label: "Si Sempurna", color: "#A6BFCE", x: 780, offset: 3 },
              ].map((mask, idx) => {
                const swing = Math.sin(frame * 0.08 + mask.offset * 1.5) * 8;
                return (
                  <g key={idx} transform={`translate(${mask.x}, 520) rotate(${swing})`}>
                    <line x1="0" y1="0" x2="0" y2="40" stroke="#52657A" strokeWidth="2" />
                    {/* Theatrical Mask Outline */}
                    <path
                      d="M -30 40 C -30 90 30 90 30 40 Z"
                      fill="rgba(18, 25, 34, 0.9)"
                      stroke={mask.color}
                      strokeWidth="2.5"
                    />
                    {/* Mask Eye Holes */}
                    <ellipse cx="-12" cy="55" rx="5" ry="3" fill={mask.color} />
                    <ellipse cx="12" cy="55" rx="5" ry="3" fill={mask.color} />
                    <path d="M -8 72 Q 0 80 8 72" fill="none" stroke={mask.color} strokeWidth="2" />
                    <text x="0" y="115" textAnchor="middle" fill="#F7F2E8" fontSize="12" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                      {mask.label}
                    </text>
                  </g>
                );
              })}

              {/* Stickman Below, Shoulders Drooping Tense with Swapped Mask */}
              <g transform="translate(540, 780)">
                <line x1="-15" y1="120" x2="-20" y2="300" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="15" y1="120" x2="20" y2="300" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="0" y1="-20" x2="0" y2="120" stroke="#141A23" strokeWidth="36" strokeLinecap="round" />
                <circle cx="0" cy="-70" r="30" fill="#141A23" />
                {/* Arms holding a mask up toward face */}
                <path d="M 0 -10 L 35 40 L 15 -50" fill="none" stroke="#141A23" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
                {/* Mask being held */}
                <ellipse cx="15" cy="-65" rx="18" ry="24" fill="none" stroke="#F5BE7C" strokeWidth="3" />
              </g>

              {/* Exhaustion Battery Callout Pill */}
              <rect x="310" y="1030" width="460" height="42" rx="21" fill="rgba(18, 25, 34, 0.95)" stroke="#D97F3E" strokeWidth="1.2" />
              <text x="540" y="1056" textAnchor="middle" fill="#F7F2E8" fontSize="13" fontFamily={SURREAL_FONTS.sans} fontWeight="bold" letterSpacing="1">
                BERMAIN PERAN = MENGURAS HABIS ENERGI BATIN
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 3: PSYCHOLOGY — GEOMETRIC SHAPE FIT TRAP (1660 - 2380)            */}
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
              AKAR PSIKOLOGIS
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 44, color: "#F7F2E8", marginTop: 10 }}>
              The Fear of Rejection
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 17, color: "#8EA8C3", marginTop: 12, maxWidth: 820, lineHeight: 1.5 }}>
              Kita belajar memakai topeng karena dulu kita pernah merasa ditolak saat menjadi diri sendiri.
            </div>
          </div>

          {/* Minimalist Shape-Fit Diagram (Contorting to fit expectations) */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* 3 Cutout Shapes: Triangle, Square, Hexagon */}
              {/* Triangle */}
              <g transform="translate(300, 680)">
                <polygon points="0,-70 -60,40 60,40" fill="none" stroke="#52657A" strokeWidth="3" strokeDasharray="6 4" />
                <text x="0" y="70" textAnchor="middle" fill="#8EA8C3" fontSize="12" fontFamily={SURREAL_FONTS.sans}>
                  Ekspektasi A
                </text>
              </g>

              {/* Square in Center - Stickman trying to compress into it */}
              <g transform="translate(540, 680)">
                <rect x="-65" y="-65" width="130" height="130" rx="4" fill="rgba(18, 25, 34, 0.9)" stroke="#D97F3E" strokeWidth="3" />
                {/* Organic curved stickman compressed inside rigid square */}
                <circle cx="0" cy="-20" r="18" fill="#F7F2E8" />
                <path d="M 0 0 Q -25 30 0 45 Q 25 30 0 0" fill="none" stroke="#F7F2E8" strokeWidth="14" strokeLinecap="round" />
                <text x="0" y="95" textAnchor="middle" fill="#F5BE7C" fontSize="13" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                  Memaksa Menyesuaikan Diri
                </text>
              </g>

              {/* Hexagon */}
              <g transform="translate(780, 680)">
                <polygon points="0,-60 52,-30 52,30 0,60 -52,30 -52,-30" fill="none" stroke="#52657A" strokeWidth="3" strokeDasharray="6 4" />
                <text x="0" y="90" textAnchor="middle" fill="#8EA8C3" fontSize="12" fontFamily={SURREAL_FONTS.sans}>
                  Ekspektasi B
                </text>
              </g>

              {/* Center Insight Pill */}
              <rect x="290" y="980" width="500" height="44" rx="22" fill="rgba(18, 25, 34, 0.95)" stroke="#F5BE7C" strokeWidth="1.2" />
              <text x="540" y="1007" textAnchor="middle" fill="#F7F2E8" fontSize="14" fontFamily={SURREAL_FONTS.sans} letterSpacing="1">
                KITA MEMAKAI TOPENG KARENA TAKUT DITOLAK
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 4: THE REFRAME — REMOVING THE PORCELAIN MASK (2395 - 3175)        */}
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
              Orang yang Tepat Tidak Butuh Pertunjukanmu. Mereka Ingin Diri Aslimu.
            </div>
          </div>

          {/* Visual: Stickman removing mask and placing on pedestal, glowing core heart */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Stone Pedestal on Left holding the discarded mask */}
              <g transform="translate(380, 840)">
                <rect x="-35" y="0" width="70" height="160" rx="6" fill="#18202A" stroke="#52657A" strokeWidth="2" />
                {/* Discarded Porcelain Mask lying peacefully */}
                <ellipse cx="0" cy="-20" rx="22" ry="30" fill="#121820" stroke="#8EA8C3" strokeWidth="2.5" />
                <ellipse cx="-8" cy="-24" rx="4" ry="2" fill="#8EA8C3" />
                <ellipse cx="8" cy="-24" rx="4" ry="2" fill="#8EA8C3" />
                <text x="0" y="35" textAnchor="middle" fill="#8EA8C3" fontSize="11" fontFamily={SURREAL_FONTS.sans}>
                  Topeng Dilepas
                </text>
              </g>

              {/* Authentic Stickman Standing Tall with Golden Ember Heart */}
              <g transform="translate(600, 720)">
                <line x1="-15" y1="140" x2="-20" y2="340" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="15" y1="140" x2="20" y2="340" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="0" y1="0" x2="0" y2="140" stroke="#141A23" strokeWidth="36" strokeLinecap="round" />
                <circle cx="0" cy="-55" r="30" fill="#141A23" />

                {/* Glowing Golden Ember Heart inside Chest */}
                <circle cx="0" cy="45" r="16" fill="url(#ember-heart-glow)" />
                <circle cx="0" cy="45" r="28" fill="rgba(245, 190, 124, 0.25)" />

                {/* Arms relaxed at sides */}
                <path d="M 0 10 L 35 90 L 40 140" fill="none" stroke="#141A23" strokeWidth="18" strokeLinecap="round" />
                <path d="M 0 10 L -35 90 L -40 140" fill="none" stroke="#141A23" strokeWidth="18" strokeLinecap="round" />
              </g>

              {/* Callout Pill */}
              <rect x="310" y="1030" width="460" height="42" rx="21" fill="rgba(18, 25, 34, 0.95)" stroke="#F5BE7C" strokeWidth="1.2" />
              <text x="540" y="1056" textAnchor="middle" fill="#F7F2E8" fontSize="14" fontFamily={SURREAL_FONTS.sans} letterSpacing="1">
                KEASLIAN DIRI ADALAH MAGNET TERKUAT
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 5: DIGITAL THERAPY — COURAGE TO BE DISLIKED (3195 - 3840)          */}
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
              Lebih Baik Tidak Disukai Karena Apa Adanya, Daripada Dicintai Karena Pura-Pura.
            </div>
          </div>

          {/* Visual: Hillside Bench with Calm Genuine Companionship & Teacup */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Wooden Hill Bench */}
              <rect x="360" y="900" width="360" height="18" rx="4" fill="#18202A" />
              <line x1="400" y1="918" x2="400" y2="1080" stroke="#121720" strokeWidth="8" strokeLinecap="round" />
              <line x1="680" y1="918" x2="680" y2="1080" stroke="#121720" strokeWidth="8" strokeLinecap="round" />

              {/* Stickman Sitting Freely without mask */}
              <g transform="translate(450, 0)">
                <line x1="0" y1="895" x2="35" y2="895" stroke="#141A23" strokeWidth="26" strokeLinecap="round" />
                <line x1="35" y1="895" x2="35" y2="1065" stroke="#141A23" strokeWidth="22" strokeLinecap="round" />
                <line x1="0" y1="740" x2="0" y2="895" stroke="#141A23" strokeWidth="34" strokeLinecap="round" />
                <circle cx="0" cy="670" r="28" fill="#141A23" />
                {/* Holding a steaming cup */}
                <path d="M 10 750 L 35 805 L 50 830" fill="none" stroke="#141A23" strokeWidth="18" strokeLinecap="round" />
                <rect x="46" y="822" width="16" height="14" rx="3" fill="#D97F3E" />
                {/* Gentle steam wisps */}
                <path d="M 54 816 Q 50 806 54 798" fill="none" stroke="#F5BE7C" strokeWidth="1.8" opacity="0.75" />
              </g>

              {/* Genuine Friend Sitting Beside, accepting in peaceful silence */}
              <g transform="translate(630, 0)">
                <line x1="0" y1="895" x2="-35" y2="895" stroke="#141A23" strokeWidth="26" strokeLinecap="round" />
                <line x1="-35" y1="895" x2="-35" y2="1065" stroke="#141A23" strokeWidth="22" strokeLinecap="round" />
                <line x1="0" y1="740" x2="0" y2="895" stroke="#141A23" strokeWidth="34" strokeLinecap="round" />
                <circle cx="0" cy="670" r="28" fill="#141A23" />
                <path d="M -10 750 L -30 815 L -20 890" fill="none" stroke="#141A23" strokeWidth="18" strokeLinecap="round" />
              </g>

              {/* Warm Golden Dawn Light Flood */}
              <ellipse cx="540" cy="1075" rx="240" ry="25" fill="rgba(245, 190, 124, 0.22)" />

              {/* Callout Pill */}
              <rect x="310" y="980" width="460" height="42" rx="21" fill="rgba(18, 25, 34, 0.95)" stroke="#F5BE7C" strokeWidth="1.2" />
              <text x="540" y="1006" textAnchor="middle" fill="#F7F2E8" fontSize="14" fontFamily={SURREAL_FONTS.sans} letterSpacing="1">
                TENANG TANPA PERLU BANYAK BICARA
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 6: CLOSING MESSAGE — MELEPAS SEMUA TIRUAN (3860 - 4277)            */}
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
              Jadilah Dirimu Sendiri.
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
              Dunia sudah punya terlalu banyak tiruan.
            </div>
          </div>

          {/* Stickman standing upright, authentic and free in dawn horizon */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              <line x1="120" y1="1080" x2="960" y2="1080" stroke="rgba(245, 190, 124, 0.55)" strokeWidth="3" />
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
      {/* ACT 7: SILENT DEDICATED OFFICIAL AOERVERSE CLOSING OUTRO (4280 - 4500) */}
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
          <AOERVERSEMinimalLockup frame={frame - 4280} scale={1.15} />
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
      <Sequence from={AOERVERSE_029_CONFIG.audio.vo01.from} durationInFrames={AOERVERSE_029_CONFIG.audio.vo01.duration}>
        <Audio src={staticFile("assets/aoerverse029/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_029_CONFIG.audio.vo02.from} durationInFrames={AOERVERSE_029_CONFIG.audio.vo02.duration}>
        <Audio src={staticFile("assets/aoerverse029/audio/vo-02-masking.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_029_CONFIG.audio.vo03.from} durationInFrames={AOERVERSE_029_CONFIG.audio.vo03.duration}>
        <Audio src={staticFile("assets/aoerverse029/audio/vo-03-psychology.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_029_CONFIG.audio.vo04.from} durationInFrames={AOERVERSE_029_CONFIG.audio.vo04.duration}>
        <Audio src={staticFile("assets/aoerverse029/audio/vo-04-reframe.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_029_CONFIG.audio.vo05.from} durationInFrames={AOERVERSE_029_CONFIG.audio.vo05.duration}>
        <Audio src={staticFile("assets/aoerverse029/audio/vo-05-therapy.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_029_CONFIG.audio.vo06.from} durationInFrames={AOERVERSE_029_CONFIG.audio.vo06.duration}>
        <Audio src={staticFile("assets/aoerverse029/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      {/* 2. Signature Scott Buckley Piano Track ("Elementary") */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.22], clamp);
            const fadeOut = interpolate(f, [4420, 4500], [0.22, 0], clamp);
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

      <Sequence from={865} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={1660} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={2395} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={3195} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={3860} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.3} />
      </Sequence>

      {/* Outro Logo Lockup Chime at 4280 */}
      <Sequence from={4280} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.32} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
