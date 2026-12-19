import React from "react";
import { AbsoluteFill } from "remotion";

const INK = "#221C1A";

// ============================================================================
// 1. NEW BACKGROUNDS — AESTHETIC COFFEE SHOP & NIGHT CITY BALCONY
// ============================================================================

export const BgCoffeeShopRain: React.FC<{ frame: number }> = ({ frame }) => {
  const glowPulse = 0.88 + Math.sin(frame * 0.06) * 0.12;
  const rainDrops = Array.from({ length: 28 }, (_, i) => {
    const x = 140 + ((i * 31) % 800);
    const y = 210 + (((frame * (4 + (i % 3)) + i * 53) % 580));
    return { x, y, len: 18 + (i % 4) * 7 };
  });

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id="cafeWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2A201B" />
            <stop offset="55%" stopColor="#3D2E25" />
            <stop offset="100%" stopColor="#241B16" />
          </linearGradient>
          <linearGradient id="cafeRainSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B4D63" />
            <stop offset="60%" stopColor="#5D6F82" />
            <stop offset="100%" stopColor="#8A7968" />
          </linearGradient>
          <radialGradient id="edisonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE4A3" stopOpacity={0.75 * glowPulse} />
            <stop offset="50%" stopColor="#F5A642" stopOpacity={0.22 * glowPulse} />
            <stop offset="100%" stopColor="#F5A642" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm wood-toned cafe interior wall */}
        <rect width="1080" height="1920" fill="url(#cafeWall)" />
        {/* Vertical wood slats on left & right */}
        {Array.from({ length: 14 }, (_, i) => (
          <rect
            key={i}
            x={i * 80}
            y={0}
            width="6"
            height="1920"
            fill="#1D1511"
            opacity="0.38"
          />
        ))}

        {/* Large rain-streaked cafe window */}
        <rect x="120" y="190" width="840" height="620" rx="12" fill="url(#cafeRainSky)" stroke="#1D1511" strokeWidth="14" />
        {/* Distant city buildings through window */}
        <rect x="150" y="470" width="110" height="330" fill="#2A3647" opacity="0.7" />
        <rect x="290" y="390" width="140" height="410" fill="#232E3D" opacity="0.75" />
        <rect x="470" y="500" width="130" height="300" fill="#2C394A" opacity="0.7" />
        <rect x="640" y="420" width="150" height="380" fill="#243040" opacity="0.78" />
        <rect x="815" y="480" width="120" height="320" fill="#2B3748" opacity="0.7" />
        {/* Warm bokeh street lamps outside */}
        <circle cx="230" cy="690" r="24" fill="#FFD27D" opacity="0.45" />
        <circle cx="520" cy="710" r="18" fill="#FF9E6D" opacity="0.4" />
        <circle cx="770" cy="680" r="26" fill="#FFE09E" opacity="0.45" />
        {/* Rain streaks on glass */}
        {rainDrops.map((d, i) => (
          <line
            key={i}
            x1={d.x}
            y1={d.y}
            x2={d.x - 4}
            y2={d.y + d.len}
            stroke="#DCE8F5"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.48"
          />
        ))}
        {/* Window mullions */}
        <line x1="400" y1="190" x2="400" y2="810" stroke="#1D1511" strokeWidth="10" />
        <line x1="680" y1="190" x2="680" y2="810" stroke="#1D1511" strokeWidth="10" />
        <line x1="120" y1="530" x2="960" y2="530" stroke="#1D1511" strokeWidth="10" />

        {/* Hanging Edison pendant lamps */}
        {[240, 540, 840].map((lx, idx) => (
          <g key={idx}>
            <line x1={lx} y1="0" x2={lx} y2={155 + (idx % 2) * 35} stroke="#14100E" strokeWidth="4" />
            <circle cx={lx} cy={175 + (idx % 2) * 35} r="135" fill="url(#edisonGlow)" />
            <path
              d={`M ${lx - 26} ${155 + (idx % 2) * 35} L ${lx + 26} ${155 + (idx % 2) * 35} L ${lx + 18} ${135 + (idx % 2) * 35} L ${lx - 18} ${135 + (idx % 2) * 35} Z`}
              fill="#1E1815"
            />
            <ellipse cx={lx} cy={174 + (idx % 2) * 35} rx="12" ry="18" fill="#FFF1C2" />
          </g>
        ))}

        {/* Chalkboard menu sign on upper left */}
        <rect x="42" y="855" width="220" height="140" rx="8" fill="#1C2023" stroke="#6E4E37" strokeWidth="7" />
        <text x="152" y="905" textAnchor="middle" fill="#F2E4C9" fontSize="22" fontWeight="700" fontFamily="Georgia, serif">
          KOPI SENJA
        </text>
        <line x1="72" y1="922" x2="232" y2="922" stroke="#D4A857" strokeWidth="2" opacity="0.6" />
        <text x="152" y="955" textAnchor="middle" fill="#C9BCA6" fontSize="16" fontFamily="sans-serif">
          LATTE • V60 • MATCHA
        </text>

        {/* Potted indoor monstera plant on right */}
        <rect x="920" y="910" width="95" height="90" rx="10" fill="#A65E3E" stroke={INK} strokeWidth="4" />
        <ellipse cx="965" cy="870" rx="46" ry="26" transform="rotate(-25 965 870)" fill="#36593C" />
        <ellipse cx="995" cy="855" rx="42" ry="24" transform="rotate(20 995 855)" fill="#456E4B" />
        <ellipse cx="940" cy="840" rx="38" ry="22" transform="rotate(-48 940 840)" fill="#2D4A32" />

        {/* Lower wainscoting + warm floor */}
        <rect x="0" y="1010" width="1080" height="910" fill="#2A1F19" />
        <line x1="0" y1="1010" x2="1080" y2="1010" stroke="#5A4131" strokeWidth="8" />

        {/* Cozy wooden booth bench behind characters */}
        <rect x="60" y="1095" width="960" height="220" rx="22" fill="#4E3426" stroke={INK} strokeWidth="5" />
        <rect x="82" y="1118" width="916" height="175" rx="14" fill="#634231" />
      </svg>
    </AbsoluteFill>
  );
};

