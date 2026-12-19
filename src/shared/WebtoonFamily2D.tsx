import React from "react";
import { Easing, interpolate } from "remotion";

const INK = "#231F20";
const SKIN = "#F7DAC2";
const SKIN_SHADE = "#E0B697";

// ============================================================================
// WEBTOON IBU (GENTLE AGING MOTHER — SILVER STREAKS, WARM CARDIGAN, LOVING EYES)
// ============================================================================
export const WebtoonIbu: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mouthOpen?: number;
  lookX?: number;
  frame: number;
}> = ({ x, y, scale = 1, mouthOpen = 0, lookX = 4, frame }) => {
  const breathe = Math.sin(frame * 0.065 + 0.5) * 2;
  const blink = (frame + 28) % 128 >= 124;
  const m = Math.max(0, Math.min(1, mouthOpen));

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      <ellipse cx={0} cy={222} rx={62} ry={12} fill="rgba(16,18,28,0.22)" />
      {/* Skirt & Shoes */}
      <path d="M -42 26 L 42 26 L 52 194 L -52 194 Z" fill="#5D4C46" stroke={INK} strokeWidth={3.4} />
      <ellipse cx={-20} cy={202} rx={18} ry={9} fill="#3E2D28" stroke={INK} strokeWidth={3} />
      <ellipse cx={20} cy={202} rx={18} ry={9} fill="#3E2D28" stroke={INK} strokeWidth={3} />

      {/* Warm Terracotta-Rose Cardigan + Cream Inner Blouse */}
      <path d="M -44 -94 L 44 -94 L 46 34 Q 0 40 -46 34 Z" fill="#B87A72" stroke={INK} strokeWidth={3.5} />
      <polygon points="-18,-94 0,-42 18,-94" fill="#FAF4E8" stroke={INK} strokeWidth={2.8} />
      {/* Arms */}
      <path d="M -44 -86 Q -60 -22 -48 38" fill="none" stroke="#B87A72" strokeWidth={22} strokeLinecap="round" />
      <path d="M -44 -86 Q -60 -22 -48 38" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M 44 -86 Q 60 -22 48 38" fill="none" stroke="#B87A72" strokeWidth={22} strokeLinecap="round" />
      <path d="M 44 -86 Q 60 -22 48 38" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx={-48} cy={46} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8} />
      <circle cx={48} cy={46} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8} />

      {/* Head & Low Bun with Silver-Grey Streaks */}
      <g transform="translate(0, -98)">
        {/* Low Bun behind head */}
        <circle cx={-34} cy={-48} r={20} fill="#3F3939" stroke={INK} strokeWidth={3.2} />
        <path d="M -44 -52 Q -34 -60 -24 -50" fill="none" stroke="#B8BCC4" strokeWidth={3} strokeLinecap="round" />
        <rect x={-12} y={-22} width={24} height={26} rx={6} fill={SKIN} stroke={INK} strokeWidth={3} />
        <path
          d="M -36 -74 C -36 -108, 36 -108, 36 -74 L 34 -48 C 29 -26, 12 -14, 0 -13 C -12 -14, -29 -26, -34 -48 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.4}
        />
        {/* Gentle smile lines & warm blush */}
        <ellipse cx={-21} cy={-44} rx={9} ry={4.5} fill="#EDA09A" opacity={0.42} />
        <ellipse cx={21} cy={-44} rx={9} ry={4.5} fill="#EDA09A" opacity={0.42} />
        <path d="M -29 -54 Q -32 -48 -28 -44" fill="none" stroke={SKIN_SHADE} strokeWidth={2} />
        <path d="M 29 -54 Q 32 -48 28 -44" fill="none" stroke={SKIN_SHADE} strokeWidth={2} />
        {/* Eyes */}
        {blink ? (
          <g>
            <path d="M -25 -56 Q -17 -51 -9 -56" fill="none" stroke={INK} strokeWidth={3} />
            <path d="M 9 -56 Q 17 -51 25 -56" fill="none" stroke={INK} strokeWidth={3} />
          </g>
        ) : (
          <g>
            <circle cx={-17 + lookX * 0.4} cy={-56} r={5.8} fill="#382B26" />
            <circle cx={17 + lookX * 0.4} cy={-56} r={5.8} fill="#382B26" />
            <circle cx={-19 + lookX * 0.4} cy={-58} r={2} fill="#FFFFFF" />
            <circle cx={15 + lookX * 0.4} cy={-58} r={2} fill="#FFFFFF" />
            <path d="M -26 -62 Q -17 -67 -8 -61" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
            <path d="M 8 -61 Q 17 -67 26 -62" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
          </g>
        )}
        {/* Mouth */}
        {m > 0.08 ? (
          <ellipse cx={0} cy={-27} rx={5 + m * 3.2} ry={2.4 + m * 4.5} fill="#A45458" stroke={INK} strokeWidth={2} />
        ) : (
          <path d="M -10 -29 Q 0 -20 10 -29" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        )}
        {/* Parted Dark Hair with Soft Silver Aging Streaks */}
        <path
          d="M -40 -66 C -42 -114, 42 -114, 40 -66 Q 18 -82 0 -76 Q -18 -82 -40 -66 Z"
          fill="#3F3939"
          stroke={INK}
          strokeWidth={3.4}
        />
        <path d="M -32 -76 Q -16 -92 -4 -86" fill="none" stroke="#C4C8D0" strokeWidth={3.5} strokeLinecap="round" opacity={0.85} />
        <path d="M 10 -90 Q 26 -88 34 -74" fill="none" stroke="#C4C8D0" strokeWidth={3.5} strokeLinecap="round" opacity={0.85} />
      </g>
    </g>
  );
};

