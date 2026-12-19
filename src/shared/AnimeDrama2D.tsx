import React from "react";
import { Img, interpolate, staticFile } from "remotion";

export type AnimeMood = "warm" | "cool_night";
export type IanPose = "stand" | "walk" | "sit_desk" | "sit_canteen" | "bed_phone";
export type IanExpression = "shy" | "smile" | "awkward" | "happy_soft" | "blush";
export type GraceePose = "stand" | "walk" | "wave" | "sit_desk" | "sit_canteen" | "laugh";
export type GraceeExpression = "cheerful" | "smile" | "laugh" | "curious" | "warm";

export interface AnimeCharacterBaseProps {
  x?: number;
  y?: number;
  scale?: number;
  facing?: "right" | "left";
  headTilt?: number;
  mouthOpen?: number;
  mood?: AnimeMood;
  frame?: number;
  opacity?: number;
  backpack?: boolean;
}

/** Smooth organic blinking factor (1 = open, 0 = closed) without stiff snapping. */
function getBlinkAmount(frame: number, seedOffset: number): number {
  const cycle = (frame + seedOffset) % 135;
  if (cycle < 4) return interpolate(cycle, [0, 3], [1, 0]);
  if (cycle < 8) return interpolate(cycle, [4, 7], [0, 1]);
  return 1;
}

/** Realistic anime mouth shapes driven by normalized WAV audio RMS envelope (0..1). */
const AnimeMouth: React.FC<{
  x: number;
  y: number;
  open: number;
  happySmile?: boolean;
  shy?: boolean;
  isFemale?: boolean;
}> = ({ x, y, open, happySmile = false, shy = false, isFemale = false }) => {
  const clamped = Math.min(1, Math.max(0, open));
  if (clamped < 0.08) {
    if (happySmile) {
      return (
        <path
          d={`M ${x - 9} ${y - 1} Q ${x} ${y + 6} ${x + 9} ${y - 1}`}
          fill="none"
          stroke="#4A2A24"
          strokeWidth={2.2}
          strokeLinecap="round"
        />
      );
    }
    return (
      <path
        d={
          shy
            ? `M ${x - 7} ${y + 1} Q ${x} ${y - 1} ${x + 7} ${y + 1}`
            : `M ${x - 8} ${y} Q ${x} ${y + 3} ${x + 8} ${y}`
        }
        fill="none"
        stroke="#4A2A24"
        strokeWidth={2}
        strokeLinecap="round"
      />
    );
  }

  const h = 3 + clamped * (isFemale ? 9.5 : 8.5);
  const w = 6.5 + clamped * 4.5;
  return (
    <g>
      <path
        d={`M ${x - w} ${y - 1} Q ${x} ${y - 2} ${x + w} ${y - 1} Q ${x + w * 0.85} ${y + h} ${x} ${y + h} Q ${x - w * 0.85} ${y + h} ${x - w} ${y - 1} Z`}
        fill="#7A2D2D"
        stroke="#3D1E1B"
        strokeWidth={1.7}
      />
      {/* Upper teeth subtle highlight */}
      {clamped > 0.28 && (
        <path
          d={`M ${x - w * 0.72} ${y - 0.5} Q ${x} ${y - 1.2} ${x + w * 0.72} ${y - 0.5} L ${x + w * 0.6} ${y + 2.2} Q ${x} ${y + 2.6} ${x - w * 0.6} ${y + 2.2} Z`}
          fill="#FAF6F2"
        />
      )}
      {/* Tongue curve */}
      {clamped > 0.45 && (
        <ellipse cx={x} cy={y + h * 0.72} rx={w * 0.48} ry={h * 0.25} fill="#C9646A" />
      )}
    </g>
  );
};