export const CafeTableForeground: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    {/* Wooden table top */}
    <rect x="40" y="1385" width="1000" height="535" rx="18" fill="#5D3E2B" stroke={INK} strokeWidth="6" />
    <rect x="40" y="1385" width="1000" height="44" rx="12" fill="#77513A" />
    {/* Iced coffee cup (left - Bagas) */}
    <path d="M 240 1315 L 296 1315 L 286 1412 L 250 1412 Z" fill="#D9B796" stroke={INK} strokeWidth="3.5" />
    <path d="M 244 1345 L 292 1345 L 286 1412 L 250 1412 Z" fill="#6B4228" opacity="0.85" />
    <line x1="274" y1="1272" x2="268" y2="1335" stroke="#2B2B2B" strokeWidth="4.5" strokeLinecap="round" />
    {/* Hot ceramic mug (center - Raka) */}
    <rect x="520" y="1348" width="66" height="62" rx="10" fill="#EFE7DA" stroke={INK} strokeWidth="3.5" />
    <path d="M 586 1360 Q 608 1360 608 1378 Q 608 1396 586 1396" fill="none" stroke="#EFE7DA" strokeWidth="7" />
    {/* Matcha latte glass (right - Sinta) */}
    <path d="M 790 1322 L 844 1322 L 836 1412 L 798 1412 Z" fill="#A9C79B" stroke={INK} strokeWidth="3.5" />
    <line x1="822" y1="1282" x2="816" y2="1338" stroke="#E8E1D3" strokeWidth="4.5" strokeLinecap="round" />
    {/* Smartphone lying on table near Raka */}
    <rect x="415" y="1396" width="76" height="22" rx="6" fill="#181C24" stroke="#4D596B" strokeWidth="2" />
  </svg>
);