// ============================================================================
// WEBTOON AYAH (CALM AGING FATHER — SILVER TEMPLES, GLASSES, WARM POLO SHIRT)
// ============================================================================
export const WebtoonAyah: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mouthOpen?: number;
  lookX?: number;
  frame: number;
}> = ({ x, y, scale = 1, mouthOpen = 0, lookX = -4, frame }) => {
  const breathe = Math.sin(frame * 0.06 + 1.6) * 2;
  const blink = (frame + 64) % 135 >= 131;
  const m = Math.max(0, Math.min(1, mouthOpen));

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      <ellipse cx={0} cy={224} rx={68} ry={13} fill="rgba(16,18,28,0.24)" />
      {/* Trousers */}
      <path d="M -40 46 L -42 192 L -8 192 L -3 62 Z" fill="#4B4642" stroke={INK} strokeWidth={3.5} />
      <path d="M 40 46 L 42 192 L 8 192 L 3 62 Z" fill="#4B4642" stroke={INK} strokeWidth={3.5} />
      <ellipse cx={-25} cy={202} rx={22} ry={10} fill="#2E2A28" stroke={INK} strokeWidth={3.2} />
      <ellipse cx={25} cy={202} rx={22} ry={10} fill="#2E2A28" stroke={INK} strokeWidth={3.2} />

      {/* Warm Olive-Brown Collared Shirt */}
      <path d="M -54 -100 L 54 -100 L 52 56 Q 0 64 -52 56 Z" fill="#6F7A68" stroke={INK} strokeWidth={3.5} />
      <polygon points="-22,-100 0,-74 22,-100" fill="#5D6757" stroke={INK} strokeWidth={3} />
      <line x1={0} y1={-74} x2={0} y2={58} stroke="#4C5447" strokeWidth={2.5} />
      {/* Arms */}
      <path d="M -54 -92 Q -68 -24 -54 44" fill="none" stroke="#6F7A68" strokeWidth={24} strokeLinecap="round" />
      <path d="M -54 -92 Q -68 -24 -54 44" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M 54 -92 Q 68 -24 54 44" fill="none" stroke="#6F7A68" strokeWidth={24} strokeLinecap="round" />
      <path d="M 54 -92 Q 68 -24 54 44" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />

      {/* Head with Silver-White Hair at Temples & Glasses */}
      <g transform="translate(0, -104)">
        <rect x={-14} y={-22} width={28} height={28} rx={7} fill={SKIN} stroke={INK} strokeWidth={3} />
        <ellipse cx={-40} cy={-56} rx={7} ry={11} fill={SKIN} stroke={INK} strokeWidth={3} />
        <ellipse cx={40} cy={-56} rx={7} ry={11} fill={SKIN} stroke={INK} strokeWidth={3} />
        <path
          d="M -38 -74 C -38 -108, 38 -108, 38 -74 L 36 -48 C 32 -24, 14 -12, 0 -11 C -14 -12, -32 -24, -36 -48 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.5}
        />
        {/* Subtle forehead & cheek age lines */}
        <line x1={-16} y1={-78} x2={16} y2={-78} stroke={SKIN_SHADE} strokeWidth={2} />
        <path d="M -28 -44 Q -24 -36 -20 -34" fill="none" stroke={SKIN_SHADE} strokeWidth={2} />
        <path d="M 28 -44 Q 24 -36 20 -34" fill="none" stroke={SKIN_SHADE} strokeWidth={2} />
        {/* Rectangular Glasses */}
        <rect x={-30} y={-64} width={25} height={17} rx={5} fill="rgba(255,255,255,0.18)" stroke="#383432" strokeWidth={2.8} />
        <rect x={5} y={-64} width={25} height={17} rx={5} fill="rgba(255,255,255,0.18)" stroke="#383432" strokeWidth={2.8} />
        <line x1={-5} y1={-56} x2={5} y2={-56} stroke="#383432" strokeWidth={2.8} />
        {/* Eyes */}
        {blink ? (
          <g>
            <line x1={-24} y1={-55} x2={-11} y2={-55} stroke={INK} strokeWidth={3} />
            <line x1={11} y1={-55} x2={24} y2={-55} stroke={INK} strokeWidth={3} />
          </g>
        ) : (
          <g>
            <circle cx={-17 + lookX * 0.4} cy={-55} r={4.6} fill="#2B2420" />
            <circle cx={17 + lookX * 0.4} cy={-55} r={4.6} fill="#2B2420" />
          </g>
        )}
        {/* Mouth */}
        {m > 0.08 ? (
          <ellipse cx={0} cy={-26} rx={5.5 + m * 3.4} ry={2.4 + m * 4.8} fill="#8D4C4C" stroke={INK} strokeWidth={2.2} />
        ) : (
          <path d="M -10 -28 Q 0 -21 10 -28" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        )}
        {/* Short Neat Salt-and-Pepper Hair (clearly graying!) */}
        <path
          d="M -42 -64 C -44 -116, 44 -116, 42 -64 L 38 -76 Q 0 -86 -38 -76 Z"
          fill="#4A4D54"
          stroke={INK}
          strokeWidth={3.5}
        />
        {/* Prominent white-silver hair streaks at temples & crown */}
        <path d="M -39 -66 L -35 -82 M -28 -86 Q -8 -96 14 -92 M 35 -82 L 39 -66" fill="none" stroke="#D9DDE4" strokeWidth={4.5} strokeLinecap="round" />
      </g>
    </g>
  );
};

