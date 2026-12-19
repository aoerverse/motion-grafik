import React from "react";

const INK = "#231F20";
const SKIN = "#FCE3CE";
const SKIN_SHADE = "#EABFA1";

export type WebtoonMood = "warm" | "shy" | "neutral" | "sad" | "crying" | "wave";

// ============================================================================
// WEBTOON PROPORTIONED SMA CHARACTER 1: RAKA (MATCHES OPSI 1 WEBTOON SHEET)
// ============================================================================
export const WebtoonRaka: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: WebtoonMood;
  pose?: "idle" | "sit" | "holdUmbrella" | "hugUmbrella";
  mouthOpen?: number;
  lookX?: number;
  frame: number;
}> = ({
  x,
  y,
  scale = 1,
  mood = "warm",
  pose = "idle",
  mouthOpen = 0,
  lookX = 0,
  frame,
}) => {
  const breathe = Math.sin(frame * 0.07) * 2.2;
  const blink = frame % 125 >= 121 && mood !== "crying";
  const m = Math.max(0, Math.min(1, mouthOpen));
  const tearDrop = (frame * 3.8) % 28;
  const headTilt = mood === "sad" || mood === "crying" ? 4 : Math.sin(frame * 0.03) * 1.4;

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      {/* Soft Ground Shadow */}
      <ellipse cx={0} cy={225} rx={68} ry={13} fill="rgba(16, 18, 28, 0.25)" />

      {/* LEGS & SNEAKERS (Tall slender Manhwa proportions) */}
      {pose === "sit" ? (
        <g>
          <path d="M -38 45 L -44 168 L -8 168 L -4 62 Z" fill="#7D8490" stroke={INK} strokeWidth={3.5} />
          <path d="M 38 45 L 44 168 L 8 168 L 4 62 Z" fill="#7D8490" stroke={INK} strokeWidth={3.5} />
          {/* Canvas Sneakers */}
          <path d="M -46 168 L -8 168 L -4 186 Q -26 194 -52 186 Z" fill="#2A2E37" stroke={INK} strokeWidth={3.5} />
          <path d="M -52 184 Q -26 192 -4 184 L -4 192 Q -26 198 -52 192 Z" fill="#FAF8F4" stroke={INK} strokeWidth={2.5} />
          <path d="M 8 168 L 46 168 L 52 186 Q 26 194 4 186 Z" fill="#2A2E37" stroke={INK} strokeWidth={3.5} />
          <path d="M 4 184 Q 26 192 52 184 L 52 192 Q 26 198 4 192 Z" fill="#FAF8F4" stroke={INK} strokeWidth={2.5} />
        </g>
      ) : (
        <g>
          <path d="M -38 42 L -40 202 L -8 202 L -2 65 Z" fill="#7D8490" stroke={INK} strokeWidth={3.5} />
          <path d="M 38 42 L 40 202 L 8 202 L 2 65 Z" fill="#7D8490" stroke={INK} strokeWidth={3.5} />
          {/* Subtle trouser crease shadow */}
          <line x1={-22} y1={75} x2={-24} y2={196} stroke="#636A75" strokeWidth={2.5} opacity={0.6} />
          <line x1={22} y1={75} x2={24} y2={196} stroke="#636A75" strokeWidth={2.5} opacity={0.6} />
          {/* Black/White Canvas Sneakers */}
          <path d="M -42 200 L -8 200 L -4 218 Q -28 225 -52 216 Z" fill="#2A2E37" stroke={INK} strokeWidth={3.5} />
          <path d="M -52 214 Q -28 222 -4 214 L -4 222 Q -28 229 -52 222 Z" fill="#FAF8F4" stroke={INK} strokeWidth={2.5} />
          <path d="M 8 200 L 42 200 L 52 216 Q 28 225 4 218 Z" fill="#2A2E37" stroke={INK} strokeWidth={3.5} />
          <path d="M 4 214 Q 28 222 52 214 L 52 222 Q 28 229 4 222 Z" fill="#FAF8F4" stroke={INK} strokeWidth={2.5} />
        </g>
      )}

      {/* TORSO: White SMA Shirt + Loose Grey Tie + Open Charcoal Knit Cardigan */}
      {/* White shirt base */}
      <path
        d="M -44 -106 L 44 -106 L 46 56 Q 0 64 -46 56 Z"
        fill="#FAF9F5"
        stroke={INK}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      {/* Shirt collar */}
      <polygon points="-24,-108 -6,-82 -26,-78" fill="#FFFFFF" stroke={INK} strokeWidth={3} />
      <polygon points="24,-108 6,-82 26,-78" fill="#FFFFFF" stroke={INK} strokeWidth={3} />
      {/* Loose Grey Tie */}
      <polygon points="-8,-88 8,-88 5,-74 -5,-74" fill="#7C8391" stroke={INK} strokeWidth={2.8} />
      <polygon points="-5,-74 5,-74 11,18 0,32 -11,18" fill="#8B93A1" stroke={INK} strokeWidth={2.8} />

      {/* Open Dark Charcoal Cardigan Left & Right panels */}
      <path
        d="M -56 -102 Q -40 -112 -22 -106 L -18 58 L -52 54 Q -58 0 -56 -102 Z"
        fill="#3F434D"
        stroke={INK}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      <path
        d="M 56 -102 Q 40 -112 22 -106 L 18 58 L 52 54 Q 58 0 56 -102 Z"
        fill="#3F434D"
        stroke={INK}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      {/* Cardigan pockets & buttons */}
      <rect x={-48} y={14} width={22} height={24} rx={3} fill="#363A43" stroke={INK} strokeWidth={2.2} />
      <rect x={26} y={14} width={22} height={24} rx={3} fill="#363A43" stroke={INK} strokeWidth={2.2} />
      {[-52, -24, 4, 32].map((by) => (
        <circle key={by} cx={-24} cy={by} r={3.5} fill="#252830" />
      ))}

      {/* ARMS */}
      {pose === "hugUmbrella" ? (
        <g>
          {/* Folded Yellow Umbrella hugged close to chest */}
          <g transform="translate(0, -18) rotate(-5)">
            <path d="M 0 62 L 0 94 Q 0 108 -12 108 Q -22 108 -22 96" fill="none" stroke="#7A5230" strokeWidth={7} strokeLinecap="round" />
            <path d="M -14 62 L -5 -62 L 5 -62 L 14 62 Z" fill="#F2C85B" stroke={INK} strokeWidth={3.5} />
            <rect x={-12} y={4} width={24} height={9} rx={3} fill="#D49A2A" stroke={INK} strokeWidth={2.5} />
          </g>
          <path d="M -52 -96 Q -74 -25 -14 -8" fill="none" stroke="#3F434D" strokeWidth={24} strokeLinecap="round" />
          <path d="M -52 -96 Q -74 -25 -14 -8" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          <path d="M 52 -96 Q 74 -25 14 -8" fill="none" stroke="#3F434D" strokeWidth={24} strokeLinecap="round" />
          <path d="M 52 -96 Q 74 -25 14 -8" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={-12} cy={-8} r={11} fill={SKIN} stroke={INK} strokeWidth={3} />
          <circle cx={12} cy={-8} r={11} fill={SKIN} stroke={INK} strokeWidth={3} />
        </g>
      ) : (
        <g>
          {/* Left arm relaxed (hand near pocket) */}
          <path d="M -52 -98 Q -68 -24 -52 44" fill="none" stroke="#3F434D" strokeWidth={25} strokeLinecap="round" />
          <path d="M -52 -98 Q -68 -24 -52 44" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          {/* Right arm */}
          <path d="M 52 -98 Q 68 -24 56 48" fill="none" stroke="#3F434D" strokeWidth={25} strokeLinecap="round" />
          <path d="M 52 -98 Q 68 -24 56 48" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={56} cy={56} r={11} fill={SKIN} stroke={INK} strokeWidth={3} />
          {pose === "holdUmbrella" && (
            <g transform="translate(56, 128) rotate(3)">
              <path d="M 0 -76 L 0 -52" stroke="#7A5230" strokeWidth={6} strokeLinecap="round" />
              <path d="M -13 -48 L 13 -48 L 4 86 L -4 86 Z" fill="#F2C85B" stroke={INK} strokeWidth={3.5} />
              <line x1={0} y1={-48} x2={0} y2={86} stroke="#C99224" strokeWidth={2.5} />
              <rect x={-11} y={-8} width={22} height={8} rx={3} fill="#D49A2A" stroke={INK} strokeWidth={2.2} />
            </g>
          )}
        </g>
      )}

      {/* NECK & HEAD (Manhwa slender jawline!) */}
      <g transform={`translate(0, -104) rotate(${headTilt})`}>
        {/* Neck */}
        <rect x={-14} y={-24} width={28} height={30} rx={8} fill={SKIN} stroke={INK} strokeWidth={3} />
        <path d="M -14 -16 Q 0 -6 14 -16 L 14 -24 L -14 -24 Z" fill={SKIN_SHADE} opacity={0.7} />

        {/* Ears */}
        <ellipse cx={-40} cy={-56} rx={7} ry={12} fill={SKIN} stroke={INK} strokeWidth={3} />
        <ellipse cx={40} cy={-56} rx={7} ry={12} fill={SKIN} stroke={INK} strokeWidth={3} />

        {/* Back hair */}
        <path
          d="M -46 -64 C -52 -124, 52 -124, 46 -64 L 44 -42 L -44 -42 Z"
          fill="#26252B"
          stroke={INK}
          strokeWidth={3.5}
        />

        {/* Manhwa Face Shape (soft tapered chin) */}
        <path
          d="M -38 -74 C -38 -108, 38 -108, 38 -74 L 36 -50 C 32 -28, 14 -14, 0 -12 C -14 -14, -32 -28, -36 -50 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />

        {/* Subtle Blush */}
        <ellipse cx={-22} cy={-44} rx={9} ry={4} fill="#F29E9E" opacity={mood === "shy" || mood === "crying" ? 0.55 : 0.25} />
        <ellipse cx={22} cy={-44} rx={9} ry={4} fill="#F29E9E" opacity={mood === "shy" || mood === "crying" ? 0.55 : 0.25} />

        {/* Eyebrows */}
        <path
          d={mood === "sad" || mood === "crying" ? "M -28 -68 Q -18 -72 -10 -75" : "M -29 -73 Q -19 -76 -9 -73"}
          fill="none"
          stroke={INK}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <path
          d={mood === "sad" || mood === "crying" ? "M 28 -68 Q 18 -72 10 -75" : "M 9 -73 Q 19 -76 29 -73"}
          fill="none"
          stroke={INK}
          strokeWidth={3}
          strokeLinecap="round"
        />

        {/* Eyes (Webtoon sharp almond shape with iris + catchlight) */}
        {mood === "crying" ? (
          <g>
            <path d="M -27 -57 Q -18 -51 -9 -57" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
            <path d="M 9 -57 Q 18 -51 27 -57" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
            <path
              d={`M -21 -52 Q -23 -32 -20 ${-16 + tearDrop * 0.3}`}
              fill="none"
              stroke="#9DD8F8"
              strokeWidth={5}
              strokeLinecap="round"
              opacity={0.88}
            />
            <path
              d={`M 21 -52 Q 23 -32 20 ${-16 + tearDrop * 0.3}`}
              fill="none"
              stroke="#9DD8F8"
              strokeWidth={5}
              strokeLinecap="round"
              opacity={0.88}
            />
          </g>
        ) : blink ? (
          <g>
            <path d="M -27 -57 Q -18 -54 -9 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M 9 -57 Q 18 -54 27 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            {/* Left Eye */}
            <ellipse cx={-18} cy={-57} rx={9.5} ry={6.5} fill="#FFFFFF" />
            <circle cx={-18 + lookX * 0.45} cy={-57} r={5.5} fill="#3A2820" />
            <circle cx={-20 + lookX * 0.45} cy={-59} r={2} fill="#FFFFFF" />
            <path d="M -28 -59 Q -18 -66 -8 -58" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
            {/* Right Eye */}
            <ellipse cx={18} cy={-57} rx={9.5} ry={6.5} fill="#FFFFFF" />
            <circle cx={18 + lookX * 0.45} cy={-57} r={5.5} fill="#3A2820" />
            <circle cx={16 + lookX * 0.45} cy={-59} r={2} fill="#FFFFFF" />
            <path d="M 8 -58 Q 18 -66 28 -59" fill="none" stroke={INK} strokeWidth={3.6} strokeLinecap="round" />
            {mood === "sad" && (
              <>
                <circle cx={-13} cy={-52} r={2.2} fill="#A2DCFA" />
                <circle cx={23} cy={-52} r={2.2} fill="#A2DCFA" />
              </>
            )}
          </g>
        )}

        {/* Nose hint */}
        <path d="M 0 -46 L -1.5 -40 L 1.5 -39" fill="none" stroke={SKIN_SHADE} strokeWidth={2.2} strokeLinecap="round" />

        {/* Audio-driven Lip-Sync Mouth */}
        {m > 0.08 ? (
          <ellipse cx={0} cy={-27} rx={5.5 + m * 3.5} ry={2.5 + m * 5.2} fill="#8C4848" stroke={INK} strokeWidth={2.2} />
        ) : mood === "warm" || mood === "shy" ? (
          <path d="M -9 -28 Q 0 -22 9 -28" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        ) : mood === "sad" || mood === "crying" ? (
          <path d="M -8 -24 Q 0 -30 8 -24" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" />
        ) : (
          <line x1={-7} y1={-27} x2={7} y2={-27} stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        )}

        {/* Layered Messy Black Webtoon Bangs */}
        <path
          d="M -44 -62 C -50 -116, 4 -126, 44 -102 C 52 -86, 48 -68, 42 -58 L 36 -74 L 26 -62 L 16 -82 L 6 -60 L -6 -84 L -18 -62 L -30 -78 L -38 -60 Z"
          fill="#26252B"
          stroke={INK}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        {/* Soft Webtoon Hair Shine */}
        <path d="M -26 -96 Q 0 -106 26 -94" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.22} />
      </g>
    </g>
  );
};

