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
import { AOERVERSEMinimalLockup } from "../shared/Surreal2D";

/**
 * AOERVERSE CALM EXPLAINER 01 — THE WARM TACTILE UI TEMPLATE
 * "Kenapa Kepalamu Terasa Capek Banget, Padahal Seharian Cuma Rebahan?"
 * Style: Warm Minimalist UI / Tactile Editorial Motion (Inspired by galihry.id reference)
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Duration: 2700 frames (90.00 seconds @ 30 FPS)
 * Audio: Sanitized Charon VO + Elementary Piano BGM + Tactile Micro-Interaction SFX
 */
export const CALM_EXPLAINER_01_CONFIG = {
  id: "CalmExplainer-01",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 2700,
  audio: {
    vo01: { from: 20, duration: 301 },   // 0:00.67 - 0:10.70 (Hook: Rebahan tapi capek)
    vo02: { from: 351, duration: 416 },  // 0:11.70 - 0:25.57 (Validasi: Tubuh diam vs otak lembur)
    vo03: { from: 797, duration: 590 },  // 0:26.57 - 0:46.23 (Neurosains DMN: 3 tab terbuka)
    vo04: { from: 1417, duration: 408 }, // 0:47.23 - 1:00.83 (Beban kognitif 20% energi)
    vo05: { from: 1855, duration: 392 }, // 1:01.83 - 1:14.90 (Tutup semua tab di kepala)
    vo06: { from: 2277, duration: 247 }, // 1:15.90 - 1:24.13 (Izin istirahat malam ini)
  },
};

// Warm Calm Editorial Palette
const CALM_PALETTE = {
  bgPaper: "#F5F3EE",
  bgGridSeam: "rgba(0, 0, 0, 0.035)",
  cardBg: "#FFFFFF",
  charcoal: "#181716",
  charcoalMuted: "#474542",
  grayLabel: "#76726B",
  graySubtle: "#A39E96",
  borderLight: "rgba(0, 0, 0, 0.06)",
  terracotta: "#D96B43",
  terracottaSoft: "#F4EDE6",
  sageGreen: "#4E7B62",
  sageSoft: "#EAF2ED",
  amberGlow: "#EAA34B",
};

interface SubtitleCue {
  start: number;
  end: number;
  text: string;
  accentWord?: string;
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Beat 1: vo-01-hook (20 - 321)
  {
    start: 20,
    end: 165,
    text: "Pernah nggak, seharian kamu cuma rebahan di kamar...",
    accentWord: "cuma rebahan",
  },
  {
    start: 170,
    end: 321,
    text: "...tapi malamnya badan lemas dan kepalamu capek seperti habis lari maraton?",
    accentWord: "capek seperti lari maraton",
  },

  // Beat 2: vo-02-validation (351 - 767)
  {
    start: 351,
    end: 550,
    text: "Refleks pertama kita biasanya langsung menyalahkan diri: 'Kok malas banget ya?'",
    accentWord: "menyalahkan diri",
  },
  {
    start: 555,
    end: 767,
    text: "Padahal secara sains, tubuhmu memang diam... tapi otakmu sama sekali tidak istirahat.",
    accentWord: "otakmu tidak istirahat",
  },

  // Beat 3: vo-03-dmn-science (797 - 1387)
  {
    start: 797,
    end: 980,
    text: "Saat kita diam tanpa tujuan, otak menyalakan fitur Default Mode Network.",
    accentWord: "Default Mode Network",
  },
  {
    start: 985,
    end: 1180,
    text: "Tanpa sadar, kepalamu membuka puluhan aplikasi di latar belakang:",
    accentWord: "puluhan aplikasi di latar belakang",
  },
  {
    start: 1185,
    end: 1387,
    text: "mencemaskan hari esok, mengingat omongan kemarin, dan urusan yang belum selesai.",
    accentWord: "mencemaskan hari esok",
  },

  // Beat 4: vo-04-cognitive-drain (1417 - 1825)
  {
    start: 1417,
    end: 1610,
    text: "Aplikasi tak kasat mata inilah yang diam-diam menyedot seluruh energimu.",
    accentWord: "menyedot seluruh energimu",
  },
  {
    start: 1615,
    end: 1825,
    text: "Otak mengonsumsi 20% energi tubuh, dan overthinking membakar energi sama banyaknya.",
    accentWord: "overthinking membakar energi",
  },

