import React from "react";
import { Img, interpolate, staticFile } from "remotion";

export type DramaMood = "warm" | "cool_night";
export type IanRigPose = "idle" | "walk" | "hold_book" | "desk" | "canteen" | "bed_phone";
export type IanRigExpression = "shy" | "smile" | "awkward" | "happy" | "blush" | "surprised";
export type GraceeRigPose = "idle" | "walk" | "wave" | "touch_hair" | "chin_rest" | "desk";
export type GraceeRigExpression = "cheerful" | "smile" | "laugh" | "curious" | "warm";

function getBlink(frame: number, offset: number): number {
  const c = (frame + offset) % 126;
  if (c < 4) return interpolate(c, [0, 3], [1, 0]);
  if (c < 8) return interpolate(c, [4, 7], [0, 1]);
  return 1;
}

/** Expressive multi-state stylized 2D mouth driven by 30fps audio RMS (0..1). */
const StylizedMouth: React.FC<{
  x: number;
  y: number;
  open: number;
  smile?: boolean;
  shy?: boolean;
  laugh?: boolean;
  isFemale?: boolean;
}> = ({ x, y, open, smile = false, shy = false, laugh = false, isFemale = false }) => {
  const v = Math.min(1, Math.max(0, open));

  if (laugh && v < 0.25) {
    return (
      <g>
        <path
          d={`M ${x - 20} ${y - 3} Q ${x} ${y - 6} ${x + 20} ${y - 3} Q ${x + 17} ${y + 18} ${x} ${y + 18} Q ${x - 17} ${y + 18} ${x - 20} ${y - 3} Z`}
          fill="#8E3238"
          stroke="#3A1A1A"
          strokeWidth={3}
        />
        <path d={`M ${x - 16} ${y - 2} Q ${x} ${y - 4} ${x + 16} ${y - 2} L ${x + 14} ${y + 4} Q ${x} ${y + 5} ${x - 14} ${y + 4} Z`} fill="#FFFFFF" />
        <ellipse cx={x} cy={y + 13} rx={10} ry={4.5} fill="#DE757C" />
      </g>
    );
  }

  if (v < 0.08) {
    if (smile) {
      return (
        <path
          d={`M ${x - 16} ${y - 2} Q ${x} ${y + 10} ${x + 16} ${y - 2}`}
          fill="none"
          stroke="#4A2420"
          strokeWidth={3.4}
          strokeLinecap="round"
        />
      );
    }
    return (
      <path
        d={
          shy
            ? `M ${x - 12} ${y + 2} Q ${x} ${y - 1} ${x + 12} ${y + 3}`
            : `M ${x - 13} ${y} Q ${x} ${y + 4} ${x + 13} ${y}`
        }
        fill="none"
        stroke="#4A2420"
        strokeWidth={3.2}
        strokeLinecap="round"
      />
    );
  }

  const w = (isFemale ? 13 : 14) + v * 9;
  const h = 6 + v * (isFemale ? 18 : 16);
  return (
    <g>
      <path
        d={`M ${x - w} ${y - 2} Q ${x} ${y - 5} ${x + w} ${y - 2} Q ${x + w * 0.88} ${y + h} ${x} ${y + h} Q ${x - w * 0.88} ${y + h} ${x - w} ${y - 2} Z`}
        fill="#7E2B30"
        stroke="#3A1A1A"
        strokeWidth={2.8}
      />
      {v > 0.2 && (
        <path
          d={`M ${x - w * 0.78} ${y - 1.5} Q ${x} ${y - 3.5} ${x + w * 0.78} ${y - 1.5} L ${x + w * 0.68} ${y + 4.5} Q ${x} ${y + 5.5} ${x - w * 0.68} ${y + 4.5} Z`}
          fill="#FCF9F5"
        />
      )}
      {v > 0.42 && (
        <ellipse cx={x} cy={y + h * 0.74} rx={w * 0.52} ry={h * 0.26} fill="#D96E76" />
      )}
    </g>
  );
};

