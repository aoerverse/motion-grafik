import React from "react";

// ============================================================================
// WEBTOON SORAI PACK — Dermaga Danau Senja, Lampion Terbang & Daun Senja
// Pure SVG, 1080x1920 9:16 vertical, warm flashback vs serene lavender-gold dusk
// ============================================================================

export const BgDermagaSenja: React.FC<{
  frame: number;
  variant?: "flashback" | "dusk";
  showLanterns?: boolean;
  showDistantWalkers?: boolean;
}> = ({
  frame,
  variant = "dusk",
  showLanterns = false,
  showDistantWalkers = false,
}) => {
  const isWarm = variant === "flashback";

  const skyStops = isWarm
    ? ["#34244E", "#7B446B", "#D97B6C", "#FFBE7B"]
    : ["#1B1B3A", "#463566", "#8B587A", "#E39B7D"];

  const sunY = isWarm ? 940 : 1030;
  const rippleShift = Math.sin(frame * 0.05) * 8;

  const clouds = [
    { x: (160 + frame * 0.35) % 1280 - 150, y: 290, w: 220, op: 0.25 },
    { x: (640 + frame * 0.25) % 1280 - 150, y: 410, w: 260, op: 0.2 },
    { x: (920 + frame * 0.2) % 1280 - 150, y: 215, w: 180, op: 0.18 },
  ];

  // Rising warm paper lanterns (Lampion Sorai)
  const lanterns = [
    { bx: 170, by: 790, s: 1.0, spd: 0.75, ph: 0 },
    { bx: 340, by: 620, s: 0.76, spd: 0.6, ph: 1.4 },
    { bx: 530, by: 480, s: 0.64, spd: 0.55, ph: 2.3 },
    { bx: 745, by: 690, s: 0.92, spd: 0.7, ph: 3.1 },
    { bx: 900, by: 540, s: 0.78, spd: 0.65, ph: 4.2 },
    { bx: 245, by: 410, s: 0.55, spd: 0.45, ph: 5.0 },
    { bx: 840, by: 360, s: 0.58, spd: 0.5, ph: 1.8 },
  ];

  // Soft drifting golden leaves / petals
  const petals = [
    { x: 140, y: 650, sp: 1.1, ph: 0.4 },
    { x: 410, y: 520, sp: 0.9, ph: 1.7 },
    { x: 670, y: 610, sp: 1.25, ph: 2.9 },
    { x: 890, y: 490, sp: 0.95, ph: 4.1 },
    { x: 290, y: 830, sp: 1.05, ph: 5.2 },
  ];

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id={`soraiSky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyStops[0]} />
          <stop offset="35%" stopColor={skyStops[1]} />
          <stop offset="72%" stopColor={skyStops[2]} />
          <stop offset="100%" stopColor={skyStops[3]} />
        </linearGradient>
        <linearGradient id={`soraiLake-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isWarm ? "#C76B69" : "#6D4B70"} />
          <stop offset="45%" stopColor={isWarm ? "#5B3C63" : "#2D2A4E"} />
          <stop offset="100%" stopColor="#17172D" />
        </linearGradient>
        <radialGradient id={`soraiSunHalo-${variant}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE6AE" stopOpacity="0.92" />
          <stop offset="42%" stopColor="#FF9E6D" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#FF9E6D" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sunset / Dusk Sky */}
      <rect width="1080" height="1140" fill={`url(#soraiSky-${variant})`} />

      {/* Subtle Evening Stars in Upper Sky */}
      {[
        [150, 145],
        [340, 195],
        [590, 125],
        [810, 180],
        [945, 250],
      ].map(([sx, sy], i) => (
        <circle
          key={i}
          cx={sx}
          cy={sy}
          r={2}
          fill="#FFF8E8"
          opacity={(isWarm ? 0.35 : 0.65) * (0.55 + 0.45 * Math.sin(frame * 0.04 + i))}
        />
      ))}

      {/* Setting Sun & Golden Glow */}
      <circle cx="540" cy={sunY} r="285" fill={`url(#soraiSunHalo-${variant})`} />
      <circle cx="540" cy={sunY} r="72" fill="#FFE7B3" opacity={isWarm ? "0.94" : "0.78"} />

      {/* Drifting Sunset Clouds */}
      {clouds.map((c, idx) => (
        <g key={idx} transform={`translate(${c.x}, ${c.y})`} opacity={c.op}>
          <ellipse cx="0" cy="0" rx={c.w * 0.5} ry="22" fill="#FFD1B3" />
          <ellipse cx={c.w * 0.22} cy="-12" rx={c.w * 0.3} ry="16" fill="#FFE2C8" />
        </g>
      ))}

      {/* Floating Sky Lanterns (Lampion Harapan) */}
      {showLanterns &&
        lanterns.map((l, i) => {
          const riseY = l.by - ((frame * l.spd) % 520);
          const swayX = l.bx + Math.sin(frame * 0.03 + l.ph) * 14;
          const op = Math.min(1, Math.max(0, (riseY - 90) / 140));
          return (
            <g key={i} transform={`translate(${swayX}, ${riseY}) scale(${l.s})`} opacity={op}>
              <circle cx="0" cy="0" r="34" fill="#FFCE73" opacity="0.22" />
              <path
                d="M -14 -20 Q 0 -28 14 -20 L 10 14 Q 0 18 -10 14 Z"
                fill="#FFBA5A"
                stroke="#8D4925"
                strokeWidth="1.6"
              />
              <ellipse cx="0" cy="4" rx="7" ry="9" fill="#FFF3C4" opacity="0.85" />
            </g>
          );
        })}

      {/* Distant Mountain Silhouettes Behind Lake */}
      <path
        d="M 0 1075 Q 160 980 340 1045 Q 520 975 710 1040 Q 900 985 1080 1055 L 1080 1125 L 0 1125 Z"
        fill={isWarm ? "#4A2E54" : "#282246"}
      />
      <path
        d="M 0 1095 Q 240 1035 460 1085 Q 690 1040 880 1085 Q 990 1055 1080 1085 L 1080 1135 L 0 1135 Z"
        fill={isWarm ? "#332245" : "#1D1B38"}
      />

      {/* Calm Lake Surface */}
      <rect x="0" y="1115" width="1080" height="440" fill={`url(#soraiLake-${variant})`} />

      {/* Shimmering Golden Sun Reflection Path on Water */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const y = 1138 + i * 24;
        const w = 155 - i * 14 + Math.sin(frame * 0.06 + i) * 14;
        return (
          <rect
            key={i}
            x={540 - w / 2 + rippleShift * ((i % 2 === 0 ? 1 : -1) * 0.4)}
            y={y}
            width={w}
            height="6"
            rx="3"
            fill="#FFE0A3"
            opacity={0.44 - i * 0.045}
          />
        );
      })}

      {/* Distant Lakeside Promenade Bridge (right side) */}
      <g>
        <rect x="650" y="1102" width="430" height="14" fill="#17162C" />
        {[690, 770, 850, 930, 1010].map((lx) => (
          <g key={lx}>
            <line x1={lx} y1="1062" x2={lx} y2="1104" stroke="#1E1E36" strokeWidth="4" />
            <circle cx={lx} cy="1058" r="14" fill="#FFD27D" opacity="0.22" />
            <circle cx={lx} cy="1058" r="4.5" fill="#FFE8A8" />
          </g>
        ))}

        {/* Distant happy silhouettes walking together across the lakeside promenade */}
        {showDistantWalkers && (
          <g transform={`translate(${805 + Math.sin(frame * 0.015) * 18}, 1098)`}>
            {/* Nara silhouette */}
            <circle cx="-12" cy="-34" r="6.5" fill="#1B182E" />
            <path d="M -20 -26 Q -12 -28 -4 -26 L -2 -2 L -22 -2 Z" fill="#1B182E" />
            {/* Companion silhouette */}
            <circle cx="13" cy="-37" r="7" fill="#1B182E" />
            <rect x="5" y="-28" width="16" height="26" rx="4" fill="#1B182E" />
            {/* Soft warm halo showing peaceful memory */}
            <circle cx="0" cy="-22" r="34" fill="#FFD98E" opacity="0.14" />
          </g>
        )}
      </g>

      {/* Lakeside Reeds (Left Corner Atmosphere) */}
      <g opacity="0.82">
        {[
          { x: 45, h: 175, tilt: 12 },
          { x: 75, h: 215, tilt: 6 },
          { x: 105, h: 165, tilt: -8 },
          { x: 965, h: 185, tilt: -10 },
          { x: 995, h: 210, tilt: -4 },
          { x: 1028, h: 160, tilt: 8 },
        ].map((r, i) => {
          const sway = Math.sin(frame * 0.04 + i) * 6;
          return (
            <path
              key={i}
              d={`M ${r.x} 1420 Q ${r.x + r.tilt + sway} ${1420 - r.h * 0.55} ${r.x + r.tilt * 1.4 + sway * 1.3} ${1420 - r.h}`}
              fill="none"
              stroke="#191628"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* WOODEN PIER RAILING (behind characters around y=1260..1410) */}
      <g>
        <rect x="0" y="1285" width="1080" height="16" fill="#3B2B2B" stroke="#1E1518" strokeWidth="3" />
        <rect x="0" y="1340" width="1080" height="10" fill="#2E2122" />
        {[95, 310, 540, 770, 985].map((px) => (
          <g key={px}>
            <rect x={px - 10} y="1265" width="20" height="150" rx="4" fill="#473332" stroke="#1E1518" strokeWidth="3" />
            {/* Warm pier string-bulb on alternate posts */}
            <circle cx={px} cy="1262" r="22" fill="#FFD178" opacity="0.22" />
            <circle cx={px} cy="1262" r="7" fill="#FFE8A8" />
          </g>
        ))}
      </g>

      {/* WOODEN PIER DECK FOREGROUND */}
      <rect x="0" y="1405" width="1080" height="515" fill="#2D2124" />
      <line x1="0" y1="1405" x2="1080" y2="1405" stroke="#533D3C" strokeWidth="5" />
      {[1455, 1515, 1585, 1665, 1755, 1855].map((py, idx) => (
        <line
          key={idx}
          x1="0"
          y1={py}
          x2="1080"
          y2={py}
          stroke="#1C1417"
          strokeWidth="3.5"
          opacity="0.7"
        />
      ))}

      {/* Subtle Perspective Plank Seams */}
      {[180, 420, 660, 900].map((sx, idx) => (
        <line
          key={idx}
          x1={sx}
          y1="1405"
          x2={sx + (sx - 540) * 0.25}
          y2="1920"
          stroke="#1B1316"
          strokeWidth="2.5"
          opacity="0.5"
        />
      ))}

      {/* Soft Floating Dusk Petals / Leaves */}
      {petals.map((p, i) => {
        const px = (p.x + frame * p.sp + Math.sin(frame * 0.05 + p.ph) * 28) % 1080;
        const py = p.y + Math.sin(frame * 0.04 + p.ph) * 35 + ((frame * 0.45) % 240);
        return (
          <ellipse
            key={i}
            cx={px}
            cy={py}
            rx="7"
            ry="3.5"
            transform={`rotate(${(frame * 2 + i * 45) % 360} ${px} ${py})`}
            fill={isWarm ? "#FFD699" : "#F5B895"}
            opacity="0.65"
          />
        );
      })}
    </svg>
  );
};