/** Detailed anime eye with iris gradient, upper lash shadow, and dual specular catchlights. */
const AnimeEye: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  irisColor: string;
  irisBottom: string;
  blink: number;
  laughSquint?: boolean;
  tiredUnderLine?: boolean;
  lookOffsetX?: number;
}> = ({
  cx,
  cy,
  rx,
  ry,
  irisColor,
  irisBottom,
  blink,
  laughSquint = false,
  tiredUnderLine = false,
  lookOffsetX = 0,
}) => {
  if (laughSquint || blink < 0.16) {
    return (
      <path
        d={`M ${cx - rx} ${cy + 1} Q ${cx} ${cy - (laughSquint ? 7 : 1)} ${cx + rx} ${cy + 1}`}
        fill="none"
        stroke="#271D1B"
        strokeWidth={2.7}
        strokeLinecap="round"
      />
    );
  }

  const eyeH = Math.max(2, ry * blink);
  return (
    <g>
      {/* Sclera */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={eyeH} fill="#FCFBF9" />
      {/* Iris */}
      <ellipse
        cx={cx + lookOffsetX}
        cy={cy + 0.5}
        rx={rx * 0.62}
        ry={Math.min(eyeH * 0.92, ry * 0.85)}
        fill={irisColor}
      />
      {/* Lower warm iris bounce */}
      <ellipse
        cx={cx + lookOffsetX}
        cy={cy + eyeH * 0.36}
        rx={rx * 0.44}
        ry={Math.max(1.5, eyeH * 0.3)}
        fill={irisBottom}
        opacity={0.75}
      />
      {/* Pupil */}
      <ellipse
        cx={cx + lookOffsetX}
        cy={cy + 0.5}
        rx={rx * 0.28}
        ry={Math.min(eyeH * 0.5, ry * 0.46)}
        fill="#1B1618"
      />
      {/* Specular catchlights */}
      <circle cx={cx + lookOffsetX - rx * 0.24} cy={cy - eyeH * 0.32} r={rx * 0.19} fill="#FFFFFF" />
      <circle cx={cx + lookOffsetX + rx * 0.22} cy={cy + eyeH * 0.28} r={rx * 0.1} fill="#FFFFFF" opacity={0.88} />
      {/* Upper lash line */}
      <path
        d={`M ${cx - rx - 1.5} ${cy - eyeH * 0.15} Q ${cx} ${cy - eyeH * 1.15} ${cx + rx + 1.5} ${cy - eyeH * 0.08}`}
        fill="none"
        stroke="#1F191A"
        strokeWidth={3.1}
        strokeLinecap="round"
      />
      {/* Subtle lower lid & shy tired under-eye */}
      <path
        d={`M ${cx - rx * 0.65} ${cy + eyeH * 0.92} Q ${cx} ${cy + eyeH * 1.06} ${cx + rx * 0.65} ${cy + eyeH * 0.92}`}
        fill="none"
        stroke="#8C736C"
        strokeWidth={1.1}
        opacity={0.65}
      />
      {tiredUnderLine && (
        <path
          d={`M ${cx - rx * 0.55} ${cy + eyeH * 1.38} Q ${cx} ${cy + eyeH * 1.52} ${cx + rx * 0.55} ${cy + eyeH * 1.38}`}
          fill="none"
          stroke="#9E827C"
          strokeWidth={1.15}
          opacity={0.58}
        />
      )}
    </g>
  );
};

// ============================================================================
// IAN — VERSI AWAL (BAB 1): Consistent Semi-Realistic 2D Anime Rig
// ============================================================================
export const IanEarlyAnime: React.FC<
  AnimeCharacterBaseProps & {
    pose?: IanPose;
    expression?: IanExpression;
    holdingBook?: boolean;
    lookOffsetX?: number;
  }
> = ({
  x = 960,
  y = 980,
  scale = 1,
  facing = "right",
  pose = "stand",
  expression = "shy",
  headTilt = 0,
  mouthOpen = 0,
  mood = "warm",
  frame = 0,
  opacity = 1,
  backpack = true,
  holdingBook = false,
  lookOffsetX = 0,
}) => {
  const dir = facing === "left" ? -1 : 1;
  const breath = Math.sin(frame * 0.075) * 2.2;
  const hairFloat = Math.sin(frame * 0.09) * 2.5;
  const blink = getBlinkAmount(frame, 19);

  const walkPhase = frame * 0.16;
  const walkSwing = pose === "walk" ? Math.sin(walkPhase) : 0;
  const walkBob = pose === "walk" ? Math.abs(Math.cos(walkPhase)) * 5 : 0;

  // Palette strictly matched to references/unseen-love/ian-early.jpg
  const skin = mood === "cool_night" ? "#D5D9E6" : "#F3D6C4";
  const skinShadow = mood === "cool_night" ? "#9FA8C4" : "#DFB49D";
  const shirt = mood === "cool_night" ? "#B8C3D9" : "#F5F6F8";
  const shirtShadow = mood === "cool_night" ? "#8997B5" : "#CFD6E2";
  const pants = mood === "cool_night" ? "#343E52" : "#566170";
  const pantsShadow = mood === "cool_night" ? "#252D3D" : "#3E4754";
  const tieColor = mood === "cool_night" ? "#3A4B63" : "#4E6178";
  const hair = "#1F2229";
  const hairHighlight = mood === "cool_night" ? "#4F648C" : "#3D4350";

  const showBlush = expression === "blush" || expression === "happy_soft" || expression === "smile";
  const happySmile = expression === "smile" || expression === "happy_soft";

  // Bed lying / sitting with phone pose for Scene 4
  if (pose === "bed_phone") {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
        {/* Soft pillow under shoulders & head */}
        <ellipse cx={-12} cy={32} rx={125} ry={46} fill="#364663" stroke="#182032" strokeWidth={3} />
        {/* Upper torso in wrinkled white SMA shirt */}
        <path
          d="M -68 180 L -58 48 C -58 26 -35 16 0 16 C 36 16 62 28 66 52 L 74 180 Z"
          fill={shirt}
          stroke="#1B2233"
          strokeWidth={2.8}
        />
        <path d="M -25 22 L -4 62 L 24 22" fill="none" stroke="#1B2233" strokeWidth={2.2} />
        {/* Arms holding glowing smartphone */}
        <path
          d="M -56 68 Q -74 128 -26 146"
          fill="none"
          stroke={skin}
          strokeWidth={18}
          strokeLinecap="round"
        />
        <path
          d="M 56 68 Q 76 128 24 146"
          fill="none"
          stroke={skin}
          strokeWidth={18}
          strokeLinecap="round"
        />
        {/* Neck & Head slightly tilted toward screen */}
        <g transform={`translate(0, ${breath * 0.6}) rotate(${headTilt})`}>
          <rect x={-14} y={-24} width={28} height={46} rx={10} fill={skinShadow} />
          {/* Head */}
          <path
            d="M -42 -96 C -46 -138 46 -138 42 -96 L 40 -42 C 36 -18 14 -6 0 -6 C -14 -6 -36 -18 -40 -42 Z"
            fill={skin}
            stroke="#1C2334"
            strokeWidth={2.8}
          />
          {/* Phone Cyan Screen Rim Glow on Lower Face */}
          <ellipse cx={0} cy={-38} rx={34} ry={28} fill="rgba(130, 210, 255, 0.22)" />
          {showBlush && (
            <>
              <ellipse cx={-23} cy={-44} rx={11} ry={5} fill="#E08B8B" opacity={0.35} />
              <ellipse cx={23} cy={-44} rx={11} ry={5} fill="#E08B8B" opacity={0.35} />
            </>
          )}
          {/* Eyes looking slightly down toward phone */}
          <AnimeEye
            cx={-17}
            cy={-60}
            rx={11}
            ry={8.5}
            irisColor="#332624"
            irisBottom="#5A453F"
            blink={blink}
            tiredUnderLine
            lookOffsetX={lookOffsetX}
          />
          <AnimeEye
            cx={17}
            cy={-60}
            rx={11}
            ry={8.5}
            irisColor="#332624"
            irisBottom="#5A453F"
            blink={blink}
            tiredUnderLine
            lookOffsetX={lookOffsetX}
          />
          {/* Gentle brows */}
          <path d="M -29 -75 Q -17 -79 -6 -74" fill="none" stroke="#181C26" strokeWidth={2.5} strokeLinecap="round" />
          <path d="M 6 -74 Q 17 -79 29 -75" fill="none" stroke="#181C26" strokeWidth={2.5} strokeLinecap="round" />
          {/* Thick dark rectangular glasses */}
          <rect x={-32} y={-72} width={28} height={22} rx={5} fill="rgba(160, 220, 255, 0.14)" stroke="#171A22" strokeWidth={3.2} />
          <rect x={4} y={-72} width={28} height={22} rx={5} fill="rgba(160, 220, 255, 0.14)" stroke="#171A22" strokeWidth={3.2} />
          <line x1={-4} y1={-63} x2={4} y2={-63} stroke="#171A22" strokeWidth={3} />
          {/* Nose & Mouth */}
          <path d="M -1 -48 L 2 -41" stroke={skinShadow} strokeWidth={2} strokeLinecap="round" />
          <AnimeMouth x={0} y={-25} open={mouthOpen} happySmile={happySmile} shy={expression === "shy"} />
          {/* Messy Black Hair */}
          <path
            d="M -46 -68 C -52 -128 -18 -150 6 -148 C 34 -146 54 -120 46 -68 C 42 -84 36 -94 30 -98 C 24 -76 16 -86 12 -98 C 4 -72 -6 -84 -10 -96 C -18 -72 -28 -86 -34 -96 C -40 -80 -44 -72 -46 -68 Z"
            fill={hair}
            stroke="#10131A"
            strokeWidth={2.4}
          />
          <path d="M -20 -132 Q 0 -138 22 -128" fill="none" stroke={hairHighlight} strokeWidth={3} strokeLinecap="round" opacity={0.55} />
        </g>
        {/* Glowing Smartphone Held in Hands */}
        <g transform="translate(0, 140) rotate(-6)">
          <rect x={-26} y={-40} width={52} height={82} rx={8} fill="#141B29" stroke="#2D394F" strokeWidth={2.5} />
          <rect x={-21} y={-34} width={42} height={68} rx={5} fill="#8FD4FF" opacity={0.9} />
        </g>
      </g>
    );
  }

  const isSeated = pose === "sit_desk" || pose === "sit_canteen";

  return (
    <g
      transform={`translate(${x}, ${y - walkBob}) scale(${dir * scale}, ${scale})`}
      opacity={opacity}
    >
      {/* Ground shadow */}
      {!isSeated && <ellipse cx={0} cy={4} rx={56} ry={12} fill="rgba(16, 22, 34, 0.26)" />}

      {/* Backpack behind shoulders (visible in stand/walk) */}
      {backpack && !isSeated && (
        <g transform="translate(-34, -278)">
          <rect x={-28} y={-40} width={54} height={110} rx={16} fill="#5C5048" stroke="#1E1D20" strokeWidth={2.8} />
          <rect x={-24} y={14} width={44} height={42} rx={10} fill="#4B403A" stroke="#1E1D20" strokeWidth={2} />
          {/* Little beige bear keychain */}
          <circle cx={-26} cy={52} r={8.5} fill="#C8A98B" stroke="#1E1D20" strokeWidth={1.6} />
          <circle cx={-31} cy={45} r={3.5} fill="#C8A98B" stroke="#1E1D20" strokeWidth={1.4} />
          <circle cx={-21} cy={45} r={3.5} fill="#C8A98B" stroke="#1E1D20" strokeWidth={1.4} />
        </g>
      )}

      {/* LEGS (standing/walking vs seated at desk/canteen) */}
      {!isSeated ? (
        <g>
          {/* Back Leg */}
          <g transform={`translate(-8, -195) rotate(${-walkSwing * 22})`}>
            <path d="M -16 0 L 14 0 L 12 178 L -14 178 Z" fill={pantsShadow} stroke="#1B212C" strokeWidth={2.8} />
            <path d="M -14 176 L 26 176 Q 34 176 34 192 L -16 192 Z" fill="#2A2E35" stroke="#16181D" strokeWidth={2.5} />
            <rect x={-16} y={187} width={50} height={6} rx={2} fill="#ECEEF2" stroke="#16181D" strokeWidth={1.6} />
          </g>
          {/* Front Leg */}
          <g transform={`translate(10, -195) rotate(${walkSwing * 22})`}>
            <path d="M -15 0 L 16 0 L 14 178 L -14 178 Z" fill={pants} stroke="#1B212C" strokeWidth={2.8} />
            <path d="M -14 176 L 28 176 Q 36 176 36 192 L -16 192 Z" fill="#2E333B" stroke="#16181D" strokeWidth={2.5} />
            <rect x={-16} y={187} width={52} height={6} rx={2} fill="#ECEEF2" stroke="#16181D" strokeWidth={1.6} />
          </g>
        </g>
      ) : (
        /* Seated Thighs visible above/beside chair */
        <g transform="translate(0, -165)">
          <path d="M -24 -18 L 46 -18 Q 58 -18 58 -2 L 54 48 L -18 48 Z" fill={pants} stroke="#1B212C" strokeWidth={2.8} />
        </g>
      )}

      {/* TORSO (slightly hunched slim teen posture in wrinkled white SMA uniform) */}
      <g transform={`translate(${pose === "walk" ? 5 : 2}, ${isSeated ? -185 + breath : -200 + breath}) rotate(3)`}>
        {/* Back Arm */}
        <g transform={`translate(-22, -135) rotate(${walkSwing * 16})`}>
          <rect x={-12} y={0} width={26} height={54} rx={8} fill={shirtShadow} stroke="#1E232E" strokeWidth={2.5} />
          <path d="M -8 52 L -6 116" stroke={skinShadow} strokeWidth={15} strokeLinecap="round" />
        </g>

        {/* Torso White Shirt */}
        <path
          d="M -32 -148 L 36 -148 L 40 -12 Q 10 -4 -30 -10 Z"
          fill={shirt}
          stroke="#1E232E"
          strokeWidth={2.8}
          strokeLinejoin="round"
        />
        {/* Slightly loose shirt untuck crease & shadow */}
        <path d="M -28 -55 Q 6 -45 36 -58" fill="none" stroke={shirtShadow} strokeWidth={2.5} />
        {/* Loose collar & tie */}
        <polygon points="-14,-148 4,-128 24,-148" fill="#E3E7F0" stroke="#1E232E" strokeWidth={2.2} />
        <path d="M 4 -134 L -1 -56 L 7 -44 L 14 -56 L 9 -134 Z" fill={tieColor} stroke="#1B2230" strokeWidth={2.1} />
        {/* SMA Pocket Badge */}
        <rect x={16} y={-114} width={14} height={17} rx={2} fill="#D4AC63" stroke="#3D2C1E" strokeWidth={1.5} />
        {/* ID Card at Left Hip */}
        {!isSeated && (
          <rect x={-26} y={-14} width={14} height={24} rx={2} fill="#E6EBF2" stroke="#222938" strokeWidth={1.8} />
        )}

        {/* Front Arm (holding book / chopsticks / relaxed) */}
        {holdingBook ? (
          <g transform="translate(22, -132)">
            <rect x={-12} y={0} width={28} height={52} rx={8} fill={shirt} stroke="#1E232E" strokeWidth={2.5} />
            <path d="M 4 50 Q 28 84 46 66" fill="none" stroke={skin} strokeWidth={15} strokeLinecap="round" />
            {/* Open Textbook */}
            <g transform="translate(52, 54) rotate(-14)">
              <rect x={-24} y={-18} width={48} height={36} rx={3} fill="#46688C" stroke="#1C2533" strokeWidth={2.2} />
              <rect x={-20} y={-15} width={40} height={30} rx={2} fill="#FAF7F0" stroke="#CBD2DC" strokeWidth={1.5} />
              <line x1={0} y1={-15} x2={0} y2={15} stroke="#AEB7C4" strokeWidth={1.8} />
            </g>
          </g>
        ) : (
          <g transform={`translate(-4, -132) rotate(${-walkSwing * 18})`}>
            <rect x={-14} y={0} width={28} height={54} rx={8} fill={shirt} stroke="#1E232E" strokeWidth={2.5} />
            <path d="M 0 52 L 4 118" stroke={skin} strokeWidth={15.5} strokeLinecap="round" />
          </g>
        )}

        {/* NECK & HEAD (Semi-realistic 7-head teen proportion) */}
        <g transform={`translate(8, -162) rotate(${headTilt})`}>
          <rect x={-10} y={-18} width={22} height={38} rx={8} fill={skinShadow} />
          {/* Ear */}
          <ellipse cx={-30} cy={-48} rx={7} ry={11} fill={skinShadow} stroke="#1E232E" strokeWidth={2} />
          {/* Face contour */}
          <path
            d="M -30 -84 C -30 -122 36 -120 38 -82 L 37 -40 C 34 -18 14 -8 4 -8 C -10 -8 -28 -20 -30 -44 Z"
            fill={skin}
            stroke="#1E232E"
            strokeWidth={2.6}
          />
          {showBlush && (
            <>
              <ellipse cx={-8} cy={-38} rx={9} ry={4.2} fill="#E48484" opacity={0.38} />
              <ellipse cx={24} cy={-38} rx={9} ry={4.2} fill="#E48484" opacity={0.38} />
            </>
          )}

          {/* Eyes */}
          <AnimeEye
            cx={-2}
            cy={-53}
            rx={9.5}
            ry={7.6}
            irisColor="#332624"
            irisBottom="#5A453F"
            blink={blink}
            tiredUnderLine
            lookOffsetX={lookOffsetX}
          />
          <AnimeEye
            cx={24}
            cy={-53}
            rx={8.5}
            ry={7.4}
            irisColor="#332624"
            irisBottom="#5A453F"
            blink={blink}
            tiredUnderLine
            lookOffsetX={lookOffsetX}
          />
          {/* Shy / gentle eyebrows */}
          <path d="M -12 -66 Q -2 -69 7 -65" fill="none" stroke="#181C24" strokeWidth={2.3} strokeLinecap="round" />
          <path d="M 15 -65 Q 24 -69 32 -65" fill="none" stroke="#181C24" strokeWidth={2.3} strokeLinecap="round" />

          {/* Thick Dark Rectangular Glasses */}
          <rect x={-14} y={-64} width={23} height={19} rx={4} fill="rgba(255,255,255,0.14)" stroke="#1B1F27" strokeWidth={3} />
          <rect x={14} y={-64} width={21} height={19} rx={4} fill="rgba(255,255,255,0.14)" stroke="#1B1F27" strokeWidth={3} />
          <line x1={9} y1={-56} x2={14} y2={-56} stroke="#1B1F27" strokeWidth={2.6} />

          {/* Nose & Lip-synced Mouth */}
          <path d="M 13 -43 L 16 -36" stroke={skinShadow} strokeWidth={1.9} strokeLinecap="round" />
          <AnimeMouth x={10} y={-23} open={mouthOpen} happySmile={happySmile} shy={expression === "shy"} />

          {/* Messy Black Hair with bangs & wind sway */}
          <path
            d={`M -36 -56 C -42 -114 -10 -132 14 -128 C 38 -124 48 -98 42 -62 C 36 -74 30 -84 26 -86 C 20 -68 14 -78 10 -88 C 2 -66 -6 -76 -12 -86 C -18 -68 -26 -76 -30 -82 C -32 -68 ${-36 + hairFloat * 0.4} -60 -36 -56 Z`}
            fill={hair}
            stroke="#101319"
            strokeWidth={2.3}
            strokeLinejoin="round"
          />
          {/* Back messy tuft */}
          <path
            d={`M -34 -68 L ${-44 + hairFloat * 0.5} -52 L -28 -44 Z`}
            fill={hair}
            stroke="#101319"
            strokeWidth={2}
          />
          <path d="M -12 -114 Q 10 -120 26 -108" fill="none" stroke={hairHighlight} strokeWidth={2.6} strokeLinecap="round" opacity={0.55} />
        </g>
      </g>
    </g>
  );
};