export const BgCityOverpassNight: React.FC<{ frame: number }> = ({ frame }) => {
  const rain = Array.from({ length: 48 }, (_, i) => {
    const x = ((i * 67 + frame * 5) % 1160) - 40;
    const y = ((i * 97 + frame * (22 + (i % 5) * 3)) % 1980) - 60;
    return { x, y, len: 28 + (i % 4) * 10 };
  });

  const bokeh = [
    { x: 160, y: 840, r: 34, c: "#FFAE5C" },
    { x: 265, y: 920, r: 22, c: "#6EC3FF" },
    { x: 420, y: 860, r: 40, c: "#FF6B8B" },
    { x: 640, y: 895, r: 28, c: "#FFD57E" },
    { x: 810, y: 830, r: 44, c: "#74C7FF" },
    { x: 935, y: 910, r: 30, c: "#FF9F5A" },
  ];

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <linearGradient id="nightSkyCity" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090E1C" />
            <stop offset="48%" stopColor="#142038" />
            <stop offset="82%" stopColor="#1E2C47" />
            <stop offset="100%" stopColor="#101726" />
          </linearGradient>
        </defs>

        <rect width="1080" height="1920" fill="url(#nightSkyCity)" />

        {/* Distant skyscraper silhouettes */}
        {[
          { x: 20, w: 120, h: 660 },
          { x: 155, w: 150, h: 780 },
          { x: 330, w: 130, h: 610 },
          { x: 485, w: 175, h: 830 },
          { x: 685, w: 140, h: 710 },
          { x: 845, w: 190, h: 770 },
        ].map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={1180 - b.h} width={b.w} height={b.h} fill="#0E1627" stroke="#1D2B44" strokeWidth="2" />
            {Array.from({ length: 12 }, (_, w) => (
              <rect
                key={w}
                x={b.x + 18 + (w % 3) * 34}
                y={1180 - b.h + 45 + Math.floor(w / 3) * 68}
                width="16"
                height="24"
                fill={(w + i) % 3 === 0 ? "#FFD782" : "#7EC4FF"}
                opacity={0.22 + ((w + i) % 4) * 0.1}
              />
            ))}
          </g>
        ))}

        {/* Dreamy city traffic bokeh */}
        {bokeh.map((b, i) => (
          <circle
            key={i}
            cx={b.x + Math.sin(frame * 0.02 + i) * 6}
            cy={b.y}
            r={b.r}
            fill={b.c}
            opacity={0.22 + Math.sin(frame * 0.05 + i) * 0.06}
          />
        ))}

        {/* Wet overpass concrete deck & glowing streetlamp */}
        <rect x="0" y="1280" width="1080" height="640" fill="#131B2A" />
        {/* Metallic overpass handrail behind character */}
        <rect x="0" y="1060" width="1080" height="16" fill="#324159" stroke={INK} strokeWidth="3" />
        <rect x="0" y="1145" width="1080" height="10" fill="#28354A" />
        <rect x="0" y="1225" width="1080" height="10" fill="#28354A" />
        {[120, 360, 600, 840, 1020].map((px) => (
          <rect key={px} x={px} y="1060" width="14" height="230" fill="#253145" />
        ))}

        {/* Warm sodium overpass streetlamp top right */}
        <rect x="930" y="120" width="16" height="1180" fill="#1C2638" />
        <path d="M 930 140 Q 830 110 770 155" fill="none" stroke="#1C2638" strokeWidth="14" strokeLinecap="round" />
        <circle cx="775" cy="175" r="145" fill="#FFCA7A" opacity="0.16" />
        <ellipse cx="775" cy="162" rx="34" ry="12" fill="#FFE6B0" />

        {/* Falling night rain */}
        {rain.map((r, i) => (
          <line
            key={i}
            x1={r.x}
            y1={r.y}
            x2={r.x - 6}
            y2={r.y + r.len}
            stroke="#B6D2F2"
            strokeWidth="2.2"
            opacity="0.35"
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. VIRAL TIKTOK MEME PROP — "ABOUT YOU" POSE ON TOP OF A CAR AT THE BUS STOP
// ============================================================================

export const AboutYouCarRoofGuy: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1, frame }) => {
  const sway = Math.sin(frame * 0.08) * 3.5;
  const jacketFlap = Math.sin(frame * 0.28) * 6;
  const hazardOn = Math.floor(frame / 14) % 2 === 0;
  const noteFloat = (frame * 1.4) % 60;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Dramatic subtle spotlight cone from sky onto him for comedic contrast */}
      <polygon
        points="-25,-340 25,-340 125,35 -125,35"
        fill="#DCEAFF"
        opacity={0.07 + Math.sin(frame * 0.09) * 0.02}
      />

      {/* Ground shadow under car */}
      <ellipse cx="0" cy="48" rx="185" ry="20" fill="#070B12" opacity="0.65" />

      {/* Parked Sedan Car (Side Profile) */}
      <g>
        {/* Car body lower */}
        <path
          d="M -175 26 L -170 -16 Q -158 -30 -122 -32 L -75 -74 Q -52 -90 25 -90 L 82 -74 L 146 -32 Q 174 -26 178 4 L 176 28 Z"
          fill="#4A5769"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Metallic car roof highlight */}
        <path d="M -68 -72 L 66 -72 L 54 -84 L -50 -84 Z" fill="#708199" opacity="0.7" />
        {/* Windows */}
        <path d="M -66 -32 L -46 -70 L 8 -70 L 8 -32 Z" fill="#1B2638" stroke={INK} strokeWidth="3" />
        <path d="M 16 -32 L 16 -70 L 62 -70 L 96 -32 Z" fill="#1B2638" stroke={INK} strokeWidth="3" />
        {/* Headlight & Taillight + Blinking Hazard Lights */}
        <rect x="156" y="-12" width="20" height="14" rx="4" fill={hazardOn ? "#FFB830" : "#D6E4F0"} />
        <rect x="-174" y="-12" width="18" height="14" rx="4" fill={hazardOn ? "#FF9F1C" : "#C93B3B"} />
        {hazardOn && (
          <>
            <circle cx="166" cy="-5" r="28" fill="#FFB830" opacity="0.34" />
            <circle cx="-165" cy="-5" r="26" fill="#FF8C1A" opacity="0.32" />
          </>
        )}
        {/* Wheels */}
        <circle cx="-106" cy="28" r="28" fill="#181D24" stroke={INK} strokeWidth="4" />
        <circle cx="-106" cy="28" r="13" fill="#8A99AD" />
        <circle cx="108" cy="28" r="28" fill="#181D24" stroke={INK} strokeWidth="4" />
        <circle cx="108" cy="28" r="13" fill="#8A99AD" />
      </g>

      {/* THE GUY STANDING ON THE CAR ROOF DOING THE "ABOUT YOU" POSE */}
      <g transform={`translate(0, -88) rotate(${sway * 0.45})`}>
        {/* Legs planted wide on car roof */}
        <path d="M -8 -60 L -22 0" stroke="#1E2530" strokeWidth="14" strokeLinecap="round" />
        <path d="M 8 -60 L 22 0" stroke="#1E2530" strokeWidth="14" strokeLinecap="round" />
        {/* Sneakers */}
        <ellipse cx="-24" cy="2" rx="11" ry="5" fill="#E8ECEF" stroke={INK} strokeWidth="2" />
        <ellipse cx="24" cy="2" rx="11" ry="5" fill="#E8ECEF" stroke={INK} strokeWidth="2" />

        {/* Flapping open coat / jacket tails */}
        <path
          d={`M -16 -112 Q ${-42 - jacketFlap} -82 ${-48 - jacketFlap} -50 L -14 -56 Z`}
          fill="#263142"
          stroke={INK}
          strokeWidth="3"
        />
        <path
          d={`M 16 -112 Q ${42 + jacketFlap} -82 ${48 + jacketFlap} -50 L 14 -56 Z`}
          fill="#263142"
          stroke={INK}
          strokeWidth="3"
        />

        {/* Torso leaning back slightly in full emo euphoria */}
        <path
          d="M -17 -116 L 17 -116 L 13 -56 L -13 -56 Z"
          fill="#E9E5DC"
          stroke={INK}
          strokeWidth="3"
        />

        {/* Both arms spread WIDE OPEN to the sky (iconic About You pose!) */}
        <path
          d={`M -16 -110 Q -54 ${-124 + sway} -86 ${-154 - sway}`}
          fill="none"
          stroke="#263142"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx={-88} cy={-156 - sway} r="6.5" fill="#F2C8A8" stroke={INK} strokeWidth="2" />
        <path
          d={`M 16 -110 Q 54 ${-124 - sway} 86 ${-154 + sway}`}
          fill="none"
          stroke="#263142"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx={88} cy={-156 + sway} r="6.5" fill="#F2C8A8" stroke={INK} strokeWidth="2" />

        {/* Head tilted back dramatically facing the rain sky */}
        <g transform="translate(0, -138) rotate(-22)">
          <circle cx="0" cy="0" r="19" fill="#F2C8A8" stroke={INK} strokeWidth="3" />
          {/* Messy wet hair */}
          <path
            d="M -20 -4 Q -16 -24 2 -23 Q 20 -22 20 -2 Q 10 -12 -4 -10 Z"
            fill="#1A1614"
          />
          {/* Eyes closed singing intensely */}
          <path d="M 3 -4 Q 8 -7 12 -4" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          {/* Open mouth singing "DO YOU THINK I HAVE FORGOTTEN" */}
          <ellipse cx="9" cy="6" rx="4.5" ry="5.5" fill="#8C2F39" stroke={INK} strokeWidth="1.8" />
        </g>

        {/* Tiny floating music note drifting up from him */}
        <text
          x={28 + Math.sin(frame * 0.1) * 8}
          y={-172 - noteFloat}
          fill="#FFE8A3"
          fontSize="22"
          fontWeight="700"
          opacity={Math.max(0, 1 - noteFloat / 60) * 0.85}
        >
          ♪
        </text>
      </g>
    </g>
  );
};

