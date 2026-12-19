import React from "react";

const INK = "#1A1C24";

// ============================================================================
// 1. OUTDOOR CAFE PATIO NIGHT (SCENE 1 & SCENE 3 — AWKWARD GOODBYE)
// ============================================================================

export const BgCafePatioNight: React.FC<{
  frame: number;
  variant?: "sunset" | "night";
}> = ({ frame, variant = "night" }) => {
  const isSunset = variant === "sunset";

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id={`cpSky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isSunset ? "#2E2142" : "#0A1020"} />
          <stop offset="55%" stopColor={isSunset ? "#683C5E" : "#152038"} />
          <stop offset="100%" stopColor={isSunset ? "#C47164" : "#1F2E4D"} />
        </linearGradient>
      </defs>

      <rect width="1080" height="1920" fill={`url(#cpSky-${variant})`} />

      {/* Subtle stars */}
      {[
        [140, 165],
        [340, 215],
        [610, 145],
        [870, 195],
      ].map(([sx, sy], i) => (
        <circle
          key={i}
          cx={sx}
          cy={sy}
          r={2}
          fill="#EEF4FF"
          opacity={0.45 + 0.45 * Math.sin(frame * 0.04 + i)}
        />
      ))}

      {/* Cozy Brick & Glass Cafe Facade Behind Patio */}
      <rect x="75" y="790" width="930" height="610" rx="10" fill="#1C2333" stroke={INK} strokeWidth="4" />
      {/* Warm cafe glass windows */}
      <rect x="130" y="920" width="380" height="390" rx="8" fill="#FFE6B3" opacity={isSunset ? "0.34" : "0.24"} stroke="#4E5F7D" strokeWidth="3.5" />
      <rect x="570" y="920" width="380" height="390" rx="8" fill="#FFE6B3" opacity={isSunset ? "0.34" : "0.24"} stroke="#4E5F7D" strokeWidth="3.5" />

      {/* Cafe Awning */}
      <path d="M 55 835 L 95 755 L 985 755 L 1025 835 Z" fill={isSunset ? "#6E3B46" : "#2D3C59"} stroke={INK} strokeWidth="4" />
      {/* Hanging Patio Bulbs */}
      {[175, 355, 540, 725, 905].map((bx, idx) => (
        <g key={idx}>
          <circle cx={bx} cy="856" r="24" fill="#FFD57E" opacity={0.22 + 0.08 * Math.sin(frame * 0.06 + idx)} />
          <circle cx={bx} cy="856" r="7" fill="#FFF0C4" />
        </g>
      ))}

      {/* Wooden Patio Fence & Pavement */}
      <rect x="0" y="1395" width="1080" height="525" fill="#181F2E" />
      <line x1="0" y1="1395" x2="1080" y2="1395" stroke="#394866" strokeWidth="5" />
    </svg>
  );
};

// ============================================================================
// 2. CIRCLE TABLE FOREGROUND (SCENE 2 — 4 ICED COFFEES & AWKWARD GAP)
// ============================================================================

export const CircleTableForeground: React.FC<{ frame: number }> = ({ frame }) => {
  const strawWiggle = Math.sin(frame * 0.14) * 3;
  return (
    <svg
      viewBox="0 0 1080 1920"
      width="1080"
      height="1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {/* Long wooden cafe table across bottom */}
      <rect x="45" y="1425" width="990" height="495" rx="10" fill="#4A362C" stroke={INK} strokeWidth="4" />
      <rect x="45" y="1425" width="990" height="32" rx="6" fill="#63483A" stroke={INK} strokeWidth="3.5" />

      {/* 4 Iced Drinks on Table: Bagas (left), Raka (center-left), Nara (center-right), Sinta (right) */}
      {[
        { x: 185, c: "#8F5E3C" },
        { x: 405, c: "#7B4F32" },
        { x: 645, c: "#6FA87C" },
        { x: 875, c: "#C77D52" },
      ].map((d, i) => (
        <g key={i} transform={`translate(${d.x}, 1365)`}>
          <path d="M -22 0 L 22 0 L 16 60 L -16 60 Z" fill="#E3EDF7" opacity="0.86" stroke={INK} strokeWidth="2.8" />
          <path d="M -18 18 L 18 18 L 14 57 L -14 57 Z" fill={d.c} opacity="0.88" />
          {/* Straw — Raka's straw wiggles nervously! */}
          <line
            x1={i === 1 ? strawWiggle : 2}
            y1="-26"
            x2="0"
            y2="38"
            stroke="#2D3748"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
};