// ============================================================================
// GRACEE — FEMALE LEAD: Consistent Semi-Realistic 2D Anime Rig
// ============================================================================
export const GraceeAnime: React.FC<
  AnimeCharacterBaseProps & {
    pose?: GraceePose;
    expression?: GraceeExpression;
    lookOffsetX?: number;
  }
> = ({
  x = 1120,
  y = 980,
  scale = 1,
  facing = "left",
  pose = "stand",
  expression = "cheerful",
  headTilt = 0,
  mouthOpen = 0,
  mood = "warm",
  frame = 0,
  opacity = 1,
  backpack = true,
  lookOffsetX = 0,
}) => {
  const dir = facing === "left" ? -1 : 1;
  const breath = Math.sin(frame * 0.08 + 1.1) * 2;
  const hairWave = Math.sin(frame * 0.085) * 4.5;
  const blink = getBlinkAmount(frame, 64);

  const walkPhase = frame * 0.17;
  const walkSwing = pose === "walk" ? Math.sin(walkPhase) : 0;
  const walkBob = pose === "walk" ? Math.abs(Math.cos(walkPhase)) * 5 : 0;
  const waveAngle = pose === "wave" ? -125 + Math.sin(frame * 0.28) * 18 : -walkSwing * 18;

  // Palette strictly matched to references/unseen-love/gracee.jpg
  const skin = mood === "cool_night" ? "#DDE0EB" : "#FCE2D2";
  const skinShadow = mood === "cool_night" ? "#B5BDD4" : "#E8BEAA";
  const hair = "#49322A";
  const hairHighlight = "#704F42";
  const hairShadow = "#2E1F1A";
  const shirt = mood === "cool_night" ? "#C5CEE0" : "#FAFBFD";
  const shirtShadow = mood === "cool_night" ? "#9BA6C0" : "#DCE2EE";
  const ribbon = "#2C3B57";
  const skirt = "#455061";
  const isSeated = pose === "sit_desk" || pose === "sit_canteen";
  const happySmile = expression === "cheerful" || expression === "smile" || expression === "laugh" || expression === "warm";

  return (
    <g
      transform={`translate(${x}, ${y - walkBob}) scale(${dir * scale}, ${scale})`}
      opacity={opacity}
    >
      {!isSeated && <ellipse cx={0} cy={4} rx={50} ry={11} fill="rgba(16, 22, 34, 0.24)" />}

      {/* Long Wavy Dark-Brown Back Hair Layer */}
      <path
        d={`M -34 -338 C -56 -295 ${-66 + hairWave * 0.6} -225 ${-52 + hairWave} -155 C -24 -146 18 -148 36 -160 C 44 -225 40 -295 26 -338 Z`}
        fill={hairShadow}
        stroke="#221714"
        strokeWidth={2.5}
      />

      {/* Black Backpack with Beige Bear Charm */}
      {backpack && !isSeated && (
        <g transform="translate(-32, -268)">
          <rect x={-26} y={-36} width={48} height={98} rx={15} fill="#2B303A" stroke="#16181F" strokeWidth={2.6} />
          <circle cx={-25} cy={46} r={8.5} fill="#DEC2A6" stroke="#221D1A" strokeWidth={1.6} />
          <circle cx={-30} cy={39} r={3.5} fill="#DEC2A6" stroke="#221D1A" strokeWidth={1.4} />
        </g>
      )}

      {/* LEGS & PLEATED SKIRT */}
      {!isSeated ? (
        <g>
          {/* Back Leg + White Sock + Sneaker */}
          <g transform={`translate(-8, -172) rotate(${-walkSwing * 20})`}>
            <rect x={-10} y={0} width={20} height={116} rx={8} fill={skinShadow} stroke="#2C2220" strokeWidth={2.2} />
            <rect x={-10} y={108} width={20} height={46} rx={4} fill="#F4F5F7" stroke="#2C2220" strokeWidth={2} />
            <path d="M -11 152 L 25 152 Q 32 154 32 170 L -13 170 Z" fill="#F2F3F6" stroke="#252933" strokeWidth={2.4} />
          </g>
          {/* Front Leg + White Sock + Sneaker */}
          <g transform={`translate(9, -172) rotate(${walkSwing * 20})`}>
            <rect x={-10} y={0} width={20} height={116} rx={8} fill={skin} stroke="#2C2220" strokeWidth={2.2} />
            <rect x={-10} y={108} width={20} height={46} rx={4} fill="#FFFFFF" stroke="#2C2220" strokeWidth={2} />
            <path d="M -11 152 L 26 152 Q 33 154 33 170 L -13 170 Z" fill="#FAFBFD" stroke="#252933" strokeWidth={2.4} />
          </g>
          {/* Pleated Dark Grey-Navy Skirt */}
          <path
            d="M -28 -216 L 28 -216 L 42 -128 Q 0 -120 -42 -128 Z"
            fill={skirt}
            stroke="#1F242E"
            strokeWidth={2.6}
          />
          {[-18, -4, 10, 22].map((px) => (
            <line key={px} x1={px * 0.75} y1={-210} x2={px * 1.1} y2={-128} stroke="#28303D" strokeWidth={2} />
          ))}
        </g>
      ) : (
        <g transform="translate(0, -162)">
          <path d="M -26 -24 L 30 -24 L 44 40 L -32 40 Z" fill={skirt} stroke="#1F242E" strokeWidth={2.6} />
        </g>
      )}

      {/* TORSO (Crisp White SMA Blouse + Navy Bow Ribbon) */}
      <g transform={`translate(2, ${isSeated ? -182 + breath : -196 + breath})`}>
        {/* Back Arm */}
        <g transform={`translate(-18, -132) rotate(${walkSwing * 14})`}>
          <rect x={-10} y={0} width={22} height={46} rx={8} fill={shirtShadow} stroke="#202531" strokeWidth={2.4} />
          <path d="M -3 44 L 0 106" stroke={skinShadow} strokeWidth={13} strokeLinecap="round" />
        </g>

        {/* Fitted White Blouse */}
        <path
          d="M -27 -140 L 29 -140 L 28 -16 L -28 -16 Z"
          fill={shirt}
          stroke="#202531"
          strokeWidth={2.6}
        />
        {/* Collar & Navy Bow Ribbon */}
        <polygon points="-14,-140 2,-120 18,-140" fill="#E8ECF4" stroke="#202531" strokeWidth={2} />
        <g transform="translate(4, -124)">
          <polygon points="0,0 -15,-7 -15,7" fill={ribbon} stroke="#171E2E" strokeWidth={1.8} />
          <polygon points="0,0 15,-7 15,7" fill={ribbon} stroke="#171E2E" strokeWidth={1.8} />
          <path d="M -2 2 L -9 22 L -2 20 Z" fill={ribbon} stroke="#171E2E" strokeWidth={1.6} />
          <path d="M 2 2 L 9 22 L 2 20 Z" fill={ribbon} stroke="#171E2E" strokeWidth={1.6} />
          <circle cx={0} cy={0} r={4.5} fill="#384B6E" stroke="#171E2E" strokeWidth={1.6} />
        </g>
        {/* Pocket Badge */}
        <rect x={14} y={-106} width={12} height={15} rx={2} fill="#D4AC63" stroke="#3D2C1E" strokeWidth={1.4} />

        {/* Front Arm (can wave cheerfully!) */}
        <g transform={`translate(18, -128) rotate(${waveAngle})`}>
          <rect x={-11} y={0} width={22} height={44} rx={8} fill={shirt} stroke="#202531" strokeWidth={2.4} />
          <path d="M 0 42 L 4 102" stroke={skin} strokeWidth={13} strokeLinecap="round" />
          <circle cx={4} cy={104} r={7.5} fill={skin} stroke="#2C2220" strokeWidth={1.8} />
        </g>

        {/* NECK & HEAD */}
        <g transform={`translate(2, -152) rotate(${headTilt})`}>
          <rect x={-9} y={-16} width={18} height={34} rx={8} fill={skinShadow} />
          <path
            d="M -29 -82 C -29 -118 35 -116 37 -80 L 35 -36 C 31 -14 13 -6 3 -6 C -11 -6 -27 -18 -29 -42 Z"
            fill={skin}
            stroke="#241C1B"
            strokeWidth={2.5}
          />
          {/* Rosy anime cheeks */}
          <ellipse cx={-6} cy={-36} rx={9} ry={4.2} fill="#EE8D8D" opacity={0.42} />
          <ellipse cx={23} cy={-36} rx={9} ry={4.2} fill="#EE8D8D" opacity={0.42} />

          {/* Large Sparkling Warm Brown Eyes */}
          <AnimeEye
            cx={-1}
            cy={-52}
            rx={9.8}
            ry={8.8}
            irisColor="#5A392B"
            irisBottom="#94654B"
            blink={blink}
            laughSquint={expression === "laugh"}
            lookOffsetX={lookOffsetX}
          />
          <AnimeEye
            cx={24}
            cy={-52}
            rx={8.8}
            ry={8.6}
            irisColor="#5A392B"
            irisBottom="#94654B"
            blink={blink}
            laughSquint={expression === "laugh"}
            lookOffsetX={lookOffsetX}
          />

          {/* Expressive Brows */}
          <path d="M -11 -66 Q -1 -70 8 -66" fill="none" stroke="#36241E" strokeWidth={2} strokeLinecap="round" />
          <path d="M 15 -66 Q 24 -70 32 -66" fill="none" stroke="#36241E" strokeWidth={2} strokeLinecap="round" />

          {/* Thin Round Glasses */}
          <circle cx={-1} cy={-51} r={12.2} fill="rgba(255,255,255,0.12)" stroke="#574C49" strokeWidth={2} />
          <circle cx={24} cy={-51} r={11.5} fill="rgba(255,255,255,0.12)" stroke="#574C49" strokeWidth={2} />
          <line x1={11} y1={-52} x2={13} y2={-52} stroke="#574C49" strokeWidth={1.8} />

          {/* Delicate Nose & Mouth */}
          <path d="M 13 -41 L 15 -35" stroke={skinShadow} strokeWidth={1.7} strokeLinecap="round" />
          <AnimeMouth x={10} y={-21} open={mouthOpen} happySmile={happySmile} isFemale />

          {/* Soft Bangs + Silver Hairclip + Side Strands */}
          <path
            d="M -36 -56 C -38 -110 -8 -126 14 -124 C 36 -122 44 -96 40 -62 C 34 -74 28 -80 24 -82 C 18 -66 12 -74 8 -82 C 0 -66 -8 -74 -14 -82 C -22 -64 -28 -74 -32 -78 Z"
            fill={hair}
            stroke="#221714"
            strokeWidth={2.2}
          />
          {/* Long Side Framing Locks */}
          <path
            d={`M -34 -68 C -42 -26 ${-40 + hairWave * 0.5} 18 -24 54 C -16 32 -20 -18 -24 -52 Z`}
            fill={hair}
            stroke="#221714"
            strokeWidth={2}
          />
          <path d="M -8 -108 Q 14 -112 28 -100" fill="none" stroke={hairHighlight} strokeWidth={3.2} strokeLinecap="round" opacity={0.6} />
          {/* Tiny Signature Silver Hairclip */}
          <rect x={22} y={-84} width={11} height={3.8} rx={1.8} transform="rotate(-14 27 -82)" fill="#DCE3EE" stroke="#4D5566" strokeWidth={1.2} />
        </g>
      </g>
    </g>
  );
};