/** Big expressive 2D stylized eyes with shifting pupils, specular highlights, and organic blink. */
const StylizedEye: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  iris: string;
  irisLight: string;
  blink: number;
  lookX?: number;
  lookY?: number;
  laughArc?: boolean;
  tiredLine?: boolean;
}> = ({
  cx,
  cy,
  rx,
  ry,
  iris,
  irisLight,
  blink,
  lookX = 0,
  lookY = 0,
  laughArc = false,
  tiredLine = false,
}) => {
  if (laughArc || blink < 0.16) {
    return (
      <path
        d={`M ${cx - rx} ${cy + 3} Q ${cx} ${cy - (laughArc ? 14 : 2)} ${cx + rx} ${cy + 3}`}
        fill="none"
        stroke="#221918"
        strokeWidth={4.5}
        strokeLinecap="round"
      />
    );
  }
  const h = Math.max(3, ry * blink);
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={h} fill="#FFFFFF" stroke="#221918" strokeWidth={2.4} />
      <ellipse
        cx={cx + lookX}
        cy={cy + lookY}
        rx={rx * 0.58}
        ry={Math.min(h * 0.86, ry * 0.78)}
        fill={iris}
      />
      <ellipse
        cx={cx + lookX}
        cy={cy + lookY + h * 0.28}
        rx={rx * 0.4}
        ry={Math.max(2, h * 0.28)}
        fill={irisLight}
        opacity={0.75}
      />
      <ellipse
        cx={cx + lookX}
        cy={cy + lookY}
        rx={rx * 0.26}
        ry={Math.min(h * 0.46, ry * 0.42)}
        fill="#151216"
      />
      <circle cx={cx + lookX - rx * 0.22} cy={cy + lookY - h * 0.3} r={rx * 0.2} fill="#FFFFFF" />
      <circle cx={cx + lookX + rx * 0.2} cy={cy + lookY + h * 0.26} r={rx * 0.11} fill="#FFFFFF" opacity={0.9} />
      {/* Upper lash accent */}
      <path
        d={`M ${cx - rx - 3} ${cy - h * 0.1} Q ${cx} ${cy - h * 1.18} ${cx + rx + 3} ${cy - h * 0.05}`}
        fill="none"
        stroke="#1C1516"
        strokeWidth={5}
        strokeLinecap="round"
      />
      {tiredLine && (
        <path
          d={`M ${cx - rx * 0.6} ${cy + h + 6} Q ${cx} ${cy + h + 10} ${cx + rx * 0.6} ${cy + h + 6}`}
          fill="none"
          stroke="#9A7D75"
          strokeWidth={2}
          opacity={0.62}
        />
      )}
    </g>
  );
};