// ============================================================================
// WARM HOME FRONT PORCH BACKGROUND (SUNSET HOMECOMING)
// ============================================================================
export const BgHomePorchWarm: React.FC<{ frame: number }> = ({ frame }) => {
  const glow = 0.24 + Math.sin(frame * 0.06) * 0.04;
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="porch-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6D4B63" />
          <stop offset="55%" stopColor="#D98B6A" />
          <stop offset="100%" stopColor="#F5D396" />
        </linearGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#porch-sky)" />
      {/* House Facade */}
      <rect x={70} y={320} width={940} height={1060} fill="#EFE2CE" stroke={INK} strokeWidth={6} />
      {/* Roof Overhang */}
      <polygon points="10,350 540,120 1070,350" fill="#6B4438" stroke={INK} strokeWidth={6} />
      {/* Warm Porch Lamp */}
      <circle cx={540} cy={435} r={140} fill="#FFE9A3" opacity={glow} />
      <circle cx={540} cy={435} r={24} fill="#FFF5CC" stroke={INK} strokeWidth={4} />
      {/* Wooden Front Door */}
      <rect x={390} y={580} width={300} height={760} rx={8} fill="#8C5B3E" stroke={INK} strokeWidth={6} />
      <rect x={425} y={625} width={230} height={260} rx={6} fill="#764B32" stroke={INK} strokeWidth={4} />
      <circle cx={645} cy={975} r={12} fill="#F4C542" stroke={INK} strokeWidth={3} />
      {/* Warm Glowing Windows on Left & Right */}
      <rect x={125} y={630} width={210} height={280} rx={8} fill="#FBE1A4" stroke="#6B4438" strokeWidth={8} />
      <line x1={230} y1={630} x2={230} y2={910} stroke="#6B4438" strokeWidth={6} />
      <rect x={745} y={630} width={210} height={280} rx={8} fill="#FBE1A4" stroke="#6B4438" strokeWidth={8} />
      <line x1={850} y1={630} x2={850} y2={910} stroke="#6B4438" strokeWidth={6} />
      {/* Porch Steps & Ground */}
      <rect x={0} y={1340} width={1080} height={580} fill="#5C4E4A" stroke={INK} strokeWidth={5} />
      <rect x={160} y={1340} width={760} height={42} fill="#CBB89D" stroke={INK} strokeWidth={4} />
    </svg>
  );
};