// ============================================================================
// IN-WORLD SCENE 4 UI: WHATSAPP DARK CHAT & PHONE GALLERY OVERLAYS
// ============================================================================
export interface WhatsAppBubble {
  id: string;
  sender: "gracee" | "ian";
  text: string;
  time: string;
  showAtFrame: number;
  isSticker?: boolean;
}

export const AnimeWhatsAppOverlay: React.FC<{
  frame: number;
  x?: number;
  y?: number;
  scale?: number;
  opacity?: number;
  messages: WhatsAppBubble[];
}> = ({ frame, x = 1280, y = 540, scale = 1, opacity = 1, messages }) => {
  const visible = messages.filter((m) => frame >= m.showAtFrame);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* Phone Bezel */}
      <rect x={-230} y={-360} width={460} height={720} rx={42} fill="#0F141D" stroke="#39465E" strokeWidth={5} />
      <rect x={-212} y={-342} width={424} height={684} rx={32} fill="#0B141A" />
      {/* Top Speaker Notch */}
      <rect x={-52} y={-328} width={104} height={14} rx={7} fill="#19222E" />
      {/* WhatsApp Top Bar */}
      <rect x={-212} y={-304} width={424} height={74} fill="#1F2C34" />
      <circle cx={-166} cy={-267} r={22} fill="#6B4F42" stroke="#D4A857" strokeWidth={2} />
      <text x={-166} cy={-267} y={-261} textAnchor="middle" fontSize={18} fontWeight={800} fill="#FFF4E6" fontFamily="sans-serif">
        G
      </text>
      <text x={-132} y={-272} fontSize={21} fontWeight={700} fill="#E9EDEF" fontFamily="sans-serif">
        Gracee ✨
      </text>
      <text x={-132} y={-249} fontSize={14} fontWeight={500} fill="#8696A0" fontFamily="sans-serif">
        online • 22:30
      </text>

      {/* Message Bubbles Stacked Cleanly */}
      {visible.map((m, idx) => {
        const age = frame - m.showAtFrame;
        const pop = interpolate(age, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const rowY = -195 + idx * 106;
        const isIan = m.sender === "ian";

        if (m.isSticker) {
          return (
            <g key={m.id} transform={`translate(-118, ${rowY + 28}) scale(${0.86 + pop * 0.14})`} opacity={pop}>
              <rect x={-56} y={-34} width={112} height={74} rx={20} fill="#202C33" stroke="#4D6070" strokeWidth={2} />
              <text x={0} y={8} textAnchor="middle" fontSize={32}>
                😂✨
              </text>
              <text x={32} y={32} fontSize={11} fill="#8696A0" fontFamily="sans-serif">
                {m.time}
              </text>
            </g>
          );
        }

        const bubbleW = Math.min(338, Math.max(155, m.text.length * 8.4 + 44));
        const bubbleH = m.text.length > 32 ? 78 : 58;
        const bx = isIan ? 192 - bubbleW : -192;
        const words = m.text.split(" ");
        let line1 = "";
        let line2 = "";
        for (const w of words) {
          if ((line1 + " " + w).trim().length <= 32) line1 = (line1 + " " + w).trim();
          else line2 = (line2 + " " + w).trim();
        }

        return (
          <g key={m.id} transform={`translate(${bx}, ${rowY}) scale(${0.92 + pop * 0.08})`} opacity={pop}>
            <rect
              x={0}
              y={0}
              width={bubbleW}
              height={bubbleH}
              rx={16}
              fill={isIan ? "#005C4B" : "#202C33"}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth={1.5}
            />
            <text x={16} y={24} fontSize={17} fontWeight={500} fill="#E9EDEF" fontFamily="sans-serif">
              {line1}
            </text>
            {line2 && (
              <text x={16} y={46} fontSize={17} fontWeight={500} fill="#E9EDEF" fontFamily="sans-serif">
                {line2}
              </text>
            )}
            <text
              x={bubbleW - 14}
              y={bubbleH - 10}
              textAnchor="end"
              fontSize={11}
              fill={isIan ? "#99D8CE" : "#8696A0"}
              fontFamily="sans-serif"
            >
              {m.time}
            </text>
          </g>
        );
      })}
    </g>
  );
};

