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
import { AOERTECHMinimalLockup, TECH_PALETTE } from "../shared/TechBlueprint";

/**
 * AOERTECH EP003 — "Bagaimana Kamera HP Bisa Memotret di Tempat Gelap?"
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 3760 frames (~125.33s @ 30 FPS)
 *
 * Master Creative Standard:
 * - Style: Modern Minimalist Technical Blueprint / Swiss Design
 * - Palette: Deep Navy-Charcoal (#070B10 / #0E1520), Blueprint Grid, Slate (#8EA8C3), Cyber Orange (#FF5A36), Cyan (#00E5FF), Neon Green (#00E676)
 * - Typography: Editorial Serif (narration) + Bold Technical Grotesque (keywords) + Monospace (metrics)
 * - Outro: Official <AOERTECHMinimalLockup>
 */

export const AOERTECH_003_CONFIG = {
  id: "AOERTECH-003",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3760,
  audio: {
    vo01: { from: 20, duration: 381 }, // 20 - 401 (Hook: Gelap Gulita vs Night Mode)
    vo02: { from: 436, duration: 580 }, // 436 - 1016 (Fisika: Ukuran Sensor, Noise Semut & Gemetar)
    vo03: { from: 1051, duration: 735 }, // 1051 - 1786 (Solusi 1: Pixel Binning 4-in-1 / 9-in-1)
    vo04: { from: 1821, duration: 743 }, // 1821 - 2564 (Solusi 2: Multi-Frame Stacking "Tahan 3 Detik")
    vo05: { from: 2599, duration: 545 }, // 2599 - 3144 (Solusi 3: OIS Magnetik + AI Sub-Pixel Alignment)
    vo06: { from: 3179, duration: 424 }, // 3179 - 3603 (Closing: Rekonstruksi Realitas & Outro)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  chipLabel: string;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 401)
  {
    start: 20,
    end: 210,
    chipLabel: "TAHAP 01 // PARADOKS GELAP GULITA",
    parts: [
      { text: "Pernah nggak, lu ada di ruangan gelap gulita yang mata lu sendiri " },
      { text: "hampir nggak bisa lihat apa-apa", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 215,
    end: 401,
    chipLabel: "TAHAP 01 // PARADOKS GELAP GULITA",
    parts: [
      { text: "...tapi pas foto pakai Night Mode di HP, hasilnya " },
      { text: "tiba-tiba terang benderang", accent: true },
      { text: " seolah ada lampu rahasia yang menyala?" },
    ],
  },

  // Act 2: Physics Dilemma (436 - 1016)
  {
    start: 436,
    end: 690,
    chipLabel: "TAHAP 02 // JEBAKAN FISIKA FOTON",
    parts: [
      { text: "Secara fisika, ini kelihatan mustahil. Sensor kamera HP itu " },
      { text: "ukurannya cuma sekecil biji jagung", accent: true },
      { text: ". Kalau cuma menaikkan ISO..." },
    ],
  },
  {
    start: 695,
    end: 1016,
    chipLabel: "TAHAP 02 // JEBAKAN FISIKA FOTON",
    parts: [
      { text: "...sinyalnya bakal rusak dan foto lu " },
      { text: "dipenuhi bintik semut digital noise", accent: true },
      { text: ". Kalau shutter dibuka lama, getaran tangan bikin blur total." },
    ],
  },

  // Act 3: Pixel Binning (1051 - 1786)
  {
    start: 1051,
    end: 1380,
    chipLabel: "TAHAP 03 // TEKNOLOGI PIXEL BINNING",
    parts: [
      { text: "Trik pertama ada di tingkat sensor: " },
      { text: "Pixel Binning", accent: true },
      { text: ". Kamera HP dengan sensor 50 atau 200 megapixel punya piksel mikroskopis..." },
    ],
  },
  {
    start: 1385,
    end: 1786,
    chipLabel: "TAHAP 03 // TEKNOLOGI PIXEL BINNING",
    parts: [
      { text: "...di tempat gelap, prosesor menggabungkan " },
      { text: "4 sampai 9 piksel kecil jadi 1 super-piksel", accent: true },
      { text: ". Cahaya melonjak 400% tanpa perlu lensa raksasa." },
    ],
  },

  // Act 4: Multi-Frame Stacking (1821 - 2564)
  {
    start: 1821,
    end: 2160,
    chipLabel: "TAHAP 04 // MULTI-FRAME STACKING",
    parts: [
      { text: "Trik kedua adalah rahasia terbesarnya: " },
      { text: "Multi-Frame Stacking", accent: true },
      { text: ". Pas HP lu minta 'Tahan 3 Detik', dia BUKAN mengambil satu foto lambat..." },
    ],
  },
  {
    start: 2165,
    end: 2564,
    chipLabel: "TAHAP 04 // MULTI-FRAME STACKING",
    parts: [
      { text: "...tapi menangkap " },
      { text: "10 sampai 30 foto berbeda kecepatan", accent: true },
      { text: ". Frame cepat mengamankan lampu, frame lambat menyedot bayangan gelap." },
    ],
  },

  // Act 5: Alignment & AI Denoising (2599 - 3144)
  {
    start: 2599,
    end: 2850,
    chipLabel: "TAHAP 05 // OIS & ALGORITMA AI",
    parts: [
      { text: "Di saat yang sama, " },
      { text: "sensor OIS melawan getaran tanganmu", accent: true },
      { text: " dengan magnet mikro. Chip AI menyejajarkan setiap frame sampai sub-piksel..." },
    ],
  },
  {
    start: 2855,
    end: 3144,
    chipLabel: "TAHAP 05 // OIS & ALGORITMA AI",
    parts: [
      { text: "...menghapus objek bergerak dengan anti-ghosting, dan " },
      { text: "merata-rata noise acak hingga saling meniadakan menjadi nol", accent: true },
      { text: "." },
    ],
  },

  // Act 6: Closing (3179 - 3603)
  {
    start: 3179,
    end: 3400,
    chipLabel: "TAHAP 06 // REKONSTRUKSI REALITAS",
    parts: [
      { text: "Kamera HP lu nggak menciptakan cahaya gaib. Dia " },
      { text: "merekonstruksi kenyataan lewat matematika", accent: true },
      { text: " dan komputasi fotografi modern." },
    ],
  },
  {
    start: 3405,
    end: 3603,
    chipLabel: "TAHAP 06 // CETAK BIRU AOERTECH",
    parts: [
      { text: "Ini adalah " },
      { text: "AOERTECH", accent: true },
      { text: ". Sampai jumpa di cetak biru berikutnya." },
    ],
  },
];

export const AOERTECH003: React.FC<{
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

  // Calculate Subtitles
  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);

  // Transitions between Acts
  const act1Opacity = interpolate(frame, [0, 20, 410, 436], [0, 1, 1, 0], clamp);
  const act2Opacity = interpolate(frame, [430, 450, 1025, 1051], [0, 1, 1, 0], clamp);
  const act3Opacity = interpolate(frame, [1045, 1065, 1795, 1821], [0, 1, 1, 0], clamp);
  const act4Opacity = interpolate(frame, [1815, 1835, 2575, 2599], [0, 1, 1, 0], clamp);
  const act5Opacity = interpolate(frame, [2590, 2610, 3155, 3179], [0, 1, 1, 0], clamp);
  const act6Opacity = interpolate(frame, [3170, 3190, 3700, 3760], [0, 1, 1, 0], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#06090E", color: "#FFFFFF", overflow: "hidden" }}>
      {/* ===================================================================== */}
      {/* ARCHITECTURAL TECHNICAL BLUEPRINT GRID BACKGROUND                     */}
      {/* ===================================================================== */}
      <svg
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1920,
          opacity: 0.35,
          pointerEvents: "none",
        }}
      >
        <defs>
          <pattern id="tech-grid-03" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(142, 168, 195, 0.08)" strokeWidth="1" />
            <circle cx="80" cy="80" r="1.5" fill="rgba(0, 229, 255, 0.25)" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#tech-grid-03)" />

        {/* Viewport Bounds */}
        <line x1="60" y1="120" x2="60" y2="1800" stroke="rgba(142, 168, 195, 0.15)" strokeWidth="1" />
        <line x1="1020" y1="120" x2="1020" y2="1800" stroke="rgba(142, 168, 195, 0.15)" strokeWidth="1" />
        <line x1="60" y1="120" x2="1020" y2="120" stroke="rgba(142, 168, 195, 0.15)" strokeWidth="1" />
        <line x1="60" y1="1800" x2="1020" y2="1800" stroke="rgba(142, 168, 195, 0.15)" strokeWidth="1" />

        {/* Technical Corner Crosshairs */}
        <path d="M 50 120 L 70 120 M 60 110 L 60 130" stroke="#00E5FF" strokeWidth="1.5" opacity="0.6" />
        <path d="M 1010 120 L 1030 120 M 1020 110 L 1020 130" stroke="#00E5FF" strokeWidth="1.5" opacity="0.6" />
        <path d="M 50 1800 L 70 1800 M 60 1790 L 60 1810" stroke="#00E5FF" strokeWidth="1.5" opacity="0.6" />
        <path d="M 1010 1800 L 1030 1800 M 1020 1790 L 1020 1810" stroke="#00E5FF" strokeWidth="1.5" opacity="0.6" />
      </svg>

      {/* Top Header Technical Metadata */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 70,
          right: 70,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 13,
          letterSpacing: "0.15em",
          color: TECH_PALETTE.slateBlue,
          opacity: 0.85,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#00E5FF", boxShadow: "0 0 10px #00E5FF" }} />
          <span>{activeCue ? activeCue.chipLabel : "AOERTECH CETAK BIRU // SYS.03"}</span>
        </div>
        <div>[ NIGHT SIGHT COMPUTATION // 0.01 LUX ]</div>
      </div>

      {/* ===================================================================== */}
      {/* ACT 1: HOOK — GELAP GULITA VS NIGHT MODE RECONSTRUCTION (20 - 436)   */}
      {/* ===================================================================== */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity, pointerEvents: "none" }}>
          {/* Main Comparison Container */}
          <div
            style={{
              position: "absolute",
              top: 360,
              left: 70,
              right: 70,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            {/* LEFT: Human Eye in Pitch Black (0.01 Lux) */}
            <div
              style={{
                width: 440,
                height: 680,
                border: "2px solid rgba(142, 168, 195, 0.3)",
                borderRadius: 24,
                backgroundColor: "rgba(10, 14, 20, 0.85)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "24px 16px",
                position: "relative",
              }}
            >
              <div style={{ fontSize: 13, color: "#8EA8C3", fontFamily: "monospace", letterSpacing: 2 }}>
                [ 01 // MATA MANUSIA ]
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#8EA8C3", marginTop: 6 }}>
                GELAP GULITA
              </div>

              {/* View Through Human Pupil */}
              <div
                style={{
                  width: 380,
                  height: 480,
                  marginTop: 24,
                  borderRadius: 16,
                  backgroundColor: "#030508",
                  position: "relative",
                  overflow: "hidden",
                  border: "1px dashed rgba(142, 168, 195, 0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Silhouette of Tree and Window barely visible */}
                <svg width="340" height="440" viewBox="0 0 340 440" style={{ opacity: 0.12 }}>
                  <rect x="60" y="80" width="80" height="120" stroke="#8EA8C3" strokeWidth="2" fill="none" />
                  <line x1="100" y1="80" x2="100" y2="200" stroke="#8EA8C3" strokeWidth="1" />
                  <line x1="60" y1="140" x2="140" y2="140" stroke="#8EA8C3" strokeWidth="1" />
                  {/* Tree silhouette */}
                  <path d="M 240 380 L 240 260 C 200 240, 200 180, 240 160 C 260 120, 310 140, 310 180 C 330 220, 300 260, 280 280 Z" fill="#8EA8C3" />
                </svg>

                {/* Sensor metric badge */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 20,
                    padding: "6px 14px",
                    borderRadius: 8,
                    backgroundColor: "rgba(255, 90, 54, 0.15)",
                    border: "1px solid #FF5A36",
                    fontFamily: "monospace",
                    fontSize: 12,
                    color: "#FF5A36",
                  }}
                >
                  LUX: 0.01 // BLIND SPOT
                </div>
              </div>
            </div>

            {/* RIGHT: Smartphone Night Mode (Computational Boost) */}
            <div
              style={{
                width: 440,
                height: 680,
                border: "2px solid #00E5FF",
                borderRadius: 24,
                backgroundColor: "rgba(10, 20, 30, 0.85)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "24px 16px",
                position: "relative",
                boxShadow: "0 0 30px rgba(0, 229, 255, 0.15)",
              }}
            >
              <div style={{ fontSize: 13, color: "#00E5FF", fontFamily: "monospace", letterSpacing: 2 }}>
                [ 02 // NIGHT MODE ON ]
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#FFFFFF", marginTop: 6 }}>
                TERANG BENDERANG
              </div>

              {/* View Through Night Sight Algorithm */}
              <div
                style={{
                  width: 380,
                  height: 480,
                  marginTop: 24,
                  borderRadius: 16,
                  backgroundColor: "#0A1B2A",
                  position: "relative",
                  overflow: "hidden",
                  border: "1px solid rgba(0, 229, 255, 0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Crisp illuminated scene */}
                <svg width="340" height="440" viewBox="0 0 340 440">
                  {/* Sky gradient background */}
                  <defs>
                    <linearGradient id="night-sky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0F2B48" />
                      <stop offset="100%" stopColor="#071320" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="340" height="440" fill="url(#night-sky)" />

                  {/* Window with warm glow */}
                  <rect x="50" y="70" width="90" height="130" stroke="#00E5FF" strokeWidth="2.5" fill="rgba(255, 204, 0, 0.25)" />
                  <line x1="95" y1="70" x2="95" y2="200" stroke="#00E5FF" strokeWidth="1.5" />
                  <line x1="50" y1="135" x2="140" y2="135" stroke="#00E5FF" strokeWidth="1.5" />
                  <circle cx="95" cy="135" r="28" fill="rgba(255, 220, 100, 0.4)" filter="blur(8px)" />

                  {/* Tree leaves with sharp details */}
                  <path d="M 230 400 L 230 260 C 180 230, 170 160, 220 140 C 250 100, 310 120, 310 170 C 330 210, 290 270, 270 290 Z" fill="#174D38" stroke="#00E676" strokeWidth="1.5" />

                  {/* Ground & ambient light */}
                  <rect x="0" y="380" width="340" height="60" fill="#0D2133" />
                  <line x1="0" y1="380" x2="340" y2="380" stroke="#00E5FF" strokeWidth="2" />
                </svg>

                {/* Computational Badge */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 20,
                    padding: "6px 14px",
                    borderRadius: 8,
                    backgroundColor: "rgba(0, 229, 255, 0.15)",
                    border: "1px solid #00E5FF",
                    fontFamily: "monospace",
                    fontSize: 12,
                    color: "#00E5FF",
                    fontWeight: 700,
                  }}
                >
                  EXP: +4.8 EV // AI RECONSTRUCTED
                </div>
              </div>
            </div>
          </div>

          {/* Central Connecting Question Indicator */}
          <div
            style={{
              position: "absolute",
              top: 1090,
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
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 14,
                letterSpacing: 2,
                color: "#8EA8C3",
                marginBottom: 8,
              }}
            >
              PERTANYAAN TEKNIS
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: "#FFFFFF",
                maxWidth: 900,
                lineHeight: 1.3,
              }}
            >
              Gimana Sensor Sekecil Biji Jagung Menangkap Cahaya yang <span style={{ color: "#00E5FF" }}>Tak Terlihat Mata?</span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 2: DILEMA FISIKA — SENSOR KECIL, NOISE SEMUT & MOTION BLUR (436 - 1051) */}
      {/* ===================================================================== */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity, pointerEvents: "none" }}>
          {/* Sensor Size Comparison Module */}
          <div
            style={{
              position: "absolute",
              top: 320,
              left: 70,
              right: 70,
              height: 400,
              backgroundColor: "rgba(14, 21, 32, 0.75)",
              border: "1px solid rgba(142, 168, 195, 0.25)",
              borderRadius: 20,
              padding: "24px 30px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* DSLR Full Frame Sensor */}
            <div style={{ textAlign: "center", width: 400 }}>
              <div style={{ fontFamily: "monospace", fontSize: 13, color: "#8EA8C3", marginBottom: 12 }}>
                SENSOR DSLR FULL FRAME (36 × 24 mm)
              </div>
              <div
                style={{
                  width: 320,
                  height: 213,
                  margin: "0 auto",
                  border: "2px solid #8EA8C3",
                  backgroundColor: "rgba(142, 168, 195, 0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontFamily: "monospace",
                  color: "#FFFFFF",
                }}
              >
                AREA: 864 mm² (LUAS)
              </div>
              <div style={{ fontSize: 13, color: "#8EA8C3", marginTop: 10 }}>Foton Ditangkap: 100%</div>
            </div>

            {/* VS Divider */}
            <div style={{ fontFamily: "monospace", fontSize: 24, fontWeight: 800, color: "#FF5A36" }}>VS</div>

            {/* Smartphone Sensor (Tiny) */}
            <div style={{ textAlign: "center", width: 400 }}>
              <div style={{ fontFamily: "monospace", fontSize: 13, color: "#00E5FF", marginBottom: 12 }}>
                SENSOR HP 1/1.3&quot; (~9.6 × 7.2 mm)
              </div>
              <div
                style={{
                  width: 320,
                  height: 213,
                  margin: "0 auto",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 70,
                    height: 52,
                    border: "2px solid #00E5FF",
                    backgroundColor: "rgba(0, 229, 255, 0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontFamily: "monospace",
                    color: "#00E5FF",
                    boxShadow: "0 0 15px rgba(0, 229, 255, 0.4)",
                  }}
                >
                  ~70 mm²
                </div>
              </div>
              <div style={{ fontSize: 13, color: "#FF5A36", fontWeight: 700, marginTop: 10 }}>
                HANYA 8% DARI SENSOR DSLR!
              </div>
            </div>
          </div>

          {/* Dilemma Split: High ISO Noise vs Long Shutter Blur */}
          <div
            style={{
              position: "absolute",
              top: 760,
              left: 70,
              right: 70,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            {/* Left: High ISO Noise */}
            <div
              style={{
                width: 440,
                height: 460,
                backgroundColor: "rgba(14, 21, 32, 0.75)",
                border: "1px solid rgba(255, 90, 54, 0.4)",
                borderRadius: 20,
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div style={{ fontFamily: "monospace", fontSize: 13, color: "#FF5A36", letterSpacing: 1.5 }}>
                [ SOLUSI GAGAL 1: ISO TINGGI ]
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, marginTop: 6, color: "#FFFFFF" }}>
                DIGITAL NOISE (SEMUT)
              </div>

              {/* Simulated Noise Matrix */}
              <div
                style={{
                  width: 380,
                  height: 280,
                  marginTop: 18,
                  borderRadius: 12,
                  backgroundColor: "#05090F",
                  overflow: "hidden",
                  position: "relative",
                  border: "1px solid rgba(255, 90, 54, 0.2)",
                }}
              >
                <svg width="380" height="280">
                  {/* Generating dynamic colored noise dots */}
                  {Array.from({ length: 90 }).map((_, i) => {
                    const x = (i * 37 + (frame * 17) % 73) % 360 + 10;
                    const y = (i * 53 + (frame * 23) % 89) % 260 + 10;
                    const color = i % 3 === 0 ? "#FF3366" : i % 3 === 1 ? "#00FFCC" : "#FFEE55";
                    return <circle key={i} cx={x} cy={y} r={1.8} fill={color} opacity={0.7} />;
                  })}
                  <text x="190" y="150" textAnchor="middle" fill="#FF5A36" fontSize="16" fontFamily="monospace" fontWeight="bold">
                    SIGNAL-TO-NOISE RATIO: -14 dB
                  </text>
                </svg>
              </div>
              <div style={{ fontSize: 12, fontFamily: "monospace", color: "#8EA8C3", marginTop: 12 }}>
                Sinyal listrik diperkuat, noise ikut meledak.
              </div>
            </div>

            {/* Right: Long Shutter Hand Shake */}
            <div
              style={{
                width: 440,
                height: 460,
                backgroundColor: "rgba(14, 21, 32, 0.75)",
                border: "1px solid rgba(255, 90, 54, 0.4)",
                borderRadius: 20,
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div style={{ fontFamily: "monospace", fontSize: 13, color: "#FF5A36", letterSpacing: 1.5 }}>
                [ SOLUSI GAGAL 2: SHUTTER 5 DETIK ]
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, marginTop: 6, color: "#FFFFFF" }}>
                MOTION BLUR (GEMETAR)
              </div>

              {/* Simulated Hand Tremor Waveform */}
              <div
                style={{
                  width: 380,
                  height: 280,
                  marginTop: 18,
                  borderRadius: 12,
                  backgroundColor: "#05090F",
                  overflow: "hidden",
                  position: "relative",
                  border: "1px solid rgba(255, 90, 54, 0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="380" height="280">
                  {/* Smeared ghosting lines */}
                  {[-12, -6, 0, 6, 12].map((offset, idx) => (
                    <rect
                      key={idx}
                      x={140 + offset}
                      y={80 + offset * 0.5}
                      width="100"
                      height="120"
                      stroke="#8EA8C3"
                      strokeWidth="2"
                      fill="none"
                      opacity={0.25}
                    />
                  ))}
                  {/* Tremor tremor curve */}
                  <path
                    d="M 20 230 Q 90 200, 160 250 T 300 210 T 360 240"
                    fill="none"
                    stroke="#FF5A36"
                    strokeWidth="2.5"
                  />
                  <text x="190" y="50" textAnchor="middle" fill="#FF5A36" fontSize="14" fontFamily="monospace">
                    GETARAN TANGAN 1-2 Hz: BLUR TOTAL
                  </text>
                </svg>
              </div>
              <div style={{ fontSize: 12, fontFamily: "monospace", color: "#8EA8C3", marginTop: 12 }}>
                Tangan manusia bergetar 1mm = detail hancur.
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 3: SOLUSI 1 — PIXEL BINNING (QUAD BAYER / NONACELL) (1051 - 1786)  */}
      {/* ===================================================================== */}
      {act3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 320,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Header Badge */}
            <div
              style={{
                padding: "8px 24px",
                borderRadius: 20,
                backgroundColor: "rgba(0, 229, 255, 0.12)",
                border: "1px solid #00E5FF",
                fontFamily: "monospace",
                fontSize: 14,
                color: "#00E5FF",
                letterSpacing: 2,
                marginBottom: 16,
              }}
            >
              RAHASIA 01 // TINGKAT SENSOR FISIK
            </div>

            <div style={{ fontSize: 36, fontWeight: 900, color: "#FFFFFF", marginBottom: 8 }}>
              TEKNOLOGI PIXEL BINNING
            </div>
            <div style={{ fontSize: 16, color: "#8EA8C3", fontFamily: "monospace" }}>
              4-in-1 (Quad Bayer) / 9-in-1 (Nonacell Super-Pixel)
            </div>

            {/* Interactive Grid Diagram */}
            <div
              style={{
                width: 940,
                height: 600,
                marginTop: 30,
                backgroundColor: "rgba(14, 21, 32, 0.8)",
                border: "1px solid rgba(0, 229, 255, 0.3)",
                borderRadius: 24,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
                padding: "30px",
                boxShadow: "0 0 35px rgba(0, 229, 255, 0.1)",
              }}
            >
              {/* LEFT: 4 Small Pixels (Day Mode, High Res 50MP) */}
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "monospace", fontSize: 14, color: "#8EA8C3", marginBottom: 16 }}>
                  MODE SIANG (50 MP) // 0.64 µm
                </div>
                <div
                  style={{
                    width: 240,
                    height: 240,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                    padding: 8,
                    border: "1px dashed rgba(142, 168, 195, 0.4)",
                    borderRadius: 16,
                  }}
                >
                  <div style={{ backgroundColor: "rgba(255, 59, 48, 0.6)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace", fontSize: 14 }}>R</div>
                  <div style={{ backgroundColor: "rgba(52, 199, 89, 0.6)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace", fontSize: 14 }}>Gr</div>
                  <div style={{ backgroundColor: "rgba(52, 199, 89, 0.6)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace", fontSize: 14 }}>Gb</div>
                  <div style={{ backgroundColor: "rgba(0, 122, 255, 0.6)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace", fontSize: 14 }}>B</div>
                </div>
                <div style={{ fontFamily: "monospace", fontSize: 12, color: "#FF5A36", marginTop: 14 }}>
                  Tangkapan Foton Per-Sel: KECIL
                </div>
              </div>

              {/* Fusion Electric Arrow */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <svg width="80" height="80" viewBox="0 0 80 80">
                  <path d="M 10 40 L 70 40 M 50 20 L 70 40 L 50 60" stroke="#00E5FF" strokeWidth="4" fill="none" strokeLinecap="round" />
                  <circle cx="40" cy="40" r="16" stroke="#00E5FF" strokeWidth="2" fill="none" opacity={0.4} />
                </svg>
                <div style={{ fontFamily: "monospace", fontSize: 12, color: "#00E5FF", marginTop: 8 }}>
                  BINNING ELEKTRONIK
                </div>
              </div>

              {/* RIGHT: 1 Unified Super-Pixel (Night Mode, 12.5MP) */}
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "monospace", fontSize: 14, color: "#00E5FF", marginBottom: 16 }}>
                  MODE MALAM (12.5 MP) // 2.44 µm SUPER-PIXEL
                </div>
                <div
                  style={{
                    width: 240,
                    height: 240,
                    backgroundColor: "rgba(0, 229, 255, 0.25)",
                    border: "3px solid #00E5FF",
                    borderRadius: 16,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 0 25px rgba(0, 229, 255, 0.3)",
                  }}
                >
                  <div style={{ fontSize: 32, fontWeight: 900, color: "#FFFFFF" }}>4-IN-1</div>
                  <div style={{ fontFamily: "monospace", fontSize: 14, color: "#00E5FF", marginTop: 4 }}>
                    SUPER-PIXEL
                  </div>
                </div>
                <div style={{ fontFamily: "monospace", fontSize: 13, color: "#00E676", fontWeight: 700, marginTop: 14 }}>
                  AREA TANGKAPAN CAHAYA: +400%
                </div>
              </div>
            </div>

            {/* Bottom Insight Metric Strip */}
            <div
              style={{
                width: 940,
                marginTop: 24,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: "monospace",
                fontSize: 14,
                color: "#8EA8C3",
              }}
            >
              <div style={{ backgroundColor: "rgba(10, 16, 26, 0.8)", padding: "12px 20px", borderRadius: 12, border: "1px solid rgba(142, 168, 195, 0.2)" }}>
                SENSOR FISIK: Tetap 1/1.3 Inci
              </div>
              <div style={{ backgroundColor: "rgba(10, 16, 26, 0.8)", padding: "12px 20px", borderRadius: 12, border: "1px solid rgba(0, 229, 255, 0.3)", color: "#00E5FF" }}>
                FOTON TERKUMPUL: 4X LEBIH BANYAK
              </div>
              <div style={{ backgroundColor: "rgba(10, 16, 26, 0.8)", padding: "12px 20px", borderRadius: 12, border: "1px solid rgba(0, 230, 118, 0.3)", color: "#00E676" }}>
                SIGNAL-TO-NOISE: MELONJAK TINGGI
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 4: SOLUSI 2 — MULTI-FRAME STACKING & BRACKETING (1821 - 2564)     */}
      {/* ===================================================================== */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 310,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Header Badge */}
            <div
              style={{
                padding: "8px 24px",
                borderRadius: 20,
                backgroundColor: "rgba(255, 90, 54, 0.12)",
                border: "1px solid #FF5A36",
                fontFamily: "monospace",
                fontSize: 14,
                color: "#FF5A36",
                letterSpacing: 2,
                marginBottom: 14,
              }}
            >
              RAHASIA 02 // TRIK UTAMA COMPUTATIONAL PHOTOGRAPHY
            </div>

            <div style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF", marginBottom: 6 }}>
              MULTI-FRAME EXPOSURE STACKING
            </div>
            <div style={{ fontSize: 16, color: "#8EA8C3", fontFamily: "monospace" }}>
              Bukan 1 Foto 3 Detik — Tapi 15-30 Foto Berkecepatan Tinggi!
            </div>

            {/* Simulated Phone Countdown Indicator */}
            <div
              style={{
                marginTop: 20,
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "10px 24px",
                borderRadius: 30,
                backgroundColor: "rgba(14, 21, 32, 0.9)",
                border: "1px solid rgba(0, 229, 255, 0.3)",
              }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  border: "3px solid #00E5FF",
                  borderTopColor: "transparent",
                  transform: `rotate(${frame * 12}deg)`,
                }}
              />
              <span style={{ fontFamily: "monospace", fontSize: 14, color: "#FFFFFF" }}>
                UI HP: &quot;TAHAN 3 DETIK&quot; (AKTIVITAS SENSOR: 24 BURST FRAMES)
              </span>
            </div>

            {/* 3D Stack of Photo Frames Graphic */}
            <div
              style={{
                width: 940,
                height: 520,
                marginTop: 24,
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Layer 1: Short Exposure (1/500s - Highlights) */}
              <div
                style={{
                  position: "absolute",
                  top: 40,
                  width: 600,
                  height: 220,
                  backgroundColor: "rgba(10, 16, 24, 0.92)",
                  border: "2px solid #00E5FF",
                  borderRadius: 16,
                  transform: "perspective(800px) rotateX(25deg) translateY(-40px)",
                  boxShadow: "0 10px 30px rgba(0, 229, 255, 0.2)",
                  padding: "16px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontFamily: "monospace", fontSize: 14, color: "#00E5FF", fontWeight: 700 }}>
                    FRAME 01-08: SHUTTER CEPAT (1/500s // UNDER-EXPOSED)
                  </div>
                  <div style={{ fontSize: 14, color: "#FFFFFF", marginTop: 4 }}>
                    Menyelamatkan detail lampu neon & sumber cahaya agar tidak silau (blown-out).
                  </div>
                </div>
                <div style={{ padding: "6px 12px", backgroundColor: "#00E5FF", color: "#000", fontFamily: "monospace", fontSize: 12, fontWeight: 900, borderRadius: 6 }}>
                  HIGHLIGHTS
                </div>
              </div>

              {/* Layer 2: Medium Exposure (1/60s - Midtones) */}
              <div
                style={{
                  position: "absolute",
                  top: 150,
                  width: 640,
                  height: 220,
                  backgroundColor: "rgba(14, 22, 34, 0.92)",
                  border: "2px solid #8EA8C3",
                  borderRadius: 16,
                  transform: "perspective(800px) rotateX(25deg) translateY(0px)",
                  boxShadow: "0 10px 30px rgba(142, 168, 195, 0.2)",
                  padding: "16px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontFamily: "monospace", fontSize: 14, color: "#8EA8C3", fontWeight: 700 }}>
                    FRAME 09-18: SHUTTER SEDANG (1/60s // BALANCED)
                  </div>
                  <div style={{ fontSize: 14, color: "#FFFFFF", marginTop: 4 }}>
                    Menjaga ketajaman tekstur dinding, aspal, dan warna kulit alami subjek.
                  </div>
                </div>
                <div style={{ padding: "6px 12px", backgroundColor: "#8EA8C3", color: "#000", fontFamily: "monospace", fontSize: 12, fontWeight: 900, borderRadius: 6 }}>
                  MIDTONES
                </div>
              </div>

              {/* Layer 3: Long Exposure (1/4s - Shadows) */}
              <div
                style={{
                  position: "absolute",
                  top: 260,
                  width: 680,
                  height: 220,
                  backgroundColor: "rgba(18, 28, 42, 0.95)",
                  border: "2px solid #00E676",
                  borderRadius: 16,
                  transform: "perspective(800px) rotateX(25deg) translateY(40px)",
                  boxShadow: "0 10px 30px rgba(0, 230, 118, 0.2)",
                  padding: "16px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontFamily: "monospace", fontSize: 14, color: "#00E676", fontWeight: 700 }}>
                    FRAME 19-24: SHUTTER LAMBAT (1/4s // OVER-EXPOSED)
                  </div>
                  <div style={{ fontSize: 14, color: "#FFFFFF", marginTop: 4 }}>
                    Menyedot sisa foton redup di sudut tergelap bayangan pohon dan langit malam.
                  </div>
                </div>
                <div style={{ padding: "6px 12px", backgroundColor: "#00E676", color: "#000", fontFamily: "monospace", fontSize: 12, fontWeight: 900, borderRadius: 6 }}>
                  SHADOWS
                </div>
              </div>
            </div>

            {/* Computational Formula HUD */}
            <div
              style={{
                width: 940,
                marginTop: 20,
                padding: "16px 24px",
                backgroundColor: "rgba(10, 16, 26, 0.8)",
                borderRadius: 14,
                border: "1px dashed rgba(0, 229, 255, 0.3)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: "monospace",
                fontSize: 13,
              }}
            >
              <div style={{ color: "#8EA8C3" }}>FUSI COMPUTATIONAL HDR:</div>
              <div style={{ color: "#00E5FF", fontWeight: 700 }}>
                HASIL AKHIR = FUSI 24 FRAME (HIGHLIGHT AMAN + BAYANGAN TERANG)
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 5: SOLUSI 3 — OIS MAGNETIK + AI ALIGNMENT + DENOISING (2599 - 3144) */}
      {/* ===================================================================== */}
      {act5Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 310,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Header Badge */}
            <div
              style={{
                padding: "8px 24px",
                borderRadius: 20,
                backgroundColor: "rgba(0, 230, 118, 0.12)",
                border: "1px solid #00E676",
                fontFamily: "monospace",
                fontSize: 14,
                color: "#00E676",
                letterSpacing: 2,
                marginBottom: 14,
              }}
            >
              RAHASIA 03 // STABILISASI & MATEMATIKA DENOISE
            </div>

            <div style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF", marginBottom: 6 }}>
              OIS MAGNETIK & AI SUB-PIXEL ALIGNMENT
            </div>
            <div style={{ fontSize: 16, color: "#8EA8C3", fontFamily: "monospace" }}>
              Gimana Foto Nggak Goyang Pas Tanganmu Bergetar?
            </div>

            {/* Split System: Hardware OIS vs Software AI Averaging */}
            <div
              style={{
                width: 940,
                marginTop: 24,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              {/* LEFT: OIS Mechanical Gyro Stabilizer */}
              <div
                style={{
                  width: 450,
                  height: 520,
                  backgroundColor: "rgba(14, 21, 32, 0.8)",
                  border: "1px solid rgba(0, 229, 255, 0.3)",
                  borderRadius: 20,
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div style={{ fontFamily: "monospace", fontSize: 13, color: "#00E5FF", letterSpacing: 1.5 }}>
                  [ PERANGKAT KERAS: OIS ]
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#FFFFFF", marginTop: 4 }}>
                  MAGNET ELEKTROMAGNETIK
                </div>

                {/* Animated Gyro Vector Graphic */}
                <svg width="280" height="280" viewBox="0 0 280 280" style={{ marginTop: 20 }}>
                  <rect x="30" y="30" width="220" height="220" fill="none" stroke="#8EA8C3" strokeWidth="2" strokeDasharray="6 6" />
                  {/* Floating Lens Module */}
                  {(() => {
                    const shakeX = Math.sin(frame * 0.25) * 8;
                    const shakeY = Math.cos(frame * 0.2) * 8;
                    return (
                      <g transform={`translate(${shakeX}, ${shakeY})`}>
                        <circle cx="140" cy="140" r="75" fill="rgba(0, 229, 255, 0.15)" stroke="#00E5FF" strokeWidth="3" />
                        <circle cx="140" cy="140" r="45" fill="none" stroke="#00E5FF" strokeWidth="1.5" />
                        <circle cx="140" cy="140" r="6" fill="#00E5FF" />
                        {/* Stabilizing Magnetic Coils */}
                        <rect x="25" y="130" width="16" height="20" fill="#FF5A36" />
                        <rect x="239" y="130" width="16" height="20" fill="#FF5A36" />
                        <rect x="130" y="25" width="20" height="16" fill="#FF5A36" />
                        <rect x="130" y="239" width="20" height="16" fill="#FF5A36" />
                      </g>
                    );
                  })()}
                  <text x="140" y="270" textAnchor="middle" fill="#8EA8C3" fontSize="12" fontFamily="monospace">
                    VCM: 10,000 KALIBRASI / DETIK
                  </text>
                </svg>
                <div style={{ fontSize: 13, color: "#8EA8C3", textAlign: "center", marginTop: 8 }}>
                  Lensa melayang di udara dengan magnet, melawan getaran tanganmu seketika.
                </div>
              </div>

              {/* RIGHT: AI Sub-Pixel Registration & Random Noise Cancellation */}
              <div
                style={{
                  width: 450,
                  height: 520,
                  backgroundColor: "rgba(14, 21, 32, 0.8)",
                  border: "1px solid rgba(0, 230, 118, 0.3)",
                  borderRadius: 20,
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div style={{ fontFamily: "monospace", fontSize: 13, color: "#00E676", letterSpacing: 1.5 }}>
                  [ MATEMATIKA: AI DENOISING ]
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#FFFFFF", marginTop: 4 }}>
                  RATA-RATA NOISE MENJADI NOL
                </div>

                {/* Mathematical noise cancellation diagram */}
                <svg width="280" height="280" viewBox="0 0 280 280" style={{ marginTop: 20 }}>
                  {/* Waveform 1: Noise Frame A */}
                  <path d="M 20 70 Q 50 40, 80 90 T 140 60 T 200 80 T 260 70" fill="none" stroke="#FF5A36" strokeWidth="2" opacity="0.6" />
                  {/* Waveform 2: Noise Frame B (Opposite random phase) */}
                  <path d="M 20 70 Q 50 100, 80 50 T 140 80 T 200 60 T 260 70" fill="none" stroke="#00E5FF" strokeWidth="2" opacity="0.6" />

                  {/* Equal Line Arrow */}
                  <line x1="140" y1="110" x2="140" y2="150" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" />

                  {/* Fused Waveform: Pure Straight Signal */}
                  <line x1="20" y1="180" x2="260" y2="180" stroke="#00E676" strokeWidth="4" />
                  <circle cx="140" cy="180" r="6" fill="#00E676" />

                  <text x="140" y="220" textAnchor="middle" fill="#00E676" fontSize="13" fontFamily="monospace" fontWeight="bold">
                    RUMUS: NOISE = σ / √N
                  </text>
                  <text x="140" y="245" textAnchor="middle" fill="#8EA8C3" fontSize="11" fontFamily="monospace">
                    25 FRAME = NOISE BERKURANG 80%
                  </text>
                </svg>

                <div style={{ fontSize: 13, color: "#8EA8C3", textAlign: "center", marginTop: 8 }}>
                  Bintik noise muncul acak di tiap frame. Pas ditumpuk, noise saling hapus!
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 6: CLOSING & MASTER AOERTECH LOCKUP (3179 - 3760)                 */}
      {/* ===================================================================== */}
      {act6Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act6Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 360,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            {/* Master Takeaway Badge */}
            <div
              style={{
                padding: "8px 24px",
                borderRadius: 20,
                backgroundColor: "rgba(0, 229, 255, 0.12)",
                border: "1px solid #00E5FF",
                fontFamily: "monospace",
                fontSize: 14,
                color: "#00E5FF",
                letterSpacing: 2,
                marginBottom: 20,
              }}
            >
              KESIMPULAN TEKNIS
            </div>

            <div
              style={{
                fontSize: 42,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 1.25,
                maxWidth: 900,
                letterSpacing: "-0.02em",
              }}
            >
              Kamera HP Nggak Menciptakan Cahaya Gaib.
            </div>

            <div
              style={{
                fontSize: 28,
                color: "#8EA8C3",
                fontWeight: 600,
                marginTop: 18,
                maxWidth: 850,
                lineHeight: 1.4,
              }}
            >
              Dia merekonstruksi kenyataan lewat <span style={{ color: "#00E5FF" }}>kombinasi matematika</span>, sensor kuantum, dan algoritma komputasi fotografi.
            </div>

            {/* Spec Sheet Technical Readout */}
            <div
              style={{
                marginTop: 40,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 20,
                width: 900,
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(14, 21, 32, 0.8)",
                  border: "1px solid rgba(142, 168, 195, 0.2)",
                  borderRadius: 16,
                  padding: "16px",
                }}
              >
                <div style={{ fontFamily: "monospace", fontSize: 12, color: "#8EA8C3" }}>CAHAYA TERSIMPAN</div>
                <div style={{ fontSize: 24, fontWeight: 900, color: "#00E5FF", marginTop: 4 }}>+400%</div>
                <div style={{ fontFamily: "monospace", fontSize: 11, color: "#8EA8C3", marginTop: 2 }}>Pixel Binning</div>
              </div>

              <div
                style={{
                  backgroundColor: "rgba(14, 21, 32, 0.8)",
                  border: "1px solid rgba(142, 168, 195, 0.2)",
                  borderRadius: 16,
                  padding: "16px",
                }}
              >
                <div style={{ fontFamily: "monospace", fontSize: 12, color: "#8EA8C3" }}>DYNAMIC RANGE</div>
                <div style={{ fontSize: 24, fontWeight: 900, color: "#00E676", marginTop: 4 }}>14.2 STOPS</div>
                <div style={{ fontFamily: "monospace", fontSize: 11, color: "#8EA8C3", marginTop: 2 }}>Multi-Frame Fused</div>
              </div>

              <div
                style={{
                  backgroundColor: "rgba(14, 21, 32, 0.8)",
                  border: "1px solid rgba(142, 168, 195, 0.2)",
                  borderRadius: 16,
                  padding: "16px",
                }}
              >
                <div style={{ fontFamily: "monospace", fontSize: 12, color: "#8EA8C3" }}>NOISE REDUCTION</div>
                <div style={{ fontSize: 24, fontWeight: 900, color: "#FF5A36", marginTop: 4 }}>-18 dB</div>
                <div style={{ fontFamily: "monospace", fontSize: 11, color: "#8EA8C3", marginTop: 2 }}>Sub-Pixel Denoise</div>
              </div>
            </div>

            {/* Official Master Lockup */}
            <div style={{ marginTop: 80 }}>
              <AOERTECHMinimalLockup frame={Math.max(0, frame - 3179)} scale={1.1} />
            </div>
          </div>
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
              backgroundColor: "rgba(7, 11, 16, 0.94)",
              border: "1px solid rgba(0, 229, 255, 0.35)",
              borderRadius: 20,
              padding: "22px 34px",
              maxWidth: 920,
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 229, 255, 0.12)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 28,
                lineHeight: 1.45,
                fontWeight: 600,
                color: "#E5EDF5",
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "-0.01em",
              }}
            >
              {activeCue.parts.map((p, idx) => (
                <span
                  key={idx}
                  style={
                    p.accent
                      ? {
                          color: "#00E5FF",
                          fontWeight: 800,
                          textShadow: "0 0 16px rgba(0, 229, 255, 0.4)",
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
      {/* AUDIO ENGINE: VO, BGM, & SFX                                          */}
      {/* ===================================================================== */}
      <Sequence from={AOERTECH_003_CONFIG.audio.vo01.from} durationInFrames={AOERTECH_003_CONFIG.audio.vo01.duration}>
        <Audio src={staticFile("assets/aoertech003/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_003_CONFIG.audio.vo02.from} durationInFrames={AOERTECH_003_CONFIG.audio.vo02.duration}>
        <Audio src={staticFile("assets/aoertech003/audio/vo-02-physics.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_003_CONFIG.audio.vo03.from} durationInFrames={AOERTECH_003_CONFIG.audio.vo03.duration}>
        <Audio src={staticFile("assets/aoertech003/audio/vo-03-pixel-binning.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_003_CONFIG.audio.vo04.from} durationInFrames={AOERTECH_003_CONFIG.audio.vo04.duration}>
        <Audio src={staticFile("assets/aoertech003/audio/vo-04-stacking.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_003_CONFIG.audio.vo05.from} durationInFrames={AOERTECH_003_CONFIG.audio.vo05.duration}>
        <Audio src={staticFile("assets/aoertech003/audio/vo-05-alignment-ai.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_003_CONFIG.audio.vo06.from} durationInFrames={AOERTECH_003_CONFIG.audio.vo06.duration}>
        <Audio src={staticFile("assets/aoertech003/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      {/* Modern Ambient Electronic BGM */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse005/audio/bgm-distant-sun.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 50], [0, 0.16], clamp);
            const fadeOut = interpolate(f, [3660, 3760], [0.16, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* SFX: Clicks, Flashes & Digital Chimes */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={436} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={1051} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.32} />
      </Sequence>

      <Sequence from={1821} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={2599} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