// ============================================================================
// 3. SLEEK MANHWA/WEBTOON CASUAL / ADULT CHARACTERS (SAME PROPORTIONS AS WEBTOON SCHOOL 2D!)
// Coordinate system: waist at y=0, top of head at y=-225, shoes at y=+225 (full-body!)
// ============================================================================

const SKIN = "#FCE3CE";
const SKIN_SHADE = "#EABFA1";

export const WebtoonRakaCasual: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: "neutral" | "sad" | "warm";
  lookX?: number;
  mouthOpen?: number;
  frame: number;
  holdingPhone?: boolean;
}> = ({ x, y, scale = 1, mood = "neutral", lookX = 0, mouthOpen = 0, frame, holdingPhone = false }) => {
  const breathe = Math.sin(frame * 0.07) * 2.2;
  const blink = frame % 126 >= 122;
  const m = Math.max(0, Math.min(1, mouthOpen));
  const headTilt = mood === "sad" ? 3.5 : Math.sin(frame * 0.03) * 1.3;

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      {/* Soft Ground Shadow */}
      <ellipse cx={0} cy={225} rx={68} ry={13} fill="rgba(12, 16, 26, 0.3)" />

      {/* SLENDER MANHWA LEGS (Charcoal relaxed cargo trousers + clean dark/white sneakers) */}
      <path d="M -38 42 L -41 202 L -8 202 L -2 64 Z" fill="#272D38" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 38 42 L 41 202 L 8 202 L 2 64 Z" fill="#272D38" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <line x1={-22} y1={78} x2={-24} y2={194} stroke="#1B2029" strokeWidth={2.5} opacity={0.65} />
      <line x1={22} y1={78} x2={24} y2={194} stroke="#1B2029" strokeWidth={2.5} opacity={0.65} />
      {/* Sneakers */}
      <path d="M -42 200 L -8 200 L -4 218 Q -28 225 -52 216 Z" fill="#1E222B" stroke={INK} strokeWidth={3.4} />
      <path d="M -52 214 Q -28 222 -4 214 L -4 222 Q -28 229 -52 222 Z" fill="#FAF8F4" stroke={INK} strokeWidth={2.4} />
      <path d="M 8 200 L 42 200 L 52 216 Q 28 225 4 218 Z" fill="#1E222B" stroke={INK} strokeWidth={3.4} />
      <path d="M 4 214 Q 28 222 52 214 L 52 222 Q 28 229 4 222 Z" fill="#FAF8F4" stroke={INK} strokeWidth={2.4} />

      {/* TORSO: Cream inner tee + Open Dark Olive Bomber Jacket */}
      <path d="M -42 -104 L 42 -104 L 44 54 Q 0 62 -44 54 Z" fill="#F2ECE1" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      {/* Open Olive Bomber Jacket panels */}
      <path d="M -55 -102 Q -38 -112 -20 -104 L -17 56 L -50 52 Q -58 0 -55 -102 Z" fill="#324239" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 55 -102 Q 38 -112 20 -104 L 17 56 L 50 52 Q 58 0 55 -102 Z" fill="#324239" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {/* Bomber ribbed hem & pockets */}
      <rect x={-48} y={14} width={22} height={24} rx={4} fill="#28362E" stroke={INK} strokeWidth={2.2} />
      <rect x={26} y={14} width={22} height={24} rx={4} fill="#28362E" stroke={INK} strokeWidth={2.2} />
      {/* Over-ear headphones resting around neck */}
      <path d="M -26 -98 Q 0 -76 26 -98" fill="none" stroke="#1E232D" strokeWidth={6} strokeLinecap="round" />
      <rect x={-35} y={-100} width={14} height={22} rx={6} fill="#181C24" stroke="#6E7C91" strokeWidth={2.2} />
      <rect x={21} y={-100} width={14} height={22} rx={6} fill="#181C24" stroke="#6E7C91" strokeWidth={2.2} />

      {/* ARMS */}
      <path d="M -52 -96 Q -68 -24 -52 44" fill="none" stroke="#324239" strokeWidth={24} strokeLinecap="round" />
      <path d="M -52 -96 Q -68 -24 -52 44" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      {!holdingPhone ? (
        <>
          <path d="M 52 -96 Q 68 -24 56 48" fill="none" stroke="#324239" strokeWidth={24} strokeLinecap="round" />
          <path d="M 52 -96 Q 68 -24 56 48" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
          <circle cx={56} cy={56} r={10.5} fill={SKIN} stroke={INK} strokeWidth={3} />
        </>
      ) : (
        <g>
          <path d="M 52 -96 Q 74 -34 40 -12" fill="none" stroke="#324239" strokeWidth={24} strokeLinecap="round" />
          <path d="M 52 -96 Q 74 -34 40 -12" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
          <g transform="translate(32, -24) rotate(-14)">
            <rect x={-14} y={-24} width={28} height={48} rx={6} fill="#181F2B" stroke="#85A7D6" strokeWidth={2.4} />
            <rect x={-10} y={-18} width={20} height={35} rx={3} fill="#B8D7FF" opacity={0.78} />
          </g>
          <circle cx={40} cy={-12} r={10.5} fill={SKIN} stroke={INK} strokeWidth={3} />
        </g>
      )}

      {/* NECK & HEAD (Exact sleek Manhwa jawline!) */}
      <g transform={`translate(0, -104) rotate(${headTilt})`}>
        <rect x={-13} y={-24} width={26} height={30} rx={8} fill={SKIN} stroke={INK} strokeWidth={3} />
        <path d="M -13 -16 Q 0 -6 13 -16 L 13 -24 L -13 -24 Z" fill={SKIN_SHADE} opacity={0.7} />

        <ellipse cx={-39} cy={-56} rx={6.5} ry={11} fill={SKIN} stroke={INK} strokeWidth={2.8} />
        <ellipse cx={39} cy={-56} rx={6.5} ry={11} fill={SKIN} stroke={INK} strokeWidth={2.8} />

        {/* Back wolf-cut hair */}
        <path d="M -46 -64 C -52 -124, 52 -124, 46 -64 L 48 -32 L -48 -32 Z" fill="#201F26" stroke={INK} strokeWidth={3.5} />

        {/* Tapered Manhwa Face */}
        <path
          d="M -37 -74 C -37 -108, 37 -108, 37 -74 L 35 -50 C 31 -28, 14 -14, 0 -12 C -14 -14, -31 -28, -35 -50 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />

        {/* Eyebrows */}
        <path d={mood === "sad" ? "M -28 -68 Q -18 -72 -10 -75" : "M -29 -73 Q -19 -76 -9 -73"} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        <path d={mood === "sad" ? "M 28 -68 Q 18 -72 10 -75" : "M 9 -73 Q 19 -76 29 -73"} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />

        {/* Sleek Almond Webtoon Eyes */}
        {blink ? (
          <g>
            <path d="M -27 -57 Q -18 -54 -9 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M 9 -57 Q 18 -54 27 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx={-18} cy={-57} rx={9.5} ry={6.5} fill="#FFFFFF" />
            <circle cx={-18 + lookX * 0.45} cy={-57} r={5.5} fill="#2B2420" />
            <circle cx={-20 + lookX * 0.45} cy={-59} r={2} fill="#FFFFFF" />
            <path d="M -28 -59 Q -18 -66 -8 -58" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
            <ellipse cx={18} cy={-57} rx={9.5} ry={6.5} fill="#FFFFFF" />
            <circle cx={18 + lookX * 0.45} cy={-57} r={5.5} fill="#2B2420" />
            <circle cx={16 + lookX * 0.45} cy={-59} r={2} fill="#FFFFFF" />
            <path d="M 8 -58 Q 18 -66 28 -59" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        )}

        {/* Nose hint */}
        <path d="M 0 -46 L -1.5 -40 L 1.5 -39" fill="none" stroke={SKIN_SHADE} strokeWidth={2.2} strokeLinecap="round" />

        {/* Audio-driven Lip-Sync Mouth */}
        {m > 0.08 ? (
          <ellipse cx={0} cy={-27} rx={5.5 + m * 3.5} ry={2.5 + m * 5.2} fill="#8C4848" stroke={INK} strokeWidth={2.2} />
        ) : mood === "warm" ? (
          <path d="M -9 -28 Q 0 -22 9 -28" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        ) : mood === "sad" ? (
          <path d="M -8 -24 Q 0 -30 8 -24" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        ) : (
          <line x1={-7} y1={-27} x2={7} y2={-27} stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        )}

        {/* Mature Comma / Parted Webtoon Bangs */}
        <path
          d="M -44 -60 C -50 -116, 4 -128, 44 -102 C 52 -86, 48 -66, 42 -56 L 34 -76 L 22 -64 L 10 -88 L 2 -66 L -10 -84 L -24 -64 L -36 -74 Z"
          fill="#201F26"
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        <path d="M -24 -98 Q 0 -108 24 -95" fill="none" stroke="#FFFFFF" strokeWidth={2.8} strokeLinecap="round" opacity={0.22} />
      </g>
    </g>
  );
};

