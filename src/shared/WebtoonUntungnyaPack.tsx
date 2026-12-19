import React from "react";
import { AbsoluteFill } from "remotion";

const INK = "#221C1A";

// ============================================================================
// 1. NEW BACKGROUND — TAMAN KOTA PAGI + ROMBONGAN SENAM PAGI (KOCAK!)
// ============================================================================

export const BgCityParkMorning: React.FC<{
  frame: number;
  showSenam?: boolean;
}> = ({ frame, showSenam = false }) => {
  const cloudDrift = (frame * 0.6) % 1200;
  const armAngle = Math.sin(frame * 0.22) * 58;
  const bounce = Math.abs(Math.sin(frame * 0.22)) * -7;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id="parkMorningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#66B2E8" />
            <stop offset="55%" stopColor="#B8E0F7" />
            <stop offset="100%" stopColor="#FCE9B8" />
          </linearGradient>
          <radialGradient id="morningSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7C7" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#FFE18C" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFE18C" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Bright morning sky */}
        <rect width="1080" height="1920" fill="url(#parkMorningSky)" />

        {/* Rising warm morning sun */}
        <circle cx="860" cy="310" r="240" fill="url(#morningSunGlow)" />
        <circle cx="860" cy="310" r="56" fill="#FFF9D6" />

        {/* Soft drifting clouds */}
        <g transform={`translate(${(cloudDrift - 200) % 1200}, 230)`} opacity="0.82">
          <ellipse cx="0" cy="0" rx="85" ry="28" fill="#FFFFFF" />
          <ellipse cx="48" cy="-14" rx="58" ry="24" fill="#FFFFFF" />
          <ellipse cx="-44" cy="-8" rx="48" ry="20" fill="#FFFFFF" />
        </g>
        <g transform={`translate(${(cloudDrift + 480) % 1200 - 150}, 390)`} opacity="0.72">
          <ellipse cx="0" cy="0" rx="75" ry="22" fill="#FFFFFF" />
          <ellipse cx="42" cy="-10" rx="46" ry="18" fill="#FFFFFF" />
        </g>

        {/* Soft distant city skyline */}
        {[
          { x: 40, w: 110, h: 260 },
          { x: 180, w: 140, h: 320 },
          { x: 360, w: 120, h: 240 },
          { x: 520, w: 150, h: 340 },
          { x: 720, w: 130, h: 280 },
          { x: 890, w: 140, h: 250 },
        ].map((b, i) => (
          <rect key={i} x={b.x} y={1080 - b.h} width={b.w} height={b.h} fill="#9AB8D4" opacity="0.52" />
        ))}

        {/* Lush green rolling park hills */}
        <path d="M 0 1060 Q 320 980 680 1050 T 1080 1030 L 1080 1420 L 0 1420 Z" fill="#63A367" />
        <path d="M 0 1120 Q 420 1055 820 1125 T 1080 1105 L 1080 1450 L 0 1450 Z" fill="#77B873" />

        {/* Big shady park trees (left & right) */}
        <g transform="translate(115, 975)">
          <rect x="-18" y="40" width="36" height="190" fill="#78563E" stroke={INK} strokeWidth="3.5" />
          <circle cx="0" cy="-20" r="105" fill="#467D4F" stroke={INK} strokeWidth="4" />
          <circle cx="-55" cy="18" r="72" fill="#528F59" />
          <circle cx="55" cy="12" r="76" fill="#3D6E45" />
        </g>
        <g transform="translate(965, 995)">
          <rect x="-16" y="40" width="32" height="180" fill="#78563E" stroke={INK} strokeWidth="3.5" />
          <circle cx="0" cy="-15" r="96" fill="#467D4F" stroke={INK} strokeWidth="4" />
          <circle cx="-48" cy="18" r="66" fill="#528F59" />
          <circle cx="48" cy="16" r="68" fill="#3D6E45" />
        </g>

        {/* HILARIOUS BACKGROUND DETAIL: ROMBONGAN BAPAK-BAPAK / IBU-IBU SENAM PAGI! */}
        {showSenam && (
          <g transform="translate(540, 1185)">
            {[-125, 0, 125].map((ox, idx) => (
              <g key={idx} transform={`translate(${ox}, ${bounce})`}>
                <ellipse cx="0" cy="72" rx="24" ry="6" fill="#2E5934" opacity="0.35" />
                {/* Tracksuit pants legs */}
                <line x1="-8" y1="30" x2="-14" y2="68" stroke="#222A3A" strokeWidth="10" strokeLinecap="round" />
                <line x1="8" y1="30" x2="14" y2="68" stroke="#222A3A" strokeWidth="10" strokeLinecap="round" />
                {/* Matching bright Senam Pagi tracksuit top */}
                <rect
                  x="-18"
                  y="-16"
                  width="36"
                  height="48"
                  rx="10"
                  fill={idx === 1 ? "#E85A4F" : "#F2B830"}
                  stroke={INK}
                  strokeWidth="2.8"
                />
                {/* Synchronized waving arms! */}
                <g transform={`translate(-18, -8) rotate(${-45 - armAngle})`}>
                  <line x1="0" y1="0" x2="-34" y2="0" stroke={idx === 1 ? "#E85A4F" : "#F2B830"} strokeWidth="9" strokeLinecap="round" />
                </g>
                <g transform={`translate(18, -8) rotate(${45 + armAngle})`}>
                  <line x1="0" y1="0" x2="34" y2="0" stroke={idx === 1 ? "#E85A4F" : "#F2B830"} strokeWidth="9" strokeLinecap="round" />
                </g>
                {/* Head + sweatband! */}
                <circle cx="0" cy="-34" r="16" fill="#F6D0B0" stroke={INK} strokeWidth="2.5" />
                <rect x="-15" y="-44" width="30" height="6" rx="2" fill="#FFFFFF" />
              </g>
            ))}
          </g>
        )}

        {/* Paved Park Jogging Track Foreground */}
        <rect x="0" y="1370" width="1080" height="550" fill="#D4CFC4" stroke="#A6A093" strokeWidth="5" />
        {/* White dashed jogging lane divider */}
        {[80, 260, 440, 620, 800, 980].map((dx) => (
          <rect key={dx} x={dx} y="1520" width="95" height="10" rx="5" fill="#F5F3EE" opacity="0.8" />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. NEW BACKGROUND — GEROBAK BUBUR AYAM PAGI (ICONIC INDONESIAN BREAKFAST!)
// ============================================================================

export const BgBuburAyamCart: React.FC<{ frame: number }> = ({ frame }) => {
  const steam1 = (frame * 1.4) % 65;
  const steam2 = ((frame * 1.4) + 32) % 65;

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id="buburSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#72B9EB" />
            <stop offset="100%" stopColor="#FBECC8" />
          </linearGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#buburSky)" />

        {/* Neighborhood trees & shopfront backdrop */}
        <rect x="0" y="760" width="1080" height="440" fill="#E3D9C6" stroke={INK} strokeWidth="4" />
        <circle cx="130" cy="690" r="115" fill="#4D8556" />
        <circle cx="950" cy="700" r="120" fill="#5A9462" />

        {/* ICONIC BLUE & WOODEN "BUBUR AYAM SPESIAL" PUSHCART (GEROBAK)! */}
        <g transform="translate(120, 430)">
          {/* Cart canopy roof */}
          <path d="M -20 0 L 860 0 L 820 88 L 20 88 Z" fill="#2364AA" stroke={INK} strokeWidth="5" />
          <text x="420" y="60" textAnchor="middle" fill="#FFF7DF" fontSize="42" fontWeight="900" fontFamily="sans-serif" letterSpacing="3">
            BUBUR AYAM SPESIAL
          </text>

          {/* Glass display showcase with kerupuk jar & toppings */}
          <rect x="35" y="88" width="520" height="310" fill="#EAF5FC" stroke="#2364AA" strokeWidth="8" />
          {/* Toples Kerupuk (Kerupuk Jar!) */}
          <rect x="75" y="165" width="110" height="165" rx="12" fill="#FFF4D6" stroke={INK} strokeWidth="3.5" />
          <rect x="85" y="148" width="90" height="22" rx="4" fill="#D9383A" stroke={INK} strokeWidth="3" />
          <circle cx="130" cy="245" r="34" fill="#F2D08B" opacity="0.8" />
          {/* Cakwe & Shredded Chicken bowls inside glass */}
          <rect x="225" y="275" width="120" height="58" rx="8" fill="#E8B468" stroke={INK} strokeWidth="3" />
          <rect x="380" y="275" width="135" height="58" rx="8" fill="#F2DFC2" stroke={INK} strokeWidth="3" />

          {/* Steaming Bubur Cauldron (Panci Bubur) on right side of cart */}
          <rect x="595" y="265" width="190" height="135" rx="12" fill="#B8C2CC" stroke={INK} strokeWidth="4" />
          <circle cx={660 + Math.sin(frame * 0.08) * 6} cy={245 - steam1} r={14 + steam1 * 0.14} fill="#FFFFFF" opacity={Math.max(0, 0.65 - steam1 / 100)} />
          <circle cx={715 + Math.cos(frame * 0.08) * 6} cy={245 - steam2} r={12 + steam2 * 0.14} fill="#FFFFFF" opacity={Math.max(0, 0.65 - steam2 / 100)} />

          {/* Wooden lower body of cart */}
          <rect x="20" y="398" width="800" height="260" fill="#2364AA" stroke={INK} strokeWidth="5" />
          <rect x="45" y="425" width="750" height="205" fill="#F2C230" opacity="0.18" />
        </g>

        {/* Sunny sidewalk ground */}
        <rect x="0" y="1090" width="1080" height="830" fill="#C9C3B8" />
        {/* Wooden bench behind characters */}
        <rect x="65" y="1160" width="950" height="220" rx="16" fill="#6E4E37" stroke={INK} strokeWidth="5" />
      </svg>
    </AbsoluteFill>
  );
};

export const BuburTableForeground: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    {/* Wooden street-food table */}
    <rect x="35" y="1405" width="1010" height="515" rx="14" fill="#8C6244" stroke={INK} strokeWidth="6" />
    <rect x="35" y="1405" width="1010" height="36" rx="10" fill="#A87956" />

    {/* Bowl 1 (Bagas - Diaduk!) */}
    <path d="M 245 1375 L 395 1375 Q 385 1438 320 1438 Q 255 1438 245 1375 Z" fill="#F5F3EE" stroke={INK} strokeWidth="3.5" />
    <ellipse cx="320" cy="1375" rx="74" ry="16" fill="#C79F6B" stroke={INK} strokeWidth="2.5" />

    {/* Bowl 2 (Raka - Nggak Diaduk, rapi!) */}
    <path d="M 655 1375 L 805 1375 Q 795 1438 730 1438 Q 665 1438 655 1375 Z" fill="#F5F3EE" stroke={INK} strokeWidth="3.5" />
    <ellipse cx="730" cy="1375" rx="74" ry="16" fill="#FFF9EB" stroke={INK} strokeWidth="2.5" />
    <circle cx="715" cy="1372" r="10" fill="#E3A44B" />
    <circle cx="745" cy="1372" r="9" fill="#5D8A54" />

    {/* Warm tea glasses + Kecap bottle in center */}
    <path d="M 460 1328 L 512 1328 L 504 1418 L 468 1418 Z" fill="#C97C32" opacity="0.85" stroke={INK} strokeWidth="3" />
    <rect x="545" y="1312" width="34" height="106" rx="8" fill="#2A1E1B" stroke={INK} strokeWidth="3" />
    <rect x="547" y="1348" width="30" height="36" fill="#E8C75A" />
  </svg>
);

// ============================================================================
// 3. BRAND NEW RAKA STYLE — WEBTOON RAKA SPORTY / STREETWEAR (FULL-BODY MANHWA)
// ============================================================================

const SKIN_S = "#FCE3CE";
const SKIN_SHADE_S = "#EABFA1";

export const WebtoonRakaSporty: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: "neutral" | "sad" | "warm";
  lookX?: number;
  mouthOpen?: number;
  frame: number;
  walking?: boolean;
}> = ({ x, y, scale = 1, mood = "neutral", lookX = 0, mouthOpen = 0, frame, walking = false }) => {
  const breathe = Math.sin(frame * 0.07) * 2.2;
  const walkSwing = walking ? Math.sin(frame * 0.2) * 14 : 0;
  const walkBob = walking ? Math.abs(Math.sin(frame * 0.2)) * -4 : 0;
  const blink = frame % 122 >= 118;
  const m = Math.max(0, Math.min(1, mouthOpen));
  const headTilt = mood === "sad" ? 3 : Math.sin(frame * 0.03) * 1.3;

  return (
    <g transform={`translate(${x}, ${y + breathe + walkBob}) scale(${scale})`}>
      {/* Soft Ground Shadow */}
      <ellipse cx={0} cy={225} rx={68} ry={13} fill="rgba(16, 22, 34, 0.26)" />

      {/* SPORTY JOGGER PANTS WITH WHITE SIDE STRIPES + RETRO RUNNING SNEAKERS */}
      <g transform={`translate(${walkSwing * 0.45}, 0)`}>
        <path d="M -38 42 L -40 200 L -8 200 L -2 64 Z" fill="#1F2A3C" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        <line x1={-37} y1={52} x2={-38} y2={194} stroke="#E8EDF5" strokeWidth={4} />
        <path d="M -42 198 L -8 198 L -4 216 Q -28 224 -54 214 Z" fill="#D94E41" stroke={INK} strokeWidth={3.4} />
        <path d="M -54 212 Q -28 220 -4 212 L -4 221 Q -28 228 -54 221 Z" fill="#FFFFFF" stroke={INK} strokeWidth={2.4} />
      </g>
      <g transform={`translate(${-walkSwing * 0.45}, 0)`}>
        <path d="M 38 42 L 40 200 L 8 200 L 2 64 Z" fill="#1F2A3C" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        <line x1={37} y1={52} x2={38} y2={194} stroke="#E8EDF5" strokeWidth={4} />
        <path d="M 8 198 L 42 198 L 54 214 Q 28 224 4 216 Z" fill="#D94E41" stroke={INK} strokeWidth={3.4} />
        <path d="M 4 212 Q 28 220 54 212 L 54 221 Q 28 228 4 221 Z" fill="#FFFFFF" stroke={INK} strokeWidth={2.4} />
      </g>

      {/* TORSO: Sky-Blue Sporty Tee + Cream/Navy Color-Block Windbreaker! */}
      <path d="M -42 -104 L 42 -104 L 44 54 Q 0 62 -44 54 Z" fill="#E8F3FC" stroke={INK} strokeWidth={3.4} />
      {/* Color-block windbreaker jacket panels (Navy top + Cream lower + Red piping) */}
      <path d="M -55 -102 Q -38 -112 -18 -104 L -16 56 L -50 52 Q -58 0 -55 -102 Z" fill="#233D63" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 55 -102 Q 38 -112 18 -104 L 16 56 L 50 52 Q 58 0 55 -102 Z" fill="#233D63" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {/* Cream color-block chest stripe */}
      <rect x={-52} y={-24} width={34} height={74} rx={4} fill="#F5EFE2" stroke={INK} strokeWidth={2.4} />
      <rect x={18} y={-24} width={34} height={74} rx={4} fill="#F5EFE2" stroke={INK} strokeWidth={2.4} />
      <line x1={-52} y1={-24} x2={-18} y2={-24} stroke="#D94E41" strokeWidth={5} />
      <line x1={18} y1={-24} x2={52} y2={-24} stroke="#D94E41" strokeWidth={5} />

      {/* ARMS (Matching Navy/Cream windbreaker sleeves + smartwatch) */}
      <path d="M -52 -96 Q -68 -24 -52 44" fill="none" stroke="#233D63" strokeWidth={24} strokeLinecap="round" />
      <path d="M -52 -96 Q -68 -24 -52 44" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <circle cx={-52} cy={52} r={10} fill={SKIN_S} stroke={INK} strokeWidth={3} />
      <path d="M 52 -96 Q 68 -24 56 48" fill="none" stroke="#233D63" strokeWidth={24} strokeLinecap="round" />
      <path d="M 52 -96 Q 68 -24 56 48" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <rect x={46} y={32} width={16} height={10} rx={3} fill="#181C24" />
      <circle cx={56} cy={56} r={10} fill={SKIN_S} stroke={INK} strokeWidth={3} />

      {/* NECK & HEAD (Fresh Two-Block Espresso Brown Hair!) */}
      <g transform={`translate(0, -104) rotate(${headTilt})`}>
        <rect x={-13} y={-24} width={26} height={30} rx={8} fill={SKIN_S} stroke={INK} strokeWidth={3} />
        <path d="M -13 -16 Q 0 -6 13 -16 L 13 -24 L -13 -24 Z" fill={SKIN_SHADE_S} opacity={0.7} />

        <ellipse cx={-39} cy={-56} rx={6.5} ry={11} fill={SKIN_S} stroke={INK} strokeWidth={2.8} />
        <ellipse cx={39} cy={-56} rx={6.5} ry={11} fill={SKIN_S} stroke={INK} strokeWidth={2.8} />

        {/* Clean tapered two-block back hair (warm dark espresso brown!) */}
        <path d="M -42 -66 C -48 -124, 48 -124, 42 -66 L 38 -48 L -38 -48 Z" fill="#3B2B24" stroke={INK} strokeWidth={3.4} />

        {/* Sleek Manhwa Face */}
        <path
          d="M -37 -74 C -37 -108, 37 -108, 37 -74 L 35 -50 C 31 -28, 14 -14, 0 -12 C -14 -14, -31 -28, -35 -50 Z"
          fill={SKIN_S}
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />

        {/* Eyebrows */}
        <path d={mood === "sad" ? "M -28 -68 Q -18 -72 -10 -75" : "M -29 -73 Q -19 -76 -9 -73"} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        <path d={mood === "sad" ? "M 28 -68 Q 18 -72 10 -75" : "M 9 -73 Q 19 -76 29 -73"} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />

        {/* Almond Webtoon Eyes */}
        {blink ? (
          <g>
            <path d="M -27 -57 Q -18 -54 -9 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M 9 -57 Q 18 -54 27 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx={-18} cy={-57} rx={9.5} ry={6.5} fill="#FFFFFF" />
            <circle cx={-18 + lookX * 0.45} cy={-57} r={5.5} fill="#3B2921" />
            <circle cx={-20 + lookX * 0.45} cy={-59} r={2} fill="#FFFFFF" />
            <path d="M -28 -59 Q -18 -66 -8 -58" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
            <ellipse cx={18} cy={-57} rx={9.5} ry={6.5} fill="#FFFFFF" />
            <circle cx={18 + lookX * 0.45} cy={-57} r={5.5} fill="#3B2921" />
            <circle cx={16 + lookX * 0.45} cy={-59} r={2} fill="#FFFFFF" />
            <path d="M 8 -58 Q 18 -66 28 -59" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        )}

        <path d="M 0 -46 L -1.5 -40 L 1.5 -39" fill="none" stroke={SKIN_SHADE_S} strokeWidth={2.2} strokeLinecap="round" />

        {/* Mouth */}
        {m > 0.08 ? (
          <ellipse cx={0} cy={-27} rx={5.5 + m * 3.5} ry={2.5 + m * 5.2} fill="#8C4848" stroke={INK} strokeWidth={2.2} />
        ) : mood === "warm" ? (
          <path d="M -10 -29 Q 0 -20 10 -29" fill="none" stroke={INK} strokeWidth={2.9} strokeLinecap="round" />
        ) : mood === "sad" ? (
          <path d="M -8 -24 Q 0 -30 8 -24" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        ) : (
          <line x1={-7} y1={-27} x2={7} y2={-27} stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        )}

        {/* Swept-up / Textured Two-Block Bangs (Completely fresh silhouette!) */}
        <path
          d="M -42 -66 C -48 -118, -6 -130, 38 -112 C 50 -96, 46 -72, 40 -64 L 30 -82 L 16 -72 L 4 -96 L -12 -74 L -26 -88 L -36 -70 Z"
          fill="#3B2B24"
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        <path d="M -22 -102 Q 2 -112 24 -98" fill="none" stroke="#FFFFFF" strokeWidth={2.8} strokeLinecap="round" opacity={0.25} />
      </g>
    </g>
  );
};