export const AnimeGalleryOverlay: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  opacity?: number;
}> = ({ x = 1280, y = 540, scale = 1, opacity = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: x - 230,
      top: y - 340,
      width: 460,
      height: 680,
      transform: `scale(${scale})`,
      opacity,
      backgroundColor: "#0D121B",
      borderRadius: 40,
      border: "5px solid #3C4B66",
      padding: 18,
      boxSizing: "border-box",
      boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 10px",
        color: "#DCE3EE",
        fontFamily: "sans-serif",
        fontSize: 16,
        fontWeight: 600,
      }}
    >
      <span>← Galeri</span>
      <span style={{ color: "#98A5B8", fontSize: 14 }}>22:32</span>
    </div>
    <div
      style={{
        flex: 1,
        borderRadius: 20,
        overflow: "hidden",
        border: "2px solid rgba(212, 168, 87, 0.35)",
        margin: "10px 4px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#141B29",
      }}
    >
      <Img
        src={staticFile("assets/unseen-love-ep01/art/photo-ian-gracee.jpg")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
    <div
      style={{
        textAlign: "center",
        color: "#98A5B8",
        fontFamily: "sans-serif",
        fontSize: 14,
        paddingBottom: 6,
      }}
    >
      Pulang Sekolah · 14:42
    </div>
  </div>
);