export const WebtoonNaraCasual: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: "warm" | "neutral";
  lookX?: number;
  mouthOpen?: number;
  frame: number;
  withUmbrella?: boolean;
  walking?: boolean;
}> = ({ x, y, scale = 1, mood = "warm", lookX = 0, mouthOpen = 0, frame, withUmbrella = false, walking = false }) => {
  const breathe = Math.sin(frame * 0.07 + 1.1) * 2.2;
  const walkSwing = walking ? Math.sin(frame * 0.2) * 14 : 0;
  const walkBob = walking ? Math.abs(Math.sin(frame * 0.2)) * -4 : 0;
  const blink = (frame + 38) % 122 >= 118;
  const m = Math.max(0, Math.min(1, mouthOpen));
  const hairSway = Math.sin(frame * 0.05) * 3.5;

  return (
    <g transform={`translate(${x}, ${y + breathe + walkBob}) scale(${scale})`}>
      {/* Soft Ground Shadow */}
      <ellipse cx={0} cy={222} rx={58} ry={12} fill="rgba(12, 16, 26, 0.28)" />

      {/* Optional Clear Rain Umbrella */}
      {withUmbrella && (
        <g transform="translate(8, -285)">
          <path d="M -126 42 Q 0 -54 126 42 Z" fill="#DDF0FF" opacity={0.48} stroke="#98B5CC" strokeWidth={3.8} />
          <line x1={0} y1={-8} x2={0} y2={282} stroke="#CBD6E2" strokeWidth={4.5} />
        </g>
      )}

      {/* LONG FLOWING CHESTNUT BACK HAIR */}
      <path
        d={`M -48 -164 C -68 -90, ${-72 + hairSway} 12, ${-56 + hairSway} 46 L ${56 + hairSway} 46 C ${72 + hairSway} 12, 68 -90, 48 -164 Z`}
        fill="#4A3228"
        stroke={INK}
        strokeWidth={3.4}
        strokeLinejoin="round"
      />

      {/* SLENDER MANHWA LEGS & ANKLE BOOTS (With smooth walk cycle) */}
      <g transform={`translate(${walkSwing * 0.5}, 0)`}>
        <path d="M -28 112 L -31 198 L -11 198 L -8 112 Z" fill={SKIN} stroke={INK} strokeWidth={3.2} />
        <path d="M -34 196 L -10 196 L -6 218 Q -24 225 -40 216 Z" fill="#3E2A22" stroke={INK} strokeWidth={3.2} />
      </g>
      <g transform={`translate(${-walkSwing * 0.5}, 0)`}>
        <path d="M 28 112 L 31 198 L 11 198 L 8 112 Z" fill={SKIN} stroke={INK} strokeWidth={3.2} />
        <path d="M 10 196 L 34 196 L 40 216 Q 24 225 6 218 Z" fill="#3E2A22" stroke={INK} strokeWidth={3.2} />
      </g>

      {/* ARMS */}
      <path d="M -44 -94 Q -62 -26 -46 38" fill="none" stroke="#DEC7A6" strokeWidth={20} strokeLinecap="round" />
      <path d="M -44 -94 Q -62 -26 -46 38" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx={-46} cy={45} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8} />
      <path d="M 44 -94 Q 60 -36 14 -14" fill="none" stroke="#DEC7A6" strokeWidth={20} strokeLinecap="round" />
      <path d="M 44 -94 Q 60 -36 14 -14" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx={10} cy={-12} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8} />

      {/* TORSO: Belted Beige Trench Coat over dark knit dress */}
      <path d="M -42 -102 L 42 -102 L 58 122 Q 0 132 -58 122 Z" fill="#DEC7A6" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M -16 -102 L 16 -102 L 14 122 L -14 122 Z" fill="#3B2E29" />
      {/* Trench belt & lapels */}
      <rect x={-46} y={24} width={92} height={10} rx={3} fill="#C2A780" stroke={INK} strokeWidth={2.4} />
      <path d="M -38 -100 L -14 -52 L -32 120" fill="none" stroke="#A88E68" strokeWidth={2.8} />
      <path d="M 38 -100 L 14 -52 L 32 120" fill="none" stroke="#A88E68" strokeWidth={2.8} />
      {/* Cream canvas tote bag */}
      <path d="M 32 -98 L 48 26" stroke="#F5EFE6" strokeWidth={6.5} strokeLinecap="round" />
      <rect x={34} y={24} width={38} height={46} rx={5} fill="#F5EFE6" stroke={INK} strokeWidth={2.8} />

      {/* NECK & HEAD (Sleek feminine Manhwa jawline!) */}
      <g transform="translate(0, -102)">
        <rect x={-11} y={-22} width={22} height={26} rx={7} fill={SKIN} stroke={INK} strokeWidth={2.8} />
        <path d="M -11 -14 Q 0 -5 11 -14 L 11 -22 L -11 -22 Z" fill={SKIN_SHADE} opacity={0.65} />

        <path
          d="M -35 -72 C -35 -104, 35 -104, 35 -72 L 33 -48 C 29 -28, 12 -14, 0 -12 C -12 -14, -29 -28, -33 -48 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />

        {/* Soft blush */}
        <ellipse cx={-21} cy={-44} rx={8} ry={3.8} fill="#F49D9D" opacity={0.38} />
        <ellipse cx={21} cy={-44} rx={8} ry={3.8} fill="#F49D9D" opacity={0.38} />

        {/* Feminine Almond Webtoon Eyes */}
        {blink ? (
          <g>
            <path d="M -25 -56 Q -17 -60 -9 -56" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
            <path d="M 9 -56 Q 17 -60 25 -56" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx={-17} cy={-56} rx={9} ry={7} fill="#FFFFFF" />
            <circle cx={-17 + lookX * 0.45} cy={-56} r={5.4} fill="#5A3928" />
            <circle cx={-19 + lookX * 0.45} cy={-58} r={2.1} fill="#FFFFFF" />
            <path d="M -27 -58 Q -17 -66 -7 -57" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
            <ellipse cx={17} cy={-56} rx={9} ry={7} fill="#FFFFFF" />
            <circle cx={17 + lookX * 0.45} cy={-56} r={5.4} fill="#5A3928" />
            <circle cx={15 + lookX * 0.45} cy={-58} r={2.1} fill="#FFFFFF" />
            <path d="M 7 -57 Q 17 -66 27 -58" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
          </g>
        )}

        <path d="M 0 -46 L -1.2 -41 L 1.2 -40" fill="none" stroke={SKIN_SHADE} strokeWidth={2} strokeLinecap="round" />

        {m > 0.08 ? (
          <ellipse cx={0} cy={-27} rx={5 + m * 3.5} ry={2.4 + m * 5} fill="#A34852" stroke={INK} strokeWidth={2.2} />
        ) : mood === "warm" ? (
          <path d="M -8 -28 Q 0 -22 8 -28" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        ) : (
          <line x1={-7} y1={-27} x2={7} y2={-27} stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
        )}

        {/* Soft Curtain Bangs + Gold Hairclip */}
        <path
          d="M -42 -58 C -46 -112, 46 -112, 42 -58 L 36 -74 L 22 -64 L 6 -82 L -10 -66 L -28 -76 Z"
          fill="#4A3228"
          stroke={INK}
          strokeWidth={3.3}
          strokeLinejoin="round"
        />
        <path d="M -22 -94 Q 0 -104 22 -93" fill="none" stroke="#FFFFFF" strokeWidth={2.6} strokeLinecap="round" opacity={0.22} />
        <rect x={18} y={-84} width={15} height={4.2} rx={2} transform="rotate(18 18 -84)" fill="#E6B95E" />
      </g>
    </g>
  );
};