// ============================================================================
// WEBTOON PROPORTIONED SMA CHARACTER 2: NARA (MATCHES OPSI 1 WEBTOON SHEET)
// ============================================================================
export const WebtoonNara: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: WebtoonMood;
  pose?: "idle" | "sit" | "holdPaper" | "wave" | "bust";
  mouthOpen?: number;
  lookX?: number;
  frame: number;
}> = ({
  x,
  y,
  scale = 1,
  mood = "warm",
  pose = "idle",
  mouthOpen = 0,
  lookX = 0,
  frame,
}) => {
  const breathe = Math.sin(frame * 0.07 + 1.1) * 2.2;
  const blink = (frame + 38) % 118 >= 114 && mood !== "crying";
  const m = Math.max(0, Math.min(1, mouthOpen));
  const hairSway = Math.sin(frame * 0.05) * 4;
  const waveRot = pose === "wave" ? -128 + Math.sin(frame * 0.22) * 16 : 0;

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${scale})`}>
      {pose !== "bust" && <ellipse cx={0} cy={222} rx={60} ry={12} fill="rgba(16, 18, 28, 0.22)" />}

      {/* LONG FLOWING DARK BROWN BACK HAIR */}
      <path
        d={`M -48 -164 C -68 -90, ${-74 + hairSway} 10, ${-58 + hairSway} 42 L ${58 + hairSway} 42 C ${74 + hairSway} 10, 68 -90, 48 -164 Z`}
        fill="#44332C"
        stroke={INK}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />

      {pose !== "bust" && (
        <>
          {/* LEGS, WHITE SOCKS & BROWN LOAFERS */}
          <g>
            <path d="M -28 84 L -26 196 L -8 196 L -6 84 Z" fill={SKIN} stroke={INK} strokeWidth={3.2} />
            <path d="M 28 84 L 26 196 L 8 196 L 6 84 Z" fill={SKIN} stroke={INK} strokeWidth={3.2} />
            {/* White Socks */}
            <rect x={-26} y={156} width={18} height={42} fill="#FFFFFF" stroke={INK} strokeWidth={2.8} />
            <rect x={8} y={156} width={18} height={42} fill="#FFFFFF" stroke={INK} strokeWidth={2.8} />
            {/* Brown Leather Loafers */}
            <path d="M -29 194 L -6 194 L -4 214 Q -18 220 -34 213 Z" fill="#5A4035" stroke={INK} strokeWidth={3.2} />
            <path d="M 6 194 L 29 194 L 34 213 Q 18 220 4 214 Z" fill="#5A4035" stroke={INK} strokeWidth={3.2} />
          </g>

          {/* GREY PLEATED SMA SKIRT */}
          <path
            d="M -38 22 L 38 22 L 54 102 Q 0 110 -54 102 Z"
            fill="#7A818E"
            stroke={INK}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {[-24, -8, 8, 24].map((px) => (
            <line key={px} x1={px * 0.85} y1={24} x2={px * 1.25} y2={103} stroke="#5A606D" strokeWidth={2.6} />
          ))}

          {/* WHITE SMA SHIRT + CREAM V-NECK KNIT VEST */}
          <path
            d="M -38 -96 L 38 -96 L 40 28 Q 0 34 -40 28 Z"
            fill="#EFE5CF"
            stroke={INK}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* White V-collar inside vest */}
          <polygon points="-20,-96 0,-64 20,-96" fill="#FFFFFF" stroke={INK} strokeWidth={3} />
          {/* Vest bottom ribbing */}
          <path d="M -40 16 Q 0 22 40 16" fill="none" stroke="#D1C2A3" strokeWidth={3} />

          {/* ARMS (White long sleeves) */}
          {pose === "holdPaper" ? (
            <g>
              <path d="M -38 -88 Q -56 -34 -16 -14" fill="none" stroke="#FAF9F5" strokeWidth={20} strokeLinecap="round" />
              <path d="M -38 -88 Q -56 -34 -16 -14" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
              <path d="M 38 -88 Q 56 -34 16 -14" fill="none" stroke="#FAF9F5" strokeWidth={20} strokeLinecap="round" />
              <path d="M 38 -88 Q 56 -34 16 -14" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
              {/* School Transfer Envelope */}
              <rect x={-26} y={-32} width={52} height={36} rx={4} fill="#F9F2DF" stroke={INK} strokeWidth={3} />
              <line x1={-16} y1={-18} x2={16} y2={-18} stroke="#9E8E78" strokeWidth={2.5} />
              <line x1={-16} y1={-9} x2={8} y2={-9} stroke="#9E8E78" strokeWidth={2.5} />
              <circle cx={-18} cy={-14} r={9} fill={SKIN} stroke={INK} strokeWidth={2.8} />
              <circle cx={18} cy={-14} r={9} fill={SKIN} stroke={INK} strokeWidth={2.8} />
            </g>
          ) : (
            <g>
              <path d="M -38 -88 Q -54 -24 -44 38" fill="none" stroke="#FAF9F5" strokeWidth={20} strokeLinecap="round" />
              <path d="M -38 -88 Q -54 -24 -44 38" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
              <circle cx={-44} cy={46} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8} />
              <g transform={`translate(38, -88) rotate(${waveRot})`}>
                <path d="M 0 0 Q 14 58 6 126" fill="none" stroke="#FAF9F5" strokeWidth={20} strokeLinecap="round" />
                <path d="M 0 0 Q 14 58 6 126" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
                <circle cx={6} cy={134} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8} />
              </g>
            </g>
          )}
        </>
      )}

      {/* NECK & HEAD (Korean Webtoon feminine proportions) */}
      <g transform="translate(0, -96)">
        <rect x={-11} y={-22} width={22} height={26} rx={6} fill={SKIN} stroke={INK} strokeWidth={3} />
        <path d="M -11 -16 Q 0 -8 11 -16 L 11 -22 L -11 -22 Z" fill={SKIN_SHADE} opacity={0.65} />

        {/* Face */}
        <path
          d="M -36 -74 C -36 -108, 36 -108, 36 -74 L 34 -50 C 30 -28, 12 -14, 0 -13 C -12 -14, -30 -28, -34 -50 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />

        {/* Soft Rosy Blush */}
        <ellipse cx={-21} cy={-44} rx={10} ry={4.8} fill="#F59FA4" opacity={0.5} />
        <ellipse cx={21} cy={-44} rx={10} ry={4.8} fill="#F59FA4" opacity={0.5} />

        {/* Eyebrows */}
        <path
          d={mood === "sad" || mood === "crying" ? "M -26 -69 Q -17 -72 -9 -75" : "M -26 -74 Q -17 -77 -9 -74"}
          fill="none"
          stroke="#4A362E"
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <path
          d={mood === "sad" || mood === "crying" ? "M 26 -69 Q 17 -72 9 -75" : "M 9 -74 Q 17 -77 26 -74"}
          fill="none"
          stroke="#4A362E"
          strokeWidth={2.5}
          strokeLinecap="round"
        />

        {/* Big Glossy Webtoon Eyes */}
        {blink ? (
          <g>
            <path d="M -26 -57 Q -17 -53 -9 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M 9 -57 Q 17 -53 26 -57" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            {/* Left Eye */}
            <ellipse cx={-17} cy={-56} rx={10} ry={8.5} fill="#FFFFFF" />
            <circle cx={-17 + lookX * 0.45} cy={-56} r={7.2} fill="#5C3D2E" />
            <circle cx={-17 + lookX * 0.45} cy={-57} r={4.2} fill="#2A1B15" />
            <circle cx={-20 + lookX * 0.45} cy={-60} r={2.6} fill="#FFFFFF" />
            <circle cx={-14 + lookX * 0.45} cy={-52} r={1.3} fill="#FFFFFF" />
            <path d="M -28 -59 Q -17 -68 -7 -58" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
            {/* Right Eye */}
            <ellipse cx={17} cy={-56} rx={10} ry={8.5} fill="#FFFFFF" />
            <circle cx={17 + lookX * 0.45} cy={-56} r={7.2} fill="#5C3D2E" />
            <circle cx={17 + lookX * 0.45} cy={-57} r={4.2} fill="#2A1B15" />
            <circle cx={14 + lookX * 0.45} cy={-60} r={2.6} fill="#FFFFFF" />
            <circle cx={20 + lookX * 0.45} cy={-52} r={1.3} fill="#FFFFFF" />
            <path d="M 7 -58 Q 17 -68 28 -59" fill="none" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
            {(mood === "sad" || mood === "crying") && (
              <>
                <circle cx={-12} cy={-50} r={2.6} fill="#A2DCFA" />
                <circle cx={22} cy={-50} r={2.6} fill="#A2DCFA" />
              </>
            )}
          </g>
        )}

        {/* Nose dot */}
        <circle cx={0} cy={-41} r={1.3} fill={SKIN_SHADE} />

        {/* Audio-driven Lip-Sync Mouth */}
        {m > 0.08 ? (
          <ellipse cx={0} cy={-28} rx={4.8 + m * 3.2} ry={2.4 + m * 4.8} fill="#B85C66" stroke={INK} strokeWidth={2} />
        ) : mood === "warm" || mood === "wave" ? (
          <path d="M -8 -29 Q 0 -22 8 -29" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        ) : mood === "sad" || mood === "crying" ? (
          <path d="M -7 -25 Q 0 -30 7 -25" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
        ) : (
          <line x1={-6} y1={-28} x2={6} y2={-28} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
        )}

        {/* Front Hair Bangs & Side Locks */}
        <path
          d="M -42 -66 C -44 -116, 44 -116, 42 -66 L 34 -74 L 24 -56 L 14 -76 L 4 -56 L -8 -78 L -18 -56 L -28 -74 L -36 -56 Z"
          fill="#44332C"
          stroke={INK}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        {/* Side hair framing cheeks */}
        <path d="M -42 -70 Q -48 -32 -36 14 L -28 8 Q -36 -30 -34 -64 Z" fill="#44332C" stroke={INK} strokeWidth={2.8} />
        <path d="M 42 -70 Q 48 -32 36 14 L 28 8 Q 36 -30 34 -64 Z" fill="#44332C" stroke={INK} strokeWidth={2.8} />
        {/* Hair halo highlight */}
        <path d="M -24 -94 Q 0 -104 24 -94" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.28} />

        {/* Maroon Ribbon on Right Side */}
        <g transform="translate(36, -86) rotate(24)">
          <polygon points="0,0 -11,-6 -11,6" fill="#9E3B4A" stroke={INK} strokeWidth={2.4} />
          <polygon points="0,0 11,-6 11,6" fill="#9E3B4A" stroke={INK} strokeWidth={2.4} />
          <path d="M 0 2 L -5 18 M 0 2 L 6 17" stroke="#852E3B" strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={0} cy={0} r={3.8} fill="#BD4D5E" stroke={INK} strokeWidth={2} />
        </g>
      </g>
    </g>
  );
};
