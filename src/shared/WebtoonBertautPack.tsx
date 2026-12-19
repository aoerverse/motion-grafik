import React from "react";
import { AbsoluteFill } from "remotion";

const INK = "#221C1A";
const SKIN = "#FCE3CE";
const SKIN_SHADE = "#EABFA1";

// ============================================================================
// 1. NEW BACKGROUND — DAPUR RUMAH SORE (WARM INDONESIAN HOME KITCHEN)
// ============================================================================

export const BgKitchenHomeWarm: React.FC<{ frame: number; golden?: boolean }> = ({
  frame,
  golden = false,
}) => {
  const steam1 = (frame * 1.4) % 70;
  const steam2 = ((frame * 1.4) + 35) % 70;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id="kitchenWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={golden ? "#F2DFC2" : "#EFE6D5"} />
            <stop offset="100%" stopColor={golden ? "#E5C69B" : "#DFD1B8"} />
          </linearGradient>
          <linearGradient id="kitchenWindowSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={golden ? "#F29D52" : "#78B2E0"} />
            <stop offset="100%" stopColor={golden ? "#FCE2A6" : "#DCEEFB"} />
          </linearGradient>
        </defs>

        {/* Warm cream kitchen wall */}
        <rect width="1080" height="1920" fill="url(#kitchenWall)" />

        {/* Upper wooden kitchen cabinets (left & right) */}
        <rect x="40" y="210" width="290" height="310" rx="8" fill="#8C6242" stroke={INK} strokeWidth="5" />
        <line x1="185" y1="210" x2="185" y2="520" stroke={INK} strokeWidth="4" />
        <circle cx="168" cy="390" r="6" fill="#E8D2A6" />
        <circle cx="202" cy="390" r="6" fill="#E8D2A6" />

        <rect x="750" y="210" width="290" height="310" rx="8" fill="#8C6242" stroke={INK} strokeWidth="5" />
        <line x1="895" y1="210" x2="895" y2="520" stroke={INK} strokeWidth="4" />
        <circle cx="878" cy="390" r="6" fill="#E8D2A6" />
        <circle cx="912" cy="390" r="6" fill="#E8D2A6" />

        {/* Kitchen window in center with warm afternoon / golden sunset light */}
        <rect x="370" y="220" width="340" height="380" rx="8" fill="url(#kitchenWindowSky)" stroke="#6B4A31" strokeWidth="10" />
        <line x1="540" y1="220" x2="540" y2="600" stroke="#6B4A31" strokeWidth="7" />
        <line x1="370" y1="410" x2="710" y2="410" stroke="#6B4A31" strokeWidth="7" />
        {/* Warm sunlight beam slanting down */}
        <polygon
          points="370,600 710,600 940,1450 220,1450"
          fill={golden ? "#FFD382" : "#FFF6DC"}
          opacity={golden ? 0.24 : 0.16}
        />

        {/* Tiled backsplash behind counter */}
        <rect x="0" y="760" width="1080" height="340" fill="#FAF6EE" stroke="#D5C8B4" strokeWidth="4" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v${i}`} x1={i * 90} y1="760" x2={i * 90} y2="1100" stroke="#E0D6C6" strokeWidth="2" />
        ))}
        {[845, 930, 1015].map((y) => (
          <line key={`h${y}`} x1="0" y1={y} x2="1080" y2={y} stroke="#E0D6C6" strokeWidth="2" />
        ))}

        {/* Kitchen counter & steaming soup pot on left */}
        <rect x="0" y="1090" width="1080" height="320" fill="#B58B65" stroke={INK} strokeWidth="5" />
        <rect x="0" y="1090" width="1080" height="28" fill="#D4B08C" />

        {/* Steaming soup pot on stove */}
        <g transform="translate(170, 1045)">
          <rect x="-56" y="-26" width="112" height="68" rx="10" fill="#B8C2CC" stroke={INK} strokeWidth="3.5" />
          <ellipse cx="0" cy="-26" rx="58" ry="12" fill="#8C99A6" stroke={INK} strokeWidth="3" />
          {/* Rising steam puffs */}
          <circle cx={-12 + Math.sin(frame * 0.08) * 6} cy={-44 - steam1} r={10 + steam1 * 0.14} fill="#FFFFFF" opacity={Math.max(0, 0.5 - steam1 / 140)} />
          <circle cx={14 + Math.cos(frame * 0.08) * 6} cy={-44 - steam2} r={9 + steam2 * 0.14} fill="#FFFFFF" opacity={Math.max(0, 0.5 - steam2 / 140)} />
        </g>

        {/* Spice jars & plates on right counter */}
        <rect x="850" y="1028" width="38" height="62" rx="6" fill="#D97A54" stroke={INK} strokeWidth="3" />
        <rect x="902" y="1040" width="38" height="50" rx="6" fill="#6F9A75" stroke={INK} strokeWidth="3" />
        <rect x="955" y="1020" width="44" height="70" rx="6" fill="#E8C77B" stroke={INK} strokeWidth="3" />

        {/* Warm tiled kitchen floor */}
        <rect x="0" y="1410" width="1080" height="510" fill="#D9C5A7" />
        <line x1="0" y1="1410" x2="1080" y2="1410" stroke="#A68B6B" strokeWidth="5" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. NEW BACKGROUND — KAMAR KOS MALAM (RELATABLE ANAK KOS ROOM)
// ============================================================================

export const BgKosRoomNight: React.FC<{ frame: number }> = ({ frame }) => {
  const lampPulse = 0.92 + Math.sin(frame * 0.06) * 0.08;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id="kosWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B2233" />
            <stop offset="100%" stopColor="#262E42" />
          </linearGradient>
          <radialGradient id="kosLamp" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD996" stopOpacity={0.55 * lampPulse} />
            <stop offset="60%" stopColor="#E69B4A" stopOpacity={0.14 * lampPulse} />
            <stop offset="100%" stopColor="#E69B4A" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#kosWall)" />

        {/* Night kos window on left with curtain */}
        <rect x="95" y="250" width="340" height="440" rx="8" fill="#0D1424" stroke="#3B4761" strokeWidth="8" />
        <circle cx="290" cy="340" r="24" fill="#FFF3C9" opacity="0.85" />
        <line x1="265" y1="250" x2="265" y2="690" stroke="#3B4761" strokeWidth="6" />
        <line x1="95" y1="470" x2="435" y2="470" stroke="#3B4761" strokeWidth="6" />

        {/* Wall clothes hanger with hanging jacket & tote (classic anak kos detail!) */}
        <line x1="650" y1="360" x2="960" y2="360" stroke="#5A4638" strokeWidth="10" strokeLinecap="round" />
        <path d="M 710 365 L 680 510 L 760 510 L 740 365 Z" fill="#3B4A63" stroke={INK} strokeWidth="3.5" />
        <rect x="835" y="385" width="76" height="96" rx="8" fill="#E8DEC8" stroke={INK} strokeWidth="3.5" />

        {/* Warm desk lamp glow on right */}
        <circle cx="820" cy="1080" r="340" fill="url(#kosLamp)" />

        {/* Single kos bed on left */}
        <rect x="30" y="1180" width="440" height="230" rx="14" fill="#3E4B66" stroke={INK} strokeWidth="5" />
        <rect x="55" y="1140" width="135" height="58" rx="16" fill="#E8E4DA" stroke={INK} strokeWidth="4" />
        <path d="M 190 1190 Q 320 1170 460 1205 L 460 1390 L 190 1390 Z" fill="#526485" stroke={INK} strokeWidth="4" />

        {/* Small wooden kos table on right with mini rice cooker + instant noodle cup! */}
        <rect x="640" y="1140" width="380" height="260" rx="8" fill="#5C4232" stroke={INK} strokeWidth="5" />
        <rect x="640" y="1140" width="380" height="26" fill="#755540" />
        {/* Mini Rice Cooker */}
        <rect x="850" y="1048" width="96" height="92" rx="16" fill="#EFEBE2" stroke={INK} strokeWidth="3.5" />
        <rect x="866" y="1088" width="64" height="26" rx="6" fill="#D4A857" />
        <circle cx="898" cy="1101" r="5" fill="#C94A4A" />
        {/* Cup Noodle */}
        <path d="M 725 1076 L 780 1076 L 772 1140 L 733 1140 Z" fill="#E85A4F" stroke={INK} strokeWidth="3" />
        <rect x="723" y="1068" width="59" height="10" rx="3" fill="#FFF7EB" stroke={INK} strokeWidth="2.5" />

        {/* Kos tiled floor */}
        <rect x="0" y="1400" width="1080" height="520" fill="#1E2433" />
        <line x1="0" y1="1400" x2="1080" y2="1400" stroke="#364159" strokeWidth="5" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// 3. NEW BACKGROUND — WARTEG MALAM (ICONIC INDONESIAN WARTEG)
// ============================================================================

export const BgWartegWarmNight: React.FC<{ frame: number }> = ({ frame }) => {
  const glow = 0.94 + Math.sin(frame * 0.08) * 0.06;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        {/* Classic mint-cream Warteg tiled wall */}
        <rect width="1080" height="1920" fill="#DCE8DF" />
        <rect x="0" y="0" width="1080" height="180" fill="#2A6B5C" />
        <text x="540" y="118" textAnchor="middle" fill="#FFF7DF" fontSize="54" fontWeight="900" fontFamily="sans-serif" letterSpacing="4">
          WARTEG BAHARI 24 JAM
        </text>
        <rect x="0" y="180" width="1080" height="16" fill="#F2B830" />

        {/* Fluorescent warm tube light glow */}
        <rect x="240" y="235" width="600" height="18" rx="9" fill="#FFFFFF" opacity={glow} />

        {/* Wall menu board */}
        <rect x="760" y="300" width="260" height="230" rx="8" fill="#FFFDF7" stroke="#2A6B5C" strokeWidth="6" />
        <text x="890" y="352" textAnchor="middle" fill="#2A6B5C" fontSize="26" fontWeight="800" fontFamily="sans-serif">
          MENU HARIAN
        </text>
        <text x="890" y="402" textAnchor="middle" fill="#3B3530" fontSize="21" fontFamily="sans-serif">
          Oreg Tempe • Telur
        </text>
        <text x="890" y="444" textAnchor="middle" fill="#3B3530" fontSize="21" fontFamily="sans-serif">
          Ayam Balado • Sayur
        </text>
        <text x="890" y="486" textAnchor="middle" fill="#3B3530" fontSize="21" fontFamily="sans-serif">
          Es Teh Manis 4rb
        </text>

        {/* Iconic Glass Food Display Showcase (Etalase Kaca Warteg) on left */}
        <rect x="55" y="470" width="640" height="530" rx="10" fill="#EBF5F2" stroke="#4D665E" strokeWidth="8" />
        <line x1="55" y1="735" x2="695" y2="735" stroke="#4D665E" strokeWidth="6" />
        {/* Trays of Indonesian lauk inside etalase */}
        {[105, 295, 485].map((tx, idx) => (
          <g key={idx}>
            <rect x={tx} y="655" width="150" height="68" rx="6" fill="#C4CDD4" stroke={INK} strokeWidth="3" />
            <ellipse cx={tx + 75} cy="662" rx="58" ry="18" fill={idx === 0 ? "#C95A3A" : idx === 1 ? "#8A5634" : "#5D8A54"} />
            <rect x={tx} y="920" width="150" height="68" rx="6" fill="#C4CDD4" stroke={INK} strokeWidth="3" />
            <ellipse cx={tx + 75} cy="927" rx="58" ry="18" fill={idx === 0 ? "#E3A74F" : idx === 1 ? "#B84B3E" : "#7A5236"} />
          </g>
        ))}

        {/* Lower wall & floor */}
        <rect x="0" y="1000" width="1080" height="920" fill="#C4D4C9" />
        {/* Wooden booth bench */}
        <rect x="55" y="1140" width="970" height="230" rx="18" fill="#6E4F3A" stroke={INK} strokeWidth="5" />
      </svg>
    </AbsoluteFill>
  );
};

export const WartegTableForeground: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    {/* Classic Warteg counter table */}
    <rect x="30" y="1400" width="1020" height="520" rx="14" fill="#8C6244" stroke={INK} strokeWidth="6" />
    <rect x="30" y="1400" width="1020" height="36" rx="10" fill="#A87956" />
    {/* Two plates of warteg rice & lauk */}
    <ellipse cx="320" cy="1415" rx="95" ry="26" fill="#F5F5F0" stroke={INK} strokeWidth="3.5" />
    <ellipse cx="320" cy="1408" rx="52" ry="14" fill="#FFFFFF" />
    <ellipse cx="720" cy="1415" rx="95" ry="26" fill="#F5F5F0" stroke={INK} strokeWidth="3.5" />
    <ellipse cx="720" cy="1408" rx="52" ry="14" fill="#FFFFFF" />
    {/* Two tall glasses of Es Teh Manis! */}
    <path d="M 445 1318 L 502 1318 L 492 1418 L 455 1418 Z" fill="#C97C32" opacity="0.88" stroke={INK} strokeWidth="3.2" />
    <path d="M 575 1318 L 632 1318 L 622 1418 L 585 1418 Z" fill="#C97C32" opacity="0.88" stroke={INK} strokeWidth="3.2" />
  </svg>
);

// ============================================================================
// 4. NEW FULL-BODY MANHWA/WEBTOON CHARACTER: WEBTOON MAMA (EXACT PROPORTIONS!)
// Coordinate system: waist at y=0, top of head at y=-225, shoes at y=+225
// ============================================================================

export const WebtoonMama: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: "warm" | "stern" | "sad";
  lookX?: number;
  mouthOpen?: number;
  older?: boolean;
  frame: number;
}> = ({ x, y, scale = 1, mood = "warm", lookX = 0, mouthOpen = 0, older = false, frame }) => {
  const breathe = Math.sin(frame * 0.068 + 0.8) * 2.2;
  const blink = (frame + 24) % 128 >= 124;
  const m = Math.max(0, Math.min(1, mouthOpen));

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      {/* Soft Ground Shadow */}
      <ellipse cx={0} cy={222} rx={60} ry={12} fill="rgba(16, 18, 28, 0.24)" />

      {/* FULL-BODY LONG HOME SKIRT, LEGS & SLIPPERS */}
      <path d="M -42 36 L 42 36 L 54 188 Q 0 198 -54 188 Z" fill="#4A3F4B" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M -26 188 L -28 206 L -12 206 L -10 188 Z" fill={SKIN} stroke={INK} strokeWidth={2.8} />
      <path d="M 26 188 L 28 206 L 12 206 L 10 188 Z" fill={SKIN} stroke={INK} strokeWidth={2.8} />
      {/* Cozy home slippers */}
      <ellipse cx={-20} cy={214} rx={17} ry={8} fill="#9C6B5E" stroke={INK} strokeWidth={3} />
      <ellipse cx={20} cy={214} rx={17} ry={8} fill="#9C6B5E" stroke={INK} strokeWidth={3} />

      {/* ARMS */}
      <path
        d={mood === "stern" ? "M -44 -92 Q -72 -42 -42 -12" : "M -44 -92 Q -62 -26 -46 38"}
        fill="none"
        stroke="#F2E4D4"
        strokeWidth={20}
        strokeLinecap="round"
      />
      <path
        d={mood === "stern" ? "M -44 -92 Q -72 -42 -42 -12" : "M -44 -92 Q -62 -26 -46 38"}
        fill="none"
        stroke={INK}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
      <circle cx={mood === "stern" ? -42 : -46} cy={mood === "stern" ? -10 : 44} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8} />

      <path d="M 44 -92 Q 62 -26 46 38" fill="none" stroke="#F2E4D4" strokeWidth={20} strokeLinecap="round" />
      <path d="M 44 -92 Q 62 -26 46 38" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx={46} cy={44} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8} />

      {/* TORSO: Warm Cream Home Blouse + Terracotta Kitchen Apron */}
      <path d="M -42 -100 L 42 -100 L 44 46 Q 0 54 -44 46 Z" fill="#F2E4D4" stroke={INK} strokeWidth={3.4} />
      {/* Terracotta Apron */}
      <path d="M -26 -62 L 26 -62 L 38 120 Q 0 128 -38 120 Z" fill="#C46B52" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <path d="M -22 -62 L -18 -98" stroke="#C46B52" strokeWidth={6} strokeLinecap="round" />
      <path d="M 22 -62 L 18 -98" stroke="#C46B52" strokeWidth={6} strokeLinecap="round" />
      <rect x={-18} y={34} width={36} height={28} rx={5} fill="#A85740" stroke={INK} strokeWidth={2.4} />

      {/* NECK & HEAD (Warm maternal Manhwa/Webtoon proportions!) */}
      <g transform="translate(0, -102)">
        {/* Hair Bun at back of head */}
        <circle cx={0} cy={-108} r={24} fill="#362A28" stroke={INK} strokeWidth={3.2} />
        <rect x={-16} y={-96} width={32} height={6} rx={3} fill="#D4A857" />

        <rect x={-12} y={-22} width={24} height={26} rx={7} fill={SKIN} stroke={INK} strokeWidth={2.8} />
        <path d="M -12 -14 Q 0 -5 12 -14 L 12 -22 L -12 -22 Z" fill={SKIN_SHADE} opacity={0.65} />

        {/* Face */}
        <path
          d="M -36 -72 C -36 -104, 36 -104, 36 -72 L 34 -48 C 30 -28, 13 -14, 0 -12 C -13 -14, -30 -28, -34 -48 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />

        {/* Soft warm blush */}
        <ellipse cx={-21} cy={-44} rx={8} ry={3.8} fill="#F29E9E" opacity={0.32} />
        <ellipse cx={21} cy={-44} rx={8} ry={3.8} fill="#F29E9E" opacity={0.32} />

        {/* Eyebrows */}
        <path
          d={mood === "stern" ? "M -28 -71 L -10 -66" : "M -27 -71 Q -18 -75 -9 -71"}
          fill="none"
          stroke={INK}
          strokeWidth={2.8}
          strokeLinecap="round"
        />
        <path
          d={mood === "stern" ? "M 28 -71 L 10 -66" : "M 9 -71 Q 18 -75 27 -71"}
          fill="none"
          stroke={INK}
          strokeWidth={2.8}
          strokeLinecap="round"
        />

        {/* Expressive Almond Eyes */}
        {blink ? (
          <g>
            <path d="M -25 -56 Q -17 -60 -9 -56" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
            <path d="M 9 -56 Q 17 -60 25 -56" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx={-17} cy={-56} rx={8.8} ry={6.5} fill="#FFFFFF" />
            <circle cx={-17 + lookX * 0.45} cy={-56} r={5.2} fill="#3B2922" />
            <circle cx={-19 + lookX * 0.45} cy={-58} r={2} fill="#FFFFFF" />
            <path d="M -26 -58 Q -17 -65 -8 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
            <ellipse cx={17} cy={-56} rx={8.8} ry={6.5} fill="#FFFFFF" />
            <circle cx={17 + lookX * 0.45} cy={-56} r={5.2} fill="#3B2922" />
            <circle cx={15 + lookX * 0.45} cy={-58} r={2} fill="#FFFFFF" />
            <path d="M 8 -57 Q 17 -65 26 -58" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        )}

        <path d="M 0 -46 L -1.2 -41 L 1.2 -40" fill="none" stroke={SKIN_SHADE} strokeWidth={2} strokeLinecap="round" />

        {/* Audio-driven Lip-Sync Mouth */}
        {m > 0.08 ? (
          <ellipse cx={0} cy={-27} rx={5.2 + m * 3.5} ry={2.4 + m * 5} fill="#A34852" stroke={INK} strokeWidth={2.2} />
        ) : mood === "warm" ? (
          <path d="M -9 -28 Q 0 -21 9 -28" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        ) : (
          <path d="M -8 -24 Q 0 -29 8 -24" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        )}

        {/* Neat Parted Hair framing face (+ subtle silver strands when older!) */}
        <path
          d="M -40 -58 C -44 -110, 44 -110, 40 -58 L 35 -74 Q 14 -82 0 -92 Q -14 -82 -35 -74 Z"
          fill="#362A28"
          stroke={INK}
          strokeWidth={3.3}
          strokeLinejoin="round"
        />
        {older && (
          <>
            <path d="M -32 -78 Q -22 -88 -12 -94" fill="none" stroke="#D9D6D0" strokeWidth={2.6} strokeLinecap="round" opacity={0.75} />
            <path d="M 30 -76 Q 20 -86 10 -92" fill="none" stroke="#D9D6D0" strokeWidth={2.4} strokeLinecap="round" opacity={0.7} />
          </>
        )}
      </g>
    </g>
  );
};