export const WebtoonBagasCasual: React.FC<{
  x: number;
  y: number;
  scale?: number;
  lookX?: number;
  mouthOpen?: number;
  frame: number;
}> = ({ x, y, scale = 1, lookX = 0, mouthOpen = 0, frame }) => {
  const breathe = Math.sin(frame * 0.07 + 0.5) * 2.2;
  const blink = (frame + 65) % 118 >= 114;
  const m = Math.max(0, Math.min(1, mouthOpen));

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      {/* Legs & Sneakers */}
      <path d="M -38 42 L -41 202 L -8 202 L -2 64 Z" fill="#324663" stroke={INK} strokeWidth={3.5} />
      <path d="M 38 42 L 41 202 L 8 202 L 2 64 Z" fill="#324663" stroke={INK} strokeWidth={3.5} />
      <path d="M -42 200 L -8 200 L -4 218 Q -28 225 -52 216 Z" fill="#E8E4DC" stroke={INK} strokeWidth={3.2} />
      <path d="M 8 200 L 42 200 L 52 216 Q 28 225 4 218 Z" fill="#E8E4DC" stroke={INK} strokeWidth={3.2} />

      {/* Torso: Charcoal tee + Open Red-Brown Flannel */}
      <path d="M -42 -104 L 42 -104 L 44 54 Q 0 62 -44 54 Z" fill="#252830" stroke={INK} strokeWidth={3.4} />
      <path d="M -56 -102 Q -38 -112 -20 -104 L -17 56 L -50 52 Q -58 0 -56 -102 Z" fill="#8C3B32" stroke={INK} strokeWidth={3.5} />
      <path d="M 56 -102 Q 38 -112 20 -104 L 17 56 L 50 52 Q 58 0 56 -102 Z" fill="#8C3B32" stroke={INK} strokeWidth={3.5} />
      <line x1={-40} y1={-88} x2={-40} y2={50} stroke="#4D1E19" strokeWidth={4} opacity={0.5} />
      <line x1={40} y1={-88} x2={40} y2={50} stroke="#4D1E19" strokeWidth={4} opacity={0.5} />

      {/* Arms */}
      <path d="M -54 -96 Q -68 -24 -52 44" fill="none" stroke="#8C3B32" strokeWidth={24} strokeLinecap="round" />
      <path d="M -54 -96 Q -68 -24 -52 44" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M 54 -96 Q 68 -24 54 44" fill="none" stroke="#8C3B32" strokeWidth={24} strokeLinecap="round" />
      <path d="M 54 -96 Q 68 -24 54 44" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />

      {/* Neck & Head */}
      <g transform="translate(0, -104)">
        <rect x={-14} y={-24} width={28} height={30} rx={8} fill="#F2C8A5" stroke={INK} strokeWidth={3} />
        <path
          d="M -38 -74 C -38 -108, 38 -108, 38 -74 L 36 -50 C 32 -28, 14 -14, 0 -12 C -14 -14, -32 -28, -36 -50 Z"
          fill="#F2C8A5"
          stroke={INK}
          strokeWidth={3.4}
        />
        {/* Knit Beanie */}
        <path d="M -42 -70 C -44 -120, 44 -120, 42 -70 Z" fill="#2E3440" stroke={INK} strokeWidth={3.5} />
        <rect x={-44} y={-84} width={88} height={16} rx={7} fill="#3E4656" stroke={INK} strokeWidth={3} />

        {/* Eyebrows & Almond Eyes */}
        <path d="M -29 -71 Q -19 -74 -9 -71" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
        <path d="M 9 -71 Q 19 -74 29 -71" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
        {blink ? (
          <g>
            <path d="M -27 -56 Q -18 -53 -9 -56" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M 9 -56 Q 18 -53 27 -56" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx={-18} cy={-56} rx={9} ry={6.2} fill="#FFFFFF" />
            <circle cx={-18 + lookX * 0.45} cy={-56} r={5.2} fill="#241E1C" />
            <circle cx={-20 + lookX * 0.45} cy={-58} r={1.8} fill="#FFFFFF" />
            <path d="M -27 -58 Q -18 -65 -9 -57" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
            <ellipse cx={18} cy={-56} rx={9} ry={6.2} fill="#FFFFFF" />
            <circle cx={18 + lookX * 0.45} cy={-56} r={5.2} fill="#241E1C" />
            <circle cx={16 + lookX * 0.45} cy={-58} r={1.8} fill="#FFFFFF" />
            <path d="M 9 -57 Q 18 -65 27 -58" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
          </g>
        )}
        <path d="M 0 -46 L -1.5 -40 L 1.5 -39" fill="none" stroke="#CFA07C" strokeWidth={2.2} strokeLinecap="round" />
        {m > 0.08 ? (
          <ellipse cx={0} cy={-27} rx={6 + m * 4} ry={2.6 + m * 5.2} fill="#8C3D3D" stroke={INK} strokeWidth={2.2} />
        ) : (
          <path d="M -9 -28 Q 0 -22 9 -28" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};

export const WebtoonSintaCasual: React.FC<{
  x: number;
  y: number;
  scale?: number;
  lookX?: number;
  frame: number;
}> = ({ x, y, scale = 1, lookX = 0, frame }) => {
  const breathe = Math.sin(frame * 0.07 + 2.1) * 2.2;
  const blink = (frame + 90) % 124 >= 120;

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      {/* Short bob dark back hair */}
      <path d="M -44 -158 C -52 -118, -50 -74, -36 -66 L 36 -66 C 50 -74, 52 -118, 44 -158 Z" fill="#2A2226" stroke={INK} strokeWidth={3.4} />

      {/* Skirt, Legs & White Sneakers */}
      <path d="M -38 42 L 38 42 L 48 122 L -48 122 Z" fill="#3A404D" stroke={INK} strokeWidth={3.4} />
      <path d="M -26 122 L -29 198 L -11 198 L -8 122 Z" fill={SKIN} stroke={INK} strokeWidth={3.2} />
      <path d="M 26 122 L 29 198 L 11 198 L 8 122 Z" fill={SKIN} stroke={INK} strokeWidth={3.2} />
      <path d="M -32 196 L -10 196 L -6 216 Q -22 223 -38 214 Z" fill="#F4F2EE" stroke={INK} strokeWidth={3} />
      <path d="M 10 196 L 32 196 L 38 214 Q 22 223 6 216 Z" fill="#F4F2EE" stroke={INK} strokeWidth={3} />

      {/* Torso: Sage Knit + Blue Denim Jacket */}
      <path d="M -40 -100 L 40 -100 L 42 46 Q 0 54 -42 46 Z" fill="#D6E2D0" stroke={INK} strokeWidth={3.2} />
      <path d="M -50 -98 Q -34 -108 -18 -100 L -16 48 L -46 44 Q -54 -4 -50 -98 Z" fill="#4E6D92" stroke={INK} strokeWidth={3.4} />
      <path d="M 50 -98 Q 34 -108 18 -100 L 16 48 L 46 44 Q 54 -4 50 -98 Z" fill="#4E6D92" stroke={INK} strokeWidth={3.4} />

      {/* Arms */}
      <path d="M -48 -92 Q -62 -26 -46 38" fill="none" stroke="#4E6D92" strokeWidth={20} strokeLinecap="round" />
      <path d="M -48 -92 Q -62 -26 -46 38" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M 48 -92 Q 62 -26 46 38" fill="none" stroke="#4E6D92" strokeWidth={20} strokeLinecap="round" />
      <path d="M 48 -92 Q 62 -26 46 38" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />

      {/* Neck & Head */}
      <g transform="translate(0, -100)">
        <rect x={-11} y={-22} width={22} height={26} rx={7} fill={SKIN} stroke={INK} strokeWidth={2.8} />
        <path
          d="M -34 -72 C -34 -104, 34 -104, 34 -72 L 32 -48 C 28 -28, 12 -14, 0 -12 C -12 -14, -28 -28, -32 -48 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.4}
        />
        {blink ? (
          <g>
            <path d="M -24 -56 Q -16 -59 -8 -56" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
            <path d="M 8 -56 Q 16 -59 24 -56" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx={-16} cy={-56} rx={8.5} ry={6.5} fill="#FFFFFF" />
            <circle cx={-16 + lookX * 0.45} cy={-56} r={5} fill="#2A2024" />
            <circle cx={-18 + lookX * 0.45} cy={-58} r={1.9} fill="#FFFFFF" />
            <path d="M -25 -58 Q -16 -65 -7 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
            <ellipse cx={16} cy={-56} rx={8.5} ry={6.5} fill="#FFFFFF" />
            <circle cx={16 + lookX * 0.45} cy={-56} r={5} fill="#2A2024" />
            <circle cx={14 + lookX * 0.45} cy={-58} r={1.9} fill="#FFFFFF" />
            <path d="M 7 -57 Q 16 -65 25 -58" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        )}
        <path d="M -8 -28 Q 0 -22 8 -28" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        {/* Bob Bangs */}
        <path
          d="M -40 -58 C -44 -110, 44 -110, 40 -58 L 32 -74 L 18 -64 L 0 -80 L -18 -64 L -32 -74 Z"
          fill="#2A2226"
          stroke={INK}
          strokeWidth={3.3}
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
};