// ============================================================================
// IAN — LIVING 2D STYLIZED PUPPET (Waist-Up, Expressive, Audio Lip-Sync)
// ============================================================================
export const IanPuppet2D: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  facing?: "right" | "left";
  pose?: IanRigPose;
  expression?: IanRigExpression;
  mouthOpen?: number;
  mood?: DramaMood;
  lookX?: number;
  lookY?: number;
  casualTee?: boolean;
  backpack?: boolean;
  frame?: number;
  opacity?: number;
}> = ({
  x = 540,
  y = 1480,
  scale = 1,
  facing = "right",
  pose = "idle",
  expression = "shy",
  mouthOpen = 0,
  mood = "warm",
  lookX = 0,
  lookY = 0,
  casualTee = false,
  backpack = true,
  frame = 0,
  opacity = 1,
}) => {
  const dir = facing === "left" ? -1 : 1;
  const breath = Math.sin(frame * 0.08) * 4.5;
  const walkBob = pose === "walk" ? Math.abs(Math.sin(frame * 0.18)) * 12 : 0;
  const talkNod = mouthOpen * 3.8 * Math.sin(frame * 0.45);
  const hairSway = Math.sin(frame * 0.09) * 4;
  const blink = getBlink(frame, 18);

  const rimGlow =
    mood === "cool_night"
      ? "drop-shadow(0px 0px 22px rgba(120, 195, 255, 0.35))"
      : "drop-shadow(0px 0px 20px rgba(255, 232, 185, 0.32))";

  const skinMain = mood === "cool_night" ? "#D0D7E8" : "#F5D7C3";
  const skinShade = mood === "cool_night" ? "#9BA8C7" : "#DFB49B";
  const shirtFill = casualTee
    ? "#363D4C"
    : mood === "cool_night"
      ? "#B8C4DC"
      : "#F7F8FB";
  const shirtShade = casualTee
    ? "#242A36"
    : mood === "cool_night"
      ? "#8B9AB8"
      : "#D3DAE6";
  const outline = "#1B1E26";

  const browLift = expression === "surprised" ? -8 : mouthOpen * -3.5;
  const showBlush = expression === "blush" || expression === "happy" || expression === "smile";

  return (
    <g
      transform={`translate(${x}, ${y - walkBob}) scale(${dir * scale}, ${scale})`}
      opacity={opacity}
      style={{ filter: rimGlow }}
    >
      {/* Torso & Shoulders (Smooth curved anatomical silhouette — waist-up) */}
      <g transform={`translate(0, ${breath})`}>
        {/* Back Arm (hidden in bed_phone where both arms cradle phone) */}
        {pose !== "bed_phone" && (
          <path
            d="M -108 -220 C -148 -180 -152 -80 -138 30 L -95 30 C -100 -60 -92 -140 -76 -185 Z"
            fill={shirtShade}
            stroke={outline}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        )}

        {/* Lower Waist / Trousers extending cleanly below frame */}
        <rect
          x={-118}
          y={36}
          width={236}
          height={220}
          fill={casualTee ? "#1F2633" : "#4E5968"}
          stroke={outline}
          strokeWidth={4}
        />

        {/* Main Shirt / Home T-Shirt Body */}
        <path
          d="M -108 -232 C -70 -258 70 -258 108 -232 L 122 60 L -122 60 Z"
          fill={shirtFill}
          stroke={outline}
          strokeWidth={4.2}
          strokeLinejoin="round"
        />
        {/* Soft torso shading */}
        <path
          d="M -108 -232 C -90 -140 -82 -40 -84 50 L -122 50 Z"
          fill={shirtShade}
          opacity={0.45}
        />

        {/* SMA Uniform Collar, Loose Tie & Pocket Badge (hidden in casual home tee) */}
        {!casualTee ? (
          <g>
            <polygon points="-46,-244 0,-188 46,-244" fill="#E3E8F2" stroke={outline} strokeWidth={3.5} />
            <polygon points="-48,-244 -14,-196 -58,-182" fill={shirtFill} stroke={outline} strokeWidth={3.2} />
            <polygon points="48,-244 14,-196 58,-182" fill={shirtFill} stroke={outline} strokeWidth={3.2} />
            {/* Loose Slate Tie */}
            <path d="M -10 -202 L 10 -202 L 18 -64 L 0 -36 L -18 -64 Z" fill="#52657D" stroke={outline} strokeWidth={3.2} />
            <polygon points="-14,-204 14,-204 10,-182 -10,-182" fill="#415269" stroke={outline} strokeWidth={3} />
            {/* Pocket & SMA Emblem */}
            <rect x={36} y={-156} width={44} height={50} rx={5} fill="none" stroke={shirtShade} strokeWidth={3} />
            <rect x={46} y={-144} width={24} height={28} rx={3} fill="#D4AC63" stroke="#4D351E" strokeWidth={2.2} />
          </g>
        ) : (
          <path d="M -46 -244 Q 0 -208 46 -244" fill="none" stroke="#DCE2EE" strokeWidth={7} strokeLinecap="round" />
        )}

        {/* Backpack Straps */}
        {backpack && !casualTee && (
          <g>
            <path d="M -88 -244 C -98 -165 -98 -80 -88 40 L -62 40 C -70 -75 -70 -165 -60 -246 Z" fill="#5C5048" stroke={outline} strokeWidth={3.4} />
            <path d="M 88 -244 C 98 -165 98 -80 88 40 L 62 40 C 70 -75 70 -165 60 -246 Z" fill="#5C5048" stroke={outline} strokeWidth={3.4} />
          </g>
        )}

        {/* Front Arm / Gestures */}
        {pose === "hold_book" ? (
          <g transform="translate(88, -198)">
            <path d="M -12 0 C 32 45 48 115 22 152 L -22 138 C -4 105 -12 65 -30 30 Z" fill={shirtFill} stroke={outline} strokeWidth={4} />
            {/* Open Textbook Held Up */}
            <g transform="translate(24, 130) rotate(-10)">
              <rect x={-64} y={-44} width={128} height={86} rx={8} fill="#44678C" stroke={outline} strokeWidth={3.6} />
              <rect x={-56} y={-36} width={112} height={70} rx={5} fill="#FAF7F0" stroke="#B7C0CE" strokeWidth={2} />
              <line x1={0} y1={-36} x2={0} y2={34} stroke="#98A5B8" strokeWidth={3} />
            </g>
          </g>
        ) : pose === "bed_phone" ? (
          <g transform="translate(0, -10)">
            {/* Both hands cradling glowing smartphone */}
            <path d="M -98 -135 Q -120 -35 -48 -18" fill="none" stroke={skinMain} strokeWidth={34} strokeLinecap="round" />
            <path d="M 98 -135 Q 120 -35 48 -18" fill="none" stroke={skinMain} strokeWidth={34} strokeLinecap="round" />
            <g transform="translate(0, -18) rotate(-4)">
              <rect x={-44} y={-68} width={88} height={134} rx={16} fill="#141B29" stroke="#364661" strokeWidth={4} />
              <rect x={-36} y={-58} width={72} height={114} rx={10} fill="#8FD6FF" opacity={0.92} />
            </g>
          </g>
        ) : (
          <path
            d={`M 108 -220 C 146 -175 152 -75 138 30 L 94 30 C 102 -60 94 -140 78 -185 Z`}
            fill={shirtFill}
            stroke={outline}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        )}

        {/* NECK & HEAD (Large expressive stylized proportions) */}
        <g transform={`translate(0, -256) rotate(${talkNod})`}>
          {/* Neck */}
          <rect x={-26} y={-44} width={52} height={72} rx={18} fill={skinShade} stroke={outline} strokeWidth={3.6} />
          {/* Ears */}
          <ellipse cx={-106} cy={-124} rx={18} ry={28} fill={skinShade} stroke={outline} strokeWidth={3.6} />
          <ellipse cx={106} cy={-124} rx={18} ry={28} fill={skinShade} stroke={outline} strokeWidth={3.6} />

          {/* Head Contour */}
          <path
            d="M -104 -180 C -104 -285 104 -285 104 -180 L 100 -94 C 92 -38 36 -10 0 -10 C -36 -10 -92 -38 -100 -94 Z"
            fill={skinMain}
            stroke={outline}
            strokeWidth={4.2}
          />
          {/* Night Smartphone Cyan Under-Face Light */}
          {mood === "cool_night" && (
            <ellipse cx={0} cy={-78} rx={82} ry={58} fill="rgba(130, 215, 255, 0.24)" />
          )}

          {/* Soft Blush Cheeks */}
          {showBlush && (
            <>
              <ellipse cx={-56} cy={-94} rx={26} ry={13} fill="#EB7B7B" opacity={expression === "blush" ? 0.52 : 0.28} />
              <ellipse cx={56} cy={-94} rx={26} ry={13} fill="#EB7B7B" opacity={expression === "blush" ? 0.52 : 0.28} />
            </>
          )}

          {/* Expressive Eyes */}
          <StylizedEye
            cx={-42}
            cy={-136}
            rx={24}
            ry={20}
            iris="#352725"
            irisLight="#664E46"
            blink={blink}
            lookX={lookX}
            lookY={lookY}
            tiredLine
          />
          <StylizedEye
            cx={42}
            cy={-136}
            rx={24}
            ry={20}
            iris="#352725"
            irisLight="#664E46"
            blink={blink}
            lookX={lookX}
            lookY={lookY}
            tiredLine
          />

          {/* Eyebrows */}
          <path
            d={`M -72 ${-170 + browLift} Q -42 ${-179 + browLift} -16 ${-168 + browLift}`}
            fill="none"
            stroke="#1A1D24"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d={`M 16 ${-168 + browLift} Q 42 ${-179 + browLift} 72 ${-170 + browLift}`}
            fill="none"
            stroke="#1A1D24"
            strokeWidth={5}
            strokeLinecap="round"
          />

          {/* Thick Dark Rectangular Glasses */}
          <rect x={-78} y={-164} width={66} height={50} rx={12} fill="rgba(255,255,255,0.12)" stroke="#181C24" strokeWidth={6.5} />
          <rect x={12} y={-164} width={66} height={50} rx={12} fill="rgba(255,255,255,0.12)" stroke="#181C24" strokeWidth={6.5} />
          <line x1={-12} y1={-140} x2={12} y2={-140} stroke="#181C24" strokeWidth={6} />
          {/* Subtle glass shine */}
          <line x1={-66} y1={-152} x2={-52} y2={-138} stroke="rgba(255,255,255,0.45)" strokeWidth={3.5} strokeLinecap="round" />
          <line x1={24} y1={-152} x2={38} y2={-138} stroke="rgba(255,255,255,0.45)" strokeWidth={3.5} strokeLinecap="round" />

          {/* Soft Nose */}
          <path d="M 0 -116 L 6 -98 Q 0 -93 -5 -96" fill="none" stroke={skinShade} strokeWidth={3.5} strokeLinecap="round" />

          {/* Audio Lip-Synced Mouth */}
          <StylizedMouth
            x={0}
            y={-58}
            open={mouthOpen}
            smile={expression === "smile" || expression === "happy" || expression === "blush"}
            shy={expression === "shy" || expression === "awkward"}
          />

          {/* Messy Black Layered Hair */}
          <path
            d={`M -116 -146 C -130 -256 -68 -304 4 -300 C 78 -296 130 -248 116 -146 C 102 -176 92 -192 78 -204 C 66 -158 46 -184 34 -208 C 14 -152 -8 -182 -22 -206 C -44 -154 -68 -184 -80 -204 C -94 -172 ${-108 + hairSway * 0.5} -156 -116 -146 Z`}
            fill="#1D2028"
            stroke="#101218"
            strokeWidth={4}
            strokeLinejoin="round"
          />
          {/* Stray messy tufts */}
          <path
            d={`M -16 -296 Q ${6 + hairSway} -324 28 -292`}
            fill="#1D2028"
            stroke="#101218"
            strokeWidth={3.5}
          />
          <path
            d="M -52 -268 Q 0 -282 56 -262"
            fill="none"
            stroke={mood === "cool_night" ? "#566D96" : "#3E4554"}
            strokeWidth={6}
            strokeLinecap="round"
            opacity={0.55}
          />
        </g>
      </g>
    </g>
  );
};

