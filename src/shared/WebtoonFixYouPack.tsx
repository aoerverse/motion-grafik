import React from "react";
import { AbsoluteFill } from "remotion";

const INK = "#221C1A";
const SKIN = "#F3CEB0";
const SKIN_SHADE = "#D9AC8B";

// ============================================================================
// 1. NEW BACKGROUND — GARASI RUMAH PAGI + MOTOR MATIC + INDIKATOR BENSIN PENUH
// ============================================================================

export const BgGarageMorning: React.FC<{
  frame: number;
  dawn?: boolean;
  showFuelBadge?: boolean;
}> = ({ frame, dawn = false, showFuelBadge = false }) => {
  const puff = (frame * 1.6) % 55;
  const badgeFloat = Math.sin(frame * 0.08) * 5;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id={`garageSky_${dawn ? "d" : "m"}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={dawn ? "#162038" : "#6FAEE0"} />
            <stop offset="55%" stopColor={dawn ? "#2D3D63" : "#C4E2F7"} />
            <stop offset="100%" stopColor={dawn ? "#8A6D78" : "#FCE6B3"} />
          </linearGradient>
        </defs>

        {/* Outside morning / dawn sky visible above house gate */}
        <rect width="1080" height="1920" fill={`url(#garageSky_${dawn ? "d" : "m"})`} />

        {/* Carport canopy roof */}
        <polygon points="0,0 1080,0 1080,255 0,295" fill={dawn ? "#1E2533" : "#3E4A59"} stroke={INK} strokeWidth="5" />
        {/* Warm hanging porch bulb under canopy */}
        <line x1="540" y1="255" x2="540" y2="335" stroke="#181C24" strokeWidth="5" />
        <circle cx="540" cy="355" r={dawn ? 130 : 75} fill="#FFE29E" opacity={dawn ? 0.32 : 0.16} />
        <circle cx="540" cy="352" r="16" fill="#FFF4CC" />

        {/* Slatted Indonesian Iron Driveway Gate (Pagar Rumah) */}
        <rect x="0" y="650" width="1080" height="690" fill={dawn ? "#222A3A" : "#4A5463"} opacity="0.25" />
        <rect x="30" y="690" width="1020" height="650" fill="none" stroke={dawn ? "#1C2330" : "#363E4A"} strokeWidth="14" />
        {Array.from({ length: 13 }, (_, i) => (
          <rect
            key={i}
            x={85 + i * 74}
            y="690"
            width="12"
            height="650"
            fill={dawn ? "#1C2330" : "#363E4A"}
          />
        ))}
        <rect x="30" y="1020" width="1020" height="14" fill={dawn ? "#1C2330" : "#363E4A"} />

        {/* Left House Side Wall + Shoe Rack */}
        <rect x="0" y="280" width="225" height="1060" fill={dawn ? "#B5B0A8" : "#EFE6D5"} stroke={INK} strokeWidth="4" />
        <rect x="28" y="1145" width="160" height="175" rx="6" fill="#78563E" stroke={INK} strokeWidth="4" />
        <line x1="28" y1="1205" x2="188" y2="1205" stroke={INK} strokeWidth="3" />
        <line x1="28" y1="1265" x2="188" y2="1265" stroke={INK} strokeWidth="3" />

        {/* Carport Concrete Floor */}
        <rect x="0" y="1340" width="1080" height="580" fill={dawn ? "#343B4A" : "#B8B5AD"} stroke={INK} strokeWidth="5" />
        <line x1="0" y1="1520" x2="1080" y2="1520" stroke={dawn ? "#282E3B" : "#9E9B93"} strokeWidth="3" />

        {/* PARKED INDONESIAN COMMUTER SCOOTER / MOTOR MATIC (CENTER-LEFT) */}
        <g transform="translate(275, 1345) scale(1.06)">
          {/* Ground shadow */}
          <ellipse cx="0" cy="72" rx="145" ry="18" fill="#0F141F" opacity="0.42" />
          {/* Exhaust puff (engine warming up!) */}
          <circle cx={-155 - puff * 0.9} cy={30 - puff * 0.35} r={8 + puff * 0.16} fill="#E6ECF2" opacity={Math.max(0, 0.55 - puff / 100)} />
          {/* Rear & Front Tires */}
          <circle cx="-86" cy="36" r="36" fill="#1C2029" stroke={INK} strokeWidth="4.5" />
          <circle cx="-86" cy="36" r="15" fill="#7D899B" />
          <circle cx="92" cy="36" r="36" fill="#1C2029" stroke={INK} strokeWidth="4.5" />
          <circle cx="92" cy="36" r="15" fill="#7D899B" />
          {/* Exhaust pipe */}
          <rect x="-132" y="22" width="66" height="14" rx="5" fill="#2E3542" stroke={INK} strokeWidth="3" />
          {/* Scooter lower footboard & rear body */}
          <path
            d="M -118 -14 L -26 -24 L 46 28 L 88 -58 L 112 -52 L 92 26 L 38 46 L -102 32 Z"
            fill="#2B3D5B"
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          {/* Black padded motorcycle seat */}
          <path d="M -112 -22 Q -52 -42 -12 -18 L -18 -6 L -116 -10 Z" fill="#1C2028" stroke={INK} strokeWidth="3.5" />
          {/* Front headlight & handlebar */}
          <path d="M 78 -56 L 64 -104 L 98 -100 L 106 -56 Z" fill="#2B3D5B" stroke={INK} strokeWidth="4" />
          <ellipse cx="105" cy="-76" rx="10" ry="16" fill="#FFF3C4" stroke={INK} strokeWidth="2.5" />
          {/* Mirror & Hanging Helmet! */}
          <line x1="78" y1="-102" x2="70" y2="-134" stroke="#222" strokeWidth="4" />
          <circle cx="64" cy="-140" r="24" fill="#E8E4DC" stroke={INK} strokeWidth="3.5" />
          <path d="M 68 -148 L 86 -144 L 84 -130 L 66 -134 Z" fill="#253042" />
        </g>

        {/* OPTIONAL FLOATING FUEL GAUGE BADGE ("BENSIN: F — PENUH") */}
        {showFuelBadge && (
          <g transform={`translate(665, ${890 + badgeFloat})`}>
            <rect x="0" y="0" width="320" height="118" rx="16" fill="#141B29" stroke="#F2BE32" strokeWidth="3.5" opacity="0.94" />
            <text x="160" y="38" textAnchor="middle" fill="#D5DFEB" fontSize="22" fontWeight="700" fontFamily="sans-serif" letterSpacing="2">
              INDIKATOR BENSIN
            </text>
            {/* Fuel bars E -> F */}
            <text x="36" y="88" fill="#E86A5A" fontSize="26" fontWeight="900" fontFamily="sans-serif">E</text>
            {[0, 1, 2, 3, 4, 5].map((b) => (
              <rect key={b} x={68 + b * 32} y="64" width="24" height="30" rx="4" fill="#52C478" />
            ))}
            <text x="274" y="88" fill="#52C478" fontSize="26" fontWeight="900" fontFamily="sans-serif">F</text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. NEW FULL-BODY CHARACTER — WEBTOON AYAH (EXACT MANHWA/WEBTOON PROPORTIONS!)
// Coordinate system: waist at y=0, top of head at y=-225, shoes at y=+225
// ============================================================================

export const WebtoonAyah: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: "stern" | "warm";
  lookX?: number;
  mouthOpen?: number;
  holdingCloth?: boolean;
  frame: number;
}> = ({ x, y, scale = 1, mood = "stern", lookX = 0, mouthOpen = 0, holdingCloth = false, frame }) => {
  const breathe = Math.sin(frame * 0.065) * 2.2;
  const blink = (frame + 52) % 132 >= 128;
  const m = Math.max(0, Math.min(1, mouthOpen));

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      {/* Soft Ground Shadow */}
      <ellipse cx={0} cy={225} rx={72} ry={14} fill="rgba(12, 16, 26, 0.3)" />

      {/* SLENDER MATURE TROUSERS & BROWN DAD SANDALS */}
      <path d="M -40 42 L -43 202 L -9 202 L -2 64 Z" fill="#2C323D" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 40 42 L 43 202 L 9 202 L 2 64 Z" fill="#2C323D" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {/* Casual brown dad sandals */}
      <ellipse cx={-26} cy={214} rx={22} ry={9} fill="#5C4030" stroke={INK} strokeWidth={3.2} />
      <ellipse cx={26} cy={214} rx={22} ry={9} fill="#5C4030" stroke={INK} strokeWidth={3.2} />

      {/* TORSO: Classic Indonesian Dad Collared Polo Shirt (Deep Slate/Teal) */}
      <path d="M -48 -104 L 48 -104 L 48 56 Q 0 64 -48 56 Z" fill="#3B5366" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {/* Polo collar & placket */}
      <polygon points="-24,-106 -4,-84 -28,-80" fill="#2C4050" stroke={INK} strokeWidth={2.8} />
      <polygon points="24,-106 4,-84 28,-80" fill="#2C4050" stroke={INK} strokeWidth={2.8} />
      <line x1={0} y1={-84} x2={0} y2={-42} stroke={INK} strokeWidth={2.6} />
      <circle cx={0} cy={-68} r={2.8} fill="#E6E2DA" />
      <circle cx={0} cy={-54} r={2.8} fill="#E6E2DA" />
      {/* Chest pocket */}
      <rect x={14} y={-56} width={22} height={24} rx={3} fill="#314759" stroke={INK} strokeWidth={2.2} />

      {/* ARMS */}
      <path d="M -48 -96 Q -66 -26 -50 44" fill="none" stroke="#3B5366" strokeWidth={22} strokeLinecap="round" />
      <path d="M -48 -96 Q -66 -26 -50 44" fill="none" stroke={INK} strokeWidth={3.3} strokeLinecap="round" />
      <circle cx={-50} cy={52} r={10.5} fill={SKIN} stroke={INK} strokeWidth={2.8} />
      {/* Optional wiping cloth in left hand */}
      {holdingCloth && (
        <path d="M -64 46 L -38 48 L -34 78 Q -52 84 -66 74 Z" fill="#F2D479" stroke={INK} strokeWidth={2.5} />
      )}

      <path d="M 48 -96 Q 66 -26 50 44" fill="none" stroke="#3B5366" strokeWidth={22} strokeLinecap="round" />
      <path d="M 48 -96 Q 66 -26 50 44" fill="none" stroke={INK} strokeWidth={3.3} strokeLinecap="round" />
      <circle cx={50} cy={52} r={10.5} fill={SKIN} stroke={INK} strokeWidth={2.8} />

      {/* NECK & HEAD (Mature Manhwa Dad Jawline + Silver Temples!) */}
      <g transform="translate(0, -104)">
        <rect x={-15} y={-24} width={30} height={30} rx={8} fill={SKIN} stroke={INK} strokeWidth={3} />
        <path d="M -15 -16 Q 0 -6 15 -16 L 15 -24 L -15 -24 Z" fill={SKIN_SHADE} opacity={0.7} />

        <ellipse cx={-39} cy={-56} rx={6.5} ry={11} fill={SKIN} stroke={INK} strokeWidth={2.8} />
        <ellipse cx={39} cy={-56} rx={6.5} ry={11} fill={SKIN} stroke={INK} strokeWidth={2.8} />

        {/* Short neat dad hair back */}
        <path d="M -42 -66 C -46 -120, 46 -120, 42 -66 L 38 -52 L -38 -52 Z" fill="#2A2B30" stroke={INK} strokeWidth={3.4} />

        {/* Mature slightly squarer jawline */}
        <path
          d="M -38 -74 C -38 -106, 38 -106, 38 -74 L 36 -48 C 32 -26, 16 -13, 0 -12 C -16 -13, -32 -26, -36 -48 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />

        {/* Strong mature eyebrows */}
        <path
          d={mood === "stern" ? "M -30 -72 L -9 -70" : "M -29 -73 Q -19 -76 -9 -73"}
          fill="none"
          stroke={INK}
          strokeWidth={3.8}
          strokeLinecap="round"
        />
        <path
          d={mood === "stern" ? "M 9 -70 L 30 -72" : "M 9 -73 Q 19 -76 29 -73"}
          fill="none"
          stroke={INK}
          strokeWidth={3.8}
          strokeLinecap="round"
        />

        {/* Calm Almond Eyes */}
        {blink ? (
          <g>
            <path d="M -27 -56 Q -18 -53 -9 -56" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M 9 -56 Q 18 -53 27 -56" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx={-18} cy={-56} rx={9} ry={6} fill="#FFFFFF" />
            <circle cx={-18 + lookX * 0.45} cy={-56} r={5} fill="#252220" />
            <circle cx={-20 + lookX * 0.45} cy={-58} r={1.8} fill="#FFFFFF" />
            <path d="M -27 -58 Q -18 -64 -9 -57" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />

            <ellipse cx={18} cy={-56} rx={9} ry={6} fill="#FFFFFF" />
            <circle cx={18 + lookX * 0.45} cy={-56} r={5} fill="#252220" />
            <circle cx={16 + lookX * 0.45} cy={-58} r={1.8} fill="#FFFFFF" />
            <path d="M 9 -57 Q 18 -64 27 -58" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
          </g>
        )}

        {/* Nose & subtle mature smile lines */}
        <path d="M 0 -46 L -1.5 -39 L 1.5 -38" fill="none" stroke={SKIN_SHADE} strokeWidth={2.4} strokeLinecap="round" />

        {/* Audio-driven Lip-Sync Mouth */}
        {m > 0.08 ? (
          <ellipse cx={0} cy={-26} rx={5.5 + m * 3.5} ry={2.4 + m * 4.8} fill="#8C4848" stroke={INK} strokeWidth={2.2} />
        ) : mood === "warm" ? (
          <path d="M -9 -27 Q 0 -20 9 -27" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        ) : (
          <line x1={-8} y1={-26} x2={8} y2={-26} stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        )}

        {/* Neat Side-Parted Dad Hair + Silver Grey Temple Strands! */}
        <path
          d="M -42 -64 C -46 -116, 46 -116, 42 -64 L 36 -80 Q 12 -92 -6 -86 L -28 -78 Z"
          fill="#2A2B30"
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        {/* Silver temple streaks */}
        <path d="M -38 -72 Q -34 -82 -26 -88" fill="none" stroke="#CFD4DC" strokeWidth={2.8} strokeLinecap="round" opacity={0.8} />
        <path d="M 38 -72 Q 34 -82 26 -88" fill="none" stroke="#CFD4DC" strokeWidth={2.8} strokeLinecap="round" opacity={0.8} />
      </g>
    </g>
  );
};