// ============================================================================
// WARM FAMILY DINING ROOM BACKGROUND (STEAMING HOME-COOKED MEAL)
// ============================================================================
export const BgDiningRoomWarm: React.FC<{ frame: number }> = ({ frame }) => {
  const lampGlow = 0.22 + Math.sin(frame * 0.05) * 0.03;
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <rect width="1080" height="1920" fill="#2A2428" />
      {/* Warm Cream Wall */}
      <rect x={0} y={0} width={1080} height={1340} fill="#3E3538" />
      {/* Hanging Pendant Lamp */}
      <line x1={540} y1={0} x2={540} y2={320} stroke="#1B171A" strokeWidth={6} />
      <circle cx={540} cy={420} r={340} fill="#FFDF9E" opacity={lampGlow} />
      <path d="M 465 360 Q 540 280 615 360 Z" fill="#D49A52" stroke={INK} strokeWidth={5} />
      {/* Family Photo Frame on Wall */}
      <rect x={150} y={420} width={220} height={260} rx={8} fill="#EFE2CE" stroke="#7A563E" strokeWidth={10} />
      <circle cx={215} cy={530} r={22} fill="#5E4F4B" />
      <circle cx={260} cy={515} r={24} fill="#5E4F4B" />
      <circle cx={305} cy={535} r={20} fill="#5E4F4B" />
      {/* Wall Clock showing 19:30 */}
      <circle cx={850} cy={480} r={68} fill="#FAF4E6" stroke="#6B4D3B" strokeWidth={8} />
      <line x1={850} y1={480} x2={825} y2={510} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={850} y1={480} x2={850} y2={528} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {/* Wooden Dining Floor */}
      <rect x={0} y={1340} width={1080} height={580} fill="#543D32" stroke={INK} strokeWidth={5} />
    </svg>
  );
};

// Foreground dining table + steaming home-cooked bowls (rendered in front of seated family!)
export const DiningTableForeground: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <rect x={60} y={1290} width={960} height={38} rx={10} fill="#966544" stroke={INK} strokeWidth={5} />
    <rect x={120} y={1328} width={24} height={210} fill="#6E482F" stroke={INK} strokeWidth={4} />
    <rect x={936} y={1328} width={24} height={210} fill="#6E482F" stroke={INK} strokeWidth={4} />
    {/* Steaming Soup Bowl & Plates */}
    <path d="M 470 1290 Q 540 1235 610 1290 Z" fill="#FAF6EE" stroke={INK} strokeWidth={4} />
    {[515, 540, 565].map((sx, i) => (
      <path
        key={sx}
        d={`M ${sx} 1238 Q ${sx + Math.sin(frame * 0.08 + i) * 8} 1205 ${sx + 4} 1178`}
        fill="none"
        stroke="#FFF7E0"
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.45}
      />
    ))}
    <rect x={285} y={1276} width={110} height={14} rx={6} fill="#FAF6EE" stroke={INK} strokeWidth={3.5} />
    <rect x={685} y={1276} width={110} height={14} rx={6} fill="#FAF6EE" stroke={INK} strokeWidth={3.5} />
  </g>
);

export const GalaHomeEndCard: React.FC<{ progress: number }> = ({ progress }) => {
  if (progress <= 0.01) return null;
  const sc = interpolate(progress, [0, 1], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: progress,
        transform: `scale(${sc})`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 820,
          backgroundColor: "#F5EDD8",
          padding: "62px 56px",
          borderRadius: 10,
          boxShadow: "0 24px 64px rgba(0,0,0,0.58)",
          border: "1px solid rgba(120,100,74,0.25)",
          backgroundImage:
            "linear-gradient(90deg, transparent 49.6%, rgba(120,100,74,0.14) 50%, transparent 50.4%)",
        }}
      >
        <div
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontStyle: "italic",
            fontSize: 41,
            lineHeight: 1.62,
            color: "#2C251F",
            textAlign: "center",
          }}
        >
          <div>Pulanglah selagi meja makan itu masih hangat.</div>
          <div style={{ marginTop: 14 }}>Karena suatu hari, kita akan rindu</div>
          <div>suara mereka yang selalu bertanya:</div>
          <div style={{ marginTop: 10, color: "#7B5B3A" }}>&ldquo;Kamu sudah makan, Nak?&rdquo;</div>
        </div>
      </div>
    </div>
  );
};