// ============================================================================
// GRACEE — LIVING 2D STYLIZED PUPPET (Waist-Up, Expressive, Audio Lip-Sync)
// ============================================================================
export const GraceePuppet2D: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  facing?: "right" | "left";
  pose?: GraceeRigPose;
  expression?: GraceeRigExpression;
  mouthOpen?: number;
  mood?: DramaMood;
  lookX?: number;
  lookY?: number;
  backpack?: boolean;
  frame?: number;
  opacity?: number;
}> = ({
  x = 540,
  y = 1480,
  scale = 1,
  facing = "left",
  pose = "idle",
  expression = "cheerful",
  mouthOpen = 0,
  mood = "warm",
  lookX = 0,
  lookY = 0,
  backpack = true,
  frame = 0,
  opacity = 1,
}) => {
  const dir = facing === "left" ? -1 : 1;
  const breath = Math.sin(frame * 0.085 + 1.2) * 4;
  const walkBob = pose === "walk" ? Math.abs(Math.sin(frame * 0.18 + 0.5)) * 12 : 0;
  const talkNod = mouthOpen * 4 * Math.sin(frame * 0.48);
  const hairWave = Math.sin(frame * 0.09) * 8;
  const blink = getBlink(frame, 62);
  const waveRot = pose === "wave" ? -135 + Math.sin(frame * 0.3) * 20 : 0;

  const rimGlow =
    mood === "cool_night"
      ? "drop-shadow(0px 0px 22px rgba(120, 195, 255, 0.35))"
      : "drop-shadow(0px 0px 22px rgba(255, 232, 185, 0.35))";
  const skinMain = "#FCE2D2";
  const skinShade = "#E6BDAA";
  const hairMain = "#4B332A";
  const hairDark = "#2F1F1A";
  const hairLight = "#785546";
  const outline = "#221A1A";

  const isLaugh = expression === "laugh";
  const browLift = expression === "curious" ? -7 : mouthOpen * -3;

  return (
    <g
      transform={`translate(${x}, ${y - walkBob}) scale(${dir * scale}, ${scale})`}
      opacity={opacity}
      style={{ filter: rimGlow }}
    >
      <g transform={`translate(0, ${breath})`}>
        {/* Flowing Long Wavy Back Hair */}
        <path
          d={`M -112 -390 C -162 -290 ${-175 + hairWave} -100 ${-152 + hairWave} 160 L ${152 + hairWave * 0.4} 160 C ${172 + hairWave * 0.5} -100 158 -290 112 -390 Z`}
          fill={hairDark}
          stroke={outline}
          strokeWidth={4.2}
        />

        {/* Pleated Skirt extending cleanly below frame */}
        <path
          d="M -104 38 L 104 38 L 138 255 L -138 255 Z"
          fill="#455061"
          stroke={outline}
          strokeWidth={4}
        />
        {[-65, -22, 22, 65].map((px) => (
          <line key={px} x1={px * 0.85} y1={44} x2={px * 1.15} y2={252} stroke="#28303D" strokeWidth={3.5} />
        ))}

        {/* Back Arm */}
        <path
          d="M -94 -216 C -130 -170 -132 -75 -118 35 L -80 35 C -86 -55 -80 -132 -66 -180 Z"
          fill="#E0E5F0"
          stroke={outline}
          strokeWidth={3.8}
        />

        {/* Crisp White SMA Blouse */}
        <path
          d="M -94 -226 C -62 -250 62 -250 94 -226 L 104 54 L -104 54 Z"
          fill="#FAFBFD"
          stroke={outline}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {/* Collar & Signature Navy Bow Ribbon */}
        <polygon points="-42,-238 0,-184 42,-238" fill="#E9EEF6" stroke={outline} strokeWidth={3.2} />
        <polygon points="-44,-238 -12,-192 -52,-180" fill="#FAFBFD" stroke={outline} strokeWidth={3} />
        <polygon points="44,-238 12,-192 52,-180" fill="#FAFBFD" stroke={outline} strokeWidth={3} />
        <g transform="translate(0, -196)">
          <polygon points="0,0 -34,-16 -34,16" fill="#2C3C59" stroke={outline} strokeWidth={3} />
          <polygon points="0,0 34,-16 34,16" fill="#2C3C59" stroke={outline} strokeWidth={3} />
          <path d="M -5 6 L -22 52 L -6 46 Z" fill="#2C3C59" stroke={outline} strokeWidth={2.8} />
          <path d="M 5 6 L 22 52 L 6 46 Z" fill="#2C3C59" stroke={outline} strokeWidth={2.8} />
          <circle cx={0} cy={0} r={10} fill="#3C5075" stroke={outline} strokeWidth={2.8} />
        </g>
        {/* Pocket SMA Crest */}
        <rect x={42} y={-144} width={22} height={26} rx={3} fill="#D4AC63" stroke="#4D351E" strokeWidth={2} />

        {/* Black Backpack Straps */}
        {backpack && (
          <g>
            <path d="M -78 -238 C -86 -160 -86 -80 -78 40 L -56 40 C -62 -75 -62 -160 -54 -240 Z" fill="#2B303B" stroke={outline} strokeWidth={3.2} />
            <path d="M 78 -238 C 86 -160 86 -80 78 40 L 56 40 C 62 -75 62 -160 54 -240 Z" fill="#2B303B" stroke={outline} strokeWidth={3.2} />
          </g>
        )}

        {/* Expressive Front Arm Poses */}
        {pose === "wave" ? (
          <g transform={`translate(90, -200) rotate(${waveRot})`}>
            <rect x={-22} y={0} width={44} height={84} rx={18} fill="#FAFBFD" stroke={outline} strokeWidth={3.8} />
            <path d="M 0 80 L 6 196" stroke={skinMain} strokeWidth={28} strokeLinecap="round" />
            <circle cx={6} cy={204} r={20} fill={skinMain} stroke={outline} strokeWidth={3.2} />
          </g>
        ) : pose === "touch_hair" ? (
          <g transform="translate(88, -196)">
            <path d="M -10 0 C 44 48 56 105 16 144" fill="none" stroke={skinMain} strokeWidth={28} strokeLinecap="round" />
            <path d="M 16 144 C 24 85 10 15 -26 -24" fill="none" stroke={skinMain} strokeWidth={24} strokeLinecap="round" />
            <circle cx={-28} cy={-26} r={16} fill={skinMain} stroke={outline} strokeWidth={3} />
          </g>
        ) : pose === "chin_rest" ? (
          <g transform="translate(84, -192)">
            <path d="M 0 0 C 32 70 28 135 -18 148" fill="none" stroke={skinMain} strokeWidth={26} strokeLinecap="round" />
            <path d="M -18 148 L -34 -32" fill="none" stroke={skinMain} strokeWidth={24} strokeLinecap="round" />
            <circle cx={-36} cy={-36} r={15} fill={skinMain} stroke={outline} strokeWidth={3} />
          </g>
        ) : (
          <path
            d="M 94 -216 C 128 -170 132 -75 118 35 L 80 35 C 86 -55 80 -132 66 -180 Z"
            fill="#FAFBFD"
            stroke={outline}
            strokeWidth={3.8}
          />
        )}

        {/* NECK & HEAD */}
        <g transform={`translate(0, -248) rotate(${talkNod})`}>
          <rect x={-22} y={-40} width={44} height={66} rx={16} fill={skinShade} stroke={outline} strokeWidth={3.4} />
          <path
            d="M -100 -174 C -100 -276 100 -276 100 -174 L 94 -88 C 84 -32 32 -8 0 -8 C -32 -8 -84 -32 -94 -88 Z"
            fill={skinMain}
            stroke={outline}
            strokeWidth={4}
          />
          {/* Rosy Cheeks */}
          <ellipse cx={-56} cy={-90} rx={24} ry={12} fill="#F28C8C" opacity={0.44} />
          <ellipse cx={56} cy={-90} rx={24} ry={12} fill="#F28C8C" opacity={0.44} />

          {/* Large Sparkling Warm Brown Eyes */}
          <StylizedEye
            cx={-42}
            cy={-132}
            rx={25}
            ry={24}
            iris="#5C3A2C"
            irisLight="#9E6E52"
            blink={blink}
            lookX={lookX}
            lookY={lookY}
            laughArc={isLaugh}
          />
          <StylizedEye
            cx={42}
            cy={-132}
            rx={25}
            ry={24}
            iris="#5C3A2C"
            irisLight="#9E6E52"
            blink={blink}
            lookX={lookX}
            lookY={lookY}
            laughArc={isLaugh}
          />

          {/* Soft Curved Eyebrows */}
          <path d={`M -70 ${-168 + browLift} Q -42 ${-178 + browLift} -16 ${-166 + browLift}`} fill="none" stroke="#3B261E" strokeWidth={4.2} strokeLinecap="round" />
          <path d={`M 16 ${-166 + browLift} Q 42 ${-178 + browLift} 70 ${-168 + browLift}`} fill="none" stroke="#3B261E" strokeWidth={4.2} strokeLinecap="round" />

          {/* Thin Round Glasses */}
          <circle cx={-42} cy={-132} r={33} fill="rgba(255,255,255,0.12)" stroke="#5B4F4B" strokeWidth={4.2} />
          <circle cx={42} cy={-132} r={33} fill="rgba(255,255,255,0.12)" stroke="#5B4F4B" strokeWidth={4.2} />
          <line x1={-9} y1={-134} x2={9} y2={-134} stroke="#5B4F4B" strokeWidth={3.8} />

          {/* Delicate Nose & Audio Lip-Synced Mouth */}
          <path d="M 0 -110 L 4 -95" stroke={skinShade} strokeWidth={3} strokeLinecap="round" />
          <StylizedMouth
            x={0}
            y={-54}
            open={mouthOpen}
            smile={expression === "cheerful" || expression === "smile" || expression === "warm"}
            laugh={isLaugh}
            isFemale
          />

          {/* Bangs + Side Framing Locks + Silver Hairclip */}
          <path
            d="M -112 -148 C -118 -252 -56 -292 0 -290 C 56 -292 118 -252 112 -148 C 98 -178 86 -190 74 -198 C 60 -158 44 -178 30 -196 C 12 -154 -12 -154 -30 -196 C -44 -178 -60 -158 -74 -198 C -86 -190 -98 -178 -112 -148 Z"
            fill={hairMain}
            stroke={outline}
            strokeWidth={3.8}
            strokeLinejoin="round"
          />
          <path
            d={`M -110 -168 C -126 -70 ${-118 + hairWave * 0.6} 30 -88 115 C -68 50 -76 -55 -84 -138 Z`}
            fill={hairMain}
            stroke={outline}
            strokeWidth={3.6}
          />
          <path
            d={`M 110 -168 C 126 -70 ${118 + hairWave * 0.6} 30 88 115 C 68 50 76 -55 84 -138 Z`}
            fill={hairMain}
            stroke={outline}
            strokeWidth={3.6}
          />
          {/* Warm chestnut hair highlight */}
          <path d="M -52 -254 Q 0 -266 52 -254" fill="none" stroke={hairLight} strokeWidth={7} strokeLinecap="round" opacity={0.62} />
          {/* Signature Silver Hairclip */}
          <rect x={54} y={-206} width={28} height={9} rx={4.5} transform="rotate(-16 68 -201)" fill="#E2E8F2" stroke="#4D5566" strokeWidth={2.4} />
        </g>
      </g>
    </g>
  );
};

