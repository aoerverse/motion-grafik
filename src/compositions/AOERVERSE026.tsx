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
 * AOERVERSE EPISODE 026: NGETIK CHAT PANJANG, LALU DIHAPUS LAGI
 * =============================================================================
 * Topic: Chronic Fear of Being a Burden & Hyper-Vigilant Shame
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 4080 frames (~136.00s @ 30 FPS)
 *
 * Story Arc (Continuous 2D Canvas):
 * - Act 1 (Hook: 20 - 765): Midnight bedroom, stickman typing long message, hesitation, backspace erasing text.
 * - Act 2 (The One-Way Anchor: 800 - 1360): Stickman always holding umbrella for others, but isolating when broken.
 * - Act 3 (Psychology - Fear of Being a Burden: 1395 - 2050): Childhood roots of hyper-independence, false belief of love.
 * - Act 4 (The Reframe - Mutual Vulnerability: 2085 - 2660): Two friends on bench, glowing yarn of connection, vulnerability as a gift.
 * - Act 5 (Digital Therapy - Simple Outreach: 2695 - 3340): Sending one honest sentence, reply bubble, relief fills room.
 * - Act 6 (Closing & Breath: 3375 - 3760): Dawn horizon, clearing storm, takeaway reflection.
 * - Act 7 (Official Closing Outro: 3790 - 4080): Dedicated lockup synchronized with "Ini adalah AOERVERSE. Beyond what you see."
 */

