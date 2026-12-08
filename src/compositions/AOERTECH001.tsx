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
 * AOERTECH EP001 — "Lu Sadar Gak, Apa yang Terjadi di Dalam PC Gaming Pas Lu Klik Tombol Tembak di Game?"
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 3220 frames (~107.33s @ 30 FPS)
 *
 * Master Creative Standard:
 * - Style: Modern Minimalist Technical Blueprint / Swiss Design
 * - Palette: Deep Navy-Charcoal (#090D14), Blueprint Grid, Metallic Slate (#8EA8C3), Warm Cyber Orange (#FF5A36)
 * - Typography: Editorial Serif (narration) + Bold Technical Grotesque (keywords) + Monospace (metrics)
 * - Outro: Official <AOERTECHMinimalLockup>
 */

export const AOERTECH_001_CONFIG = {
  id: "AOERTECH-001",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3220,
  audio: {
    vo01: { from: 20, duration: 300 }, // 20 - 320 (Hook)
    vo02: { from: 355, duration: 382 }, // 355 - 737 (7ms Microsecond Scale)
    vo03: { from: 772, duration: 512 }, // 772 - 1284 (CPU: The Architect)
    vo04: { from: 1319, duration: 616 }, // 1319 - 1935 (GPU: The Army of Painters)
    vo05: { from: 1970, duration: 437 }, // 1970 - 2407 (Monitor 144Hz & DisplayPort)
    vo06: { from: 2442, duration: 519 }, // 2442 - 2961 (Transistors & Closing)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  chipLabel: string;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 320)
  {
    start: 20,
    end: 180,
    chipLabel: "TAHAP 01 // INPUT TRIGGER",
    parts: [
      { text: "Pernah nggak, pas lagi main game kompetitif yang tegang, jarimu refleks menekan " },
      { text: "klik kiri di mouse", accent: true },
      { text: " untuk menembak musuh..." },
    ],
  },
  {
    start: 185,
    end: 320,
    chipLabel: "TAHAP 01 // INPUT TRIGGER",
    parts: [
      { text: "...dan dalam sekejap mata, " },
      { text: "pelurumu langsung keluar di layar", accent: true },
      { text: "?" },
    ],
  },

  // Act 2: Scale (355 - 737)
  {
    start: 355,
    end: 520,
    chipLabel: "TAHAP 02 // SKALA MILIDETIK",
    parts: [
      { text: "Di matamu, proses itu terasa instan. Tapi di dalam casing PC gaming-mu, " },
      { text: "sebuah perjalanan listrik yang luar biasa", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 525,
    end: 737,
    chipLabel: "TAHAP 02 // SKALA MILIDETIK",
    parts: [
      { text: "...baru saja terjadi hanya dalam waktu " },
      { text: "kurang dari 7 milidetik", accent: true },
      { text: " (0,007 detik)." },
    ],
  },

  // Act 3: CPU (772 - 1284)
  {
    start: 772,
    end: 1010,
    chipLabel: "TAHAP 03 // ARSITEKTUR CPU",
    parts: [
      { text: "Tepat saat tombol mouse tertekan, saklar mikro mengirim sinyal lewat kabel USB " },
      { text: "1.000 kali per detik", accent: true },
      { text: " ke prosesor." },
    ],
  },
  {
    start: 1015,
    end: 1284,
    chipLabel: "TAHAP 03 // ARSITEKTUR CPU",
    parts: [
      { text: "Di sinilah CPU bertindak sebagai " },
      { text: "arsitek jenius", accent: true },
      { text: ": menghitung koordinat peluru, hitscan tabrakan, dan memperbarui seluruh hukum fisika di dunia game." },
    ],
  },

  // Act 4: GPU (1319 - 1935)
  {
    start: 1319,
    end: 1590,
    chipLabel: "TAHAP 04 // PIPELINE GPU",
    parts: [
      { text: "Tapi CPU tidak bisa menggambar. Ia mengirim jutaan instruksi rangka kawat ke " },
      { text: "kartu grafis atau GPU", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1595,
    end: 1935,
    chipLabel: "TAHAP 04 // PIPELINE GPU",
    parts: [
      { text: "Di dalam GPU, ada ribuan inti prosesor yang bekerja serentak seperti " },
      { text: "pasukan pelukis", accent: true },
      { text: ": merajut tekstur logam senjata, memantulkan bayangan cahaya, dan mewarnai lebih dari " },
      { text: "2 juta piksel sekaligus", accent: true },
      { text: "." },
    ],
  },

  // Act 5: Monitor (1970 - 2407)
  {
    start: 1970,
    end: 2180,
    chipLabel: "TAHAP 05 // DISPLAY 144Hz",
    parts: [
      { text: "Semua gambar yang sudah selesai dirender langsung dikirim melalui " },
      { text: "kabel DisplayPort", accent: true },
      { text: " ke monitormu." },
    ],
  },
  {
    start: 2185,
    end: 2407,
    chipLabel: "TAHAP 05 // DISPLAY 144Hz",
    parts: [
      { text: "Di layar 144 Hertz, gambar itu disegarkan setiap " },
      { text: "6,9 milidetik", accent: true },
      { text: ", menyatu sempurna dengan refleks matamu tanpa patah-patah." },
    ],
  },

  // Act 6: Closing (2442 - 2961)
  {
    start: 2442,
    end: 2700,
    chipLabel: "TAHAP 06 // SILIKON 3NM",
    parts: [
      { text: "Jadi lain kali kamu berhasil mengalahkan musuh dalam game, ingatlah: ada " },
      { text: "miliaran transistor", accent: true },
      { text: " di dalam PC-mu..." },
    ],
  },
  {
    start: 2705,
    end: 2961,
    chipLabel: "TAHAP 06 // SILIKON 3NM",
    parts: [
      { text: "...yang baru saja berlari secepat kilat untuk mewujudkan satu klik jarimu. " },
      { text: "Ini adalah AOERTECH", accent: true },
      { text: ". Sampai jumpa di cetak biru berikutnya." },
    ],
  },
];

export const AOERTECH001: React.FC<{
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

  // Act Opacity Crossfades
  const act1Opacity = interpolate(frame, [0, 20, 310, 345], [0, 1, 1, 0], clamp);
  const act2Opacity = interpolate(frame, [335, 365, 730, 765], [0, 1, 1, 0], clamp);
  const act3Opacity = interpolate(frame, [755, 785, 1275, 1310], [0, 1, 1, 0], clamp);
  const act4Opacity = interpolate(frame, [1300, 1335, 1925, 1960], [0, 1, 1, 0], clamp);
  const act5Opacity = interpolate(frame, [1950, 1985, 2400, 2435], [0, 1, 1, 0], clamp);
  const act6Opacity = interpolate(frame, [2425, 2455, 2960, 2990], [0, 1, 1, 0], clamp);
  const outroOpacity = interpolate(frame, [2980, 3010, 3180, 3220], [0, 1, 1, 0], clamp);

  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);

  // Microsecond Clock Simulation (ticking from 0.00ms to 6.94ms during Act 2)
  const msTimer = interpolate(frame, [355, 700], [0.12, 6.94], clamp);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TECH_PALETTE.bgDark,
        color: TECH_PALETTE.white,
        fontFamily: "'Inter', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* ===================================================================== */}
      {/* 1. BACKGROUND TECHNICAL BLUEPRINT GRID                                */}
      {/* ===================================================================== */}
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
          <pattern id="tech-grid-pattern" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(142, 168, 195, 0.06)" strokeWidth="1" />
            <circle cx="80" cy="80" r="1.5" fill="rgba(142, 168, 195, 0.2)" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#tech-grid-pattern)" />

        {/* Outer Viewport Calibration Marks */}
        <line x1="60" y1="120" x2="60" y2="1800" stroke="rgba(142, 168, 195, 0.15)" strokeWidth="1" />
        <line x1="1020" y1="120" x2="1020" y2="1800" stroke="rgba(142, 168, 195, 0.15)" strokeWidth="1" />
        <line x1="60" y1="120" x2="1020" y2="120" stroke="rgba(142, 168, 195, 0.15)" strokeWidth="1" />
        <line x1="60" y1="1800" x2="1020" y2="1800" stroke="rgba(142, 168, 195, 0.15)" strokeWidth="1" />

        {/* Center Crosshairs */}
        <line x1="540" y1="940" x2="540" y2="980" stroke="#FF5A36" strokeWidth="1.5" strokeOpacity="0.4" />
        <line x1="520" y1="960" x2="560" y2="960" stroke="#FF5A36" strokeWidth="1.5" strokeOpacity="0.4" />
      </svg>

      {/* Top Header Technical Metadata Bar */}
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
          <span>{activeCue ? activeCue.chipLabel : "AOERTECH CETAK BIRU // SYS.01"}</span>
        </div>
        <div>[ PC GAMING ARCHITECTURE ]</div>
      </div>

      {/* ===================================================================== */}
      {/* 2. VISUAL ACTS (CONTINUOUS TECHNICAL BLUEPRINT WORLD)                 */}
      {/* ===================================================================== */}

      {/* ACT 1: GAMING MOUSE & CLICK IMPULSE (20 - 345) */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity, pointerEvents: "none" }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* Top Game Crosshair Reticle */}
            <g transform="translate(540, 520)">
              <circle cx="0" cy="0" r="140" stroke="#8EA8C3" strokeWidth="1" strokeDasharray="6 8" strokeOpacity="0.4" />
              <circle cx="0" cy="0" r="80" stroke="#FF5A36" strokeWidth="2" strokeOpacity="0.8" />
              <line x1="-160" y1="0" x2="-20" y2="0" stroke="#FF5A36" strokeWidth="2" />
              <line x1="20" y1="0" x2="160" y2="0" stroke="#FF5A36" strokeWidth="2" />
              <line x1="0" y1="-160" x2="0" y2="-20" stroke="#FF5A36" strokeWidth="2" />
              <line x1="0" y1="20" x2="0" y2="160" stroke="#FF5A36" strokeWidth="2" />
              <text x="0" y="-100" textAnchor="middle" fill="#8EA8C3" fontSize="13" letterSpacing="4" fontFamily="monospace">
                TARGET LOCKED // ENEMY VECTOR
              </text>
            </g>

            {/* Bottom: Precision Ergonomic Gaming Mouse */}
            <g transform="translate(540, 1150)">
              {/* Outer Mouse Shell */}
              <path
                d="M -130 160 C -150 60, -120 -120, -70 -200 C -30 -260, 30 -260, 70 -200 C 120 -120, 150 60, 130 160 C 110 240, -110 240, -130 160 Z"
                fill="#101721"
                stroke="#2B3A4A"
                strokeWidth="4"
              />
              {/* Center Division Line */}
              <line x1="0" y1="-260" x2="0" y2="20" stroke="#1D2A3A" strokeWidth="3" />

              {/* Left Click Button (Active Highlight) */}
              <path
                d="M -60 -245 C -25 -255, -5 -255, -5 -40 L -120 -40 C -125 -130, -90 -205, -60 -245 Z"
                fill={frame % 40 < 20 ? "rgba(255, 90, 54, 0.28)" : "rgba(255, 90, 54, 0.12)"}
                stroke="#FF5A36"
                strokeWidth="2.5"
              />
              {/* Scroll Wheel */}
              <rect x="-14" y="-170" width="28" height="70" rx="14" fill="#090D14" stroke="#8EA8C3" strokeWidth="2" />

              {/* Click Pulse Ripple */}
              <circle
                cx="-45"
                cy="-130"
                r={(frame * 3) % 80}
                stroke="#FF5A36"
                strokeWidth="2"
                strokeOpacity={interpolate((frame * 3) % 80, [0, 80], [1, 0])}
                fill="none"
              />

              {/* Data Signal Travelling along Cable */}
              <path d="M 0 -260 L 0 -480" stroke="#FF5A36" strokeWidth="4" strokeDasharray="12 8" />
              <text x="0" y="270" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="700" letterSpacing="4">
                LEFT CLICK TRIGGER // 1000Hz POLLING
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ACT 2: THE 7-MILLISECOND TIMELINE (335 - 765) */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 420,
              left: 100,
              right: 100,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Big Microsecond Counter */}
            <div style={{ fontSize: 18, color: "#8EA8C3", letterSpacing: "0.25em", fontFamily: "monospace" }}>
              TOTAL LATENCY BUDGET
            </div>
            <div
              style={{
                fontSize: 108,
                fontWeight: 800,
                color: "#FF5A36",
                fontFamily: "'JetBrains Mono', monospace",
                margin: "10px 0",
              }}
            >
              {msTimer.toFixed(2)} ms
            </div>
            <div style={{ fontSize: 20, color: "#FFFFFF", letterSpacing: "0.15em", fontWeight: 600 }}>
              0,0069 DETIK MENUJU MONITOR
            </div>

            {/* Timeline Breakdown Track */}
            <svg width="880" height="420" viewBox="0 0 880 420" style={{ marginTop: 50 }}>
              {/* Main Timeline Rail */}
              <line x1="40" y1="180" x2="840" y2="180" stroke="#2B3A4A" strokeWidth="6" strokeLinecap="round" />
              {/* Progress Bar filling up */}
              <line
                x1="40"
                y1="180"
                x2={interpolate(frame, [355, 700], [40, 840], clamp)}
                y2="180"
                stroke="#FF5A36"
                strokeWidth="6"
                strokeLinecap="round"
              />

              {/* 4 Stage Nodes */}
              {[
                { x: 120, label: "0.8ms", name: "USB Sinyal" },
                { x: 340, label: "2.1ms", name: "CPU Fisika" },
                { x: 580, label: "5.4ms", name: "GPU Render" },
                { x: 800, label: "6.9ms", name: "144Hz Layar" },
              ].map((node, idx) => (
                <g key={idx} transform={`translate(${node.x}, 180)`}>
                  <circle cx="0" cy="0" r="16" fill="#090D14" stroke="#FF5A36" strokeWidth="3" />
                  <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
                  <text x="0" y="-35" textAnchor="middle" fill="#FF5A36" fontSize="18" fontWeight="700" fontFamily="monospace">
                    {node.label}
                  </text>
                  <text x="0" y="45" textAnchor="middle" fill="#E8ECEF" fontSize="16" fontWeight="600">
                    {node.name}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT 3: CPU — THE ARCHITECT (755 - 1310) */}
      {act3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 360,
              left: 80,
              right: 80,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* CPU Die & Motherboard Socket Visual */}
            <svg width="840" height="840" viewBox="0 0 800 800">
              {/* CPU Heatspreader / Die Frame */}
              <rect x="150" y="150" width="500" height="500" rx="36" fill="#111822" stroke="#37475A" strokeWidth="6" />
              <rect x="220" y="220" width="360" height="360" rx="20" fill="#0B0F15" stroke="#FF5A36" strokeWidth="2.5" />

              {/* CPU Gold Contact Pins around edges */}
              {Array.from({ length: 28 }).map((_, i) => (
                <g key={i}>
                  <rect x={180 + i * 16} y="130" width="8" height="15" fill="#F0AE64" rx="2" />
                  <rect x={180 + i * 16} y="655" width="8" height="15" fill="#F0AE64" rx="2" />
                  <rect x="130" y={180 + i * 16} width="15" height="8" fill="#F0AE64" rx="2" />
                  <rect x="655" y={180 + i * 16} width="15" height="8" fill="#F0AE64" rx="2" />
                </g>
              ))}

              {/* Microprocessor Core Grids */}
              {[0, 1, 2, 3].map((core) => {
                const cx = 260 + (core % 2) * 150;
                const cy = 260 + Math.floor(core / 2) * 150;
                return (
                  <g key={core}>
                    <rect x={cx} y={cy} width="130" height="130" rx="10" fill="#16202C" stroke="#8EA8C3" strokeWidth="1.5" />
                    <text x={cx + 65} y={cy + 75} textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
                      CORE {core + 1}
                    </text>
                    <text x={cx + 65} y={cy + 100} textAnchor="middle" fill="#FF5A36" fontSize="13" fontFamily="monospace">
                      5.2 GHz
                    </text>
                  </g>
                );
              })}

              {/* Data Flow Vectors */}
              <path
                d="M 400 580 L 400 740"
                stroke="#FF5A36"
                strokeWidth="4"
                strokeDasharray="8 6"
              />
            </svg>

            {/* Role Definition Banner */}
            <div
              style={{
                backgroundColor: "rgba(16, 23, 33, 0.9)",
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
                CPU: SANG ARSITEK LOGIKA
              </div>
              <div style={{ fontSize: 16, color: "#8EA8C3", marginTop: 8, letterSpacing: 2 }}>
                Hitscan Peluru • Fisika Partikel • Pembaruan Koordinat 3D
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT 4: GPU — THE ARMY OF 5000 PAINTERS (1300 - 1960) */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 350,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* GPU Silicon Die & Mesh Rasterization */}
            <svg width="860" height="760" viewBox="0 0 860 760">
              {/* Massive Graphics Card Shroud */}
              <rect x="60" y="80" width="740" height="520" rx="30" fill="#0E141D" stroke="#2B3A4A" strokeWidth="5" />

              {/* Dual Fans */}
              <g transform="translate(250, 340)">
                <circle cx="0" cy="0" r="140" fill="#080C12" stroke="#8EA8C3" strokeWidth="2" strokeDasharray="6 8" />
                <circle cx="0" cy="0" r="40" fill="#1C2836" stroke="#FF5A36" strokeWidth="2" />
                <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">FAN 1</text>
              </g>
              <g transform="translate(610, 340)">
                <circle cx="0" cy="0" r="140" fill="#080C12" stroke="#8EA8C3" strokeWidth="2" strokeDasharray="6 8" />
                <circle cx="0" cy="0" r="40" fill="#1C2836" stroke="#FF5A36" strokeWidth="2" />
                <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">FAN 2</text>
              </g>

              {/* Massive GPU Core Die in center */}
              <rect x="360" y="240" width="140" height="200" rx="14" fill="#111B28" stroke="#FF5A36" strokeWidth="3" />
              <text x="430" y="325" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">GPU</text>
              <text x="430" y="355" textAnchor="middle" fill="#FF5A36" fontSize="13" fontFamily="monospace">16.384 CORES</text>

              {/* Wireframe Triangle Mesh representing Rasterization */}
              <g transform="translate(430, 150) scale(0.85)">
                <polygon points="0,-60 -80,50 80,50" fill="none" stroke="#FF5A36" strokeWidth="2" strokeDasharray="4 4" />
                <polygon points="0,-60 0,50 80,50" fill="rgba(255, 90, 54, 0.15)" stroke="#FF5A36" strokeWidth="1.5" />
                <polygon points="-80,50 0,50 0,110" fill="none" stroke="#8EA8C3" strokeWidth="1.5" />
              </g>
            </svg>

            {/* Role Definition Banner */}
            <div
              style={{
                backgroundColor: "rgba(16, 23, 33, 0.9)",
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
                GPU: PASUKAN RIBUAN PELUKIS
              </div>
              <div style={{ fontSize: 16, color: "#8EA8C3", marginTop: 8, letterSpacing: 2 }}>
                Rasterisasi Poligon 3D • Ray Tracing Cahaya • 2.073.600 Piksel Sekaligus
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT 5: MONITOR 144Hz & DISPLAYPORT (1950 - 2435) */}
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
            {/* Monitor Vector Displaying 144Hz vs 60Hz */}
            <svg width="860" height="740" viewBox="0 0 860 740">
              {/* Monitor Bezel */}
              <rect x="80" y="80" width="700" height="460" rx="20" fill="#0C1118" stroke="#37475A" strokeWidth="6" />
              {/* Screen Area */}
              <rect x="100" y="100" width="660" height="420" rx="8" fill="#070A0F" />

              {/* Monitor Stand */}
              <path d="M 380 540 L 480 540 L 490 650 L 370 650 Z" fill="#1B2430" />
              <rect x="300" y="650" width="260" height="18" rx="8" fill="#2E3C4E" />

              {/* 144Hz Smoothness Indicator */}
              <g transform="translate(430, 260)">
                <circle cx="0" cy="0" r="100" fill="rgba(255, 90, 54, 0.08)" stroke="#FF5A36" strokeWidth="2" strokeDasharray="4 6" />
                <text x="0" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="64" fontWeight="800" letterSpacing="4">
                  144 Hz
                </text>
                <text x="0" y="50" textAnchor="middle" fill="#FF5A36" fontSize="16" letterSpacing="3" fontFamily="monospace">
                  6,9 MILIDETIK / FRAME
                </text>
              </g>

              {/* DisplayPort Stream Banner inside screen */}
              <rect x="130" y="440" width="600" height="50" rx="8" fill="#111B28" stroke="#8EA8C3" strokeWidth="1" />
              <text x="430" y="472" textAnchor="middle" fill="#8EA8C3" fontSize="14" letterSpacing="4" fontFamily="monospace">
                BANDWIDTH DISPLAYPORT: 32.4 Gbps LOSSLESS
              </text>
            </svg>

            {/* Summary Tag */}
            <div
              style={{
                backgroundColor: "rgba(16, 23, 33, 0.9)",
                border: "1px solid #FF5A36",
                borderRadius: 16,
                padding: "20px 36px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: 20,
              }}
            >
              <div style={{ fontSize: 24, fontWeight: 800, color: "#FFFFFF", letterSpacing: 4 }}>
                MONITOR: REFLEKS TANPA JEDA
              </div>
              <div style={{ fontSize: 16, color: "#8EA8C3", marginTop: 8, letterSpacing: 2 }}>
                Gambar Disegarkan Setiap 6,9ms • Sinkron dengan Saraf Mata
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT 6: TRANSISTORS AT 3NM & CLOSING (2425 - 2990) */}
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
            {/* Silicon Transistor Architecture Visual */}
            <svg width="800" height="600" viewBox="0 0 800 600">
              <circle cx="400" cy="280" r="220" fill="none" stroke="#2B3A4A" strokeWidth="2" strokeDasharray="6 8" />
              <circle cx="400" cy="280" r="160" fill="rgba(255, 90, 54, 0.06)" stroke="#FF5A36" strokeWidth="2" />
              
              <text x="400" y="240" textAnchor="middle" fill="#8EA8C3" fontSize="20" letterSpacing="6" fontFamily="monospace">
                SKALA ATOM SILIKON
              </text>
              <text x="400" y="300" textAnchor="middle" fill="#FFFFFF" fontSize="56" fontWeight="800">
                3 NANOMETER
              </text>
              <text x="400" y="340" textAnchor="middle" fill="#FF5A36" fontSize="18" fontWeight="700" letterSpacing="4">
                15 MILIAR TRANSISTOR
              </text>

              {/* Radiating Light Beams */}
              <line x1="400" y1="50" x2="400" y2="100" stroke="#FF5A36" strokeWidth="3" />
              <line x1="400" y1="460" x2="400" y2="510" stroke="#FF5A36" strokeWidth="3" />
              <line x1="170" y1="280" x2="220" y2="280" stroke="#FF5A36" strokeWidth="3" />
              <line x1="580" y1="280" x2="630" y2="280" stroke="#FF5A36" strokeWidth="3" />
            </svg>

            <div
              style={{
                fontSize: 22,
                color: "#E8ECEF",
                letterSpacing: 3,
                textAlign: "center",
                lineHeight: 1.6,
                maxWidth: 700,
              }}
            >
              Miliaran saklar atomik berlari secepat kilat hanya untuk mewujudkan satu klik refleks jarimu.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* 3. SUBTITLES & EDITORIAL CAPTIONS (Synced with Charon VO)             */}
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
              backgroundColor: "rgba(9, 13, 20, 0.88)",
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
      {/* 4. OFFICIAL AOERTECH MINIMAL LOCKUP (Act 7: 2980 - 3220)               */}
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
            frame={frame - 2980}
            tagline="HOW THINGS TRULY WORK."
            scale={1.12}
          />
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* 5. AUDIO PIPELINE (Charon VO + Ambient Tech BGM + Dynamic SFX)        */}
      {/* ===================================================================== */}
      <Sequence from={AOERTECH_001_CONFIG.audio.vo01.from} durationInFrames={AOERTECH_001_CONFIG.audio.vo01.duration}>
        <Audio src={staticFile("assets/aoertech001/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_001_CONFIG.audio.vo02.from} durationInFrames={AOERTECH_001_CONFIG.audio.vo02.duration}>
        <Audio src={staticFile("assets/aoertech001/audio/vo-02-scale.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_001_CONFIG.audio.vo03.from} durationInFrames={AOERTECH_001_CONFIG.audio.vo03.duration}>
        <Audio src={staticFile("assets/aoertech001/audio/vo-03-cpu.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_001_CONFIG.audio.vo04.from} durationInFrames={AOERTECH_001_CONFIG.audio.vo04.duration}>
        <Audio src={staticFile("assets/aoertech001/audio/vo-04-gpu.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_001_CONFIG.audio.vo05.from} durationInFrames={AOERTECH_001_CONFIG.audio.vo05.duration}>
        <Audio src={staticFile("assets/aoertech001/audio/vo-05-monitor.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERTECH_001_CONFIG.audio.vo06.from} durationInFrames={AOERTECH_001_CONFIG.audio.vo06.duration}>
        <Audio src={staticFile("assets/aoertech001/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      {/* Modern Ambient Electronic BGM */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse005/audio/bgm-distant-sun.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 45], [0, 0.16], clamp);
            const fadeOut = interpolate(f, [3140, 3220], [0.16, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* SFX: Pluck & Data Bus whooshes */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={355} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={772} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.32} />
      </Sequence>

      <Sequence from={1319} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={1970} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