// ============================================================================
// MOBILE 9:16 IN-WORLD OVERLAYS (WhatsApp Chat + Gallery Photo + Bold Captions)
// ============================================================================
export interface MobileChatBubble {
  id: string;
  sender: "gracee" | "ian";
  text: string;
  time: string;
  showAtFrame: number;
  isSticker?: boolean;
}

export const MobileWhatsAppPopup: React.FC<{
  frame: number;
  messages: MobileChatBubble[];
  opacity: number;
}> = ({ frame, messages, opacity }) => {
  const visible = messages.filter((m) => frame >= m.showAtFrame);
  return (
    <div
      style={{
        position: "absolute",
        right: 48,
        top: 210,
        width: 560,
        opacity,
        backgroundColor: "rgba(15, 22, 32, 0.94)",
        borderRadius: 30,
        border: "3px solid rgba(130, 185, 240, 0.35)",
        boxShadow: "0 20px 54px rgba(0, 0, 0, 0.62)",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "16px 22px",
          backgroundColor: "#1F2C34",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            backgroundColor: "#6B4F42",
            border: "2px solid #F5BE7C",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFF4E6",
            fontFamily: "sans-serif",
            fontWeight: 800,
            fontSize: 20,
          }}
        >
          G
        </div>
        <div>
          <div style={{ color: "#E9EDEF", fontFamily: "sans-serif", fontWeight: 700, fontSize: 22 }}>
            Gracee ✨
          </div>
          <div style={{ color: "#8696A0", fontFamily: "sans-serif", fontSize: 15 }}>
            online • 22:30
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
        {visible.map((m) => {
          const age = frame - m.showAtFrame;
          const pop = interpolate(age, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const isIan = m.sender === "ian";
          return (
            <div
              key={m.id}
              style={{
                alignSelf: isIan ? "flex-end" : "flex-start",
                maxWidth: "84%",
                opacity: pop,
                transform: `translateY(${(1 - pop) * 12}px) scale(${0.94 + pop * 0.06})`,
                backgroundColor: isIan ? "#005C4B" : "#202C33",
                padding: m.isSticker ? "12px 22px" : "12px 18px",
                borderRadius: 18,
                color: "#E9EDEF",
                fontFamily: "sans-serif",
                fontSize: m.isSticker ? 42 : 22,
                lineHeight: 1.35,
              }}
            >
              <div>{m.isSticker ? "😂✨" : m.text}</div>
              <div
                style={{
                  textAlign: "right",
                  fontSize: 13,
                  color: isIan ? "#99D8CE" : "#8696A0",
                  marginTop: 4,
                }}
              >
                {m.time}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const MobileGalleryPopup: React.FC<{ opacity: number; scale?: number }> = ({
  opacity,
  scale = 1,
}) => (
  <div
    style={{
      position: "absolute",
      left: "50%",
      top: 200,
      width: 560,
      transform: `translateX(-50%) scale(${scale})`,
      opacity,
      backgroundColor: "#0D131D",
      borderRadius: 32,
      border: "4px solid rgba(212, 168, 87, 0.55)",
      padding: 16,
      boxShadow: "0 24px 60px rgba(0, 0, 0, 0.72)",
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        color: "#DCE3EE",
        fontFamily: "sans-serif",
        fontSize: 18,
        fontWeight: 600,
        padding: "4px 8px 10px",
      }}
    >
      <span>← Galeri</span>
      <span style={{ color: "#98A5B8" }}>Pulang Sekolah · 14:42</span>
    </div>
    <div style={{ borderRadius: 20, overflow: "hidden", height: 420 }}>
      <Img
        src={staticFile("assets/unseen-love-ep01/art/photo-ian-gracee.jpg")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
  </div>
);

export const MobileSubtitleBar: React.FC<{
  text: string | null;
  speaker: "ian" | "gracee" | null;
  isMonolog?: boolean;
}> = ({ text, speaker, isMonolog = false }) => {
  if (!text) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        bottom: 245,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      {speaker && (
        <div
          style={{
            marginBottom: 10,
            padding: "4px 16px",
            borderRadius: 999,
            backgroundColor:
              speaker === "gracee" ? "rgba(245, 190, 124, 0.92)" : "rgba(120, 185, 245, 0.92)",
            color: "#12161F",
            fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          {speaker === "gracee" ? "GRACEE" : isMonolog ? "IAN (dalam hati)" : "IAN"}
        </div>
      )}
      <div
        style={{
          textAlign: "center",
          fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
          fontSize: 44,
          fontWeight: 800,
          fontStyle: isMonolog ? "italic" : "normal",
          lineHeight: 1.28,
          color: "#FFFFFF",
          textShadow:
            "0 4px 16px rgba(0,0,0,0.92), 2px 2px 0 #0B0F17, -2px -2px 0 #0B0F17, 2px -2px 0 #0B0F17, -2px 2px 0 #0B0F17",
        }}
      >
        {text}
      </div>
    </div>
  );
};
