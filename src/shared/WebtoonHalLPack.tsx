import React from "react";

const INK = "#1A1C24";

// ============================================================================
// 1. BIRTHDAY PARTY INSIDE CAFE WINDOW VS RAKA OUTSIDE IN THE DARK (SCENE 3)
// ============================================================================

export const BgBirthdayCafeWindow: React.FC<{ frame: number }> = ({ frame }) => {
  const flicker = 0.8 + 0.2 * Math.sin(frame * 0.28);

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="outsideNightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080D1A" />
          <stop offset="100%" stopColor="#141F36" />
        </linearGradient>
        <linearGradient id="warmCafeInterior" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A3228" />
          <stop offset="100%" stopColor="#2B1D19" />
        </linearGradient>
      </defs>

      {/* Dark cool night street outside */}
      <rect width="1080" height="1920" fill="url(#outsideNightSky)" />

      {/* Cafe Building Exterior Wall */}
      <rect x="35" y="760" width="1010" height="650" rx="10" fill="#1C2434" stroke={INK} strokeWidth="4" />

      {/* Large Glass Cafe Window (Right/Center-Right showing the party inside!) */}
      <rect x="355" y="830" width="645" height="515" rx="10" fill="url(#warmCafeInterior)" stroke="#485B7A" strokeWidth="6" />

      {/* Warm Party Glow inside window */}
      <ellipse cx="675" cy="1080" rx="280" ry="200" fill="#FFD480" opacity="0.24" />

      {/* Festive Pennant Banner & Balloons inside cafe */}
      <path d="M 375 885 Q 675 935 980 885" fill="none" stroke="#FFF2C6" strokeWidth="3" />
      {[420, 490, 560, 630, 700, 770, 840, 910].map((tx, idx) => (
        <polygon
          key={idx}
          points={`${tx - 16},892 ${tx + 16},892 ${tx},924`}
          fill={["#FF8FA3", "#FFD166", "#8CE0C8", "#9EC8FF"][idx % 4]}
        />
      ))}

      {/* Party Balloons */}
      <g>
        <line x1="435" y1="980" x2="435" y2="1120" stroke="#F4DFC8" strokeWidth="2" opacity="0.5" />
        <ellipse cx="435" cy="960" rx="26" ry="32" fill="#FF8FA3" opacity="0.88" />
        <line x1="915" y1="970" x2="915" y2="1120" stroke="#F4DFC8" strokeWidth="2" opacity="0.5" />
        <ellipse cx="915" cy="950" rx="26" ry="32" fill="#FFD166" opacity="0.88" />
      </g>

      {/* Party Silhouettes Inside Cafe (Nara center, Bagas left, Sinta right — happy & laughing!) */}
      {/* Bagas inside */}
      <g transform="translate(530, 1185)">
        <rect x="-26" y="-42" width="52" height="105" rx="8" fill="#8C3B32" />
        <circle cx="0" cy="-70" r="24" fill="#F2C8A5" />
        <path d="M -26 -74 C -28 -102, 28 -102, 26 -74 Z" fill="#2E3440" />
        <path d="M -8 -60 Q 0 -52 8 -60" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Nara inside (birthday girl!) */}
      <g transform="translate(675, 1180)">
        <path d="M -28 -90 C -36 -50, -34 10, -24 35 L 24 35 C 34 10, 36 -50, 28 -90 Z" fill="#4A3228" />
        <rect x="-24" y="-42" width="48" height="108" rx="8" fill="#DEC7A6" />
        <circle cx="0" cy="-70" r="23" fill="#F6D1B1" />
        {/* Tiny birthday party hat */}
        <polygon points="-14,-90 14,-90 0,-122" fill="#FF8FA3" stroke="#FFF2C6" strokeWidth="2" />
        <path d="M -8 -58 Q 0 -50 8 -58" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Sinta inside holding phone to take group photo */}
      <g transform="translate(820, 1190)">
        <rect x="-24" y="-40" width="48" height="102" rx="8" fill="#4E6D92" />
        <circle cx="0" cy="-68" r="22" fill="#F6D1B1" />
        <path d="M -24 -72 C -26 -98, 26 -98, 24 -72 Z" fill="#2A2226" />
        <path d="M -7 -58 Q 0 -51 7 -58" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Party Table + Birthday Cake with Glowing Candle */}
      <rect x="465" y="1245" width="420" height="96" rx="6" fill="#5E4337" />
      <g transform="translate(675, 1220)">
        <rect x="-38" y="-12" width="76" height="36" rx="5" fill="#FFF1E6" stroke={INK} strokeWidth="2.4" />
        <rect x="-38" y="-12" width="76" height="12" rx="4" fill="#FF9EB5" />
        {/* Candle */}
        <rect x="-3" y="-32" width="6" height="20" fill="#FFE066" />
        <ellipse cx="0" cy="-38" rx="6" ry="9" fill="#FFBA42" opacity={flicker} />
        <circle cx="0" cy="-38" r="24" fill="#FFD166" opacity={0.28 * flicker} />
      </g>

      {/* Glass Window Glare Diagonal Streaks */}
      <line x1="415" y1="840" x2="545" y2="1335" stroke="#FFFFFF" strokeWidth="18" opacity="0.06" />
      <line x1="465" y1="840" x2="595" y2="1335" stroke="#FFFFFF" strokeWidth="8" opacity="0.05" />

      {/* Sidewalk Outside */}
      <rect x="0" y="1400" width="1080" height="520" fill="#161D2D" />
      <line x1="0" y1="1400" x2="1080" y2="1400" stroke="#36445E" strokeWidth="5" />
    </svg>
  );
};

// ============================================================================
// 2. SMALL GIFT BOX PROP (HELD BY RAKA OUTSIDE)
// ============================================================================

export const GiftBoxProp: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x="-26" y="-22" width="52" height="44" rx="5" fill="#E3B368" stroke={INK} strokeWidth="3" />
    <rect x="-29" y="-28" width="58" height="13" rx="4" fill="#F0C67E" stroke={INK} strokeWidth="2.8" />
    <rect x="-5" y="-28" width="10" height="50" fill="#C94E5A" />
    <path d="M -2 -28 Q -14 -42 -4 -36 Q 0 -30 0 -28 Q 4 -42 14 -36 Q 6 -30 2 -28" fill="#C94E5A" stroke={INK} strokeWidth="2" />
  </g>
);
