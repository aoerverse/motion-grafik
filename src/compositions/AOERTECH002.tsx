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
 * AOERTECH EP002 — "Kenapa Muka Lu Kelihatan Pas di Cermin, Tapi Pas Difoto Kamera Depan HP Malah Kelihatan Aneh?"
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 3370 frames (~112.33s @ 30 FPS)
 *
 * Master Creative Standard:
 * - Style: Modern Minimalist Technical Blueprint / Swiss Design
 * - Palette: Deep Navy-Charcoal (#070B10 / #0E1520), Blueprint Grid, Slate (#8EA8C3), Cyber Orange (#FF5A36), Cyan (#00E5FF)
 * - Typography: Editorial Serif (narration) + Bold Technical Grotesque (keywords) + Monospace (metrics)
 * - Outro: Official <AOERTECHMinimalLockup>
 */

export const AOERTECH_002_CONFIG = {
  id: "AOERTECH-002",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3370,
  audio: {
    vo01: { from: 20, duration: 393 }, // 20 - 413 (Hook: Cermin vs Kamera HP)
    vo02: { from: 448, duration: 369 }, // 448 - 817 (Doubt: Muka asli gue yang mana?)
    vo03: { from: 852, duration: 735 }, // 852 - 1587 (Optik: Lensa Wide 24mm & Barrel Distortion)
    vo04: { from: 1622, duration: 434 }, // 1622 - 2056 (Cermin: Jarak 2x & Fokal 50mm Bebas Distorsi)
    vo05: { from: 2091, duration: 492 }, // 2091 - 2583 (Psikologi: Mere-Exposure & Asimetri Wajah)
    vo06: { from: 2618, duration: 500 }, // 2618 - 3118 (Closing: Cara Orang Lain Melihatmu)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  chipLabel: string;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 413)
  {
    start: 20,
    end: 220,
    chipLabel: "TAHAP 01 // PARADOKS OPTIK",
    parts: [
      { text: "Pernah nggak, pas lu ngaca di cermin, muka lu kelihatan " },
      { text: "ganteng, cantik, dan proporsional", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 225,
    end: 413,
    chipLabel: "TAHAP 01 // PARADOKS OPTIK",
    parts: [
      { text: "...tapi pas buka kamera depan HP buat selfie, tiba-tiba muka lu " },
      { text: "kelihatan aneh, hidung membesar", accent: true },
      { text: ", dan bentuk wajah kelihatan bengkak?" },
    ],
  },

  // Act 2: Doubt (448 - 817)
  {
    start: 448,
    end: 630,
    chipLabel: "TAHAP 02 // KRISIS PERSEPSI",
    parts: [
      { text: "Lu langsung overthinking: " },
      { text: "'Muka asli gue yang mana sih?'", accent: true },
      { text: " Apa orang lain ngeliat gue seaneh ini?" },
    ],
  },
  {
    start: 635,
    end: 817,
    chipLabel: "TAHAP 02 // KRISIS PERSEPSI",
    parts: [
      { text: "Tenang, bukan muka lu yang bermasalah. Ini murni akibat " },
      { text: "distorsi lensa optik", accent: true },
      { text: " dan trik psikologi di dalam otakmu." },
    ],
  },

  // Act 3: Lens 24mm (852 - 1587)
  {
    start: 852,
    end: 1120,
    chipLabel: "TAHAP 03 // DISTORSI LENSA 24MM",
    parts: [
      { text: "Pertama: kamera depan HP memakai lensa sudut lebar atau " },
      { text: "ultra wide 24 milimeter", accent: true },
      { text: ". Tujuannya biar dari jarak 30 sentimeter, seluruh mukamu tetap muat." },
    ],
  },
  {
    start: 1125,
    end: 1587,
    chipLabel: "TAHAP 03 // DISTORSI LENSA 24MM",
    parts: [
      { text: "Tapi lensa lebar punya efek samping: bagian yang paling dekat—" },
      { text: "hidung dan dahi—diperbesar sampai 30%", accent: true },
      { text: ", sementara telinga dan rahangmu mengecil ke belakang." },
    ],
  },

  // Act 4: Mirror (1622 - 2056)
  {
    start: 1622,
    end: 1840,
    chipLabel: "TAHAP 04 // OPTIK CERMIN DATAR",
    parts: [
      { text: "Bandingkan dengan cermin. Di cermin datar, matamu melihat pantulan dari " },
      { text: "jarak dua kali lipat", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 1845,
    end: 2056,
    chipLabel: "TAHAP 04 // OPTIK CERMIN DATAR",
    parts: [
      { text: "...dengan " },
      { text: "fokal alami 50 milimeter", accent: true },
      { text: " yang bebas distorsi. Di sanalah proporsi wajahmu terlihat asli dan seimbang." },
    ],
  },

  // Act 5: Mere-Exposure (2091 - 2583)
  {
    start: 2091,
    end: 2330,
    chipLabel: "TAHAP 05 // MERE-EXPOSURE EFFECT",
    parts: [
      { text: "Kedua: otakmu sudah terbiasa melihat wajahmu " },
      { text: "versi terbalik di cermin", accent: true },
      { text: " selama belasan tahun." },
    ],
  },
  {
    start: 2335,
    end: 2583,
    chipLabel: "TAHAP 05 // MERE-EXPOSURE EFFECT",
    parts: [
      { text: "Karena wajah tidak ada yang simetris sempurna, saat kamera membalik foto ke arah asli, " },
      { text: "otakmu otomatis merasa ada yang janggal", accent: true },
      { text: " dan menganggapnya asing." },
    ],
  },

  // Act 6: Closing (2618 - 3118)
  {
    start: 2618,
    end: 2880,
    chipLabel: "TAHAP 06 // KEBENARAN 3D",
    parts: [
      { text: "Jadi mana yang asli? Orang lain melihatmu dalam " },
      { text: "bentuk 3 dimensi dari jarak aman", accent: true },
      { text: ", persis seperti caramu melihat dirimu di cermin." },
    ],
  },
  {
    start: 2885,
    end: 3118,
    chipLabel: "TAHAP 06 // KEBENARAN 3D",
    parts: [
      { text: "Kamera depanmu cuma membohongimu dengan lensa lebarnya. " },
      { text: "Ini adalah AOERTECH", accent: true },
      { text: ". Sampai jumpa di cetak biru berikutnya." },
    ],
  },
];

export const AOERTECH002: React.FC<{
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

  // Act Opacities
  const act1Opacity = interpolate(frame, [0, 20, 420, 445], [0, 1, 1, 0], clamp);
  const act2Opacity = interpolate(frame, [435, 460, 820, 850], [0, 1, 1, 0], clamp);
  const act3Opacity = interpolate(frame, [840, 865, 1590, 1620], [0, 1, 1, 0], clamp);
  const act4Opacity = interpolate(frame, [1605, 1635, 2060, 2090], [0, 1, 1, 0], clamp);
  const act5Opacity = interpolate(frame, [2075, 2105, 2585, 2615], [0, 1, 1, 0], clamp);
  const act6Opacity = interpolate(frame, [2600, 2630, 3120, 3150], [0, 1, 1, 0], clamp);
  const outroOpacity = interpolate(frame, [3140, 3170, 3330, 3370], [0, 1, 1, 0], clamp);

  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);

  // Barrel Distortion bulges dynamically in Act 3
  const distortionPulse = interpolate(frame, [852, 1100], [0, 1], clamp);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TECH_PALETTE.bgDark,
        color: TECH_PALETTE.white,
        fontFamily: "'Inter', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Background Technical Blueprint Grid */}
      <svg
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1920,
          pointerEvents: "none",
        }}
      >
        <defs>
          <pattern id="tech-grid-pattern-02" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(142, 168, 195, 0.06)" strokeWidth="1" />
            <circle cx="80" cy="80" r="1.5" fill="rgba(142, 168, 195, 0.2)" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#tech-grid-pattern-02)" />

        {/* Viewport Bounds */}
        <line x1="60" y1="120" x2="60" y2="1800" stroke="rgba(142, 168, 195, 0.15)" strokeWidth="1" />
        <line x1="1020" y1="120" x2="1020" y2="1800" stroke="rgba(142, 168, 195, 0.15)" strokeWidth="1" />
        <line x1="60" y1="120" x2="1020" y2="120" stroke="rgba(142, 168, 195, 0.15)" strokeWidth="1" />
        <line x1="60" y1="1800" x2="1020" y2="1800" stroke="rgba(142, 168, 195, 0.15)" strokeWidth="1" />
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
          opacity: 0.8,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#FF5A36" }} />
          <span>{activeCue ? activeCue.chipLabel : "AOERTECH CETAK BIRU // SYS.02"}</span>
        </div>
        <div>[ OPTICS & FACIAL PERCEPTION ]</div>
      </div>

      {/* ===================================================================== */}
      {/* VISUAL ACTS                                                           */}
      {/* ===================================================================== */}

      {/* ACT 1: SPLIT MIRROR VS SMARTPHONE SELFIE (20 - 445) */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity, pointerEvents: "none" }}>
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
            {/* LEFT: Mirror View (Balanced) */}
            <div
              style={{
                width: 440,
                height: 680,
                border: "2px solid #8EA8C3",
                borderRadius: 24,
                backgroundColor: "rgba(16, 23, 33, 0.7)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "24px 16px",
                position: "relative",
              }}
            >
              <div style={{ fontSize: 13, color: "#8EA8C3", fontFamily: "monospace", letterSpacing: 2 }}>
                [ 01 // CERMIN DATAR ]
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#FFFFFF", marginTop: 6 }}>
                PROPORSI ASLI
              </div>

              {/* Head Silhouette - Natural */}
              <svg width="340" height="460" viewBox="0 0 340 460" style={{ marginTop: 30 }}>
                {/* Balanced Head */}
                <ellipse cx="170" cy="220" rx="95" ry="130" fill="#141B24" stroke="#8EA8C3" strokeWidth="2.5" />
                {/* Ears */}
                <ellipse cx="65" cy="220" rx="14" ry="32" fill="#141B24" stroke="#8EA8C3" strokeWidth="2" />
                <ellipse cx="275" cy="220" rx="14" ry="32" fill="#141B24" stroke="#8EA8C3" strokeWidth="2" />
                {/* Natural Nose */}
                <path d="M 170 180 L 165 240 L 175 240 Z" fill="#8EA8C3" />
                {/* Eyes */}
                <ellipse cx="130" cy="180" rx="12" ry="6" fill="#FFFFFF" />
                <ellipse cx="210" cy="180" rx="12" ry="6" fill="#FFFFFF" />
                {/* Mouth */}
                <line x1="150" y1="280" x2="190" y2="280" stroke="#8EA8C3" strokeWidth="3" strokeLinecap="round" />
                <text x="170" y="390" textAnchor="middle" fill="#8EA8C3" fontSize="14" fontFamily="monospace">
                  DISTORSI: 0% (50mm EQUIV)
                </text>
              </svg>
            </div>

            {/* RIGHT: Smartphone Selfie (Bulged) */}
            <div
              style={{
                width: 440,
                height: 680,
                border: "2px solid #FF5A36",
                borderRadius: 24,
                backgroundColor: "rgba(16, 23, 33, 0.7)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "24px 16px",
                position: "relative",
              }}
            >
              <div style={{ fontSize: 13, color: "#FF5A36", fontFamily: "monospace", letterSpacing: 2 }}>
                [ 02 // KAMERA DEPAN HP ]
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#FF5A36", marginTop: 6 }}>
                DISTORSI 24MM
              </div>

              {/* Head Silhouette - Bulged Nose & Shrink Ears */}
              <svg width="340" height="460" viewBox="0 0 340 460" style={{ marginTop: 30 }}>
                {/* Spherical Bulged Face */}
                <ellipse cx="170" cy="220" rx="115" ry="125" fill="#141B24" stroke="#FF5A36" strokeWidth="2.5" />
                {/* Receded Shrunken Ears */}
                <ellipse cx="50" cy="220" rx="8" ry="18" fill="#141B24" stroke="#FF5A36" strokeWidth="1.5" strokeOpacity="0.5" />
                <ellipse cx="290" cy="220" rx="8" ry="18" fill="#141B24" stroke="#FF5A36" strokeWidth="1.5" strokeOpacity="0.5" />
                {/* Enlarged Nose (+30%) */}
                <path d="M 170 170 L 150 250 L 190 250 Z" fill="#FF5A36" />
                {/* Closer Eyes */}
                <ellipse cx="130" cy="180" rx="10" ry="5" fill="#FFFFFF" />
                <ellipse cx="210" cy="180" rx="10" ry="5" fill="#FFFFFF" />
                {/* Mouth */}
                <line x1="155" y1="290" x2="185" y2="290" stroke="#FF5A36" strokeWidth="3" strokeLinecap="round" />
                <text x="170" y="390" textAnchor="middle" fill="#FF5A36" fontSize="14" fontWeight="700" fontFamily="monospace">
                  HIDUNG: +30% LEBIH BESAR
                </text>
              </svg>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT 2: THE PERCEPTION DOUBT & MEASUREMENT (435 - 850) */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 380,
              left: 80,
              right: 80,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Digital Calipers & Measurement Face Scan */}
            <svg width="800" height="700" viewBox="0 0 800 700">
              <ellipse cx="400" cy="320" rx="190" ry="250" fill="#0C121B" stroke="#8EA8C3" strokeWidth="2" strokeDasharray="6 8" />

              {/* Facial Geometry Wireframe Grid */}
              <line x1="210" y1="260" x2="590" y2="260" stroke="#8EA8C3" strokeWidth="1" strokeOpacity="0.4" />
              <line x1="250" y1="360" x2="550" y2="360" stroke="#8EA8C3" strokeWidth="1" strokeOpacity="0.4" />
              <line x1="400" y1="70" x2="400" y2="570" stroke="#FF5A36" strokeWidth="2" />

              {/* Digital Caliper Brackets */}
              <g transform="translate(400, 360)">
                <rect x="-180" y="-8" width="360" height="16" fill="rgba(255, 90, 54, 0.15)" stroke="#FF5A36" strokeWidth="1.5" />
                <line x1="-180" y1="-25" x2="-180" y2="25" stroke="#FF5A36" strokeWidth="3" />
                <line x1="180" y1="-25" x2="180" y2="25" stroke="#FF5A36" strokeWidth="3" />
                <text x="0" y="-35" textAnchor="middle" fill="#FF5A36" fontSize="22" fontWeight="800" fontFamily="monospace">
                  PERBEDAAN SUDUT FOKAL // 24mm vs 50mm
                </text>
              </g>

              {/* Question Rings */}
              <circle cx="400" cy="320" r="140" stroke="#00E5FF" strokeWidth="1.5" strokeDasharray="10 15" strokeOpacity="0.6" />
            </svg>

            {/* Diagnostic Tag */}
            <div
              style={{
                backgroundColor: "rgba(16, 23, 33, 0.95)",
                border: "1px solid #FF5A36",
                borderRadius: 16,
                padding: "20px 36px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: -40,
              }}
            >
              <div style={{ fontSize: 24, fontWeight: 800, color: "#FFFFFF", letterSpacing: 4 }}>
                BUKAN MUKAMU YANG RUSAK
              </div>
              <div style={{ fontSize: 16, color: "#8EA8C3", marginTop: 8, letterSpacing: 2 }}>
                1. Distorsi Optik Lensa Sudut Lebar • 2. Trik Psikologi Otak
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT 3: FOCAL LENGTH & BARREL DISTORTION (840 - 1620) */}
      {act3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 340,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Barrel Distortion Grid Diagram */}
            <svg width="860" height="740" viewBox="0 0 860 740">
              {/* Outer Lens Housing */}
              <circle cx="430" cy="340" r="280" fill="#0C121B" stroke="#2B3A4A" strokeWidth="4" />
              <circle cx="430" cy="340" r="260" stroke="#8EA8C3" strokeWidth="1" strokeDasharray="4 6" strokeOpacity="0.3" />

              {/* Barrel Distortion Curved Grid */}
              {[-120, -60, 0, 60, 120].map((offset, i) => (
                <path
                  key={i}
                  d={`M ${230 + i * 100} 100 Q ${230 + i * 100 + (offset * distortionPulse * 0.4)} 340 ${230 + i * 100} 580`}
                  fill="none"
                  stroke={offset === 0 ? "#FF5A36" : "#8EA8C3"}
                  strokeWidth={offset === 0 ? 3 : 1.5}
                  strokeOpacity={offset === 0 ? 1 : 0.4}
                />
              ))}

              {[-120, -60, 0, 60, 120].map((offset, i) => (
                <path
                  key={`h-${i}`}
                  d={`M 190 ${140 + i * 100} Q 430 ${140 + i * 100 + (offset * distortionPulse * 0.4)} 670 ${140 + i * 100}`}
                  fill="none"
                  stroke={offset === 0 ? "#FF5A36" : "#8EA8C3"}
                  strokeWidth={offset === 0 ? 3 : 1.5}
                  strokeOpacity={offset === 0 ? 1 : 0.4}
                />
              ))}

              {/* Magnified Center Target (Nose) */}
              <circle cx="430" cy="340" r="40" fill="rgba(255, 90, 54, 0.25)" stroke="#FF5A36" strokeWidth="2.5" />
              <text x="430" y="347" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
                HIDUNG
              </text>
            </svg>

            {/* Metric Explanation Banner */}
            <div
              style={{
                backgroundColor: "rgba(16, 23, 33, 0.95)",
                border: "1px solid #FF5A36",
                borderRadius: 16,
                padding: "20px 36px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: -40,
              }}
            >
              <div style={{ fontSize: 24, fontWeight: 800, color: "#FF5A36", letterSpacing: 4 }}>
                BARREL DISTORTION // LENSA 24MM
              </div>
              <div style={{ fontSize: 16, color: "#FFFFFF", marginTop: 8, letterSpacing: 2 }}>
                Jarak 30cm: Objek Tengah Membesar 30%, Bagian Samping Mengecil
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT 4: FLAT MIRROR AT 2X DISTANCE (1605 - 2090) */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 360,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Optical Ray Diagram of Flat Mirror */}
            <svg width="860" height="720" viewBox="0 0 860 720">
              {/* Mirror Glass Surface */}
              <line x1="100" y1="360" x2="760" y2="360" stroke="#00E5FF" strokeWidth="6" strokeLinecap="round" />
              <text x="430" y="340" textAnchor="middle" fill="#00E5FF" fontSize="16" letterSpacing="6" fontFamily="monospace">
                BIDANG PANTUL CERMIN DATAR
              </text>

              {/* Real Person (Bottom) */}
              <circle cx="430" cy="560" r="70" fill="#141B24" stroke="#8EA8C3" strokeWidth="3" />
              <text x="430" y="567" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700">MATA LU</text>

              {/* Virtual Reflection (Top: 2x Distance) */}
              <circle cx="430" cy="160" r="70" fill="#141B24" stroke="#8EA8C3" strokeWidth="2" strokeDasharray="6 6" />
              <text x="430" y="167" textAnchor="middle" fill="#8EA8C3" fontSize="15" fontFamily="monospace">BAYANGAN</text>

              {/* Parallel Light Rays (Zero Distortion) */}
              <line x1="390" y1="500" x2="390" y2="220" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.6" strokeDasharray="6 4" />
              <line x1="470" y1="500" x2="470" y2="220" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.6" strokeDasharray="6 4" />

              {/* Distance Brackets */}
              <text x="560" y="370" fill="#FF5A36" fontSize="20" fontWeight="800" fontFamily="monospace">
                JARAK VIRTUAL: 1,2 METER
              </text>
            </svg>

            {/* Explanation Tag */}
            <div
              style={{
                backgroundColor: "rgba(16, 23, 33, 0.95)",
                border: "1px solid #00E5FF",
                borderRadius: 16,
                padding: "20px 36px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: -30,
              }}
            >
              <div style={{ fontSize: 24, fontWeight: 800, color: "#FFFFFF", letterSpacing: 4 }}>
                CERMIN = SUDUT PANDANG 50MM ALAMI
              </div>
              <div style={{ fontSize: 16, color: "#8EA8C3", marginTop: 8, letterSpacing: 2 }}>
                Sinar Pantul Sejajar • Nol Distorsi Lensa • Proporsi Wajah Seimbang
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT 5: MERE-EXPOSURE & HORIZONTAL FLIP (2075 - 2615) */}
      {act5Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 360,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Face Symmetry & Horizontal Flip Diagram */}
            <svg width="860" height="700" viewBox="0 0 860 700">
              {/* Half-Face Comparison */}
              <g transform="translate(430, 320)">
                {/* Left Side: Mirror Familiar Face */}
                <path d="M 0 -200 C -120 -200, -180 -100, -180 30 C -180 140, -100 200, 0 230 Z" fill="#121A24" stroke="#8EA8C3" strokeWidth="3" />
                {/* Right Side: Camera Inverted Face */}
                <path d="M 0 -200 C 130 -200, 195 -90, 195 40 C 195 150, 110 200, 0 230 Z" fill="#1A1822" stroke="#FF5A36" strokeWidth="3" />

                {/* Central Symmetry Axis */}
                <line x1="0" y1="-230" x2="0" y2="260" stroke="#FF5A36" strokeWidth="2.5" strokeDasharray="6 4" />

                {/* Asymmetry Tags */}
                <text x="-90" y="270" textAnchor="middle" fill="#8EA8C3" fontSize="16" fontFamily="monospace">
                  VERSI CERMIN (AKRAB)
                </text>
                <text x="90" y="270" textAnchor="middle" fill="#FF5A36" fontSize="16" fontWeight="700" fontFamily="monospace">
                  VERSI KAMERA (ASING)
                </text>
              </g>
            </svg>

            {/* Mere Exposure Tag */}
            <div
              style={{
                backgroundColor: "rgba(16, 23, 33, 0.95)",
                border: "1px solid #FF5A36",
                borderRadius: 16,
                padding: "20px 36px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: -20,
              }}
            >
              <div style={{ fontSize: 24, fontWeight: 800, color: "#FFFFFF", letterSpacing: 4 }}>
                MERE-EXPOSURE EFFECT
              </div>
              <div style={{ fontSize: 16, color: "#8EA8C3", marginTop: 8, letterSpacing: 2 }}>
                Otak Bingung Melihat Wajah Asli Karena Belasan Tahun Terbiasa dengan Cermin
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT 6: 3D REALITY & CLOSING (2600 - 3150) */}
      {act6Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act6Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 400,
              left: 80,
              right: 80,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* 3D Stereopsis Radar Ring */}
            <svg width="800" height="580" viewBox="0 0 800 580">
              <circle cx="400" cy="260" r="210" fill="none" stroke="#2B3A4A" strokeWidth="2" strokeDasharray="6 8" />
              <circle cx="400" cy="260" r="150" fill="rgba(255, 90, 54, 0.07)" stroke="#FF5A36" strokeWidth="2" />

              <text x="400" y="210" textAnchor="middle" fill="#8EA8C3" fontSize="18" letterSpacing="6" fontFamily="monospace">
                PENGLIHATAN NYATA MANUSIA
              </text>
              <text x="400" y="270" textAnchor="middle" fill="#FFFFFF" fontSize="56" fontWeight="800">
                STEREO 3D
              </text>
              <text x="400" y="315" textAnchor="middle" fill="#FF5A36" fontSize="18" fontWeight="700" letterSpacing="4">
                JARAK AMAN 1 HINGGA 2 METER
              </text>

              {/* Radial Calibration Lines */}
              <line x1="400" y1="40" x2="400" y2="80" stroke="#FF5A36" strokeWidth="3" />
              <line x1="400" y1="440" x2="400" y2="480" stroke="#FF5A36" strokeWidth="3" />
              <line x1="180" y1="260" x2="220" y2="260" stroke="#FF5A36" strokeWidth="3" />
              <line x1="580" y1="260" x2="620" y2="260" stroke="#FF5A36" strokeWidth="3" />
            </svg>

            <div
              style={{
                fontSize: 22,
                color: "#E8ECEF",
                letterSpacing: 3,
                textAlign: "center",
                lineHeight: 1.6,
                maxWidth: 720,
              }}
            >
              Orang lain melihatmu dalam bentuk 3D alami seperti di cermin. Kamera depan cuma membohongimu dengan lensa lebarnya.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* SUBTITLES & EDITORIAL CAPTIONS (Synced with Charon VO)                 */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            justifyContent: "flex-end",
            alignItems: "center",
            paddingBottom: 280,
          }}
        >
          <div
            style={{
              maxWidth: 920,
              backgroundColor: "rgba(7, 11, 16, 0.9)",
              border: "1px solid rgba(142, 168, 195, 0.22)",
              backdropFilter: "blur(12px)",
              borderRadius: 20,
              padding: "24px 36px",
              boxShadow: "0 16px 48px rgba(0,0,0,0.6)",
              textAlign: "center",
            }}
          >
            <span
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 34,
                lineHeight: 1.45,
                color: "#FFFFFF",
              }}
            >
              {activeCue.parts.map((p, i) =>
                p.accent ? (
                  <span
                    key={i}
                    style={{
                      color: "#FF5A36",
                      fontWeight: 700,
                      fontFamily: "'Inter', sans-serif",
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
      {/* OFFICIAL AOERTECH MINIMAL LOCKUP (Act 7: 3140 - 3370)                  */}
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
          <AOERTECHMinimalLockup
            frame={frame - 3140}
            tagline="HOW THINGS TRULY WORK."
            scale={1.12}
          />
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* AUDIO PIPELINE (Charon VO + Ambient Tech BGM + Dynamic SFX)            */}
      {/* ===================================================================== */}
      <Sequence from={AOERTECH_002_CONFIG.audio.vo01.from} durationInFrames={AOERTECH_002_CONFIG.audio.vo01.duration}>
        <Audio src={staticFile("assets/aoertech002/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_002_CONFIG.audio.vo02.from} durationInFrames={AOERTECH_002_CONFIG.audio.vo02.duration}>
        <Audio src={staticFile("assets/aoertech002/audio/vo-02-doubt.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_002_CONFIG.audio.vo03.from} durationInFrames={AOERTECH_002_CONFIG.audio.vo03.duration}>
        <Audio src={staticFile("assets/aoertech002/audio/vo-03-lens.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_002_CONFIG.audio.vo04.from} durationInFrames={AOERTECH_002_CONFIG.audio.vo04.duration}>
        <Audio src={staticFile("assets/aoertech002/audio/vo-04-mirror.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_002_CONFIG.audio.vo05.from} durationInFrames={AOERTECH_002_CONFIG.audio.vo05.duration}>
        <Audio src={staticFile("assets/aoertech002/audio/vo-05-mere-exposure.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_002_CONFIG.audio.vo06.from} durationInFrames={AOERTECH_002_CONFIG.audio.vo06.duration}>
        <Audio src={staticFile("assets/aoertech002/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      {/* Modern Ambient Electronic BGM */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse005/audio/bgm-distant-sun.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 50], [0, 0.16], clamp);
            const fadeOut = interpolate(f, [3290, 3370], [0.16, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* SFX: Clicks, Flashes & Digital Chimes */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={448} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={852} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.32} />
      </Sequence>

      <Sequence from={1622} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={2091} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
