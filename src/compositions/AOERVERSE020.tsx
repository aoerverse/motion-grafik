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
 * AOERVERSE EP020 — "Kenapa Kita Suka Banget Memutar Lagu yang Sama Berulang-ulang Sampai Puluhan Kali?"
 * Master Creative Standard: Story-First, Continuous 2D Motion Storytelling.
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 2960 frames (~98.67s @ 30 FPS)
 *
 * Visual Storyline (Continuous Human-Centric World):
 * - Act 1 (Hook): Cozy bedroom silhouette with glowing headphones & smartphone showing repeat badge 🔂 (played 42x)
 * - Act 2 (The Day): The song as the comforting thread across morning commute, desk work, and night room
 * - Act 3 (Science / Predictability): Spiky chaotic outside stress vs serene golden sine wave acoustic shield
 * - Act 4 (Anticipatory Pleasure): Brain anticipating drops and lyrics with golden dopamine sparks
 * - Act 5 (Time Capsule): Memory capsule above head connecting to a peaceful past moment where heart felt safe
 * - Act 6 (The Sound Sanctuary): Character resting under cozy blanket, acoustic dome sheltering the bed, crescent moon
 * - Act 7 (Official Outro): AOERVERSE Minimal Lockup
 */

export const AOERVERSE_020_CONFIG = {
  id: "AOERVERSE-020",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 2960,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 250 }, // 20 - 270 (Hook)
    vo02: { from: 305, duration: 341 }, // 305 - 646 (Scene: Pagi, commute, malam)
    vo03: { from: 681, duration: 311 }, // 681 - 992 (Science: Neurosains & Kepastian)
    vo04: { from: 1027, duration: 405 }, // 1027 - 1432 (Anticipation: Tahu kapan nada naik & lirik masuk)
    vo05: { from: 1467, duration: 396 }, // 1467 - 1863 (Time Capsule: Mesin waktu batin / momen aman)
    vo06: { from: 1898, duration: 438 }, // 1898 - 2336 (Reframe: Jiwa mencari pelukan di tengah kebisingan)
    vo07: { from: 2371, duration: 372 }, // 2371 - 2743 (Closing: Pejamkan mata, istirahat dengan damai)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 270)
  {
    start: 20,
    end: 135,
    parts: [
      { text: "Pernah nggak, di aplikasi musikmu ada " },
      { text: "jutaan lagu baru", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 140,
    end: 270,
    parts: [
      { text: "...tapi jari kita selalu kembali " },
      { text: "memutar satu lagu yang sama", accent: true },
      { text: " berulang-ulang sampai puluhan kali?" },
    ],
  },

  // Act 2: Scene (305 - 646)
  {
    start: 305,
    end: 460,
    parts: [
      { text: "Tombol " },
      { text: "repeat menyala tanpa henti", accent: true },
      { text: ". Dari pagi saat bekerja..." },
    ],
  },
  {
    start: 465,
    end: 646,
    parts: [
      { text: "...di jalan saat naik kendaraan, sampai malam saat " },
      { text: "berbaring sendirian di kamar yang temaram", accent: true },
      { text: "." },
    ],
  },

  // Act 3: Science / Predictability (681 - 992)
  {
    start: 681,
    end: 830,
    parts: [
      { text: "Refleks kita sering bertanya: " },
      { text: "'Kenapa nggak bosan ya? Apa terjebak di masa lalu?'", accent: true },
    ],
  },
  {
    start: 835,
    end: 992,
    parts: [
      { text: "Padahal secara neurosains, ini adalah " },
      { text: "mekanisme otak mencari kepastian", accent: true },
      { text: "." },
    ],
  },

  // Act 4: Anticipation (1027 - 1432)
  {
    start: 1027,
    end: 1200,
    parts: [
      { text: "Setiap hari, energimu habis menghadapi " },
      { text: "dunia yang serba tidak terduga", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1205,
    end: 1432,
    parts: [
      { text: "Tapi lagu ini berbeda. Otakmu " },
      { text: "tahu persis kapan intronya masuk", accent: true },
      { text: ", liriknya dinyanyikan, dan ke mana melodinya bermuara." },
    ],
  },

  // Act 5: Time Capsule (1467 - 1863)
  {
    start: 1467,
    end: 1640,
    parts: [
      { text: "Lagu favoritmu bukan sekadar melodi. Ia adalah " },
      { text: "mesin waktu batin", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1645,
    end: 1863,
    parts: [
      { text: "Tempat berlindung yang membawamu kembali ke momen di mana hatimu " },
      { text: "merasa aman dan dimengerti", accent: true },
      { text: "." },
    ],
  },

  // Act 6: Reframe & Rest (1898 - 2336)
  {
    start: 1898,
    end: 2080,
    parts: [
      { text: "Jadi kalau hari ini kamu mengulang lagu yang sama, " },
      { text: "jangan merasa bersalah", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2085,
    end: 2336,
    parts: [
      { text: "Itu bukan tanda kamu tidak bisa maju... melainkan jiwamu yang " },
      { text: "mencari pelukan di tengah dunia yang bising", accent: true },
      { text: "." },
    ],
  },

  // Act 7: Closing (2371 - 2743)
  {
    start: 2371,
    end: 2530,
    parts: [
      { text: "Tarik napas pelan-pelan. Pejamkan matamu, " },
      { text: "biarkan melodinya menjagamu malam ini", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 2535,
    end: 2743,
    parts: [
      { text: "...dan " },
      { text: "selamat beristirahat dengan damai", accent: true },
      { text: "." },
    ],
  },
];

export const AOERVERSE020: React.FC<{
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

  // ---------------------------------------------------------------------------
  // ACT PROGRESSION & MASTER ATMOSPHERE
  // ---------------------------------------------------------------------------
  // Night amount shifts gradually from dusk (0.35) into deep peaceful night (0.95)
  const nightAmount = interpolate(
    frame,
    [0, 600, 1800, 2700],
    [0.45, 0.55, 0.75, 0.95],
    clamp
  );

  // Main visual opacities for continuous morphing
  const act1Opacity = interpolate(frame, [0, 20, 280, 310], [0, 1, 1, 0], clamp);
  const act2Opacity = interpolate(frame, [290, 320, 650, 680], [0, 1, 1, 0], clamp);
  const act3Opacity = interpolate(frame, [660, 690, 990, 1025], [0, 1, 1, 0], clamp);
  const act4Opacity = interpolate(frame, [1005, 1035, 1430, 1465], [0, 1, 1, 0], clamp);
  const act5Opacity = interpolate(frame, [1445, 1475, 1860, 1895], [0, 1, 1, 0], clamp);
  const act6Opacity = interpolate(frame, [1875, 1910, 2740, 2770], [0, 1, 1, 0], clamp);
  const outroOpacity = interpolate(frame, [2760, 2790, 2920, 2960], [0, 1, 1, 0], clamp);

  // Subtitle cue matching
  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1117", overflow: "hidden" }}>
      {/* 1. Master Canvas: Dusty Blue 2D Horizon (Airy sky Y < 1040, Slate-blue ground Y > 1040) */}
      <SurrealBlueCanvas frame={frame} nightAmount={nightAmount} stageY={1040} />

      {/* 2. Visual Story World (Continuous 2D Canvas) */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {/* =================================================================== */}
        {/* ACT 1: HOOK — The Smartphone & The Loop Count (0 - 310)             */}
        {/* =================================================================== */}
        {act1Opacity > 0.001 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: act1Opacity,
            }}
          >
            {/* Ambient Bedroom Window Glow (Left side) */}
            <svg
              width="1080"
              height="1920"
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0 }}
            >
              <defs>
                <linearGradient id="windowGlow020" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(148, 181, 198, 0.25)" />
                  <stop offset="100%" stopColor="rgba(148, 181, 198, 0.0)" />
                </linearGradient>
                <radialGradient id="lampGlow020" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(245, 190, 124, 0.35)" />
                  <stop offset="60%" stopColor="rgba(245, 190, 124, 0.08)" />
                  <stop offset="100%" stopColor="rgba(245, 190, 124, 0.0)" />
                </radialGradient>
              </defs>

              {/* Minimal window pane on the left */}
              <rect x="80" y="320" width="180" height="320" rx="6" fill="rgba(247, 242, 232, 0.04)" stroke="rgba(247, 242, 232, 0.15)" strokeWidth="2" />
              <line x1="170" y1="320" x2="170" y2="640" stroke="rgba(247, 242, 232, 0.15)" strokeWidth="2" />
              <line x1="80" y1="480" x2="260" y2="480" stroke="rgba(247, 242, 232, 0.15)" strokeWidth="2" />
              <polygon points="80,320 260,320 460,1040 160,1040" fill="url(#windowGlow020)" />

              {/* Bedside table & warm lamp on left */}
              <rect x="230" y="860" width="70" height="180" rx="3" fill="#14181E" />
              <ellipse cx="265" cy="860" rx="28" ry="8" fill="#1C242D" />
              <line x1="265" y1="860" x2="265" y2="800" stroke="#F5BE7C" strokeWidth="3" />
              <polygon points="245,800 285,800 295,765 235,765" fill="#D97F3E" />
              <circle cx="265" cy="765" r="90" fill="url(#lampGlow020)" />

              {/* Silhouette of Character sitting relaxed, back against bed headboard */}
              {/* Headboard */}
              <rect x="330" y="780" width="22" height="260" rx="4" fill="#1C242D" />
              {/* Back / Body leaning */}
              <path
                d="M 350 1040 L 400 1040 C 440 1040 470 980 430 950 C 400 930 380 910 375 880 C 370 855 350 850 350 850 Z"
                fill="#14181E"
              />
              {/* Head */}
              <circle cx="375" cy="830" r="32" fill="#14181E" />
              {/* Over-ear Headphones */}
              <path
                d="M 352 825 C 352 795 398 795 398 825"
                fill="none"
                stroke="#F5BE7C"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <rect x="350" y="818" width="10" height="22" rx="4" fill="#E07A5F" />
              <rect x="390" y="818" width="10" height="22" rx="4" fill="#E07A5F" />

              {/* Legs curled comfortably on bed */}
              <path
                d="M 400 1040 C 430 1010 490 980 540 1000 C 560 1010 550 1040 480 1040 Z"
                fill="#14181E"
              />
              {/* Hands holding smartphone */}
              <path
                d="M 380 930 C 420 940 450 945 470 935"
                fill="none"
                stroke="#14181E"
                strokeWidth="14"
                strokeLinecap="round"
              />
              {/* Smartphone in hands with screen glow */}
              <rect
                x="470"
                y="905"
                width="28"
                height="50"
                rx="4"
                transform="rotate(-15 470 905)"
                fill="#F7F2E8"
                stroke="#F5BE7C"
                strokeWidth="2"
              />
              <circle
                cx="480"
                cy="925"
                r="35"
                fill="rgba(245, 190, 124, 0.22)"
              />

              {/* Headphone Soundwave Ripples Expanding (Gentle breathing rings) */}
              {[0, 1, 2].map((idx) => {
                const ringProgress = ((frame * 0.02 + idx * 0.33) % 1);
                const r = interpolate(ringProgress, [0, 1], [30, 160]);
                const op = interpolate(ringProgress, [0, 0.3, 0.8, 1], [0, 0.6, 0.3, 0]);
                return (
                  <ellipse
                    key={idx}
                    cx="375"
                    cy="830"
                    rx={r * 1.1}
                    ry={r * 0.9}
                    fill="none"
                    stroke="#F5BE7C"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    opacity={op}
                  />
                );
              })}
            </svg>

            {/* Floating Music Player Card (Top Right / Center) */}
            <div
              style={{
                position: "absolute",
                top: 400,
                left: 510,
                width: 480,
                backgroundColor: "rgba(20, 24, 30, 0.82)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(247, 242, 232, 0.18)",
                borderRadius: 20,
                padding: "24px 28px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.45)",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {/* Card Header: Mini Artwork + Track Info */}
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 12,
                    backgroundColor: "#354B5E",
                    border: "1px solid rgba(245, 190, 124, 0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Subtle waveform graphic inside artwork */}
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 28 }}>
                    {[12, 22, 16, 26, 18].map((h, i) => (
                      <div
                        key={i}
                        style={{
                          width: 4,
                          height: `${Math.max(6, (h * (0.8 + 0.4 * Math.sin(frame * 0.2 + i))))}px`,
                          backgroundColor: "#F5BE7C",
                          borderRadius: 2,
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                  <span
                    style={{
                      fontFamily: SURREAL_FONTS.sans,
                      fontSize: 20,
                      fontWeight: 600,
                      color: SURREAL_PALETTE.ivory,
                      letterSpacing: "0.02em",
                    }}
                  >
                    Safe Haven • Favorit
                  </span>
                  <span
                    style={{
                      fontFamily: SURREAL_FONTS.sans,
                      fontSize: 14,
                      color: "rgba(247, 242, 232, 0.65)",
                    }}
                  >
                    Ruang Batin yang Tenang
                  </span>
                </div>

                {/* Animated Sound Wave Bars */}
                <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 24 }}>
                  {[10, 18, 14, 22, 12].map((bh, bi) => {
                    const waveH = Math.max(4, bh * (0.7 + 0.5 * Math.sin(frame * 0.25 + bi * 1.2)));
                    return (
                      <div
                        key={bi}
                        style={{
                          width: 3,
                          height: `${waveH}px`,
                          backgroundColor: "#E07A5F",
                          borderRadius: 2,
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Progress Bar with Loop Head */}
              <div>
                <div
                  style={{
                    width: "100%",
                    height: 6,
                    backgroundColor: "rgba(247, 242, 232, 0.12)",
                    borderRadius: 3,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${((frame * 0.65) % 100)}%`,
                      height: "100%",
                      backgroundColor: "#F5BE7C",
                      borderRadius: 3,
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: 6,
                    fontSize: 13,
                    fontFamily: SURREAL_FONTS.sans,
                    color: "rgba(247, 242, 232, 0.5)",
                  }}
                >
                  <span>02:44</span>
                  <span>03:15</span>
                </div>
              </div>

              {/* Repeat Mode Badge: Prominent & Glowing */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: "rgba(224, 122, 95, 0.15)",
                  border: "1px solid rgba(224, 122, 95, 0.4)",
                  borderRadius: 12,
                  padding: "10px 16px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {/* Repeat 1 Icon 🔂 stylized SVG */}
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 7H17V10L21 6L17 2V5H5V11H7V7Z"
                      fill="#F5BE7C"
                    />
                    <path
                      d="M17 17H7V14L3 18L7 22V19H19V13H17V17Z"
                      fill="#F5BE7C"
                    />
                    <rect x="10.5" y="8" width="3" height="8" rx="1.5" fill="#F5BE7C" />
                  </svg>
                  <span
                    style={{
                      fontFamily: SURREAL_FONTS.sans,
                      fontSize: 15,
                      fontWeight: 700,
                      color: "#F5BE7C",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Repeat 1 Aktif
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    backgroundColor: "rgba(245, 190, 124, 0.2)",
                    padding: "4px 10px",
                    borderRadius: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily: SURREAL_FONTS.sans,
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#F8C98E",
                    }}
                  >
                    Diputar 42x
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 2: THE DAY — The Soundtrack of Daily Routine (290 - 680)        */}
        {/* =================================================================== */}
        {act2Opacity > 0.001 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: act2Opacity,
            }}
          >
            <svg
              width="1080"
              height="1920"
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0 }}
            >
              <defs>
                <linearGradient id="threadGrad020" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(245, 190, 124, 0.1)" />
                  <stop offset="50%" stopColor="rgba(245, 190, 124, 0.85)" />
                  <stop offset="100%" stopColor="rgba(245, 190, 124, 0.1)" />
                </linearGradient>
              </defs>

              {/* Three Daily Vignettes: Commute (Left), Work (Center), Night Room (Right) */}
              {/* 1. Morning Commute Vignette (X: 180) */}
              <g transform="translate(180, 0)">
                <text
                  x="0"
                  y="740"
                  fill="rgba(247, 242, 232, 0.65)"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="16"
                  fontWeight="600"
                  textAnchor="middle"
                  letterSpacing="0.1em"
                >
                  08:15 • BERANGKAT
                </text>
                {/* Silhouette walking forward with backpack */}
                <circle cx="0" cy="840" r="24" fill="#14181E" />
                {/* Headphones */}
                <path d="M -18 836 C -18 812 18 812 18 836" fill="none" stroke="#F5BE7C" strokeWidth="4" />
                <path
                  d="M -12 864 L 12 864 L 8 960 L -16 960 Z"
                  fill="#14181E"
                />
                {/* Backpack on back */}
                <rect x="-30" y="870" width="18" height="60" rx="8" fill="#222B36" />
                {/* Legs walking */}
                <line x1="-8" y1="960" x2="-22" y2="1040" stroke="#14181E" strokeWidth="12" strokeLinecap="round" />
                <line x1="8" y1="960" x2="26" y2="1040" stroke="#14181E" strokeWidth="12" strokeLinecap="round" />
                {/* Soundwave steps beneath feet */}
                <ellipse cx="0" cy="1040" rx="45" ry="8" fill="rgba(245, 190, 124, 0.2)" />
              </g>

              {/* 2. Desk Work Vignette (Center X: 540) */}
              <g transform="translate(540, 0)">
                <text
                  x="0"
                  y="690"
                  fill="rgba(247, 242, 232, 0.65)"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="16"
                  fontWeight="600"
                  textAnchor="middle"
                  letterSpacing="0.1em"
                >
                  14:30 • BEKERJA
                </text>
                {/* Glowing repeat icon hovering above desk */}
                <circle cx="0" cy="740" r="22" fill="rgba(224, 122, 95, 0.2)" stroke="#E07A5F" strokeWidth="2" />
                <path d="M -8 736 L 4 736 L 4 732 L 8 738 L 4 744 L 4 740 L -8 740 Z" fill="#F5BE7C" />

                {/* Desk and laptop */}
                <rect x="-80" y="930" width="160" height="12" rx="2" fill="#222B36" />
                <line x1="-70" y1="942" x2="-70" y2="1040" stroke="#14181E" strokeWidth="6" />
                <line x1="70" y1="942" x2="70" y2="1040" stroke="#14181E" strokeWidth="6" />
                {/* Open Laptop */}
                <polygon points="-25,930 25,930 20,890 -20,890" fill="#354B5E" />
                <polygon points="-18,926 18,926 15,894 -15,894" fill="#F7F2E8" opacity="0.8" />
                {/* Seated silhouette working */}
                <circle cx="50" cy="860" r="22" fill="#14181E" />
                {/* Over ear headphones */}
                <path d="M 34 856 C 34 834 66 834 66 856" fill="none" stroke="#F5BE7C" strokeWidth="4" />
                <path d="M 35 882 L 65 882 L 60 970 L 30 970 Z" fill="#14181E" />
                <line x1="38" y1="970" x2="38" y2="1040" stroke="#14181E" strokeWidth="10" strokeLinecap="round" />
              </g>

              {/* 3. Night Room Haven (Right X: 900) */}
              <g transform="translate(900, 0)">
                <text
                  x="0"
                  y="740"
                  fill="rgba(247, 242, 232, 0.65)"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="16"
                  fontWeight="600"
                  textAnchor="middle"
                  letterSpacing="0.1em"
                >
                  22:00 • SENDIRIAN
                </text>
                {/* Seated silhouette on bed in dim room */}
                <circle cx="0" cy="850" r="24" fill="#14181E" />
                <path d="M -18 846 C -18 822 18 822 18 846" fill="none" stroke="#F5BE7C" strokeWidth="4" />
                <path d="M -20 874 L 15 874 L 25 1040 L -25 1040 Z" fill="#14181E" />
                <ellipse cx="0" cy="1040" rx="60" ry="10" fill="rgba(245, 190, 124, 0.25)" />
              </g>

              {/* Unifying Golden Audio Filament Weaving across the three moments */}
              <path
                d="M 180 840 C 300 800, 420 860, 540 820 C 660 780, 780 870, 900 850"
                fill="none"
                stroke="url(#threadGrad020)"
                strokeWidth="3.5"
                strokeDasharray="6 4"
              />

              {/* Pulsing melody particles along the thread */}
              {[0.2, 0.5, 0.8].map((tOffset, pIdx) => {
                const px = 180 + (720 * ((frame * 0.005 + tOffset) % 1));
                const py = 830 + 20 * Math.sin(frame * 0.1 + pIdx);
                return (
                  <circle
                    key={pIdx}
                    cx={px}
                    cy={py}
                    r="5"
                    fill="#F5BE7C"
                    filter="drop-shadow(0 0 8px #F5BE7C)"
                  />
                );
              })}
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 3: SCIENCE — Predictability vs Unpredictable Chaos (660 - 1025)   */}
        {/* =================================================================== */}
        {act3Opacity > 0.001 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: act3Opacity,
            }}
          >
            <svg
              width="1080"
              height="1920"
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0 }}
            >
              {/* Top Badge: Neuroscience of Music */}
              <g transform="translate(540, 360)">
                <rect
                  x="-190"
                  y="-24"
                  width="380"
                  height="48"
                  rx="24"
                  fill="rgba(20, 24, 30, 0.75)"
                  stroke="rgba(245, 190, 124, 0.45)"
                  strokeWidth="1.5"
                />
                <text
                  x="0"
                  y="7"
                  fill="#F8C98E"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="16"
                  fontWeight="700"
                  textAnchor="middle"
                  letterSpacing="0.12em"
                >
                  MEKANISME OTAK • PREDICTABILITY
                </text>
              </g>

              {/* Sub-label explaining the concept */}
              <text
                x="540"
                y="450"
                fill="rgba(247, 242, 232, 0.75)"
                fontFamily={SURREAL_FONTS.serif}
                fontStyle="italic"
                fontSize="22"
                textAnchor="middle"
              >
                "Otak beristirahat karena tidak ada kejutan yang harus diwaspadai."
              </text>

              {/* Upper Domain: Spiky Red/Amber Chaos Lines (The Unpredictable Outside World) */}
              <path
                d={(() => {
                  let path = "M 80 600 ";
                  for (let x = 80; x <= 1000; x += 30) {
                    const noise = Math.sin(x * 0.05 + frame * 0.12) * 45 + Math.cos(x * 0.1) * 35;
                    path += `L ${x} ${600 + noise} `;
                  }
                  return path;
                })()}
                fill="none"
                stroke="rgba(224, 122, 95, 0.45)"
                strokeWidth="2.5"
                strokeDasharray="4 3"
              />
              <text
                x="140"
                y="550"
                fill="rgba(224, 122, 95, 0.85)"
                fontFamily={SURREAL_FONTS.sans}
                fontSize="14"
                fontWeight="600"
                letterSpacing="0.08em"
              >
                Dunia Luar: Serba Tak Terduga & Melelahkan
              </text>

              {/* Center Silhouette sitting with headphones in calm contemplation */}
              <circle cx="540" cy="860" r="34" fill="#14181E" />
              {/* Headphones glowing in warm gold */}
              <path d="M 512 855 C 512 820 568 820 568 855" fill="none" stroke="#F5BE7C" strokeWidth="5" />
              <rect x="508" y="848" width="10" height="24" rx="4" fill="#E07A5F" />
              <rect x="562" y="848" width="10" height="24" rx="4" fill="#E07A5F" />
              <path d="M 510 894 L 570 894 L 560 1040 L 520 1040 Z" fill="#14181E" />

              {/* Serene Harmonic Golden Sine Wave forming an acoustic cocoon around character */}
              <path
                d={(() => {
                  let path = "M 80 880 ";
                  for (let x = 80; x <= 1000; x += 10) {
                    const waveY = 880 + Math.sin((x - 80) * 0.015 - frame * 0.08) * 55;
                    path += `L ${x} ${waveY} `;
                  }
                  return path;
                })()}
                fill="none"
                stroke="#F5BE7C"
                strokeWidth="4"
              />
              {/* Second subtle harmonized wave */}
              <path
                d={(() => {
                  let path = "M 80 920 ";
                  for (let x = 80; x <= 1000; x += 10) {
                    const waveY = 920 + Math.sin((x - 80) * 0.015 - frame * 0.08 + Math.PI / 3) * 35;
                    path += `L ${x} ${waveY} `;
                  }
                  return path;
                })()}
                fill="none"
                stroke="rgba(245, 190, 124, 0.4)"
                strokeWidth="2"
              />

              <text
                x="540"
                y="980"
                fill="#F5BE7C"
                fontFamily={SURREAL_FONTS.sans}
                fontSize="15"
                fontWeight="700"
                textAnchor="middle"
                letterSpacing="0.08em"
              >
                Lagu Favorit: Pola Aman yang Sudah Dikenali Sempurna
              </text>
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 4: ANTICIPATION — Tahu Kapan Nada Naik & Lirik Masuk (1005-1465) */}
        {/* =================================================================== */}
        {act4Opacity > 0.001 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: act4Opacity,
            }}
          >
            <svg
              width="1080"
              height="1920"
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0 }}
            >
              {/* Dopamine Spark Burst Indicator */}
              <g transform="translate(540, 420)">
                <text
                  x="0"
                  y="0"
                  fill="#F8C98E"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="18"
                  fontWeight="700"
                  textAnchor="middle"
                  letterSpacing="0.1em"
                >
                  ANTICIPATORY PLEASURE
                </text>
                <text
                  x="0"
                  y="30"
                  fill="rgba(247, 242, 232, 0.75)"
                  fontFamily={SURREAL_FONTS.serif}
                  fontStyle="italic"
                  fontSize="20"
                  textAnchor="middle"
                >
                  Otak melepaskan ketenangan saat nada naik tepat seperti dugaan.
                </text>
              </g>

              {/* Large Dynamic Waveform with Marked Peaks (Intro, Chorus, Drop) */}
              <path
                d={(() => {
                  let path = "M 100 760 ";
                  for (let x = 100; x <= 980; x += 10) {
                    const progress = (x - 100) / 880;
                    const env = Math.sin(progress * Math.PI);
                    const y = 760 - Math.sin(progress * 12 - frame * 0.06) * 110 * env;
                    path += `L ${x} ${y} `;
                  }
                  return path;
                })()}
                fill="none"
                stroke="#F5BE7C"
                strokeWidth="4"
              />

              {/* Three Milestone Musical Nodes on the Wave */}
              {[
                { x: 300, label: "Intro Masuk" },
                { x: 540, label: "Lirik Dinyanyikan" },
                { x: 780, label: "Melodi Bermuara" },
              ].map((node, nIdx) => {
                const nodePulse = Math.sin(frame * 0.1 + nIdx * 1.5) * 0.5 + 0.5;
                const nodeY = 760 - Math.sin(((node.x - 100) / 880) * 12 - frame * 0.06) * 110 * Math.sin(((node.x - 100) / 880) * Math.PI);
                return (
                  <g key={nIdx} transform={`translate(${node.x}, ${nodeY})`}>
                    <circle r="18" fill="rgba(245, 190, 124, 0.25)" />
                    <circle r="8" fill="#F5BE7C" />
                    {/* Spark rays */}
                    {[0, 60, 120, 180, 240, 300].map((deg) => (
                      <line
                        key={deg}
                        x1="0"
                        y1="0"
                        x2={Math.cos((deg * Math.PI) / 180) * (14 + nodePulse * 8)}
                        y2={Math.sin((deg * Math.PI) / 180) * (14 + nodePulse * 8)}
                        stroke="#F8C98E"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    ))}
                    {/* Pill label */}
                    <rect
                      x="-65"
                      y="-44"
                      width="130"
                      height="26"
                      rx="13"
                      fill="rgba(20, 24, 30, 0.85)"
                      stroke="rgba(245, 190, 124, 0.4)"
                    />
                    <text
                      x="0"
                      y="-27"
                      fill="#F7F2E8"
                      fontFamily={SURREAL_FONTS.sans}
                      fontSize="12"
                      fontWeight="600"
                      textAnchor="middle"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}

              {/* Silhouette standing/sitting peacefully below the wave */}
              <circle cx="540" cy="940" r="30" fill="#14181E" />
              <path d="M 515 935 C 515 905 565 905 565 935" fill="none" stroke="#F5BE7C" strokeWidth="4" />
              <path d="M 510 970 L 570 970 L 555 1040 L 525 1040 Z" fill="#14181E" />
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 5: TIME CAPSULE — Mesin Waktu Batin & Momen Aman (1445 - 1895)   */}
        {/* =================================================================== */}
        {act5Opacity > 0.001 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: act5Opacity,
            }}
          >
            <svg
              width="1080"
              height="1920"
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0 }}
            >
              <defs>
                <radialGradient id="capsuleGlow020" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(245, 190, 124, 0.4)" />
                  <stop offset="70%" stopColor="rgba(217, 127, 62, 0.15)" />
                  <stop offset="100%" stopColor="rgba(217, 127, 62, 0.0)" />
                </radialGradient>
                <clipPath id="capsuleClip020">
                  <circle cx="540" cy="560" r="150" />
                </clipPath>
              </defs>

              {/* Time Capsule Aura */}
              <circle cx="540" cy="560" r="210" fill="url(#capsuleGlow020)" />

              {/* Golden Orbit Ring surrounding Capsule */}
              <circle
                cx="540"
                cy="560"
                r="165"
                fill="none"
                stroke="rgba(245, 190, 124, 0.5)"
                strokeWidth="2"
                strokeDasharray="6 8"
              />

              {/* Inside Capsule: Peaceful Sunset Horizon Memory */}
              <g clipPath="url(#capsuleClip020)">
                <rect x="360" y="380" width="360" height="360" fill="#2E4054" />
                {/* Setting warm sun */}
                <circle cx="540" cy="570" r="50" fill="#F5BE7C" />
                {/* Water / Horizon reflection */}
                <rect x="360" y="580" width="360" height="180" fill="#1C2836" />
                <ellipse cx="540" cy="580" rx="90" ry="12" fill="rgba(245, 190, 124, 0.35)" />
                {/* Silhouette sitting by sunset */}
                <circle cx="525" cy="565" r="12" fill="#14181E" />
                <path d="M 515 577 L 535 577 L 540 600 L 510 600 Z" fill="#14181E" />
                <circle cx="555" cy="567" r="11" fill="#14181E" />
                <path d="M 548 578 L 562 578 L 565 600 L 545 600 Z" fill="#14181E" />
              </g>

              {/* Caption pill for Capsule */}
              <g transform="translate(540, 750)">
                <rect
                  x="-160"
                  y="-18"
                  width="320"
                  height="36"
                  rx="18"
                  fill="rgba(20, 24, 30, 0.85)"
                  stroke="rgba(245, 190, 124, 0.4)"
                  strokeWidth="1.5"
                />
                <text
                  x="0"
                  y="5"
                  fill="#F8C98E"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="14"
                  fontWeight="700"
                  textAnchor="middle"
                  letterSpacing="0.1em"
                >
                  MESIN WAKTU BATIN • MOMEN AMAN
                </text>
              </g>

              {/* Golden Umbilical Light Thread connecting Capsule to Character's Heart */}
              <path
                d="M 540 710 C 540 780, 540 820, 540 880"
                fill="none"
                stroke="#F5BE7C"
                strokeWidth="3"
                strokeDasharray="4 4"
              />

              {/* Silhouette below with hand gently on heart */}
              <circle cx="540" cy="870" r="32" fill="#14181E" />
              <path d="M 514 865 C 514 835 566 835 566 865" fill="none" stroke="#F5BE7C" strokeWidth="4" />
              <path d="M 510 902 L 570 902 L 555 1040 L 525 1040 Z" fill="#14181E" />
              {/* Hand gently resting on chest */}
              <circle cx="540" cy="935" r="9" fill="#F5BE7C" />
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 6: THE SANCTUARY — Acoustic Cocoon, Bed & Deep Sleep (1875-2770) */}
        {/* =================================================================== */}
        {act6Opacity > 0.001 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: act6Opacity,
            }}
          >
            <svg
              width="1080"
              height="1920"
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0 }}
            >
              <defs>
                <radialGradient id="lampCone020" cx="50%" cy="0%" r="90%">
                  <stop offset="0%" stopColor="rgba(245, 190, 124, 0.4)" />
                  <stop offset="80%" stopColor="rgba(245, 190, 124, 0.05)" />
                  <stop offset="100%" stopColor="rgba(245, 190, 124, 0.0)" />
                </radialGradient>
                <linearGradient id="domeGrad020" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(245, 190, 124, 0.7)" />
                  <stop offset="100%" stopColor="rgba(245, 190, 124, 0.0)" />
                </linearGradient>
              </defs>

              {/* Crescent Moon in top right sky */}
              <g transform="translate(860, 320)">
                <path
                  d="M 40 -40 A 55 55 0 1 0 40 40 A 42 42 0 1 1 40 -40 Z"
                  fill="#F7F2E8"
                  opacity="0.9"
                />
                {/* Delicate 4-point stars */}
                {[
                  { x: -80, y: -40, s: 0.8 },
                  { x: 70, y: 80, s: 0.6 },
                  { x: -140, y: 60, s: 0.7 },
                ].map((star, sIdx) => {
                  const starTwinkle = 0.5 + 0.5 * Math.sin(frame * 0.08 + sIdx * 2);
                  return (
                    <g
                      key={sIdx}
                      transform={`translate(${star.x}, ${star.y}) scale(${star.s * starTwinkle})`}
                    >
                      <path d="M 0 -12 L 3 -3 L 12 0 L 3 3 L 0 12 L -3 3 L -12 0 L -3 -3 Z" fill="#F5BE7C" />
                    </g>
                  );
                })}
              </g>

              {/* Protective Acoustic Melody Cocoon / Dome Arc over the Bed */}
              <path
                d="M 180 1040 C 200 580, 880 580, 900 1040"
                fill="none"
                stroke="url(#domeGrad020)"
                strokeWidth="3.5"
              />
              <path
                d="M 230 1040 C 250 660, 830 660, 850 1040"
                fill="none"
                stroke="rgba(245, 190, 124, 0.25)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />

              {/* Floating firefly-like ambient audio particles inside dome */}
              {[
                { x: 380, y: 720 },
                { x: 540, y: 640 },
                { x: 700, y: 740 },
                { x: 460, y: 820 },
                { x: 620, y: 800 },
              ].map((dot, dIdx) => {
                const floatY = dot.y + Math.sin(frame * 0.05 + dIdx) * 12;
                return (
                  <circle
                    key={dIdx}
                    cx={dot.x}
                    cy={floatY}
                    r="4"
                    fill="#F5BE7C"
                    opacity={0.6 + 0.3 * Math.sin(frame * 0.1 + dIdx)}
                  />
                );
              })}

              {/* Cozy Bedroom: Bedside Table + Lamp on left */}
              <rect x="220" y="880" width="80" height="160" rx="3" fill="#14181E" />
              <ellipse cx="260" cy="880" rx="32" ry="8" fill="#1C242D" />
              <line x1="260" y1="880" x2="260" y2="820" stroke="#F5BE7C" strokeWidth="3" />
              <polygon points="240,820 280,820 292,785 228,785" fill="#D97F3E" />
              {/* Warm light cone descending on pillow */}
              <polygon points="230,820 290,820 480,1040 180,1040" fill="url(#lampCone020)" />

              {/* The Cozy Bed */}
              {/* Wooden Bed Base & Headboard */}
              <rect x="320" y="820" width="24" height="220" rx="4" fill="#1C242D" />
              <rect x="320" y="960" width="480" height="80" rx="6" fill="#14181E" />

              {/* Soft Pillow */}
              <ellipse cx="390" cy="940" rx="45" ry="20" fill="#2E4054" />

              {/* Sleeping Silhouette with Head on Pillow & Over-Ear Headphones */}
              <circle cx="400" cy="925" r="26" fill="#14181E" />
              {/* Headphones still on during sleep */}
              <path d="M 382 920 C 382 896 422 896 422 920" fill="none" stroke="#F5BE7C" strokeWidth="4" />
              <rect x="378" y="915" width="8" height="18" rx="3" fill="#E07A5F" />
              <rect x="416" y="915" width="8" height="18" rx="3" fill="#E07A5F" />

              {/* Cozy Blanket covering the body (breathing gently) */}
              {(() => {
                const breathOffset = Math.sin(frame * 0.08) * 4;
                return (
                  <path
                    d={`M 410 ${945 + breathOffset} Q 560 ${910 + breathOffset} 780 970 L 780 1040 L 410 1040 Z`}
                    fill="#354B5E"
                  />
                );
              })()}
              {/* Blanket top fold in warm ivory muted */}
              <path
                d="M 410 945 Q 520 920 620 940"
                fill="none"
                stroke="rgba(247, 242, 232, 0.4)"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}
      </AbsoluteFill>

      {/* ===================================================================== */}
      {/* 3. EDITORIAL SUBTITLE CONTAINER (Universal Safe Zone Y: 1215)          */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && outroOpacity < 0.2 && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            justifyContent: "flex-start",
            alignItems: "center",
            top: 1215,
          }}
        >
          <div
            style={{
              maxWidth: 880,
              padding: "20px 32px",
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
                letterSpacing: "0.015em",
                textShadow: "0 2px 16px rgba(0,0,0,0.75)",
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
                      margin: "0 4px",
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
      {/* 4. OFFICIAL AOERVERSE MINIMAL LOCKUP (Act 7: 2760 - 2960)             */}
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
            frame={frame - 2760}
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
        from={AOERVERSE_020_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_020_CONFIG.audio.vo01.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse020/audio/vo-01-hook.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_020_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_020_CONFIG.audio.vo02.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse020/audio/vo-02-scene.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_020_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_020_CONFIG.audio.vo03.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse020/audio/vo-03-science.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_020_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_020_CONFIG.audio.vo04.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse020/audio/vo-04-anticipation.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_020_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_020_CONFIG.audio.vo05.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse020/audio/vo-05-time-capsule.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_020_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_020_CONFIG.audio.vo06.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse020/audio/vo-06-reframe.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_020_CONFIG.audio.vo07.from}
        durationInFrames={AOERVERSE_020_CONFIG.audio.vo07.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse020/audio/vo-07-closing.wav")}
          volume={1.0}
        />
      </Sequence>

      {/* Gentle Piano BGM (Ducked at 0.14) */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.14], clamp);
            const fadeOut = interpolate(f, [2860, 2960], [0.14, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* Harmonic Subtle SFX Cues */}
      {/* Pluck / track start click in Act 1 */}
      <Sequence from={20} durationInFrames={40}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")}
          volume={0.25}
        />
      </Sequence>

      {/* Repeat button chime in Act 2 */}
      <Sequence from={305} durationInFrames={50}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")}
          volume={0.22}
        />
      </Sequence>

      {/* Silky transition as Neuroscience badge appears */}
      <Sequence from={681} durationInFrames={60}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")}
          volume={0.26}
        />
      </Sequence>

      {/* Soft resolve as memory capsule manifests */}
      <Sequence from={1467} durationInFrames={90}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")}
          volume={0.32}
        />
      </Sequence>

      {/* Warm chime as acoustic dome & crescent moon settle in Act 6 */}
      <Sequence from={1898} durationInFrames={90}>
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
