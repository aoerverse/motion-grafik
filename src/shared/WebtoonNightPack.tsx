import React from "react";

// ============================================================================
// WEBTOON NIGHT WE MET PACK — Pasar Malam + Spinning Bianglala + Gondola Cabin
// Pure SVG, 1080x1920 9:16 vertical, warm flashback vs cool present palettes
// ============================================================================

export const BgPasarMalamNight: React.FC<{
  frame: number;
  variant?: "warm" | "cold";
}> = ({ frame, variant = "cold" }) => {
  const isWarm = variant === "warm";
  const wheelAngle = (frame * 0.32) % 360;
  const cx = 540;
  const cy = 770;
  const radius = 315;
  const spokeCount = 12;

  const skyTop = isWarm ? "#1E162B" : "#0D1528";
  const skyMid = isWarm ? "#352245" : "#182542";
  const skyBot = isWarm ? "#5B344E" : "#243554";
  const groundTop = isWarm ? "#2B2230" : "#181E2C";
  const groundBot = isWarm ? "#1A1420" : "#0F1420";
  const wheelGlow = isWarm ? "#FFD580" : "#8CC8FF";
  const bulbColors = isWarm
    ? ["#FFD166", "#FF8FA3", "#FFE5A5", "#A0E7E5"]
    : ["#90C8FF", "#B8D8FF", "#FFE29A", "#A8B8D8"];

  const stars = [
    { x: 120, y: 150, r: 2.2 },
    { x: 245, y: 220, r: 1.8 },
    { x: 390, y: 130, r: 2.5 },
    { x: 680, y: 165, r: 2.1 },
    { x: 830, y: 120, r: 2.6 },
    { x: 940, y: 245, r: 1.9 },
    { x: 165, y: 340, r: 1.7 },
    { x: 910, y: 390, r: 2.2 },
    { x: 760, y: 290, r: 1.6 },
    { x: 290, y: 410, r: 1.8 },
  ];

  const stringBulbs = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
    const t = i / 10;
    const x = 40 + t * 1000;
    const sag = Math.sin(t * Math.PI) * 95;
    const y = 210 + sag;
    return { x, y, color: bulbColors[i % bulbColors.length] };
  });

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id={`pmSky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="52%" stopColor={skyMid} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <linearGradient id={`pmGround-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={groundTop} />
          <stop offset="100%" stopColor={groundBot} />
        </linearGradient>
        <radialGradient id={`pmWheelHalo-${variant}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={wheelGlow} stopOpacity={isWarm ? "0.26" : "0.18"} />
          <stop offset="70%" stopColor={wheelGlow} stopOpacity="0.05" />
          <stop offset="100%" stopColor={wheelGlow} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect width="1080" height="1920" fill={`url(#pmSky-${variant})`} />

      {/* Stars */}
      {stars.map((s, idx) => {
        const tw = 0.45 + 0.5 * Math.abs(Math.sin(frame * 0.04 + idx * 1.3));
        return <circle key={idx} cx={s.x} cy={s.y} r={s.r} fill="#F4F7FF" opacity={tw} />;
      })}

      {/* Crescent Moon */}
      <g transform="translate(885, 225)">
        <circle cx="0" cy="0" r="42" fill="#FFF2C6" opacity="0.16" />
        <path
          d="M 10 -28 A 28 28 0 1 0 10 28 A 21 21 0 1 1 10 -28 Z"
          fill="#FFF3C8"
          opacity="0.92"
        />
      </g>

      {/* Ambient Halo Behind Bianglala */}
      <circle cx={cx} cy={cy} r={radius + 140} fill={`url(#pmWheelHalo-${variant})`} />

      {/* GIANT SPINNING BIANGLALA (FERRIS WHEEL) */}
      <g>
        {/* A-frame support legs */}
        <line x1={cx} y1={cy} x2={cx - 185} y2={1355} stroke="#22283A" strokeWidth="14" strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={cx + 185} y2={1355} stroke="#22283A" strokeWidth="14" strokeLinecap="round" />
        <line x1={cx - 105} y1={1130} x2={cx + 105} y2={1130} stroke="#2C354C" strokeWidth="7" />

        {/* Rotating wheel assembly */}
        <g transform={`translate(${cx}, ${cy}) rotate(${wheelAngle})`}>
          {/* Outer & inner steel rims */}
          <circle cx="0" cy="0" r={radius} fill="none" stroke={isWarm ? "#5B4A68" : "#3B4F75"} strokeWidth="9" />
          <circle cx="0" cy="0" r={radius - 32} fill="none" stroke={isWarm ? "#4A3B59" : "#2E4063"} strokeWidth="4" />
          <circle cx="0" cy="0" r={radius * 0.48} fill="none" stroke={isWarm ? "#4A3B59" : "#2E4063"} strokeWidth="3" />

          {/* Spokes & Gondolas */}
          {Array.from({ length: spokeCount }).map((_, i) => {
            const deg = (i * 360) / spokeCount;
            const rad = (deg * Math.PI) / 180;
            const gx = Math.cos(rad) * radius;
            const gy = Math.sin(rad) * radius;
            const bColor = bulbColors[i % bulbColors.length];
            const cabinFill = i % 2 === 0 ? (isWarm ? "#E06D7A" : "#4E6E9E") : (isWarm ? "#E8A85A" : "#627EA8");
            return (
              <g key={i}>
                <line x1="0" y1="0" x2={gx} y2={gy} stroke={isWarm ? "#4E3E5C" : "#344668"} strokeWidth="3.5" />
                {/* Rim Fairy Bulb */}
                <circle cx={gx} cy={gy} r="10" fill={bColor} opacity="0.28" />
                <circle cx={gx} cy={gy} r="4.5" fill={bColor} />

                {/* Counter-rotated Hanging Gondola Cabin */}
                <g transform={`translate(${gx}, ${gy}) rotate(${-wheelAngle})`}>
                  <line x1="0" y1="0" x2="0" y2="12" stroke="#9AA8C7" strokeWidth="2.5" />
                  <rect
                    x="-20"
                    y="12"
                    width="40"
                    height="30"
                    rx="7"
                    fill={cabinFill}
                    stroke="#1D2230"
                    strokeWidth="2.5"
                  />
                  {/* Cabin window */}
                  <rect x="-14" y="16" width="28" height="12" rx="3" fill="#FFF3C8" opacity={isWarm ? "0.75" : "0.52"} />
                </g>
              </g>
            );
          })}

          {/* Center hub */}
          <circle cx="0" cy="0" r="24" fill={isWarm ? "#FFD166" : "#8CC8FF"} opacity="0.3" />
          <circle cx="0" cy="0" r="14" fill="#232B3E" stroke={wheelGlow} strokeWidth="4" />
        </g>
      </g>

      {/* Distant Trees & Carnival Skyline Silhouette */}
      <path
        d="M 0 1345 Q 90 1265 180 1320 Q 270 1255 370 1325 Q 480 1275 590 1330 Q 720 1260 850 1320 Q 970 1265 1080 1325 L 1080 1420 L 0 1420 Z"
        fill={isWarm ? "#221829" : "#121A2C"}
      />

      {/* Pasar Malam Left Stall (Arum Manis / Snack) */}
      <g transform="translate(55, 1185)">
        <rect x="10" y="55" width="215" height="165" rx="6" fill={isWarm ? "#2E2133" : "#1B2438"} stroke="#121622" strokeWidth="3" />
        <rect x="28" y="88" width="179" height="72" rx="4" fill={isWarm ? "#543B4E" : "#273754"} />
        {/* Warm interior counter light */}
        <rect x="34" y="94" width="167" height="58" rx="3" fill={isWarm ? "#FFCA7A" : "#8BB8E8"} opacity={isWarm ? "0.35" : "0.22"} />
        {/* Striped Awning */}
        <path d="M 0 58 L 20 18 L 215 18 L 235 58 Z" fill={isWarm ? "#D95D68" : "#425B84"} stroke="#161A26" strokeWidth="3" />
        <rect x="42" y="18" width="28" height="40" fill="#F5EBDC" opacity="0.82" />
        <rect x="102" y="18" width="28" height="40" fill="#F5EBDC" opacity="0.82" />
        <rect x="162" y="18" width="28" height="40" fill="#F5EBDC" opacity="0.82" />
      </g>

      {/* Pasar Malam Right Stall (Loket Tiket Bianglala) */}
      <g transform="translate(805, 1190)">
        <rect x="10" y="52" width="210" height="165" rx="6" fill={isWarm ? "#2E2133" : "#1B2438"} stroke="#121622" strokeWidth="3" />
        <rect x="34" y="86" width="162" height="68" rx="4" fill={isWarm ? "#543B4E" : "#273754"} />
        <rect x="40" y="92" width="150" height="54" rx="3" fill={isWarm ? "#FFE099" : "#9AC6F5"} opacity={isWarm ? "0.35" : "0.22"} />
        <path d="M 0 56 L 20 16 L 210 16 L 230 56 Z" fill={isWarm ? "#E09A4F" : "#3E567E"} stroke="#161A26" strokeWidth="3" />
        <rect x="42" y="16" width="28" height="40" fill="#F5EBDC" opacity="0.82" />
        <rect x="102" y="16" width="28" height="40" fill="#F5EBDC" opacity="0.82" />
        <rect x="162" y="16" width="28" height="40" fill="#F5EBDC" opacity="0.82" />
        {/* Small Ticket Sign */}
        <rect x="52" y="-12" width="126" height="28" rx="6" fill="#181E2E" stroke={wheelGlow} strokeWidth="2.5" />
        <text
          x="115"
          y="7"
          textAnchor="middle"
          fill={wheelGlow}
          fontSize="14"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="2"
        >
          TIKET
        </text>
      </g>

      {/* Festive Overhead String Lights */}
      <path d="M 35 210 Q 540 330 1045 210" fill="none" stroke="#1E2434" strokeWidth="3.5" />
      {stringBulbs.map((b, i) => {
        const pulse = 0.72 + 0.28 * Math.sin(frame * 0.08 + i * 0.9);
        return (
          <g key={i}>
            <circle cx={b.x} cy={b.y + 8} r="20" fill={b.color} opacity={0.2 * pulse} />
            <circle cx={b.x} cy={b.y + 8} r="6.5" fill={b.color} opacity={0.95 * pulse} />
          </g>
        );
      })}

      {/* Festival Ground / Walkway */}
      <rect x="0" y="1395" width="1080" height="525" fill={`url(#pmGround-${variant})`} />
      <line x1="0" y1="1395" x2="1080" y2="1395" stroke={isWarm ? "#4A3852" : "#2B3854"} strokeWidth="4" />

      {/* Subtle Ground Reflections of Carnival Lights */}
      <ellipse cx="540" cy="1475" rx="340" ry="38" fill={wheelGlow} opacity={isWarm ? "0.1" : "0.07"} />
      <ellipse cx="180" cy="1460" rx="120" ry="22" fill={isWarm ? "#FF9E80" : "#6BA4E8"} opacity="0.08" />
      <ellipse cx="900" cy="1460" rx="120" ry="22" fill={isWarm ? "#FFD166" : "#6BA4E8"} opacity="0.08" />
    </svg>
  );
};

export const BgBianglalaCabin: React.FC<{ frame: number }> = ({ frame }) => {
  const swayY = Math.sin(frame * 0.035) * 6;

  // Distant city skyline lights
  const cityLights = [
    { x: 80, y: 1120, c: "#FFD166", r: 4 },
    { x: 145, y: 1165, c: "#90C8FF", r: 3.5 },
    { x: 220, y: 1105, c: "#FF9F80", r: 4.5 },
    { x: 310, y: 1150, c: "#FFE5A5", r: 3 },
    { x: 405, y: 1130, c: "#90C8FF", r: 4 },
    { x: 520, y: 1170, c: "#FFD166", r: 3.5 },
    { x: 635, y: 1110, c: "#FF9F80", r: 4 },
    { x: 740, y: 1145, c: "#FFE5A5", r: 3.5 },
    { x: 855, y: 1120, c: "#90C8FF", r: 4.5 },
    { x: 960, y: 1160, c: "#FFD166", r: 4 },
    { x: 185, y: 1230, c: "#FFE5A5", r: 3 },
    { x: 360, y: 1220, c: "#90C8FF", r: 3.5 },
    { x: 590, y: 1240, c: "#FFD166", r: 3.5 },
    { x: 790, y: 1225, c: "#FF9F80", r: 3 },
    { x: 920, y: 1250, c: "#90C8FF", r: 3.5 },
  ];

  // Soft nostalgic sparkles hovering over the empty seat on the right
  const memSparkles = [
    { x: 705, y: 1170, d: 0 },
    { x: 765, y: 1110, d: 1.4 },
    { x: 810, y: 1210, d: 2.6 },
    { x: 735, y: 1265, d: 3.8 },
  ];

  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="cabinSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#091020" />
          <stop offset="55%" stopColor="#14213D" />
          <stop offset="100%" stopColor="#233457" />
        </linearGradient>
        <radialGradient id="emptySeatGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD580" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFD580" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Panoramic Night Sky outside cabin */}
      <rect width="1080" height="1920" fill="url(#cabinSky)" />

      {/* Stars */}
      {[
        [150, 190],
        [310, 145],
        [490, 210],
        [690, 160],
        [860, 225],
        [950, 140],
        [240, 330],
        [770, 310],
      ].map(([sx, sy], idx) => (
        <circle
          key={idx}
          cx={sx}
          cy={sy}
          r={2.1}
          fill="#F0F5FF"
          opacity={0.45 + 0.45 * Math.abs(Math.sin(frame * 0.04 + idx))}
        />
      ))}

      {/* Moon */}
      <g transform="translate(860, 260)">
        <circle cx="0" cy="0" r="46" fill="#FFF3C8" opacity="0.14" />
        <path d="M 10 -30 A 30 30 0 1 0 10 30 A 22 22 0 1 1 10 -30 Z" fill="#FFF3C8" opacity="0.9" />
      </g>

      {/* Distant Night City Skyline Below (shifts slightly with gondola sway) */}
      <g transform={`translate(0, ${swayY})`}>
        <path
          d="M 0 1090 L 75 1090 L 75 1035 L 140 1035 L 140 1080 L 210 1080 L 210 1010 L 285 1010 L 285 1075 L 365 1075 L 365 1040 L 435 1040 L 435 1095 L 540 1095 L 540 1025 L 625 1025 L 625 1080 L 710 1080 L 710 1005 L 790 1005 L 790 1075 L 885 1075 L 885 1030 L 965 1030 L 965 1085 L 1080 1085 L 1080 1450 L 0 1450 Z"
          fill="#0E172A"
        />
        {cityLights.map((l, i) => {
          const b = 0.55 + 0.45 * Math.sin(frame * 0.06 + i * 1.1);
          return (
            <g key={i}>
              <circle cx={l.x} cy={l.y} r={l.r * 3.2} fill={l.c} opacity={0.16 * b} />
              <circle cx={l.x} cy={l.y} r={l.r} fill={l.c} opacity={0.85 * b} />
            </g>
          );
        })}
      </g>

      {/* Gondola Cabin Interior Frame */}
      {/* Cabin Roof & Overhead Hanging Bar */}
      <rect x="0" y="0" width="1080" height="72" fill="#172033" />
      <rect x="460" y="72" width="160" height="16" rx="8" fill="#2A3854" />
      <ellipse cx="540" cy="96" rx="190" ry="38" fill="#FFE6A3" opacity="0.12" />

      {/* Left & Right Steel Cabin Pillars */}
      <rect x="0" y="0" width="46" height="1920" fill="#172033" />
      <rect x="1034" y="0" width="46" height="1920" fill="#172033" />
      {/* Window Mullion & Safety Rail */}
      <line x1="46" y1="1290" x2="1034" y2="1290" stroke="#2D3D5C" strokeWidth="14" />
      <line x1="46" y1="1286" x2="1034" y2="1286" stroke="#536B94" strokeWidth="3" />

      {/* Cabin Lower Interior Wall */}
      <rect x="46" y="1297" width="988" height="623" fill="#1A2438" />

      {/* Cabin Bench (Left for Raka, Right EMPTY!) */}
      <rect x="85" y="1395" width="910" height="44" rx="12" fill="#2D3B56" stroke="#121826" strokeWidth="4" />
      {/* Subtle Seat Divider */}
      <line x1="540" y1="1395" x2="540" y2="1439" stroke="#172033" strokeWidth="4" />

      {/* Faint Golden Nostalgic Glow over the Empty Right Seat */}
      <ellipse cx="755" cy="1210" rx="145" ry="185" fill="url(#emptySeatGlow)" />
      {memSparkles.map((sp, i) => {
        const floatY = Math.sin(frame * 0.05 + sp.d) * 14;
        const op = 0.25 + 0.45 * Math.abs(Math.sin(frame * 0.04 + sp.d));
        return (
          <circle key={i} cx={sp.x} cy={sp.y + floatY} r="4.5" fill="#FFE29A" opacity={op} />
        );
      })}
    </svg>
  );
};

export const CabinForegroundRail: React.FC = () => (
  <svg
    viewBox="0 0 1080 1920"
    width="1080"
    height="1920"
    style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
  >
    {/* Cabin lower bench / foreground ledge */}
    <rect x="46" y="1435" width="988" height="485" fill="#141C2E" />
    <rect x="46" y="1430" width="988" height="24" fill="#23304A" stroke="#0E1422" strokeWidth="3" />
    {/* Single ticket resting on the empty right side of the ledge */}
    <g transform="translate(730, 1404) rotate(-8)">
      <rect x="0" y="0" width="76" height="32" rx="4" fill="#F8E7C2" stroke="#9B7E4E" strokeWidth="2" />
      <line x1="16" y1="0" x2="16" y2="32" stroke="#9B7E4E" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="26" y1="12" x2="64" y2="12" stroke="#7A6240" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="26" y1="21" x2="54" y2="21" stroke="#7A6240" strokeWidth="2" strokeLinecap="round" />
    </g>
  </svg>
);