  // Beat 5: vo-05-close-tabs (1855 - 2247)
  {
    start: 1855,
    end: 2045,
    text: "Jadi kalau malam ini kepalamu terasa penuh, jangan paksa untuk terus berpikir.",
    accentWord: "jangan paksa terus berpikir",
  },
  {
    start: 2050,
    end: 2247,
    text: "Tarik napas pelan-pelan, turunkan bahumu... dan tekan tombol 'tutup semua tab'.",
    accentWord: "tutup semua tab",
  },

  // Beat 6: vo-06-permission-rest (2277 - 2524)
  {
    start: 2277,
    end: 2400,
    text: "Izinkan dirimu benar-benar beristirahat tanpa rasa bersalah.",
    accentWord: "tanpa rasa bersalah",
  },
  {
    start: 2405,
    end: 2524,
    text: "Hari ini sudah cukup, dan kamu sudah berusaha sebaik yang kamu bisa.",
    accentWord: "kamu sudah cukup",
  },
];

export interface CalmExplainer01Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const CalmExplainer01: React.FC<CalmExplainer01Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const totalFrames = CALM_EXPLAINER_01_CONFIG.durationInFrames;

  const clamp = {
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
  };

  // =========================================================================
  // 1. HEADLINE STAGES (TOP SECTION)
  // =========================================================================
  let topTag = "Pernah nggak,";
  let mainLine1 = "seharian cuma rebahan,";
  let mainLine2 = "tapi kepala capek?";
  const mainLine2Accent = true;

  if (frame >= 351 && frame < 797) {
    topTag = "Secara neurosains,";
    mainLine1 = "tubuhmu memang diam,";
    mainLine2 = "tapi otakmu lembur.";
  } else if (frame >= 797 && frame < 1417) {
    topTag = "Mode latar belakang aktif:";
    mainLine1 = "Default Mode";
    mainLine2 = "Network.";
  } else if (frame >= 1417 && frame < 1855) {
    topTag = "Beban kognitif bawah sadar:";
    mainLine1 = "aplikasi tak kasat mata";
    mainLine2 = "menyedot energimu.";
  } else if (frame >= 1855 && frame < 2277) {
    topTag = "Waktunya jeda sejenak:";
    mainLine1 = "tutup semua tab";
    mainLine2 = "di kepalamu.";
  } else if (frame >= 2277) {
    topTag = "Izin untuk malam ini:";
    mainLine1 = "hari ini sudah cukup,";
    mainLine2 = "izinkan dirimu istirahat.";
  }

  // Smooth headline fade on step changes
  const headlineOpacity = interpolate(
    frame,
    [0, 15, 335, 351, 365, 780, 797, 812, 1400, 1417, 1432, 1840, 1855, 1870, 2260, 2277, 2292],
    [0, 1, 1, 0.2, 1, 1, 0.2, 1, 1, 0.2, 1, 1, 0.2, 1, 1, 0.2, 1],
    clamp
  );

  // =========================================================================
  // 2. CENTRAL TACTILE CARD ANIMATIONS
  // =========================================================================

  // --- STAGE 1: RAM & BRAINWAVE OVERLOAD (20 - 351) ---
  const ramUsage = interpolate(frame, [20, 120], [68, 94], clamp);
  const waveJitter = Math.sin(frame * 0.45) * 8;

  // --- STAGE 2: DUAL METRIC (TUBANG vs OTAK) (351 - 797) ---
  const brainSpeed = interpolate(frame, [351, 460], [40, 128], clamp);

  // --- STAGE 3: THE 3 FLOATING BACKGROUND TABS (797 - 1417) ---
  const tab1Slide = interpolate(frame, [810, 850], [40, 0], {
    easing: Easing.bezier(0.2, 0.8, 0.2, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tab2Slide = interpolate(frame, [860, 900], [40, 0], {
    easing: Easing.bezier(0.2, 0.8, 0.2, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tab3Slide = interpolate(frame, [910, 950], [40, 0], {
    easing: Easing.bezier(0.2, 0.8, 0.2, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- STAGE 4: ENERGY DRAIN BATTERY (1417 - 1855) ---
  const batteryPct = interpolate(frame, [1430, 1750], [85, 14], clamp);

  // --- STAGE 5: CURSOR CLICK & CLOSE ALL TABS (1855 - 2277) ---
  // Cursor moves from X=720, Y=700 toward button center X=430, Y=680
  const cursorX = interpolate(frame, [1890, 1980], [700, 430], {
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [1890, 1980], [720, 680], {
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorClickScale = interpolate(
    frame,
    [1990, 2010, 2035],
    [1, 0.86, 1],
    clamp
  );
  // Post click: Tabs vanish, RAM drops to 16% cool green!
  const tabsDismissed = frame >= 2015;
  const tabsDismissOffset = interpolate(frame, [2015, 2060], [0, -80], clamp);
  const tabsDismissOpacity = interpolate(frame, [2015, 2050], [1, 0], clamp);

  const postClickRam = interpolate(frame, [2015, 2120], [94, 16], {
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const currentRam = frame >= 2015 ? postClickRam : ramUsage;

  // --- STAGE 6: CHECKLIST ITEMS (2277 - 2540) ---
  const check1 = interpolate(frame, [2290, 2330], [0, 1], clamp);
  const check2 = interpolate(frame, [2340, 2380], [0, 1], clamp);
  const check3 = interpolate(frame, [2390, 2430], [0, 1], clamp);

  // --- OUTRO LOCKUP (2540 - 2700) ---
  const outroOpacity = interpolate(frame, [2540, 2580, 2670, 2700], [0, 1, 1, 0], clamp);

  // =========================================================================
  // 3. SUBTITLE ENGINE (BOTTOM SECTION)
  // =========================================================================
  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);
  let subtitleOpacity = 0;
  let subtitleTranslateY = 0;

  if (activeCue) {
    const cueDuration = activeCue.end - activeCue.start;
    const elapsed = frame - activeCue.start;
    const remaining = activeCue.end - frame;

    const fadeIn = interpolate(elapsed, [0, Math.min(10, cueDuration / 3)], [0, 1], clamp);
    const fadeOut = interpolate(remaining, [0, Math.min(10, cueDuration / 3)], [0, 1], clamp);
    subtitleOpacity = Math.min(fadeIn, fadeOut);

    subtitleTranslateY = interpolate(
      elapsed,
      [0, Math.min(10, cueDuration / 3)],
      [4, 0],
      clamp
    );
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CALM_PALETTE.bgPaper,
        overflow: "hidden",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      }}
    >
      {/* ===================================================================== */}
      {/* 1. TACTILE WARM PAPER BACKGROUND WITH SEAMS & VIGNETTE                */}
      {/* ===================================================================== */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {/* Subtle vertical paper tile seams */}
        {[180, 360, 540, 720, 900].map((x) => (
          <line
            key={`seam-${x}`}
            x1={x}
            y1={0}
            x2={x}
            y2={1920}
            stroke={CALM_PALETTE.bgGridSeam}
            strokeWidth="1.5"
          />
        ))}
        {/* Subtle horizontal grid lines */}
        {[320, 640, 960, 1280, 1600].map((y) => (
          <line
            key={`hseam-${y}`}
            x1={0}
            y1={y}
            x2={1080}
            y2={y}
            stroke={CALM_PALETTE.bgGridSeam}
            strokeWidth="1.5"
          />
        ))}
      </svg>

      {/* Gentle center paper lighting */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(255, 255, 255, 0.45) 0%, transparent 80%)",
          pointerEvents: "none",
        }}
      />

      {/* ===================================================================== */}
      {/* 2. TOP HEADLINE SECTION                                               */}
      {/* ===================================================================== */}
      <div
        style={{
          position: "absolute",
          top: "140px",
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: headlineOpacity,
          padding: "0 60px",
        }}
      >
        <span
          style={{
            fontSize: "26px",
            fontWeight: 500,
            color: CALM_PALETTE.grayLabel,
            letterSpacing: "0.02em",
            marginBottom: "12px",
          }}
        >
          {topTag}
        </span>
        <h1
          style={{
            margin: 0,
            fontSize: "64px",
            fontWeight: 800,
            lineHeight: 1.14,
            letterSpacing: "-0.02em",
            color: CALM_PALETTE.charcoal,
          }}
        >
          {mainLine1}
          <br />
          <span style={{ color: mainLine2Accent ? CALM_PALETTE.terracotta : CALM_PALETTE.charcoal }}>
            {mainLine2}
          </span>
        </h1>
      </div>

      {/* ===================================================================== */}
      {/* 3. CENTER FLOATING TACTILE CARD (WHITE CONTAINER)                    */}
      {/* ===================================================================== */}
      <div
        style={{
          position: "absolute",
          top: "470px",
          left: "110px",
          width: "860px",
          height: "840px",
          backgroundColor: CALM_PALETTE.cardBg,
          borderRadius: "36px",
          boxShadow:
            "0 32px 72px -16px rgba(28, 25, 23, 0.08), 0 6px 20px rgba(0, 0, 0, 0.025)",
          border: `1px solid ${CALM_PALETTE.borderLight}`,
          padding: "48px 52px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* CARD CONTENT — ACT 1 & ACT 2: MONITOR & DUAL METRIC */}
        {frame < 797 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "28px", height: "100%" }}>
            {/* Card Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div
                  style={{
                    width: "14px",
                    height: "14px",
                    borderRadius: "50%",
                    backgroundColor: frame < 351 ? CALM_PALETTE.terracotta : CALM_PALETTE.amberGlow,
                    boxShadow: `0 0 12px ${CALM_PALETTE.terracotta}`,
                  }}
                />
                <span style={{ fontSize: "20px", fontWeight: 700, color: CALM_PALETTE.charcoal, letterSpacing: "0.5px" }}>
                  {frame < 351 ? "Cognitive Load Monitor" : "Dual Activity Indicator"}
                </span>
              </div>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: CALM_PALETTE.terracotta,
                  backgroundColor: CALM_PALETTE.terracottaSoft,
                  padding: "6px 14px",
                  borderRadius: "20px",
                  letterSpacing: "0.5px",
                }}
              >
                {frame < 351 ? "OVERHEATED" : "ASYNC DRAIN"}
              </span>
            </div>

            {/* Big Stat / Bar */}
            {frame < 351 ? (
              <>
                <div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                    <span style={{ fontSize: "84px", fontWeight: 900, color: CALM_PALETTE.charcoal, letterSpacing: "-0.03em" }}>
                      {Math.round(currentRam)}%
                    </span>
                    <span style={{ fontSize: "20px", fontWeight: 600, color: CALM_PALETTE.grayLabel }}>
                      kapasitas kognitif terpakai
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div
                    style={{
                      width: "100%",
                      height: "22px",
                      backgroundColor: "#F0EDE6",
                      borderRadius: "11px",
                      overflow: "hidden",
                      marginTop: "12px",
                    }}
                  >
                    <div
                      style={{
                        width: `${currentRam}%`,
                        height: "100%",
                        background: `linear-gradient(90deg, #F49D79 0%, ${CALM_PALETTE.terracotta} 100%)`,
                        borderRadius: "11px",
                      }}
                    />
                  </div>
                </div>

                {/* Jagged Waveform Monitor */}
                <div
                  style={{
                    backgroundColor: "#FAF9F5",
                    borderRadius: "20px",
                    padding: "24px 28px",
                    border: `1px solid ${CALM_PALETTE.borderLight}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <span style={{ fontSize: "14px", fontWeight: 600, color: CALM_PALETTE.grayLabel }}>
                    Aktivitas Gelombang Otak Bawah Sadar:
                  </span>
                  <svg viewBox="0 0 700 80" width="100%" height="70">
                    <path
                      d={`M 0 40 Q 50 ${40 + waveJitter} 100 ${40 - waveJitter} T 200 ${40 + waveJitter * 1.5} T 300 ${40 - waveJitter * 1.2} T 400 ${40 + waveJitter} T 500 ${40 - waveJitter * 1.4} T 600 ${40 + waveJitter} T 700 40`}
                      fill="none"
                      stroke={CALM_PALETTE.terracotta}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span style={{ fontSize: "13px", color: CALM_PALETTE.graySubtle }}>
                    Status: High Mental Rumination (Energi terbakar tanpa henti)
                  </span>
                </div>
              </>
            ) : (
              /* Dual Split: Body vs Brain (Beat 2) */
              <div style={{ display: "flex", flexDirection: "column", gap: "24px", marginTop: "12px" }}>
                {/* Physical Body Card */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: CALM_PALETTE.sageSoft,
                    borderRadius: "20px",
                    padding: "24px 28px",
                  }}
                >
                  <div>
                    <span style={{ fontSize: "14px", fontWeight: 600, color: CALM_PALETTE.sageGreen }}>
                      Kondisi Tubuh Fisik:
                    </span>
                    <h3 style={{ margin: "6px 0 0 0", fontSize: "28px", fontWeight: 800, color: CALM_PALETTE.charcoal }}>
                      Rebahan Tenang di Kasur
                    </h3>
                  </div>
                  <span style={{ fontSize: "24px", fontWeight: 800, color: CALM_PALETTE.sageGreen }}>
                    0 km/jam
                  </span>
                </div>

                {/* Mind Overdrive Card */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: CALM_PALETTE.terracottaSoft,
                    borderRadius: "20px",
                    padding: "24px 28px",
                  }}
                >
                  <div>
                    <span style={{ fontSize: "14px", fontWeight: 600, color: CALM_PALETTE.terracotta }}>
                      Kecepatan Kerja Otak:
                    </span>
                    <h3 style={{ margin: "6px 0 0 0", fontSize: "28px", fontWeight: 800, color: CALM_PALETTE.charcoal }}>
                      Overthinking & Rumination
                    </h3>
                  </div>
                  <span style={{ fontSize: "24px", fontWeight: 800, color: CALM_PALETTE.terracotta }}>
                    {Math.round(brainSpeed)} km/jam
                  </span>
                </div>

                <p style={{ margin: 0, fontSize: "16px", color: CALM_PALETTE.grayLabel, lineHeight: 1.5 }}>
                  Tubuhmu tidak sedang capek karena bergerak, melainkan lelah menopang mesin otak yang tidak pernah dimatikan.
                </p>
              </div>
            )}
          </div>
        )}

        {/* CARD CONTENT — ACT 3: THE 3 BACKGROUND OPEN TABS (797 - 1417) */}
        {frame >= 797 && frame < 1417 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", height: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "24px" }}>📑</span>
                <span style={{ fontSize: "20px", fontWeight: 700, color: CALM_PALETTE.charcoal }}>
                  Background Tasks (DMN)
                </span>
              </div>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: CALM_PALETTE.terracotta,
                  backgroundColor: CALM_PALETTE.terracottaSoft,
                  padding: "6px 14px",
                  borderRadius: "20px",
                }}
              >
                3 TAB BERAT TERBUKA
              </span>
            </div>

            {/* Tab 1 */}
            <div
              style={{
                transform: `translateY(${tab1Slide}px)`,
                backgroundColor: "#FAF9F5",
                borderRadius: "20px",
                padding: "22px 26px",
                border: `1.5px solid ${CALM_PALETTE.borderLight}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <span style={{ fontSize: "13px", fontWeight: 600, color: CALM_PALETTE.terracotta }}>
                  TAB #01 • MASA DEPAN
                </span>
                <h4 style={{ margin: "4px 0 0 0", fontSize: "20px", fontWeight: 700, color: CALM_PALETTE.charcoal }}>
                  Kekhawatiran Urusan Besok
                </h4>
              </div>
              <span style={{ fontSize: "14px", fontWeight: 700, color: CALM_PALETTE.grayLabel }}>
                CPU: 38%
              </span>
            </div>

            {/* Tab 2 */}
            <div
              style={{
                transform: `translateY(${tab2Slide}px)`,
                backgroundColor: "#FAF9F5",
                borderRadius: "20px",
                padding: "22px 26px",
                border: `1.5px solid ${CALM_PALETTE.borderLight}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <span style={{ fontSize: "13px", fontWeight: 600, color: CALM_PALETTE.amberGlow }}>
                  TAB #02 • MASA LALU
                </span>
                <h4 style={{ margin: "4px 0 0 0", fontSize: "20px", fontWeight: 700, color: CALM_PALETTE.charcoal }}>
                  Mengingat Percakapan Kemarin
                </h4>
              </div>
              <span style={{ fontSize: "14px", fontWeight: 700, color: CALM_PALETTE.grayLabel }}>
                CPU: 32%
              </span>
            </div>

            {/* Tab 3 */}
            <div
              style={{
                transform: `translateY(${tab3Slide}px)`,
                backgroundColor: "#FAF9F5",
                borderRadius: "20px",
                padding: "22px 26px",
                border: `1.5px solid ${CALM_PALETTE.borderLight}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <span style={{ fontSize: "13px", fontWeight: 600, color: CALM_PALETTE.terracotta }}>
                  TAB #03 • BEBAN TANGGUNG JAWAB
                </span>
                <h4 style={{ margin: "4px 0 0 0", fontSize: "20px", fontWeight: 700, color: CALM_PALETTE.charcoal }}>
                  Tuntutan & Ekspektasi Orang Lain
                </h4>
              </div>
              <span style={{ fontSize: "14px", fontWeight: 700, color: CALM_PALETTE.grayLabel }}>
                CPU: 24%
              </span>
            </div>

            <p style={{ margin: 0, fontSize: "15px", color: CALM_PALETTE.graySubtle, textAlign: "center" }}>
              Ketiga aplikasi tak kasat mata ini terus menyala di alam bawah sadar.
            </p>
          </div>
        )}

        {/* CARD CONTENT — ACT 4: BATTERY CONSUMPTION GAUGE (1417 - 1855) */}
        {frame >= 1417 && frame < 1855 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "28px", height: "100%", justifyContent: "center" }}>
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: "14px", fontWeight: 700, color: CALM_PALETTE.terracotta, letterSpacing: "1px" }}>
                KONSUMSI METABOLISME OTAK
              </span>
              <h2 style={{ margin: "10px 0", fontSize: "52px", fontWeight: 900, color: CALM_PALETTE.charcoal }}>
                20% Energi Tubuh
              </h2>
              <p style={{ margin: 0, fontSize: "18px", color: CALM_PALETTE.grayLabel }}>
                dihabiskan murni oleh aktivitas berpikir.
              </p>
            </div>

            {/* Animated Battery Bar */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}>
              <div
                style={{
                  width: "480px",
                  height: "56px",
                  borderRadius: "28px",
                  backgroundColor: "#F0EDE6",
                  padding: "6px",
                  boxSizing: "border-box",
                  display: "flex",
                }}
              >
                <div
                  style={{
                    width: `${batteryPct}%`,
                    height: "100%",
                    borderRadius: "22px",
                    background:
                      batteryPct < 25
                        ? CALM_PALETTE.terracotta
                        : `linear-gradient(90deg, #F49D79, ${CALM_PALETTE.terracotta})`,
                  }}
                />
              </div>
              <span style={{ fontSize: "22px", fontWeight: 800, color: CALM_PALETTE.terracotta }}>
                Sisa Baterai Mental: {Math.round(batteryPct)}%
              </span>
            </div>

            <div
              style={{
                backgroundColor: CALM_PALETTE.terracottaSoft,
                borderRadius: "18px",
                padding: "18px 24px",
                textAlign: "center",
              }}
            >
              <span style={{ fontSize: "16px", fontWeight: 600, color: CALM_PALETTE.terracotta }}>
                💡 Overthinking menguras kalori dan daya tubuh setara aktivitas fisik berat.
              </span>
            </div>
          </div>
        )}

        {/* CARD CONTENT — ACT 5: INTERACTIVE CURSOR & CLOSE ALL TABS (1855 - 2277) */}
        {frame >= 1855 && frame < 2277 && (
          <div style={{ display: "flex", flexDirection: "column", height: "100%", position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
              <span style={{ fontSize: "20px", fontWeight: 700, color: CALM_PALETTE.charcoal }}>
                {tabsDismissed ? "System Restored: Calm & Clear" : "Active Brain Background Processes"}
              </span>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: tabsDismissed ? CALM_PALETTE.sageGreen : CALM_PALETTE.terracotta,
                  backgroundColor: tabsDismissed ? CALM_PALETTE.sageSoft : CALM_PALETTE.terracottaSoft,
                  padding: "6px 14px",
                  borderRadius: "20px",
                }}
              >
                {tabsDismissed ? "16% CPU (REST)" : "94% CPU (HEAVY)"}
              </span>
            </div>

            {/* Dismissing Tabs or Calmed Wave */}
            {!tabsDismissed ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  opacity: tabsDismissOpacity,
                  transform: `translateY(${tabsDismissOffset}px)`,
                }}
              >
                <div style={{ padding: "16px 20px", backgroundColor: "#FAF9F5", borderRadius: "16px", border: `1px solid ${CALM_PALETTE.borderLight}` }}>
                  <span style={{ fontSize: "16px", fontWeight: 600, color: CALM_PALETTE.charcoal }}>📑 Cemas Masa Depan</span>
                </div>
                <div style={{ padding: "16px 20px", backgroundColor: "#FAF9F5", borderRadius: "16px", border: `1px solid ${CALM_PALETTE.borderLight}` }}>
                  <span style={{ fontSize: "16px", fontWeight: 600, color: CALM_PALETTE.charcoal }}>💬 Evaluasi Percakapan</span>
                </div>
                <div style={{ padding: "16px 20px", backgroundColor: "#FAF9F5", borderRadius: "16px", border: `1px solid ${CALM_PALETTE.borderLight}` }}>
                  <span style={{ fontSize: "16px", fontWeight: 600, color: CALM_PALETTE.charcoal }}>⏳ Tuntutan yang Tertunda</span>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flex: 1, gap: "20px" }}>
                {/* Calming Smooth Ocean Waveform */}
                <svg viewBox="0 0 600 60" width="100%" height="60">
                  <path
                    d={`M 0 30 Q 150 ${30 + Math.sin(frame * 0.08) * 12} 300 30 T 600 30`}
                    fill="none"
                    stroke={CALM_PALETTE.sageGreen}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
                <h3 style={{ margin: 0, fontSize: "32px", fontWeight: 800, color: CALM_PALETTE.sageGreen }}>
                  Semua Tab Berhasil Ditutup.
                </h3>
                <p style={{ margin: 0, fontSize: "16px", color: CALM_PALETTE.grayLabel }}>
                  Sistem sarafmu beralih ke mode Rest & Digest.
                </p>
              </div>
            )}

            {/* The Big Tactile Button */}
            {!tabsDismissed && (
              <div style={{ marginTop: "auto", display: "flex", justifyContent: "center" }}>
                <div
                  style={{
                    backgroundColor: frame >= 1990 ? CALM_PALETTE.terracotta : CALM_PALETTE.charcoal,
                    color: "#FFFFFF",
                    padding: "20px 48px",
                    borderRadius: "24px",
                    fontSize: "20px",
                    fontWeight: 700,
                    letterSpacing: "0.5px",
                    boxShadow: "0 12px 28px rgba(0, 0, 0, 0.12)",
                    transform: `scale(${cursorClickScale})`,
                  }}
                >
                  ✕ Tutup Semua Tab di Kepala
                </div>
              </div>
            )}

            {/* Interactive Cursor Arrow */}
            {!tabsDismissed && frame >= 1890 && (
              <div
                style={{
                  position: "absolute",
                  left: `${cursorX}px`,
                  top: `${cursorY}px`,
                  pointerEvents: "none",
                  transform: `scale(${cursorClickScale})`,
                }}
              >
                <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
                  <path
                    d="M 5 5 L 14 33 L 19 22 L 31 17 Z"
                    fill={CALM_PALETTE.charcoal}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </div>
        )}

        {/* CARD CONTENT — ACT 6: THE UNBURDENING CHECKLIST (2277 - 2540) */}
        {frame >= 2277 && (
          <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
            <div>
              <span style={{ fontSize: "14px", fontWeight: 700, color: CALM_PALETTE.sageGreen, letterSpacing: "1px" }}>
                IZIN UNTUK BATINMU
              </span>
              <h3 style={{ margin: "6px 0 24px 0", fontSize: "30px", fontWeight: 800, color: CALM_PALETTE.charcoal }}>
                Tiga Hal yang Boleh Kamu Lepaskan:
              </h3>

              {/* Checklist items */}
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <div
                  style={{
                    opacity: check1,
                    transform: `translateX(${(1 - check1) * 20}px)`,
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    backgroundColor: CALM_PALETTE.sageSoft,
                    padding: "18px 24px",
                    borderRadius: "18px",
                  }}
                >
                  <span style={{ fontSize: "24px", color: CALM_PALETTE.sageGreen, fontWeight: 900 }}>✓</span>
                  <span style={{ fontSize: "19px", fontWeight: 700, color: CALM_PALETTE.charcoal }}>
                    Tubuhmu diizinkan berhenti berjuang malam ini
                  </span>
                </div>

                <div
                  style={{
                    opacity: check2,
                    transform: `translateX(${(1 - check2) * 20}px)`,
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    backgroundColor: CALM_PALETTE.sageSoft,
                    padding: "18px 24px",
                    borderRadius: "18px",
                  }}
                >
                  <span style={{ fontSize: "24px", color: CALM_PALETTE.sageGreen, fontWeight: 900 }}>✓</span>
                  <span style={{ fontSize: "19px", fontWeight: 700, color: CALM_PALETTE.charcoal }}>
                    Hari esok cukup dipikirkan saat esok tiba
                  </span>
                </div>

                <div
                  style={{
                    opacity: check3,
                    transform: `translateX(${(1 - check3) * 20}px)`,
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    backgroundColor: CALM_PALETTE.terracottaSoft,
                    padding: "18px 24px",
                    borderRadius: "18px",
                  }}
                >
                  <span style={{ fontSize: "24px", color: CALM_PALETTE.terracotta, fontWeight: 900 }}>✓</span>
                  <span style={{ fontSize: "19px", fontWeight: 700, color: CALM_PALETTE.charcoal }}>
                    Hari ini sudah cukup, kamu sudah berusaha baik
                  </span>
                </div>
              </div>
            </div>

            {/* Asterisk Sun Seal in circle (Signature Tactile Stamp) */}
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: "12px" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  backgroundColor: "#FFFFFF",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* 8-pointed warm terracotta asterisk */}
                <svg width="34" height="34" viewBox="0 0 34 34">
                  {[0, 45, 90, 135].map((angle) => (
                    <line
                      key={`ast-${angle}`}
                      x1="17"
                      y1="5"
                      x2="17"
                      y2="29"
                      stroke={CALM_PALETTE.terracotta}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      transform={`rotate(${angle} 17 17)`}
                    />
                  ))}
                  <circle cx="17" cy="17" r="3" fill="#FFFFFF" />
                </svg>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* 4. BOTTOM SUBTITLE & WATERMARK SECTION                                */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && (
        <div
          style={{
            position: "absolute",
            top: "1380px",
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            padding: "0 90px",
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleTranslateY}px)`,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "28px",
              fontWeight: 500,
              lineHeight: 1.45,
              color: CALM_PALETTE.charcoalMuted,
              textAlign: "center",
            }}
          >
            {activeCue.accentWord && activeCue.text.includes(activeCue.accentWord) ? (
              <>
                {activeCue.text.split(activeCue.accentWord)[0]}
                <span style={{ fontWeight: 800, color: CALM_PALETTE.charcoal }}>
                  {activeCue.accentWord}
                </span>
                {activeCue.text.split(activeCue.accentWord)[1]}
              </>
            ) : (
              activeCue.text
            )}
          </p>
        </div>
      )}

      {/* Minimalist Watermark Tag at Bottom (Just like galihry.id in reference) */}
      <div
        style={{
          position: "absolute",
          bottom: "75px",
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontSize: "20px",
            fontWeight: 600,
            color: CALM_PALETTE.graySubtle,
            letterSpacing: "0.5px",
            opacity: 0.75,
          }}
        >
          aoerverse.id
        </span>
      </div>

      {/* ===================================================================== */}
      {/* 5. OUTRO: OFFICIAL AOERVERSE MINIMAL LOCKUP (2540 - 2700)             */}
      {/* ===================================================================== */}
      {outroOpacity > 0.001 && (
        <AOERVERSEMinimalLockup frame={frame - 2540} opacity={outroOpacity} />
      )}

      {/* ===================================================================== */}
      {/* 6. AUDIO STACK: SANITIZED VO + ELEMENTARY PIANO BGM + TACTILE SFX    */}
      {/* ===================================================================== */}

      {/* Track 1: Voice-Over Charon (Calm, Intimate 24kHz) */}
      <Sequence from={20} durationInFrames={301}>
        <Audio src={staticFile("assets/aoerverse_calm01/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={351} durationInFrames={416}>
        <Audio src={staticFile("assets/aoerverse_calm01/audio/vo-02-validation.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={797} durationInFrames={590}>
        <Audio src={staticFile("assets/aoerverse_calm01/audio/vo-03-dmn-science.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={1417} durationInFrames={408}>
        <Audio src={staticFile("assets/aoerverse_calm01/audio/vo-04-cognitive-drain.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={1855} durationInFrames={392}>
        <Audio src={staticFile("assets/aoerverse_calm01/audio/vo-05-close-tabs.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={2277} durationInFrames={247}>
        <Audio src={staticFile("assets/aoerverse_calm01/audio/vo-06-permission-rest.wav")} volume={1.0} />
      </Sequence>

      {/* Track 2: Elementary Piano BGM (Calm Ducked Volume 0.14) */}
      {enableMusic && (
        <Sequence durationInFrames={totalFrames}>
          <Audio
            src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
            loop
            volume={(f) =>
              interpolate(
                f,
                [0, 50, 351, 1417, 2277, 2540, totalFrames],
                [0, 0.12, 0.14, 0.15, 0.14, 0.10, 0],
                clamp
              )
            }
          />
        </Sequence>
      )}

      {/* Track 3: Tactile UI Transition SFX */}
      {/* Gentle pluck at Beat 1 -> 2 */}
      <Sequence from={315} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.22} />
      </Sequence>

      {/* Silky transition at Beat 2 -> 3 */}
      <Sequence from={762} durationInFrames={24}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.22} />
      </Sequence>

      {/* Warm chime at Beat 3 -> 4 */}
      <Sequence from={1382} durationInFrames={30}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.25} />
      </Sequence>

      {/* Gentle pluck at Beat 4 -> 5 */}
      <Sequence from={1820} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.22} />
      </Sequence>

      {/* Click sound on Close All Tabs button */}
      <Sequence from={2005} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.32} />
      </Sequence>

      {/* Silky transition at Beat 5 -> 6 */}
      <Sequence from={2242} durationInFrames={24}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.22} />
      </Sequence>

      {/* Soft resolve at closing brand seal */}
      <Sequence from={2520} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.3} />
      </Sequence>

      {/* Optional Safe Zone Guide */}
      {showSafeZoneGuide && <SafeZoneGuide platform="universal" />}
    </AbsoluteFill>
  );
};