export const AOERVERSE_026_CONFIG = {
  id: "AOERVERSE-026",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 4080,
  stageY: 1080,
  audio: {
    vo01: { from: 20, duration: 743 }, // 20 - 763 (Hook: Ngetik lalu Dihapus)
    vo02: { from: 800, duration: 556 }, // 800 - 1356 (The Burden: Siap Mendengar, Takut Curhat)
    vo03: { from: 1395, duration: 652 }, // 1395 - 2047 (Sains: Chronic Fear of Being a Burden)
    vo04: { from: 2085, duration: 573 }, // 2085 - 2658 (Reframe: Saling Merepotkan itu Berharga)
    vo05: { from: 2695, duration: 644 }, // 2695 - 3339 (Digital Therapy: Sapaan Sederhana)
    vo06: { from: 3375, duration: 382 }, // 3375 - 3757 (Closing: Jangan Simpan Badai Sendirian)
    vo07: { from: 3800, duration: 129 }, // 3800 - 3929 (Outro: AOERVERSE Beyond what you see)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 763)
  {
    start: 20,
    end: 380,
    parts: [
      { text: "Pernah nggak, tengah malam lu merasa sangat sesak dan butuh teman bicara... lu buka ruang chat, " },
      { text: "ketik curhatan panjang lebar", accent: true },
      { text: " tentang apa yang lu rasakan..." },
    ],
  },
  {
    start: 385,
    end: 763,
    parts: [
      { text: "...tapi pas jari mau menyentuh tombol kirim, lu mendadak ragu? Takut merepotkan, takut dikira lebay. " },
      { text: "Akhirnya tombol backspace ditekan sampai bersih kembali", accent: true },
      { text: "." },
    ],
  },

  // Act 2: The One-Way Anchor (800 - 1356)
  {
    start: 800,
    end: 1060,
    parts: [
      { text: "Dan lu kembali memeluk sepi sendirian. Lu selalu jadi orang pertama yang ada saat " },
      { text: "temanmu butuh tempat bersandar", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 1065,
    end: 1356,
    parts: [
      { text: "...tapi giliran lu sendiri yang hancur, lu merasa " },
      { text: "meminta waktu orang lain adalah sebuah dosa besar", accent: true },
      { text: "." },
    ],
  },

  // Act 3: Psychology - Fear of Being a Burden (1395 - 2047)
  {
    start: 1395,
    end: 1710,
    parts: [
      { text: "Di dalam psikologi, ini disebut " },
      { text: "Chronic Fear of Being a Burden", accent: true },
      { text: ". Rasa takut ini sering lahir dari masa lalu saat emosimu pernah diabaikan..." },
    ],
  },
  {
    start: 1715,
    end: 2047,
    parts: [
      { text: "...atau dituntut mandiri sejak kecil. Lu percaya bahwa " },
      { text: "lu hanya pantas dicintai kalau tidak merepotkan", accent: true },
      { text: "." },
    ],
  },

  // Act 4: The Reframe - Mutual Vulnerability (2085 - 2658)
  {
    start: 2085,
    end: 2360,
    parts: [
      { text: "Padahal kenyataannya, hubungan yang tulus justru dibangun dari " },
      { text: "keberanian untuk saling merepotkan", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2365,
    end: 2658,
    parts: [
      { text: "Saat teman curhat padamu, lu nggak terbebani, kan? Lu justru merasa dipercaya. " },
      { text: "Beri kesempatan yang sama kepada orang yang menyayangimu", accent: true },
      { text: "." },
    ],
  },

  // Act 5: Digital Therapy - Simple Outreach (2695 - 3339)
  {
    start: 2695,
    end: 3010,
    parts: [
      { text: "Malam ini, lu nggak harus langsung kirim 10 paragraf. Cukup kirim pesan sederhana: " },
      { text: "'Lagi luang nggak? Gue butuh ngobrol.'", accent: true },
    ],
  },
  {
    start: 3015,
    end: 3339,
    parts: [
      { text: "Izinkan dirimu untuk tidak selalu kuat. " },
      { text: "Lu bukan beban yang merepotkan dunia", accent: true },
      { text: ", lu adalah manusia yang berhak untuk didengarkan." },
    ],
  },

  // Act 6: Closing Message (3375 - 3757)
  {
    start: 3375,
    end: 3560,
    parts: [
      { text: "Tarik napas panjang, dan hembuskan perlahan. " },
      { text: "Jangan simpan semua badai di kepalamu sendirian", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 3565,
    end: 3757,
    parts: [
      { text: "...ada orang-orang yang tulus " },
      { text: "menunggu untuk mendengar ceritamu", accent: true },
      { text: "." },
    ],
  },

  // Act 7: Official Closing Outro (3800 - 3929)
  {
    start: 3800,
    end: 3929,
    parts: [
      { text: "Ini adalah AOERVERSE. " },
      { text: "Beyond what you see.", accent: true },
    ],
  },
];

/**
 * Interactive Auto-Wrapping Chat Draft Card (Hook Scene)
 * Replaces rigid SVG text to guarantee perfect responsive wrapping,
 * dynamic backspacing letter by letter, and strict containment inside the card.
 */
const ChatDraftCard: React.FC<{ frame: number }> = ({ frame }) => {
  const fullText =
    "Gue lagi ngerasa capek banget... gak tau mau cerita ke siapa, kepala gue lagi berisik banget malam ini.";

  // Backspacing progress between frame 385 and 620
  let displayText = fullText;
  let isBackspacing = false;
  let isDeleted = false;

  if (frame < 75) {
    // Initial typing in animation
    const typingProgress = interpolate(frame, [20, 70], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const charsToShow = Math.floor(fullText.length * typingProgress);
    displayText = fullText.slice(0, charsToShow);
  } else if (frame >= 385 && frame <= 620) {
    isBackspacing = true;
    const eraseProgress = interpolate(frame, [385, 620], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const charsRemaining = Math.max(0, Math.floor(fullText.length * (1 - eraseProgress)));
    displayText = fullText.slice(0, charsRemaining);
  } else if (frame > 620) {
    isDeleted = true;
    displayText = "";
  }

  // Blinking cursor
  const showCursor =
    !isDeleted && (frame < 385 || isBackspacing) ? Math.sin(frame * 0.35) > 0 : false;

  return (
    <div
      style={{
        position: "absolute",
        top: 220,
        left: 90,
        right: 90,
        backgroundColor: "rgba(18, 25, 34, 0.96)",
        border: isBackspacing
          ? "1.5px solid rgba(224, 109, 83, 0.6)"
          : "1.5px solid rgba(142, 168, 195, 0.3)",
        borderRadius: 24,
        padding: "24px 28px",
        boxShadow: "0 24px 64px rgba(0, 0, 0, 0.75), 0 0 30px rgba(142, 168, 195, 0.08)",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* Top Header of Chat App */}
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
              backgroundColor: isBackspacing ? "#E06D53" : "#F5BE7C",
              boxShadow: isBackspacing ? "0 0 10px #E06D53" : "0 0 10px #F5BE7C",
            }}
          />
          <span
            style={{
              fontFamily: SURREAL_FONTS.sans,
              fontSize: 16,
              fontWeight: 600,
              color: "#F7F2E8",
              letterSpacing: 0.5,
            }}
          >
            Draft Pesan • Tengah Malam 01:42
          </span>
        </div>

        <div
          style={{
            fontFamily: SURREAL_FONTS.sans,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 1.5,
            padding: "5px 12px",
            borderRadius: 8,
            backgroundColor: isBackspacing
              ? "rgba(224, 109, 83, 0.2)"
              : isDeleted
              ? "rgba(82, 101, 122, 0.2)"
              : "rgba(245, 190, 124, 0.15)",
            color: isBackspacing ? "#E06D53" : isDeleted ? "#8EA8C3" : "#F5BE7C",
            textTransform: "uppercase",
          }}
        >
          {isBackspacing
            ? "⌫ Menghapus (Backspace)..."
            : isDeleted
            ? "Draf Dikosongkan"
            : "● Draf Aktif"}
        </div>
      </div>

      {/* Chat Message Input Bubble */}
      <div
        style={{
          backgroundColor: "rgba(28, 38, 52, 0.75)",
          border: isBackspacing
            ? "1px solid rgba(224, 109, 83, 0.45)"
            : "1px solid rgba(142, 168, 195, 0.2)",
          borderRadius: 16,
          padding: "20px 24px",
          minHeight: 125,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: SURREAL_FONTS.sans,
            fontSize: 25,
            lineHeight: 1.55,
            color: isDeleted ? "rgba(142, 168, 195, 0.45)" : "#F7F2E8",
            fontStyle: isDeleted ? "italic" : "normal",
            wordBreak: "break-word",
            overflowWrap: "break-word",
            whiteSpace: "pre-wrap",
            width: "100%",
          }}
        >
          {isDeleted ? (
            "Ketik pesan..."
          ) : (
            <>
              {displayText}
              {showCursor && (
                <span
                  style={{
                    display: "inline-block",
                    width: 3,
                    height: "1.15em",
                    backgroundColor: isBackspacing ? "#E06D53" : "#F5BE7C",
                    marginLeft: 4,
                    verticalAlign: "text-bottom",
                    borderRadius: 1,
                  }}
                />
              )}
            </>
          )}
        </div>
      </div>

      {/* Footer Actions: Character Count + Backspace Indicator + Send Button */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 16,
          paddingTop: 8,
        }}
      >
        <span
          style={{
            fontFamily: SURREAL_FONTS.sans,
            fontSize: 14,
            color: "#8EA8C3",
          }}
        >
          {displayText.length} / 100 karakter
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Backspace Key Button Visual */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 16px",
              borderRadius: 10,
              backgroundColor: isBackspacing
                ? "rgba(224, 109, 83, 0.25)"
                : "rgba(30, 42, 56, 0.5)",
              border: isBackspacing ? "1px solid #E06D53" : "1px solid rgba(142, 168, 195, 0.2)",
              color: isBackspacing ? "#E06D53" : "#8EA8C3",
              fontFamily: SURREAL_FONTS.sans,
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            <span>⌫</span>
            <span>Backspace</span>
          </div>

          {/* Send Button Visual (Hesitant / Disabled) */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 18px",
              borderRadius: 10,
              backgroundColor: "rgba(142, 168, 195, 0.12)",
              border: "1px solid rgba(142, 168, 195, 0.2)",
              color: "rgba(247, 242, 232, 0.4)",
              fontFamily: SURREAL_FONTS.sans,
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            <span>Kirim</span>
            <span>➤</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Pictogram Stickman Sitting with Smartphone (Locked Pictogram Reference Standard)
 */
const PhoneTypingScene: React.FC<{
  frame: number;
  stageY: number;
}> = ({ frame, stageY }) => {
  const breathY = Math.sin(frame * 0.05) * 1.8;
  const charColor = "#141A23";

  return (
    <g transform={`translate(0, ${stageY - 1080})`}>
      {/* 1. Low Wooden Bed Frame & Pillow */}
      <rect x="220" y="880" width="380" height="20" rx="4" fill="#18202A" />
      <line x1="220" y1="880" x2="600" y2="880" stroke="rgba(247, 242, 232, 0.3)" strokeWidth="1.5" />
      <line x1="240" y1="900" x2="240" y2="1080" stroke="#121720" strokeWidth="8" strokeLinecap="round" />
      <line x1="580" y1="900" x2="580" y2="1080" stroke="#121720" strokeWidth="8" strokeLinecap="round" />
      {/* Headboard */}
      <rect x="200" y="700" width="24" height="200" rx="4" fill="#121720" />
      {/* Pillow */}
      <rect x="224" y="850" width="75" height="30" rx="8" fill="#202A36" />

      {/* 2. Window Frame on Right with Rainy Midnight Sky */}
      <rect x="760" y="560" width="220" height="340" rx="6" fill="#0E141E" stroke="#1F2A38" strokeWidth="4" />
      <line x1="870" y1="560" x2="870" y2="900" stroke="#1F2A38" strokeWidth="3" />
      <line x1="760" y1="730" x2="980" y2="730" stroke="#1F2A38" strokeWidth="3" />
      {/* Stars & Rain Streaks outside */}
      <circle cx="820" cy="620" r="1.5" fill="#F7F2E8" opacity="0.6" />
      <circle cx="920" cy="650" r="1.8" fill="#F5BE7C" opacity="0.8" />
      <line x1="800" y1="670" x2="790" y2="710" stroke="#52657A" strokeWidth="1.2" opacity="0.4" />
      <line x1="900" y1="690" x2="890" y2="730" stroke="#52657A" strokeWidth="1.2" opacity="0.4" />
      <line x1="840" y1="780" x2="830" y2="820" stroke="#52657A" strokeWidth="1.2" opacity="0.4" />

      {/* 3. Iconic Stickman Sitting on Bed Edge Holding Phone */}
      <g transform={`translate(0, ${breathY})`}>
        {/* Legs */}
        <line x1="450" y1="875" x2="550" y2="875" stroke={charColor} strokeWidth="28" strokeLinecap="round" />
        <line x1="550" y1="875" x2="550" y2="1065" stroke={charColor} strokeWidth="24" strokeLinecap="round" />
        <line x1="550" y1="1065" x2="585" y2="1065" stroke={charColor} strokeWidth="18" strokeLinecap="round" />

        {/* Torso */}
        <path d="M 450 870 C 445 810 460 760 490 705" fill="none" stroke={charColor} strokeWidth="38" strokeLinecap="round" />

        {/* Floating Circle Head */}
        <circle cx="520" cy={635 + breathY * 0.4} r="30" fill={charColor} />

        {/* Arms holding phone */}
        <path d="M 480 720 L 510 795 L 590 845" fill="none" stroke={charColor} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
        <path d="M 490 715 L 525 795 L 605 842" fill="none" stroke={charColor} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />

        {/* Smartphone */}
        <rect
          x="598"
          y="826"
          width="14"
          height="26"
          rx="3"
          fill="#222C38"
          stroke="#43556A"
          strokeWidth="1.2"
          transform="rotate(22 605 839)"
        />
        {/* Screen glow cone */}
        <polygon points="605,835 570,760 515,690 535,840" fill="url(#phone-screen-cone)" opacity="0.32" />
      </g>
    </g>
  );
};

export const AOERVERSE026: React.FC<{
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
  const act1Opacity = interpolate(frame, [0, 20, 763, 800], [0, 1, 1, 0], clamp);
  const act2Opacity = interpolate(frame, [795, 815, 1356, 1395], [0, 1, 1, 0], clamp);
  const act3Opacity = interpolate(frame, [1385, 1405, 2047, 2085], [0, 1, 1, 0], clamp);
  const act4Opacity = interpolate(frame, [2075, 2095, 2658, 2695], [0, 1, 1, 0], clamp);
  const act5Opacity = interpolate(frame, [2685, 2705, 3339, 3375], [0, 1, 1, 0], clamp);
  const act6Opacity = interpolate(frame, [3365, 3385, 3757, 3790], [0, 1, 1, 0], clamp);
  // Dedicated Outro starts at frame 3790, with VO starting at 3800
  const outroOpacity = interpolate(frame, [3790, 3810, 4040, 4080], [0, 1, 1, 0], clamp);

  const stageY = AOERVERSE_026_CONFIG.stageY;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0C131D", color: "#FFFFFF", overflow: "hidden" }}>
      {/* 2D Canvas with Dawn Awakening */}
      <SurrealBlueCanvas
        frame={frame}
        nightAmount={interpolate(frame, [2500, 3400], [1, 0.25], clamp)}
      />

      {/* SVG Definitions */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <linearGradient id="phone-screen-cone" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#8EA8C3" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#8EA8C3" stopOpacity="0.0" />
          </linearGradient>

          <linearGradient id="warm-bridge-glow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D97F3E" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#F5BE7C" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D97F3E" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>

      {/* ===================================================================== */}
      {/* ACT 1: HOOK — NGETIK CHAT PANJANG, LALU DIHAPUS (20 - 763)             */}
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
            <span>Ep. 026 • The Backspace Trap</span>
          </div>

          {/* Interactive Chat Input & Backspacing Card */}
          <ChatDraftCard frame={frame} />

          {/* Emotion Callout Tag Pill below card */}
          <div
            style={{
              position: "absolute",
              top: 540,
              left: 90,
              right: 90,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(18, 25, 34, 0.9)",
                border:
                  frame >= 385
                    ? "1px solid rgba(224, 109, 83, 0.45)"
                    : "1px solid rgba(245, 190, 124, 0.35)",
                borderRadius: 20,
                padding: "8px 22px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4)",
              }}
            >
              <span
                style={{
                  fontFamily: SURREAL_FONTS.sans,
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: 1,
                  color: frame >= 385 ? "#E06D53" : "#F5BE7C",
                  textTransform: "uppercase",
                }}
              >
                {frame >= 385
                  ? "TAKUT MEREPOTKAN • MEMILIH DIAM KEMBALI"
                  : "RAGU MENEKAN KIRIM • TAKUT DIANGGAP BERLEBIHAN"}
              </span>
            </div>
          </div>

          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <PhoneTypingScene frame={frame} stageY={stageY} />
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 2: THE ONE-WAY ANCHOR — PAYUNG UNTUK ORANG LAIN (800 - 1356)       */}
      {/* ===================================================================== */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity, pointerEvents: "none" }}>
          {/* Top Headline */}
          <div
            style={{
              position: "absolute",
              top: 260,
              left: 80,
              right: 80,
              textAlign: "center",
              fontFamily: SURREAL_FONTS.serif,
              fontSize: 38,
              color: "#F7F2E8",
              lineHeight: 1.35,
            }}
          >
            Siap Menjadi Tempat Bersandar, Tapi Takut Meminta Waktu Orang Lain.
          </div>

          {/* Visual: Stickman standing in rain holding an open umbrella outward */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Rain floor ground line */}
              <line x1="160" y1="1080" x2="920" y2="1080" stroke="rgba(247, 242, 232, 0.2)" strokeWidth="2" />

              {/* Rain Streaks */}
              {[220, 280, 360, 480, 620, 720, 800, 880].map((rx, idx) => (
                <line
                  key={idx}
                  x1={rx}
                  y1={750 + ((frame * 8 + idx * 40) % 280)}
                  x2={rx - 10}
                  y2={790 + ((frame * 8 + idx * 40) % 280)}
                  stroke="#52657A"
                  strokeWidth="1.5"
                  opacity="0.35"
                />
              ))}

              {/* Standing Stickman holding large umbrella tilted outward */}
              <g transform="translate(540, 0)">
                {/* Legs */}
                <line x1="-15" y1="880" x2="-20" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="15" y1="880" x2="20" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                {/* Torso */}
                <line x1="0" y1="720" x2="0" y2="880" stroke="#141A23" strokeWidth="36" strokeLinecap="round" />
                {/* Head */}
                <circle cx="0" cy="650" r="30" fill="#141A23" />

                {/* Right Arm Holding Umbrella Staff */}
                <path d="M 12 730 L 45 780 L 70 760" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
                {/* Umbrella Shaft */}
                <line x1="70" y1="920" x2="70" y2="560" stroke="#8EA8C3" strokeWidth="4" strokeLinecap="round" />
                {/* Umbrella Canopy (Protecting empty space next to him) */}
                <path
                  d="M -10 560 Q 70 480 150 560 Z"
                  fill="rgba(46, 60, 78, 0.85)"
                  stroke="#8EA8C3"
                  strokeWidth="2"
                />

                {/* Left hand pressing chest */}
                <path d="M -12 730 L -35 770 L -10 780" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              {/* Tag Callout */}
              <rect x="360" y="420" width="360" height="40" rx="20" fill="rgba(18, 25, 34, 0.9)" stroke="#8EA8C3" strokeWidth="1.2" />
              <text x="540" y="445" textAnchor="middle" fill="#F5BE7C" fontSize="13" fontFamily={SURREAL_FONTS.sans} fontWeight="bold" letterSpacing="1">
                SELALU KUAT UNTUK ORANG LAIN
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 3: PSYCHOLOGY — CHRONIC FEAR OF BEING A BURDEN (1395 - 2047)       */}
      {/* ===================================================================== */}
      {act3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Opacity, pointerEvents: "none" }}>
          {/* Top Title */}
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
              PSIKOLOGI HUBUNGAN
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 44, color: "#F7F2E8", marginTop: 10 }}>
              The Burden Complex
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 17, color: "#8EA8C3", marginTop: 12, maxWidth: 820, lineHeight: 1.5 }}>
              Keyakinan bawah sadar bahwa kita hanya pantas diterima dan dicintai bila kita tidak pernah merepotkan siapa pun.
            </div>
          </div>

          {/* Minimalist Scales of Connection Diagram */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Pillar Base */}
              <line x1="540" y1="620" x2="540" y2="940" stroke="#1F2A38" strokeWidth="6" strokeLinecap="round" />
              <polygon points="500,940 580,940 540,900" fill="#1F2A38" />

              {/* Tilted Balance Beam (Unbalanced relationship: heavy on giving, zero on receiving) */}
              <g transform="translate(540, 630) rotate(-14)">
                <line x1="-240" y1="0" x2="240" y2="0" stroke="#8EA8C3" strokeWidth="5" strokeLinecap="round" />
                <circle cx="0" cy="0" r="8" fill="#F5BE7C" />

                {/* Left Pan (Mendengarkan & Membantu Orang Lain: BERAT) */}
                <g transform="translate(-220, 0)">
                  <line x1="0" y1="0" x2="0" y2="120" stroke="#52657A" strokeWidth="2" />
                  <rect x="-65" y="120" width="130" height="50" rx="8" fill="rgba(217, 127, 62, 0.2)" stroke="#D97F3E" strokeWidth="2" />
                  <text x="0" y="150" textAnchor="middle" fill="#F5BE7C" fontSize="13" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                    MEMBANTU: 100%
                  </text>
                </g>

                {/* Right Pan (Meminta Bantuan / Curhat: KOSONG) */}
                <g transform="translate(220, 0)">
                  <line x1="0" y1="0" x2="0" y2="70" stroke="#52657A" strokeWidth="2" />
                  <rect x="-65" y="70" width="130" height="50" rx="8" fill="rgba(18, 25, 34, 0.6)" stroke="#52657A" strokeWidth="1.5" strokeDasharray="4 4" />
                  <text x="0" y="100" textAnchor="middle" fill="#8EA8C3" fontSize="13" fontFamily={SURREAL_FONTS.sans}>
                    CURHAT: 0%
                  </text>
                </g>
              </g>

              {/* Bottom Insight Pill */}
              <rect x="330" y="990" width="420" height="42" rx="21" fill="rgba(18, 25, 34, 0.95)" stroke="#F5BE7C" strokeWidth="1.2" />
              <text x="540" y="1016" textAnchor="middle" fill="#F7F2E8" fontSize="14" fontFamily={SURREAL_FONTS.sans} letterSpacing="1">
                KONEKSI SEJATI BUTUH TIMBAL BALIK
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 4: THE REFRAME — SALING MEREPOTKAN ITU HADIAH (2085 - 2658)        */}
      {/* ===================================================================== */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity, pointerEvents: "none" }}>
          {/* Top Reframe Message */}
          <div
            style={{
              position: "absolute",
              top: 260,
              left: 70,
              right: 70,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 16, color: "#F5BE7C", letterSpacing: 3, fontWeight: "bold" }}>
              THE GIFT OF VULNERABILITY
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 40, color: "#F7F2E8", marginTop: 10, maxWidth: 900, lineHeight: 1.35 }}>
              Hubungan yang Tulus Dibangun dari Keberanian untuk Saling Merepotkan.
            </div>
          </div>

          {/* Visual: Two stickman friends sitting side-by-side on a wooden park bench, warm golden bridge of empathy */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Bench Plank */}
              <rect x="360" y="900" width="360" height="18" rx="4" fill="#18202A" />
              <line x1="360" y1="900" x2="720" y2="900" stroke="rgba(247, 242, 232, 0.3)" strokeWidth="1.5" />
              {/* Bench Legs */}
              <line x1="400" y1="918" x2="400" y2="1080" stroke="#121720" strokeWidth="8" strokeLinecap="round" />
              <line x1="680" y1="918" x2="680" y2="1080" stroke="#121720" strokeWidth="8" strokeLinecap="round" />
              {/* Bench Backrest */}
              <line x1="360" y1="810" x2="720" y2="810" stroke="#18202A" strokeWidth="12" strokeLinecap="round" />

              {/* Friend 1 (Left) */}
              <g transform="translate(430, 0)">
                <line x1="0" y1="895" x2="35" y2="895" stroke="#141A23" strokeWidth="26" strokeLinecap="round" />
                <line x1="35" y1="895" x2="35" y2="1065" stroke="#141A23" strokeWidth="22" strokeLinecap="round" />
                <line x1="0" y1="740" x2="0" y2="895" stroke="#141A23" strokeWidth="34" strokeLinecap="round" />
                <circle cx="0" cy="670" r="28" fill="#141A23" />
                {/* Arm resting on bench */}
                <path d="M 10 750 L 35 810 L 60 850" fill="none" stroke="#141A23" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              {/* Friend 2 (Right) */}
              <g transform="translate(650, 0)">
                <line x1="0" y1="895" x2="-35" y2="895" stroke="#141A23" strokeWidth="26" strokeLinecap="round" />
                <line x1="-35" y1="895" x2="-35" y2="1065" stroke="#141A23" strokeWidth="22" strokeLinecap="round" />
                <line x1="0" y1="740" x2="0" y2="895" stroke="#141A23" strokeWidth="34" strokeLinecap="round" />
                <circle cx="0" cy="670" r="28" fill="#141A23" />
                {/* Arm reaching out towards Friend 1 */}
                <path d="M -10 750 L -35 810 L -60 850" fill="none" stroke="#141A23" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              {/* Luminous Empathy Arc / Bridge between hearts */}
              <path
                d="M 430 750 Q 540 680 650 750"
                fill="none"
                stroke="url(#warm-bridge-glow)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="8 6"
              />
              <circle cx="540" cy="715" r="5" fill="#F5BE7C" />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 5: DIGITAL THERAPY — SAPAAN SEDERHANA (2695 - 3339)                */}
      {/* ===================================================================== */}
      {act5Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Opacity, pointerEvents: "none" }}>
          {/* Top Instruction */}
          <div
            style={{
              position: "absolute",
              top: 260,
              left: 70,
              right: 70,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 16, color: "#F5BE7C", letterSpacing: 3, fontWeight: "bold" }}>
              LANGKAH PERTAMA
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 40, color: "#F7F2E8", marginTop: 10, maxWidth: 900, lineHeight: 1.35 }}>
              Cukup Kirim Sapaan Sederhana. Izinkan Dirimu untuk Tidak Selalu Kuat.
            </div>
          </div>

          {/* Visual: Chat Screen with Sent Message + Delivered Checkmarks + Incoming Typing Bubble */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Modern Phone Chat Interface Card */}
              <rect x="290" y="520" width="500" height="380" rx="24" fill="rgba(18, 25, 34, 0.95)" stroke="rgba(142, 168, 195, 0.3)" strokeWidth="2" />
              {/* Header bar */}
              <rect x="290" y="520" width="500" height="60" rx="24" fill="#141E2B" />
              <circle cx="330" cy="550" r="14" fill="#D97F3E" />
              <text x="355" y="555" fill="#F7F2E8" fontSize="15" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                Teman Baik
              </text>
              <text x="355" y="570" fill="#8EA8C3" fontSize="11" fontFamily={SURREAL_FONTS.sans}>
                online
              </text>

              {/* Sent Bubble (Green / Amber Warmth) */}
              <g transform="translate(420, 630)">
                <rect x="0" y="0" width="340" height="70" rx="16" fill="#D97F3E" />
                <text x="20" y="32" fill="#FFFFFF" fontSize="15" fontFamily={SURREAL_FONTS.sans} fontWeight="500">
                  "Lagi luang nggak?
                </text>
                <text x="20" y="52" fill="#FFFFFF" fontSize="15" fontFamily={SURREAL_FONTS.sans} fontWeight="500">
                  Gue lagi butuh ngobrol nih..."
                </text>
                {/* Double Blue Checkmarks */}
                <text x="300" y="60" fill="rgba(255, 255, 255, 0.85)" fontSize="12" fontFamily={SURREAL_FONTS.sans}>
                  ✓✓
                </text>
              </g>

              {/* Incoming Typing Reply Bubble (Friend Responding!) */}
              <g transform="translate(320, 740)">
                <rect x="0" y="0" width="160" height="48" rx="16" fill="#1E2A38" stroke="rgba(142, 168, 195, 0.2)" strokeWidth="1" />
                {/* 3 Animated Bouncing Typing Dots */}
                {[0, 1, 2].map((dotIdx) => {
                  const dotY = Math.sin((frame * 0.2) + dotIdx * 1.2) * 4;
                  return (
                    <circle key={dotIdx} cx={50 + dotIdx * 30} cy={24 + dotY} r="5" fill="#F5BE7C" />
                  );
                })}
              </g>

              {/* Relief Warm Glow Spreading on Floor */}
              <ellipse cx="540" cy="980" rx="260" ry="30" fill="rgba(245, 190, 124, 0.15)" />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 6: CLOSING MESSAGE — JANGAN SIMPAN BADAI SENDIRIAN (3375 - 3760)   */}
      {/* ===================================================================== */}
      {act6Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act6Opacity, pointerEvents: "none" }}>
          {/* Master Reflection Callout */}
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
              Jangan Simpan Semua Badai di Kepalamu Sendirian.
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
              Ada orang-orang yang tulus menunggu untuk mendengar ceritamu.
            </div>
          </div>

          {/* Stickman standing freely at dawn horizon */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Dawn Horizon Line */}
              <line x1="120" y1="1080" x2="960" y2="1080" stroke="rgba(245, 190, 124, 0.45)" strokeWidth="2" />

              {/* Stickman Standing Free, Looking Ahead */}
              <g transform="translate(540, 0)">
                <line x1="-15" y1="880" x2="-25" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="15" y1="880" x2="25" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="0" y1="720" x2="0" y2="880" stroke="#141A23" strokeWidth="36" strokeLinecap="round" />
                <circle cx="0" cy="650" r="30" fill="#141A23" />
                {/* Arms gently extended */}
                <path d="M 0 740 Q 60 760 110 740" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" />
                <path d="M 0 740 Q -60 760 -110 740" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 7: DEDICATED OFFICIAL AOERVERSE CLOSING OUTRO (3790 - 4080)        */}
      {/* (Synchronized with "Ini adalah AOERVERSE. Beyond what you see.")      */}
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
          <AOERVERSEMinimalLockup frame={frame - 3790} scale={1.15} />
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
      {/* 1. Charon Voiceover Pipeline */}
      <Sequence from={AOERVERSE_026_CONFIG.audio.vo01.from} durationInFrames={AOERVERSE_026_CONFIG.audio.vo01.duration}>
        <Audio src={staticFile("assets/aoerverse026/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_026_CONFIG.audio.vo02.from} durationInFrames={AOERVERSE_026_CONFIG.audio.vo02.duration}>
        <Audio src={staticFile("assets/aoerverse026/audio/vo-02-burden.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_026_CONFIG.audio.vo03.from} durationInFrames={AOERVERSE_026_CONFIG.audio.vo03.duration}>
        <Audio src={staticFile("assets/aoerverse026/audio/vo-03-psychology.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_026_CONFIG.audio.vo04.from} durationInFrames={AOERVERSE_026_CONFIG.audio.vo04.duration}>
        <Audio src={staticFile("assets/aoerverse026/audio/vo-04-reframe.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_026_CONFIG.audio.vo05.from} durationInFrames={AOERVERSE_026_CONFIG.audio.vo05.duration}>
        <Audio src={staticFile("assets/aoerverse026/audio/vo-05-therapy.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_026_CONFIG.audio.vo06.from} durationInFrames={AOERVERSE_026_CONFIG.audio.vo06.duration}>
        <Audio src={staticFile("assets/aoerverse026/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      {/* Official Outro VO: Synchronized strictly when logo appears at frame 3800 */}
      <Sequence from={AOERVERSE_026_CONFIG.audio.vo07.from} durationInFrames={AOERVERSE_026_CONFIG.audio.vo07.duration}>
        <Audio src={staticFile("assets/aoerverse026/audio/vo-07-aoerverse-beyond.wav")} volume={1.0} />
      </Sequence>

      {/* 2. Signature Scott Buckley Piano Track ("Elementary") */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.22], clamp);
            const fadeOut = interpolate(f, [4000, 4080], [0.22, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* 3. Deep Calming Room Ambience (Gentle Wind / Quiet Midnight Air) */}
      <Audio
        src={staticFile("assets/aoerverse007/audio/ambience-gentle-wind.wav")}
        volume={0.12}
        loop
      />

      {/* 4. Midnight Clock Tick & Tactile Soft Typing SFX */}
      <Sequence from={20} durationInFrames={400}>
        <Audio
          src={staticFile("assets/aoerverse004/audio/sfx-clock-tick.mp3")}
          volume={0.1}
          loop
        />
      </Sequence>

      {/* 5. Musical Chimes & Transitions */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={800} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={1395} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={2085} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={2695} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={3375} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.3} />
      </Sequence>

      {/* Outro Logo Lockup Chime */}
      <Sequence from={3800} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.32} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
