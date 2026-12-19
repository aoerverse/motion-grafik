import React from "react";
import { AbsoluteFill } from "remotion";

const INK = "#221C1A";
const SKIN = "#FCE3CE";
const SKIN_SHADE = "#EABFA1";

// ============================================================================
// 1. NEW BACKGROUND — TERAS RUMAH MASA KECIL SORE (WARM GOLDEN SUNSET)
// ============================================================================

export const BgPorchGoldenSunset: React.FC<{ frame: number }> = ({ frame }) => {
  const dustDrift = Math.sin(frame * 0.04) * 10;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id="porchSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D6B9E" />
            <stop offset="42%" stopColor="#D67F69" />
            <stop offset="80%" stopColor="#F5BA76" />
            <stop offset="100%" stopColor="#FCE0A6" />
          </linearGradient>
          <radialGradient id="porchSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFD07B" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFD07B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Golden sunset sky */}
        <rect width="1080" height="1920" fill="url(#porchSunsetSky)" />

        {/* Setting sun on upper right */}
        <circle cx="850" cy="410" r="240" fill="url(#porchSun)" />
        <circle cx="850" cy="410" r="54" fill="#FFF8D6" />

        {/* Neighboring house roof silhouettes & green trees in background */}
        <polygon points="0,980 220,860 440,980" fill="#7A5248" opacity="0.6" />
        <circle cx="940" cy="900" r="140" fill="#4E6B48" opacity="0.7" />
        <circle cx="120" cy="920" r="120" fill="#5A7852" opacity="0.65" />

        {/* Classic Indonesian Porch Roof Eaves (Genteng) at top */}
        <polygon points="0,0 1080,0 1080,220 0,260" fill="#8C4834" stroke={INK} strokeWidth="5" />
        <rect x="0" y="215" width="1080" height="24" fill="#633325" />

        {/* Cream Home Wall on left half + Warm Wooden Door & Window */}
        <rect x="0" y="235" width="560" height="1140" fill="#F2E4CC" stroke={INK} strokeWidth="4" />
        {/* Wooden front door */}
        <rect x="75" y="775" width="235" height="585" rx="8" fill="#8C5B3E" stroke={INK} strokeWidth="5" />
        <rect x="105" y="810" width="175" height="210" rx="5" fill="#784B32" stroke={INK} strokeWidth="3" />
        <circle cx="280" cy="1085" r="10" fill="#E8C26B" stroke={INK} strokeWidth="2.5" />
        {/* Warm house window */}
        <rect x="350" y="795" width="170" height="230" rx="6" fill="#FFE6A8" stroke="#6B442B" strokeWidth="8" />
        <line x1="435" y1="795" x2="435" y2="1025" stroke="#6B442B" strokeWidth="5" />
        <line x1="350" y1="910" x2="520" y2="910" stroke="#6B442B" strokeWidth="5" />

        {/* Porch wooden railing on right overlooking sunset yard */}
        <rect x="560" y="1090" width="520" height="18" fill="#7A5138" stroke={INK} strokeWidth="3.5" />
        <rect x="560" y="1320" width="520" height="18" fill="#7A5138" stroke={INK} strokeWidth="3.5" />
        {[630, 720, 810, 900, 990].map((px) => (
          <rect key={px} x={px} y="1108" width="14" height="212" fill="#8C5E42" stroke={INK} strokeWidth="2.5" />
        ))}

        {/* Potted Bougainvillea flowers on porch corner */}
        <g transform="translate(955, 1280)">
          <rect x="-36" y="10" width="72" height="72" rx="8" fill="#B86244" stroke={INK} strokeWidth="3.5" />
          <circle cx="-18" cy="-12" r="24" fill="#4A7A4C" />
          <circle cx="16" cy="-16" r="26" fill="#3E6B40" />
          <circle cx="-8" cy="-24" r="11" fill="#E85A8B" />
          <circle cx="18" cy="-8" r="10" fill="#F0719D" />
          <circle cx="4" cy="-34" r="9" fill="#E85A8B" />
        </g>

        {/* Warm Nostalgic Slanted Sunbeam */}
        <polygon points="560,235 1080,235 1080,1580 180,1580" fill="#FFE09E" opacity="0.16" />

        {/* Floating golden dust motes */}
        {[
          { x: 320, y: 620 },
          { x: 640, y: 540 },
          { x: 780, y: 780 },
          { x: 480, y: 920 },
        ].map((d, i) => (
          <circle
            key={i}
            cx={d.x + dustDrift * (i % 2 === 0 ? 1 : -1)}
            cy={d.y + Math.cos(frame * 0.04 + i) * 8}
            r={4.5}
            fill="#FFF7D6"
            opacity={0.55}
          />
        ))}

        {/* Classic Ceramic Tiled Porch Floor */}
        <rect x="0" y="1360" width="1080" height="560" fill="#D9C3A3" stroke={INK} strokeWidth="5" />
        {[180, 360, 540, 720, 900].map((tx) => (
          <line key={tx} x1={tx} y1="1360" x2={tx - 80} y2="1920" stroke="#BFA582" strokeWidth="2.5" opacity="0.65" />
        ))}
        {[1500, 1660, 1820].map((ty) => (
          <line key={ty} x1="0" y1={ty} x2="1080" y2={ty} stroke="#BFA582" strokeWidth="2.5" opacity="0.65" />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. NEW FULL-BODY CHARACTER — WEBTOON RAKA KID (CHILDHOOD SELF WITH PAPER AIRPLANE!)
// Coordinate system: waist at y=0, top of head at y=-185, shoes at y=+175
// ============================================================================

export const WebtoonRakaKid: React.FC<{
  x: number;
  y: number;
  scale?: number;
  lookX?: number;
  mouthOpen?: number;
  opacity?: number;
  frame: number;
}> = ({ x, y, scale = 1, lookX = 0, mouthOpen = 0, opacity = 1, frame }) => {
  const breathe = Math.sin(frame * 0.08 + 0.6) * 2.5;
  const blink = (frame + 30) % 112 >= 108;
  const m = Math.max(0, Math.min(1, mouthOpen));

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`} opacity={opacity}>
      {/* Soft Ground Shadow */}
      <ellipse cx={0} cy={175} rx={52} ry={11} fill="rgba(16, 18, 28, 0.24)" />

      {/* KID SHORTS, LEGS & SNEAKERS */}
      <path d="M -34 26 L 34 26 L 38 86 L 4 86 L 0 58 L -4 86 L -38 86 Z" fill="#3B4D6B" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <path d="M -28 86 L -30 152 L -10 152 L -8 86 Z" fill={SKIN} stroke={INK} strokeWidth={3} />
      <path d="M 28 86 L 30 152 L 10 152 L 8 86 Z" fill={SKIN} stroke={INK} strokeWidth={3} />
      {/* Kid Sneakers */}
      <path d="M -34 150 L -8 150 L -4 168 Q -22 176 -42 166 Z" fill="#D94E41" stroke={INK} strokeWidth={3} />
      <path d="M 8 150 L 34 150 L 42 166 Q 22 176 4 168 Z" fill="#D94E41" stroke={INK} strokeWidth={3} />

      {/* ARMS (Right arm holding a white Paper Airplane!) */}
      <path d="M -36 -68 Q -52 -16 -38 30" fill="none" stroke="#F5C542" strokeWidth={18} strokeLinecap="round" />
      <path d="M -36 -68 Q -52 -16 -38 30" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <circle cx={-38} cy={36} r={9} fill={SKIN} stroke={INK} strokeWidth={2.6} />

      <path d="M 36 -68 Q 62 -28 52 -42" fill="none" stroke="#F5C542" strokeWidth={18} strokeLinecap="round" />
      <path d="M 36 -68 Q 62 -28 52 -42" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <circle cx={52} cy={-44} r={9} fill={SKIN} stroke={INK} strokeWidth={2.6} />
      {/* Paper Airplane in kid's hand! */}
      <g transform={`translate(62, ${-58 + Math.sin(frame * 0.12) * 3}) rotate(-18)`}>
        <polygon points="-24,6 32,-10 -6,18" fill="#FFFFFF" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <polygon points="-10,12 32,-10 -2,22" fill="#DCE5F0" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      </g>

      {/* TORSO: Cute Yellow & Navy Striped Kid T-Shirt */}
      <path d="M -36 -76 L 36 -76 L 38 34 Q 0 40 -38 34 Z" fill="#F5C542" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <rect x={-36} y={-44} width={72} height={14} fill="#283C5E" />
      <rect x={-37} y={-14} width={74} height={14} fill="#283C5E" />

      {/* NECK & HEAD (Cute youthful proportions, slightly bigger sparkling eyes!) */}
      <g transform="translate(0, -76)">
        <rect x={-11} y={-20} width={22} height={24} rx={6} fill={SKIN} stroke={INK} strokeWidth={2.6} />
        <path d="M -11 -13 Q 0 -5 11 -13 L 11 -20 L -11 -20 Z" fill={SKIN_SHADE} opacity={0.65} />

        <ellipse cx={-36} cy={-50} rx={6} ry={10} fill={SKIN} stroke={INK} strokeWidth={2.6} />
        <ellipse cx={36} cy={-50} rx={6} ry={10} fill={SKIN} stroke={INK} strokeWidth={2.6} />

        {/* Back hair */}
        <path d="M -42 -58 C -46 -112, 46 -112, 42 -58 L 38 -42 L -38 -42 Z" fill="#2A2422" stroke={INK} strokeWidth={3.2} />

        {/* Soft rounded kid face */}
        <path
          d="M -35 -66 C -35 -98, 35 -98, 35 -66 L 33 -44 C 29 -24, 13 -12, 0 -10 C -13 -12, -29 -24, -33 -44 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />

        {/* Rosy kid cheeks */}
        <ellipse cx={-21} cy={-38} rx={8} ry={4} fill="#F49A9A" opacity={0.42} />
        <ellipse cx={21} cy={-38} rx={8} ry={4} fill="#F49A9A" opacity={0.42} />

        {/* Big bright sparkling eyes */}
        {blink ? (
          <g>
            <path d="M -25 -52 Q -17 -58 -9 -52" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
            <path d="M 9 -52 Q 17 -58 25 -52" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx={-16} cy={-52} rx={9.2} ry={8} fill="#FFFFFF" />
            <circle cx={-16 + lookX * 0.45} cy={-52} r={5.8} fill="#36241C" />
            <circle cx={-18 + lookX * 0.45} cy={-55} r={2.4} fill="#FFFFFF" />
            <path d="M -26 -55 Q -16 -64 -6 -54" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />

            <ellipse cx={16} cy={-52} rx={9.2} ry={8} fill="#FFFFFF" />
            <circle cx={16 + lookX * 0.45} cy={-52} r={5.8} fill="#36241C" />
            <circle cx={14 + lookX * 0.45} cy={-55} r={2.4} fill="#FFFFFF" />
            <path d="M 6 -54 Q 16 -64 26 -55" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        )}

        {/* Wide innocent smile / lip-sync */}
        {m > 0.08 ? (
          <ellipse cx={0} cy={-25} rx={5.5 + m * 3.5} ry={2.8 + m * 5} fill="#A34852" stroke={INK} strokeWidth={2.2} />
        ) : (
          <path d="M -10 -27 Q 0 -18 10 -27" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        )}

        {/* Cute messy kid bangs */}
        <path
          d="M -40 -56 C -44 -108, 44 -108, 40 -56 L 32 -70 L 20 -60 L 6 -78 L -8 -60 L -22 -74 L -34 -62 Z"
          fill="#2A2422"
          stroke={INK}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
};
