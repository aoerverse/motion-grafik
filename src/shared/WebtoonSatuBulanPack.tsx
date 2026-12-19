import React from "react";

const INK = "#1C1E26";

// ============================================================================
// 1. MINIMARKET AISLE + GLOWING COOLER & CEILING SPEAKER (SCENE 2)
// ============================================================================

export const BgMinimarketAisle: React.FC<{
  frame: number;
  musicPlaying?: boolean;
}> = ({ frame, musicPlaying = false }) => {
  const noteBobA = (frame * 1.3) % 85;
  const noteBobB = ((frame + 40) * 1.3) % 85;

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="mmWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6ECF5" />
          <stop offset="100%" stopColor="#CFD8E8" />
        </linearGradient>
        <linearGradient id="mmCoolerGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E3F4FF" />
          <stop offset="100%" stopColor="#B8DDF7" />
        </linearGradient>
      </defs>

      {/* Clean bright-cool minimarket interior */}
      <rect width="1080" height="1920" fill="url(#mmWall)" />

      {/* Ceiling & Fluorescent Light Strips */}
      <rect x="0" y="0" width="1080" height="125" fill="#DCE3EE" />
      <rect x="110" y="55" width="340" height="22" rx="6" fill="#FFFFFF" stroke="#B6C2D4" strokeWidth="3" />
      <rect x="630" y="55" width="340" height="22" rx="6" fill="#FFFFFF" stroke="#B6C2D4" strokeWidth="3" />

      {/* Ceiling Speaker in Center-Top + Animated Music Notes */}
      <g transform="translate(540, 108)">
        <rect x="-46" y="-18" width="92" height="36" rx="8" fill="#2A3244" stroke={INK} strokeWidth="3" />
        <circle cx="-18" cy="0" r="9" fill="#4B5875" />
        <circle cx="18" cy="0" r="9" fill="#4B5875" />
        {musicPlaying && (
          <g>
            {/* Sound wave rings */}
            <path
              d="M -64 16 Q -78 32 -64 48"
              fill="none"
              stroke="#4B83D8"
              strokeWidth="4"
              strokeLinecap="round"
              opacity={0.45 + 0.45 * Math.sin(frame * 0.25)}
            />
            <path
              d="M 64 16 Q 78 32 64 48"
              fill="none"
              stroke="#4B83D8"
              strokeWidth="4"
              strokeLinecap="round"
              opacity={0.45 + 0.45 * Math.cos(frame * 0.25)}
            />
            {/* Floating ♪ ♫ notes */}
            <text
              x={-88 - noteBobA * 0.35}
              y={52 + noteBobA * 0.65}
              fontSize="36"
              fontWeight="800"
              fill="#3568B8"
              opacity={Math.max(0, 1 - noteBobA / 85)}
            >
              ♪
            </text>
            <text
              x={68 + noteBobB * 0.35}
              y={52 + noteBobB * 0.65}
              fontSize="36"
              fontWeight="800"
              fill="#D6687A"
              opacity={Math.max(0, 1 - noteBobB / 85)}
            >
              ♫
            </text>
          </g>
        )}
      </g>

      {/* Left Snack & Instant Noodle Shelf */}
      <g transform="translate(35, 760)">
        <rect x="0" y="0" width="350" height="635" rx="8" fill="#F5F7FA" stroke="#7A889E" strokeWidth="4" />
        {/* Shelf header strip (Red-Blue-Yellow minimarket accent) */}
        <rect x="0" y="0" width="350" height="24" rx="6" fill="#2E5CA8" />
        <rect x="0" y="24" width="350" height="8" fill="#E34B4B" />
        {[120, 265, 410, 550].map((sy, rIdx) => (
          <g key={rIdx}>
            <line x1="10" y1={sy} x2="340" y2={sy} stroke="#9AA8BD" strokeWidth="8" />
            {/* Colorful snack bags / noodle cups */}
            {[32, 96, 160, 224, 282].map((sx, cIdx) => {
              const colors = ["#E85D4A", "#F2B63D", "#4E9A6E", "#487AC7", "#E6833A"];
              const c = colors[(rIdx + cIdx) % colors.length];
              return (
                <rect
                  key={cIdx}
                  x={sx}
                  y={sy - 68}
                  width="42"
                  height="64"
                  rx="6"
                  fill={c}
                  stroke={INK}
                  strokeWidth="2.2"
                />
              );
            })}
          </g>
        ))}
      </g>

      {/* Right Glass Beverage & Ice Cream Cooler */}
      <g transform="translate(650, 740)">
        <rect x="0" y="0" width="390" height="655" rx="12" fill="#25344A" stroke={INK} strokeWidth="4" />
        <rect x="18" y="22" width="354" height="545" rx="8" fill="url(#mmCoolerGlass)" stroke="#628BB3" strokeWidth="3" />
        {/* Cooler Top Banner */}
        <rect x="65" y="-26" width="260" height="36" rx="8" fill="#1E4D8C" stroke={INK} strokeWidth="3" />
        <text x="195" y="-2" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800" fontFamily="sans-serif" letterSpacing="2">
          MINUMAN DINGIN
        </text>
        {/* Bottles inside cooler */}
        {[125, 245, 365, 485].map((sy, rIdx) => (
          <g key={rIdx}>
            <line x1="22" y1={sy} x2="368" y2={sy} stroke="#7BA4CC" strokeWidth="6" />
            {[46, 102, 158, 214, 270, 322].map((bx, cIdx) => {
              const bColors = ["#52B788", "#E63946", "#457B9D", "#F4A261", "#90BE6D", "#4EA8DE"];
              return (
                <g key={cIdx}>
                  <rect
                    x={bx}
                    y={sy - 54}
                    width="28"
                    height="50"
                    rx="7"
                    fill={bColors[(rIdx * 2 + cIdx) % bColors.length]}
                    stroke={INK}
                    strokeWidth="2"
                  />
                  <rect x={bx + 6} y={sy - 62} width="16" height="9" rx="2" fill="#FFFFFF" />
                </g>
              );
            })}
          </g>
        ))}
        {/* Vertical glass door divider & handles */}
        <line x1="195" y1="22" x2="195" y2="567" stroke="#537294" strokeWidth="8" />
        <rect x="174" y="255" width="10" height="90" rx="4" fill="#D5E3F2" stroke={INK} strokeWidth="2" />
        <rect x="206" y="255" width="10" height="90" rx="4" fill="#D5E3F2" stroke={INK} strokeWidth="2" />
      </g>

      {/* Minimarket Tiled Floor */}
      <rect x="0" y="1395" width="1080" height="525" fill="#E9EDF5" />
      <line x1="0" y1="1395" x2="1080" y2="1395" stroke="#B6C3D6" strokeWidth="5" />
      {[216, 432, 648, 864].map((fx) => (
        <line key={fx} x1={fx} y1="1395" x2={fx + (fx - 540) * 0.25} y2="1920" stroke="#CBD5E6" strokeWidth="3" />
      ))}
      {[1505, 1635, 1780].map((fy) => (
        <line key={fy} x1="0" y1={fy} x2="1080" y2={fy} stroke="#CBD5E6" strokeWidth="3" />
      ))}
    </svg>
  );
};

// ============================================================================
// 2. MINIMARKET KASIR COUNTER + MBAK KASIR (SCENE 3)
// ============================================================================

export const BgMinimarketKasir: React.FC<{
  frame: number;
  kasirMouth?: number;
}> = ({ frame, kasirMouth = 0 }) => {
  const blink = (frame + 24) % 118 >= 114;
  const km = Math.max(0, Math.min(1, kasirMouth));

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      {/* Warm-cool minimarket wall behind cashier */}
      <rect width="1080" height="1920" fill="#DEE6F2" />
      <rect x="0" y="0" width="1080" height="120" fill="#CFD9E8" />

      {/* Back Counter Wall Sign: KASIR / PROMO */}
      <rect x="65" y="790" width="480" height="390" rx="10" fill="#CBD5E6" stroke="#8C9BB2" strokeWidth="3.5" />
      <rect x="95" y="815" width="210" height="54" rx="8" fill="#2E5CA8" />
      <text x="200" y="850" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="800" fontFamily="sans-serif" letterSpacing="4">
        KASIR
      </text>
      {/* Back counter snack boxes */}
      {[110, 175, 240, 305, 370].map((bx, i) => (
        <rect
          key={i}
          x={bx}
          y="920"
          width="48"
          height="68"
          rx="5"
          fill={["#E85D4A", "#F2B63D", "#4E9A6E", "#487AC7", "#E6833A"][i]}
          stroke={INK}
          strokeWidth="2.2"
        />
      ))}

      {/* MBAK KASIR (Left behind counter, friendly blue/red minimarket polo) */}
      <g transform="translate(335, 1185) scale(1.26)">
        {/* Polo uniform torso */}
        <path d="M -44 -96 L 44 -96 L 50 48 L -50 48 Z" fill="#2B5AA6" stroke={INK} strokeWidth="3.4" />
        <path d="M -44 -96 L -12 -96 L 0 -64 L -40 -70 Z" fill="#E34B4B" stroke={INK} strokeWidth="2.4" />
        <path d="M 44 -96 L 12 -96 L 0 -64 L 40 -70 Z" fill="#E34B4B" stroke={INK} strokeWidth="2.4" />
        {/* Name tag */}
        <rect x="14" y="-58" width="22" height="10" rx="2" fill="#FFF7DF" />
        {/* Hair bun & Head */}
        <circle cx="0" cy="-196" r="18" fill="#2B2226" stroke={INK} strokeWidth="3" />
        <rect x="-11" y="-118" width="22" height="26" rx="7" fill="#F6D1B1" stroke={INK} strokeWidth="2.8" />
        <path
          d="M -34 -168 C -34 -200, 34 -200, 34 -168 L 32 -144 C 28 -124, 12 -112, 0 -110 C -12 -112, -28 -124, -32 -144 Z"
          fill="#F6D1B1"
          stroke={INK}
          strokeWidth="3.4"
        />
        {blink ? (
          <g>
            <path d="M -22 -152 Q -14 -155 -6 -152" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <path d="M 6 -152 Q 14 -155 22 -152" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx="-15" cy="-152" rx="8" ry="6" fill="#FFFFFF" />
            <circle cx="-13" cy="-152" r="4.5" fill="#2A2024" />
            <path d="M -24 -154 Q -15 -161 -6 -153" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="15" cy="-152" rx="8" ry="6" fill="#FFFFFF" />
            <circle cx="17" cy="-152" r="4.5" fill="#2A2024" />
            <path d="M 6 -153 Q 15 -161 24 -154" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
        {km > 0.08 ? (
          <ellipse cx="0" cy="-126" rx={5 + km * 3.5} ry={2.5 + km * 4.5} fill="#8C4848" stroke={INK} strokeWidth="2.2" />
        ) : (
          <path d="M -8 -126 Q 0 -121 8 -126" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        )}
        {/* Hair bangs */}
        <path
          d="M -38 -158 C -42 -204, 42 -204, 38 -158 L 28 -174 L 12 -164 L 0 -178 L -14 -164 L -28 -174 Z"
          fill="#2B2226"
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Cashier Counter Desk */}
      <rect x="45" y="1215" width="525" height="225" rx="8" fill="#F2F4F8" stroke={INK} strokeWidth="4" />
      <rect x="45" y="1215" width="525" height="24" rx="4" fill="#2E5CA8" />
      <rect x="45" y="1239" width="525" height="10" fill="#E34B4B" />
      {/* POS Monitor & QRIS Stand on Counter */}
      <rect x="135" y="1135" width="110" height="74" rx="6" fill="#232B3B" stroke={INK} strokeWidth="3" />
      <rect x="145" y="1144" width="90" height="50" rx="3" fill="#89B8F0" />
      <rect x="435" y="1165" width="46" height="50" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
      <rect x="444" y="1174" width="28" height="28" fill="#1E293B" />

      {/* Floor */}
      <rect x="0" y="1420" width="1080" height="500" fill="#E6EBF3" />
      <line x1="0" y1="1420" x2="1080" y2="1420" stroke="#B6C3D6" strokeWidth="4" />
    </svg>
  );
};

// ============================================================================
// 3. TERAS MINIMARKET MALAM (SCENE 4 — REALISASI SATU BULAN)
// ============================================================================

export const BgMinimarketTerasNight: React.FC<{ frame: number }> = ({ frame }) => {
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="mmNightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090F1E" />
          <stop offset="100%" stopColor="#1B2845" />
        </linearGradient>
      </defs>

      <rect width="1080" height="1920" fill="url(#mmNightSky)" />

      {/* Subtle stars */}
      {[
        [150, 175],
        [360, 130],
        [680, 195],
        [890, 150],
      ].map(([sx, sy], i) => (
        <circle
          key={i}
          cx={sx}
          cy={sy}
          r={2.1}
          fill="#EEF4FF"
          opacity={0.45 + 0.45 * Math.sin(frame * 0.04 + i)}
        />
      ))}

      {/* Minimarket Exterior Storefront */}
      <rect x="90" y="840" width="900" height="560" fill="#1F293D" stroke={INK} strokeWidth="4" />
      {/* Storefront glowing glass window */}
      <rect x="145" y="965" width="790" height="390" rx="8" fill="#FFF1CE" opacity="0.28" stroke="#53688E" strokeWidth="3.5" />
      {/* Bright Minimarket Fascia Header */}
      <rect x="90" y="840" width="900" height="54" fill="#2E5CA8" />
      <rect x="90" y="894" width="900" height="16" fill="#E34B4B" />
      <rect x="90" y="910" width="900" height="10" fill="#F4B43A" />

      {/* Outdoor Bench on Porch */}
      <rect x="270" y="1330" width="540" height="28" rx="8" fill="#4E3A32" stroke={INK} strokeWidth="3.5" />
      <rect x="305" y="1358" width="22" height="55" fill="#2B2220" />
      <rect x="753" y="1358" width="22" height="55" fill="#2B2220" />

      {/* Sidewalk & Night Road */}
      <rect x="0" y="1400" width="1080" height="520" fill="#171E2E" />
      <line x1="0" y1="1400" x2="1080" y2="1400" stroke="#36445E" strokeWidth="5" />
    </svg>
  );
};
