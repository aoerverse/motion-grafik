import React from "react";
import { interpolate } from "remotion";
import { AOER_V3_PALETTE } from "./AOERCharacters2D";

export type V3DramaView = "front" | "side";
export type V3IanPose = "idle" | "walk" | "book" | "sit" | "phone";
export type V3IanExpr = "shy" | "smile" | "happy" | "blush" | "surprised" | "tired";
export type V3GraceePose = "idle" | "walk" | "wave" | "touch_hair" | "sit" | "boba";
export type V3GraceeExpr = "cheerful" | "smile" | "laugh" | "curious" | "warm";
export type V3Reaction = "none" | "exclaim" | "sweat" | "music" | "heart";

function getV3Blink(frame: number, seed: number): number {
  const c = (frame + seed) % 118;
  if (c < 4) return interpolate(c, [0, 3], [1, 0]);
  if (c < 8) return interpolate(c, [4, 7], [0, 1]);
  return 1;
}

/** Expressive V3 audio-driven mouth (closed smile / shy / open talking oval / laughing D-shape). */
const V3LipSyncMouth: React.FC<{
  x: number;
  y: number;
  open: number;
  smile?: boolean;
  shy?: boolean;
  laugh?: boolean;
}> = ({ x, y, open, smile = false, shy = false, laugh = false }) => {
  const v = Math.min(1, Math.max(0, open));
  const ink = AOER_V3_PALETTE.ink;

  if (laugh && v < 0.22) {
    return (
      <g>
        <path
          d={`M ${x - 10} ${y - 2} Q ${x} ${y - 3} ${x + 10} ${y - 2} Q ${x + 8} ${y + 11} ${x} ${y + 11} Q ${x - 8} ${y + 11} ${x - 10} ${y - 2} Z`}
          fill="#C95863"
          stroke={ink}
          strokeWidth={2.3}
        />
        <path d={`M ${x - 6} ${y + 6} Q ${x} ${y + 3} ${x + 6} ${y + 6}`} fill="none" stroke="#F49AA2" strokeWidth={2.5} strokeLinecap="round" />
      </g>
    );
  }

  if (v < 0.08) {
    if (smile) {
      return (
        <path
          d={`M ${x - 8} ${y - 1} Q ${x} ${y + 6} ${x + 8} ${y - 1}`}
          fill="none"
          stroke={ink}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      );
    }
    return (
      <path
        d={
          shy
            ? `M ${x - 6} ${y + 1} Q ${x} ${y - 1} ${x + 6} ${y + 1}`
            : `M ${x - 7} ${y + 1} Q ${x} ${y + 3} ${x + 7} ${y + 1}`
        }
        fill="none"
        stroke={ink}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    );
  }

  const w = 5.5 + v * 5.2;
  const h = 3.5 + v * 9.5;
  return (
    <g>
      <path
        d={`M ${x - w} ${y - 1} Q ${x} ${y - 2.5} ${x + w} ${y - 1} Q ${x + w * 0.85} ${y + h} ${x} ${y + h} Q ${x - w * 0.85} ${y + h} ${x - w} ${y - 1} Z`}
        fill="#B94B56"
        stroke={ink}
        strokeWidth={2.2}
      />
      {v > 0.35 && (
        <ellipse cx={x} cy={y + h * 0.72} rx={w * 0.45} ry={h * 0.22} fill="#F29DA5" />
      )}
    </g>
  );
};

const V3ReactionIcon: React.FC<{ kind: V3Reaction; x: number; y: number; frame: number }> = ({
  kind,
  x,
  y,
  frame,
}) => {
  if (kind === "none") return null;
  const bob = Math.sin(frame * 0.25) * 3;
  if (kind === "exclaim") {
    return (
      <g transform={`translate(${x}, ${y + bob})`}>
        <rect x={-4} y={-28} width={8} height={20} rx={4} fill="#E07A5F" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
        <circle cx={0} cy={2} r={4.5} fill="#E07A5F" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
      </g>
    );
  }
  if (kind === "sweat") {
    return (
      <path
        d={`M ${x} ${y - 14 + bob} C ${x + 8} ${y - 2 + bob} ${x + 8} ${y + 8 + bob} ${x} ${y + 8 + bob} C ${x - 8} ${y + 8 + bob} ${x - 8} ${y - 2 + bob} ${x} ${y - 14 + bob} Z`}
        fill="#9AD4F5"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.2}
      />
    );
  }
  if (kind === "heart") {
    return (
      <path
        d={`M ${x} ${y + 4 + bob} C ${x - 14} ${y - 6 + bob} ${x - 12} ${y - 20 + bob} ${x} ${y - 10 + bob} C ${x + 12} ${y - 20 + bob} ${x + 14} ${y - 6 + bob} ${x} ${y + 4 + bob} Z`}
        fill="#E9868E"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2}
      />
    );
  }
  return (
    <g transform={`translate(${x}, ${y + bob})`}>
      <circle cx={-5} cy={2} r={5} fill={AOER_V3_PALETTE.goldBright} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
      <path d="M 0 2 L 0 -16 L 12 -20 L 12 -4" fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={8} cy={-2} r={4.5} fill={AOER_V3_PALETTE.goldBright} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
    </g>
  );
};

// ============================================================================
// IAN V3 — AOERVERSE V3 Cute-Clean Rig (Glasses, Messy Hair, SMA Uniform / Hoodie)
// ============================================================================
export const IanV3: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  facing?: "right" | "left";
  view?: V3DramaView;
  pose?: V3IanPose;
  expression?: V3IanExpr;
  mouthOpen?: number;
  lookX?: number;
  hoodie?: boolean;
  backpack?: boolean;
  reaction?: V3Reaction;
  nightGlow?: boolean;
  scrawnyAcne?: boolean;
  frame?: number;
  opacity?: number;
}> = ({
  x = 540,
  y = 1480,
  scale = 1.6,
  facing = "right",
  view = "front",
  pose = "idle",
  expression = "shy",
  mouthOpen = 0,
  lookX = 0,
  hoodie = false,
  backpack = true,
  reaction = "none",
  nightGlow = false,
  scrawnyAcne = false,
  frame = 0,
  opacity = 1,
}) => {
  const dir = facing === "left" ? -1 : 1;
  const ink = AOER_V3_PALETTE.ink;
  const skin = nightGlow ? "#D6DFEE" : scrawnyAcne ? "#F3DFCE" : "#FFF3EA";
  const bodyScaleX = scrawnyAcne ? 0.78 : 1;
  const hair = "#1C2029";
  const breath = Math.sin(frame * 0.08) * 1.8;
  const walkPhase = frame * 0.17;
  const stride = pose === "walk" ? Math.sin(walkPhase) : 0;
  const walkDip = pose === "walk" ? (Math.cos(walkPhase * 2) - 1) * 1.6 : 0;
  const talkNod = mouthOpen * 2.5 * Math.sin(frame * 0.5);
  const blink = getV3Blink(frame, 17);
  const isSide = view === "side" || pose === "walk";
  const isSeated = pose === "sit";
  const slouchAngle = scrawnyAcne ? (isSide ? 5.5 : 2) : 0;

  const showBlush = expression === "blush" || expression === "happy" || expression === "smile";

  return (
    <g
      transform={`translate(${x}, ${y + walkDip}) scale(${dir * scale}, ${scale})`}
      opacity={opacity}
    >
      {/* Ground Shadow */}
      {!isSeated && <ellipse cx={0} cy={2} rx={36} ry={7} fill="rgba(18, 24, 34, 0.24)" />}

      {/* Backpack in side view */}
      {backpack && !hoodie && isSide && (
        <g transform={`translate(-24, ${-124 + breath})`}>
          <rect x={-16} y={-20} width={28} height={54} rx={10} fill="#5C5048" stroke={ink} strokeWidth={2.6} />
          <rect x={-14} y={6} width={22} height={20} rx={5} fill="#463D37" stroke={ink} strokeWidth={2} />
        </g>
      )}

      {/* LEGS */}
      {!isSeated && (
        <g transform={`scale(${bodyScaleX}, 1)`}>
          {isSide ? (
            <>
              <g transform={`translate(-3, -78) rotate(${-stride * 22})`}>
                <rect x={-8} y={0} width={16} height={70} rx={6} fill="#3E4756" stroke={ink} strokeWidth={2.5} />
                <path d="M -8 66 L 14 66 Q 19 66 19 76 L -9 76 Z" fill="#2A2F38" stroke={ink} strokeWidth={2.4} />
                <line x1={-8} y1={74} x2={18} y2={74} stroke="#F5F7FA" strokeWidth={3} />
              </g>
              <g transform={`translate(4, -78) rotate(${stride * 22})`}>
                <rect x={-8} y={0} width={16} height={70} rx={6} fill="#566275" stroke={ink} strokeWidth={2.5} />
                <path d="M -8 66 L 15 66 Q 20 66 20 76 L -9 76 Z" fill="#2E343F" stroke={ink} strokeWidth={2.4} />
                <line x1={-8} y1={74} x2={19} y2={74} stroke="#F5F7FA" strokeWidth={3} />
              </g>
            </>
          ) : (
            <>
              <rect x={-21} y={-80} width={19} height={72} rx={6} fill="#566275" stroke={ink} strokeWidth={2.6} />
              <rect x={2} y={-80} width={19} height={72} rx={6} fill="#4C5768" stroke={ink} strokeWidth={2.6} />
              <path d="M -23 -10 L -1 -10 Q 1 -10 1 0 L -25 0 Z" fill="#2D333D" stroke={ink} strokeWidth={2.4} />
              <path d="M 1 -10 L 23 -10 Q 25 -10 25 0 L -1 0 Z" fill="#2D333D" stroke={ink} strokeWidth={2.4} />
              <line x1={-24} y1={-2} x2={0} y2={-2} stroke="#F5F7FA" strokeWidth={2.6} />
              <line x1={0} y1={-2} x2={24} y2={-2} stroke="#F5F7FA" strokeWidth={2.6} />
            </>
          )}
        </g>
      )}

      {/* TORSO */}
      <g transform={`translate(0, ${breath}) rotate(${slouchAngle}, 0, -76)`}>
        <g transform={`scale(${bodyScaleX}, 1)`}>
        {/* Back Arm */}
        {!isSide && (
          <g transform="translate(-28, -138) rotate(8)">
            <rect x={-9} y={0} width={18} height={34} rx={7} fill={hoodie ? "#2D3340" : "#EAEFF5"} stroke={ink} strokeWidth={2.5} />
            <circle cx={0} cy={46} r={7.5} fill={skin} stroke={ink} strokeWidth={2.4} />
          </g>
        )}

        {/* Shirt / Hoodie Body */}
        <path
          d={
            isSide
              ? "M -17 -144 L 18 -144 L 21 -74 L -19 -74 Z"
              : "M -28 -144 L 28 -144 L 31 -74 L -31 -74 Z"
          }
          fill={hoodie ? "#323846" : "#F8F9FB"}
          stroke={ink}
          strokeWidth={2.8}
          strokeLinejoin="round"
        />

        {/* Collar, Loose Slate Tie, Pocket Badge OR Hoodie Center */}
        {!hoodie ? (
          <g>
            {!isSide ? (
              <>
                <polygon points="-13,-144 0,-128 13,-144" fill="#E3E8F0" stroke={ink} strokeWidth={2.1} />
                <path d="M -3 -132 L 3 -132 L 6 -92 L 0 -84 L -6 -92 Z" fill="#52657D" stroke={ink} strokeWidth={2} />
                <rect x={11} y={-124} width={10} height={12} rx={2} fill="#D4AC63" stroke="#4D351E" strokeWidth={1.5} />
                {backpack && (
                  <>
                    <rect x={-23} y={-144} width={7} height={68} rx={3} fill="#5C5048" stroke={ink} strokeWidth={2} />
                    <rect x={16} y={-144} width={7} height={68} rx={3} fill="#5C5048" stroke={ink} strokeWidth={2} />
                  </>
                )}
              </>
            ) : (
              <>
                <path d="M 10 -142 L 15 -98 L 11 -90 L 6 -98 Z" fill="#52657D" stroke={ink} strokeWidth={2} />
                {backpack && (
                  <rect x={-6} y={-144} width={8} height={66} rx={3} fill="#5C5048" stroke={ink} strokeWidth={2} />
                )}
              </>
            )}
          </g>
        ) : (
          <g>
            <rect x={-9} y={-144} width={18} height={68} fill="#ECEFF4" stroke={ink} strokeWidth={2.2} />
            <line x1={-9} y1={-144} x2={-9} y2={-74} stroke={ink} strokeWidth={2.4} />
            <line x1={9} y1={-144} x2={9} y2={-74} stroke={ink} strokeWidth={2.4} />
          </g>
        )}

        {/* Front Arm / Pose Props */}
        {pose === "book" ? (
          <g transform="translate(22, -134)">
            <rect x={-8} y={0} width={17} height={30} rx={7} fill="#F8F9FB" stroke={ink} strokeWidth={2.4} />
            <circle cx={10} cy={32} r={7.5} fill={skin} stroke={ink} strokeWidth={2.3} />
            <g transform="translate(24, 24) rotate(-14)">
              <rect x={-16} y={-12} width={32} height={24} rx={3} fill="#46688C" stroke={ink} strokeWidth={2.2} />
              <rect x={-13} y={-9} width={26} height={18} rx={2} fill="#FAF7F0" stroke="#CBD2DC" strokeWidth={1.4} />
              <line x1={0} y1={-9} x2={0} y2={9} stroke="#98A5B8" strokeWidth={1.6} />
            </g>
          </g>
        ) : pose === "phone" ? (
          <g transform="translate(0, -110)">
            <path d="M -24 -20 Q -26 8 -10 14" fill="none" stroke={hoodie ? "#323846" : "#F8F9FB"} strokeWidth={14} strokeLinecap="round" />
            <path d="M 24 -20 Q 26 8 10 14" fill="none" stroke={hoodie ? "#323846" : "#F8F9FB"} strokeWidth={14} strokeLinecap="round" />
            <rect x={-11} y={-2} width={22} height={34} rx={4} fill="#141B29" stroke={ink} strokeWidth={2.2} />
            <rect x={-8} y={1} width={16} height={27} rx={2} fill="#8FD6FF" />
          </g>
        ) : (
          <g transform={`translate(${isSide ? 0 : 28}, -138) rotate(${isSide ? -stride * 20 : -8})`}>
            <rect x={-9} y={0} width={18} height={34} rx={7} fill={hoodie ? "#323846" : "#F8F9FB"} stroke={ink} strokeWidth={2.5} />
            <circle cx={0} cy={46} r={7.5} fill={skin} stroke={ink} strokeWidth={2.4} />
          </g>
        )}
        {/* Untucked messy shirt hem sticking out when scrawnyAcne */}
        {scrawnyAcne && !hoodie && (
          <path d="M 10 -76 Q 24 -64 28 -74 Z" fill="#F8F9FB" stroke={ink} strokeWidth={2.2} />
        )}
        </g>

        {/* HEAD (Signature AOERVERSE V3 Cute-Clean Rounded Proportions) */}
        <g transform={`translate(0, -150) rotate(${talkNod})`}>
          {/* Ears */}
          {!isSide && (
            <>
              <circle cx={-42} cy={-38} r={7} fill={skin} stroke={ink} strokeWidth={2.4} />
              <circle cx={42} cy={-38} r={7} fill={skin} stroke={ink} strokeWidth={2.4} />
            </>
          )}
          {/* Head Base */}
          <ellipse cx={0} cy={-44} rx={43} ry={40} fill={skin} stroke={ink} strokeWidth={2.8} />
          {nightGlow && <ellipse cx={0} cy={-30} rx={32} ry={22} fill="rgba(130, 215, 255, 0.2)" />}

          {/* Blush */}
          {showBlush && !scrawnyAcne && (
            <>
              <ellipse cx={isSide ? 18 : -23} cy={-26} rx={9} ry={4.5} fill="#EB7B82" opacity={expression === "blush" ? 0.56 : 0.3} />
              {!isSide && <ellipse cx={23} cy={-26} rx={9} ry={4.5} fill="#EB7B82" opacity={expression === "blush" ? 0.56 : 0.3} />}
            </>
          )}
          {/* Acne Spots & Tired Eye-Bags for Early Scrawny Marsel */}
          {scrawnyAcne && (
            <g>
              {isSide ? (
                <>
                  <circle cx={14} cy={-26} r={2.6} fill="#D16262" />
                  <circle cx={21} cy={-22} r={2} fill="#C45353" />
                  <circle cx={8} cy={-54} r={2.2} fill="#D16262" />
                  <path d="M 14 -30 Q 20 -27 26 -30" fill="none" stroke="rgba(90, 75, 105, 0.42)" strokeWidth={2.2} strokeLinecap="round" />
                </>
              ) : (
                <>
                  {/* Tired dark eye-bags */}
                  <path d="M -25 -30 Q -17 -26 -9 -30" fill="none" stroke="rgba(90, 75, 105, 0.42)" strokeWidth={2.2} strokeLinecap="round" />
                  <path d="M 9 -30 Q 17 -26 25 -30" fill="none" stroke="rgba(90, 75, 105, 0.42)" strokeWidth={2.2} strokeLinecap="round" />
                  {/* Reddish acne spots on cheeks, forehead & chin */}
                  <circle cx={-26} cy={-24} r={2.8} fill="#D16262" />
                  <circle cx={-20} cy={-18} r={2} fill="#C45353" />
                  <circle cx={-30} cy={-17} r={1.8} fill="#D97272" />
                  <circle cx={24} cy={-23} r={2.6} fill="#D16262" />
                  <circle cx={29} cy={-16} r={2.1} fill="#C45353" />
                  <circle cx={17} cy={-19} r={1.7} fill="#D97272" />
                  <circle cx={-6} cy={-55} r={2.2} fill="#D16262" />
                  <circle cx={9} cy={-53} r={1.9} fill="#C45353" />
                  <circle cx={6} cy={-11} r={2} fill="#D16262" />
                </>
              )}
            </g>
          )}

          {/* Eyes + Glasses + Lip-Sync Mouth */}
          {isSide ? (
            <g>
              {blink < 0.16 ? (
                <path d="M 14 -38 Q 22 -42 30 -38" fill="none" stroke={ink} strokeWidth={2.6} strokeLinecap="round" />
              ) : (
                <g>
                  <ellipse cx={22} cy={-38} rx={6.5} ry={7.5 * blink} fill={ink} />
                  <circle cx={20} cy={-41} r={2.2} fill="#FFFFFF" />
                </g>
              )}
              <rect x={12} y={-49} width={22} height={19} rx={5} fill="rgba(255,255,255,0.14)" stroke={ink} strokeWidth={2.8} />
              <line x1={-6} y1={-41} x2={12} y2={-41} stroke={ink} strokeWidth={2.5} />
              <V3LipSyncMouth x={26} y={-20} open={mouthOpen} smile={expression === "smile" || expression === "happy"} shy={expression === "shy"} />
            </g>
          ) : (
            <g>
              {blink < 0.16 || expression === "happy" ? (
                <>
                  <path d="M -25 -38 Q -17 -46 -9 -38" fill="none" stroke={ink} strokeWidth={2.8} strokeLinecap="round" />
                  <path d="M 9 -38 Q 17 -46 25 -38" fill="none" stroke={ink} strokeWidth={2.8} strokeLinecap="round" />
                </>
              ) : (
                <>
                  <ellipse cx={-17 + lookX * 0.4} cy={-38} rx={6.8} ry={8 * blink} fill={ink} />
                  <circle cx={-19 + lookX * 0.4} cy={-41} r={2.4} fill="#FFFFFF" />
                  <ellipse cx={17 + lookX * 0.4} cy={-38} rx={6.8} ry={8 * blink} fill={ink} />
                  <circle cx={15 + lookX * 0.4} cy={-41} r={2.4} fill="#FFFFFF" />
                </>
              )}
              {/* Shy/Surprised Eyebrows */}
              <path
                d={expression === "surprised" ? "M -26 -54 Q -17 -59 -8 -54" : "M -26 -52 Q -17 -50 -8 -54"}
                fill="none"
                stroke={ink}
                strokeWidth={2.4}
                strokeLinecap="round"
              />
              <path
                d={expression === "surprised" ? "M 8 -54 Q 17 -59 26 -54" : "M 8 -54 Q 17 -50 26 -52"}
                fill="none"
                stroke={ink}
                strokeWidth={2.4}
                strokeLinecap="round"
              />
              {/* Signature Dark Rectangular Glasses */}
              <rect x={-31} y={-49} width={27} height={21} rx={6} fill="rgba(255,255,255,0.14)" stroke={ink} strokeWidth={3} />
              <rect x={4} y={-49} width={27} height={21} rx={6} fill="rgba(255,255,255,0.14)" stroke={ink} strokeWidth={3} />
              <line x1={-4} y1={-40} x2={4} y2={-40} stroke={ink} strokeWidth={2.8} />
              <V3LipSyncMouth
                x={0}
                y={-20}
                open={mouthOpen}
                smile={expression === "smile" || expression === "happy" || expression === "blush"}
                shy={expression === "shy" || expression === "tired"}
              />
            </g>
          )}

          {/* Messy Black V3 Hair with Signature Tufts */}
          <path
            d="M -45 -44 C -48 -84 -16 -96 4 -94 C 28 -92 48 -78 45 -44 C 38 -56 32 -60 26 -62 C 20 -46 12 -56 6 -62 C -2 -44 -10 -56 -16 -62 C -24 -46 -32 -56 -38 -60 Z"
            fill={hair}
            stroke={ink}
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
          <path d="M -4 -92 Q 4 -105 14 -91" fill={hair} stroke={ink} strokeWidth={2.4} />
          <path d="M -22 -78 Q 0 -84 22 -76" fill="none" stroke="#3E4656" strokeWidth={3} strokeLinecap="round" opacity={0.6} />

          {/* Reaction Icon */}
          <V3ReactionIcon kind={reaction} x={46} y={-76} frame={frame} />
        </g>
      </g>
    </g>
  );
};

// ============================================================================
// GRACEE V3 — AOERVERSE V3 Cute-Clean Rig (Wavy Hair, Hairclip, Round Glasses, Bow)
// ============================================================================
export const GraceeV3: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  facing?: "right" | "left";
  view?: V3DramaView;
  pose?: V3GraceePose;
  expression?: V3GraceeExpr;
  mouthOpen?: number;
  lookX?: number;
  backpack?: boolean;
  reaction?: V3Reaction;
  frame?: number;
  opacity?: number;
}> = ({
  x = 540,
  y = 1480,
  scale = 1.56,
  facing = "left",
  view = "front",
  pose = "idle",
  expression = "cheerful",
  mouthOpen = 0,
  lookX = 0,
  backpack = true,
  reaction = "none",
  frame = 0,
  opacity = 1,
}) => {
  const dir = facing === "left" ? -1 : 1;
  const ink = AOER_V3_PALETTE.ink;
  const skin = "#FFF4EC";
  const hair = "#4B332A";
  const hairDark = "#33221C";
  const breath = Math.sin(frame * 0.085 + 1.1) * 1.8;
  const walkPhase = frame * 0.24 + 0.4;
  const stride = pose === "walk" ? Math.sin(walkPhase) : 0;
  const walkDip = pose === "walk" ? -Math.abs(Math.cos(walkPhase)) * 4.5 : 0;
  const bodyLean = pose === "walk" ? 4.5 : 0;
  const talkNod = mouthOpen * 2.6 * Math.sin(frame * 0.52);
  const hairSway = pose === "walk" ? -6 + Math.sin(walkPhase * 2) * 3.5 : Math.sin(frame * 0.08) * 3;
  const waveAngle = pose === "wave" ? -135 + Math.sin(frame * 0.3) * 18 : 0;
  const blink = getV3Blink(frame, 55);
  const isSide = view === "side" || pose === "walk";
  const isSeated = pose === "sit";
  const isLaugh = expression === "laugh";
  const backLegAngle = -stride * 24;
  const frontLegAngle = stride * 24;
  const backKneeBend = pose === "walk" ? Math.max(0, stride) * 18 : 0;
  const frontKneeBend = pose === "walk" ? Math.max(0, -stride) * 18 : 0;

  return (
    <g
      transform={`translate(${x}, ${y + walkDip}) scale(${dir * scale}, ${scale})`}
      opacity={opacity}
    >
      {!isSeated && <ellipse cx={0} cy={2} rx={34} ry={7} fill="rgba(18, 24, 34, 0.22)" />}

      {/* Flowing Long Back Hair (Side-profile smoothly tapers behind back; Front frames shoulders) */}
      {isSide ? (
        <path
          d={`M -34 -186 C -54 -150 ${-60 + hairSway} -106 ${-48 + hairSway} -62 Q ${-30 + hairSway * 0.7} -50 ${-16 + hairSway * 0.4} -72 C -14 -108 -10 -150 -10 -186 Z`}
          fill={hairDark}
          stroke={ink}
          strokeWidth={2.6}
          strokeLinejoin="round"
        />
      ) : (
        <path
          d={`M -38 -195 C -52 -150 ${-54 + hairSway} -105 ${-44 + hairSway} -68 L ${44 + hairSway * 0.5} -68 C ${52 + hairSway * 0.5} -105 50 -150 38 -195 Z`}
          fill={hairDark}
          stroke={ink}
          strokeWidth={2.6}
        />
      )}

      {/* Black Backpack + Cute Bear Charm in Side View */}
      {backpack && isSide && (
        <g transform={`translate(-22, ${-124 + breath}) rotate(${bodyLean})`}>
          <rect x={-16} y={-18} width={26} height={50} rx={10} fill="#2B303B" stroke={ink} strokeWidth={2.5} />
          <circle cx={-16} cy={26} r={6} fill="#DEC2A6" stroke={ink} strokeWidth={1.6} />
        </g>
      )}

      {/* Back Arm in Side View (connected shoulder -> sleeve -> forearm -> hand) */}
      {isSide && !isSeated && (
        <g transform={`translate(2, ${-134 + breath}) rotate(${stride * 24})`}>
          <rect x={-6.5} y={0} width={13} height={24} rx={6} fill="#DCE2EC" stroke={ink} strokeWidth={2.3} />
          <rect x={-5} y={20} width={10} height={22} rx={5} fill="#F2D7C6" stroke={ink} strokeWidth={2.1} />
          <circle cx={0} cy={43} r={6.2} fill="#F2D7C6" stroke={ink} strokeWidth={2.1} />
        </g>
      )}

      {/* LEGS & PLEATED SKIRT */}
      {!isSeated && (
        <g>
          {isSide ? (
            <>
              {/* Back Leg with subtle knee bend */}
              <g transform={`translate(-2, -74) rotate(${backLegAngle})`}>
                <rect x={-5.5} y={0} width={11} height={34} rx={5} fill="#F2D7C6" stroke={ink} strokeWidth={2.2} />
                <g transform={`translate(0, 30) rotate(${backKneeBend})`}>
                  <rect x={-5.5} y={0} width={11} height={28} rx={4} fill="#F8F9FA" stroke={ink} strokeWidth={2} />
                  <path d="M -6.5 26 L 14 26 Q 18 26 18 35 L -7.5 35 Z" fill="#FFFFFF" stroke={ink} strokeWidth={2.2} />
                </g>
              </g>
              {/* Front Leg with subtle knee bend */}
              <g transform={`translate(3, -74) rotate(${frontLegAngle})`}>
                <rect x={-5.5} y={0} width={11} height={34} rx={5} fill={skin} stroke={ink} strokeWidth={2.2} />
                <g transform={`translate(0, 30) rotate(${frontKneeBend})`}>
                  <rect x={-5.5} y={0} width={11} height={28} rx={4} fill="#FFFFFF" stroke={ink} strokeWidth={2} />
                  <path d="M -6.5 26 L 15 26 Q 19 26 19 35 L -7.5 35 Z" fill="#FFFFFF" stroke={ink} strokeWidth={2.2} />
                </g>
              </g>
              {/* Pleated Skirt with gentle walk sway */}
              <g transform={`translate(0, -82) rotate(${stride * 5})`}>
                <path d="M -16 0 L 16 0 L 23 38 Q 0 42 -23 38 Z" fill="#455061" stroke={ink} strokeWidth={2.5} />
                <line x1={-5} y1={4} x2={-8} y2={38} stroke="#28303D" strokeWidth={1.8} />
                <line x1={6} y1={4} x2={9} y2={38} stroke="#28303D" strokeWidth={1.8} />
              </g>
            </>
          ) : (
            <>
              <rect x={-16} y={-60} width={12} height={54} rx={5} fill={skin} stroke={ink} strokeWidth={2.2} />
              <rect x={4} y={-60} width={12} height={54} rx={5} fill={skin} stroke={ink} strokeWidth={2.2} />
              <rect x={-16} y={-24} width={12} height={18} fill="#FFFFFF" stroke={ink} strokeWidth={2} />
              <rect x={4} y={-24} width={12} height={18} fill="#FFFFFF" stroke={ink} strokeWidth={2} />
              <path d="M -18 -8 L -2 -8 Q 0 -8 0 0 L -20 0 Z" fill="#FFFFFF" stroke={ink} strokeWidth={2.2} />
              <path d="M 2 -8 L 18 -8 Q 20 -8 20 0 L 0 0 Z" fill="#FFFFFF" stroke={ink} strokeWidth={2.2} />
              <path d="M -24 -84 L 24 -84 L 34 -44 Q 0 -38 -34 -44 Z" fill="#455061" stroke={ink} strokeWidth={2.6} />
              {[-14, 0, 14].map((px) => (
                <line key={px} x1={px * 0.8} y1={-80} x2={px * 1.15} y2={-44} stroke="#28303D" strokeWidth={2} />
              ))}
            </>
          )}
        </g>
      )}

      {/* TORSO */}
      <g transform={`translate(0, ${breath}) rotate(${bodyLean}, 0, -82)`}>
        {!isSide && (
          <g transform="translate(-26, -136) rotate(8)">
            <rect x={-8} y={0} width={16} height={26} rx={7} fill="#EEF2F8" stroke={ink} strokeWidth={2.4} />
            <rect x={-5.5} y={22} width={11} height={18} rx={5} fill={skin} stroke={ink} strokeWidth={2.1} />
            <circle cx={0} cy={41} r={6.5} fill={skin} stroke={ink} strokeWidth={2.2} />
          </g>
        )}

        {/* White SMA Blouse */}
        <path
          d={isSide ? "M -16 -142 L 16 -142 L 18 -80 L -18 -80 Z" : "M -25 -142 L 25 -142 L 26 -80 L -26 -80 Z"}
          fill="#FAFBFD"
          stroke={ink}
          strokeWidth={2.6}
          strokeLinejoin="round"
        />
        {/* Navy Bow Ribbon */}
        <g transform={`translate(${isSide ? 11 : 0}, -130)`}>
          <polygon points="0,0 -11,-5.5 -11,5.5" fill="#2C3B57" stroke={ink} strokeWidth={2} />
          <polygon points="0,0 11,-5.5 11,5.5" fill="#2C3B57" stroke={ink} strokeWidth={2} />
          <path d="M -2 2 L -7 17 L -2 15 Z" fill="#2C3B57" stroke={ink} strokeWidth={1.8} />
          <path d="M 2 2 L 7 17 L 2 15 Z" fill="#2C3B57" stroke={ink} strokeWidth={1.8} />
          <circle cx={0} cy={0} r={3.8} fill="#3F5378" stroke={ink} strokeWidth={1.8} />
        </g>
        {!isSide && (
          <>
            <rect x={10} y={-120} width={9} height={11} rx={2} fill="#D4AC63" stroke="#4D351E" strokeWidth={1.4} />
            {backpack && (
              <>
                <rect x={-21} y={-142} width={6} height={60} rx={3} fill="#2B303B" stroke={ink} strokeWidth={1.8} />
                <rect x={15} y={-142} width={6} height={60} rx={3} fill="#2B303B" stroke={ink} strokeWidth={1.8} />
              </>
            )}
          </>
        )}

        {/* Expressive Front Arm Poses (Connected Sleeve -> Forearm -> Hand) */}
        {pose === "wave" ? (
          <g transform={`translate(24, -134) rotate(${waveAngle})`}>
            <rect x={-8} y={0} width={16} height={28} rx={7} fill="#FAFBFD" stroke={ink} strokeWidth={2.4} />
            <path d="M 0 26 L 2 58" stroke={skin} strokeWidth={11} strokeLinecap="round" />
            <circle cx={2} cy={60} r={7.5} fill={skin} stroke={ink} strokeWidth={2.2} />
          </g>
        ) : pose === "boba" ? (
          <g transform="translate(22, -130)">
            <rect x={-8} y={0} width={16} height={26} rx={7} fill="#FAFBFD" stroke={ink} strokeWidth={2.4} />
            <g transform="translate(14, 18)">
              <rect x={-10} y={-12} width={20} height={28} rx={4} fill="#C6956B" stroke={ink} strokeWidth={2} />
              <circle cx={-4} cy={10} r={2.2} fill="#2B1D17" />
              <circle cx={2} cy={11} r={2.2} fill="#2B1D17" />
              <circle cx={6} cy={9} r={2.2} fill="#2B1D17" />
              <line x1={2} y1={-24} x2={0} y2={-10} stroke="#F2D8B8" strokeWidth={3} strokeLinecap="round" />
            </g>
          </g>
        ) : pose === "touch_hair" ? (
          <g transform="translate(24, -132)">
            <path d="M 0 0 Q 14 22 2 24 L -6 -10" fill="none" stroke={skin} strokeWidth={10} strokeLinecap="round" />
            <circle cx={-6} cy={-12} r={7} fill={skin} stroke={ink} strokeWidth={2.2} />
          </g>
        ) : (
          <g transform={`translate(${isSide ? -2 : 26}, -134) rotate(${isSide ? -stride * 24 : -8})`}>
            <rect x={-7} y={0} width={14} height={24} rx={6} fill="#FAFBFD" stroke={ink} strokeWidth={2.4} />
            <rect x={-5.5} y={20} width={11} height={21} rx={5} fill={skin} stroke={ink} strokeWidth={2.1} />
            <circle cx={0} cy={43} r={6.5} fill={skin} stroke={ink} strokeWidth={2.2} />
          </g>
        )}

        {/* HEAD */}
        <g transform={`translate(0, -148) rotate(${talkNod})`}>
          <ellipse cx={0} cy={-43} rx={42} ry={39} fill={skin} stroke={ink} strokeWidth={2.8} />
          {/* Rosy Cheeks */}
          <ellipse cx={isSide ? 18 : -23} cy={-26} rx={9} ry={4.5} fill="#F28C92" opacity={0.44} />
          {!isSide && <ellipse cx={23} cy={-26} rx={9} ry={4.5} fill="#F28C92" opacity={0.44} />}

          {/* Eyes + Round Glasses + Mouth */}
          {isSide ? (
            <g>
              {isLaugh || blink < 0.16 ? (
                <path d="M 11 -38 Q 18 -45 25 -38" fill="none" stroke={ink} strokeWidth={2.6} strokeLinecap="round" />
              ) : (
                <g>
                  <ellipse cx={18} cy={-38} rx={5.2} ry={6.8 * blink} fill="#4D3024" />
                  <circle cx={16.5} cy={-40.5} r={2} fill="#FFFFFF" />
                </g>
              )}
              <circle cx={18} cy={-38} r={10.2} fill="rgba(255,255,255,0.12)" stroke="#5B4F4B" strokeWidth={2} />
              <line x1={-6} y1={-39} x2={8} y2={-39} stroke="#5B4F4B" strokeWidth={1.8} />
              <V3LipSyncMouth x={24} y={-20} open={mouthOpen} smile laugh={isLaugh} />
            </g>
          ) : (
            <g>
              {isLaugh || blink < 0.16 ? (
                <>
                  <path d="M -25 -38 Q -17 -47 -9 -38" fill="none" stroke={ink} strokeWidth={2.8} strokeLinecap="round" />
                  <path d="M 9 -38 Q 17 -47 25 -38" fill="none" stroke={ink} strokeWidth={2.8} strokeLinecap="round" />
                </>
              ) : (
                <>
                  <ellipse cx={-17 + lookX * 0.4} cy={-38} rx={7.2} ry={8.6 * blink} fill="#4D3024" />
                  <circle cx={-19 + lookX * 0.4} cy={-41} r={2.6} fill="#FFFFFF" />
                  <ellipse cx={17 + lookX * 0.4} cy={-38} rx={7.2} ry={8.6 * blink} fill="#4D3024" />
                  <circle cx={15 + lookX * 0.4} cy={-41} r={2.6} fill="#FFFFFF" />
                </>
              )}
              {/* Thin Round Glasses */}
              <circle cx={-17} cy={-38} r={13} fill="rgba(255,255,255,0.12)" stroke="#5B4F4B" strokeWidth={2.2} />
              <circle cx={17} cy={-38} r={13} fill="rgba(255,255,255,0.12)" stroke="#5B4F4B" strokeWidth={2.2} />
              <line x1={-4} y1={-39} x2={4} y2={-39} stroke="#5B4F4B" strokeWidth={2} />
              <V3LipSyncMouth x={0} y={-20} open={mouthOpen} smile laugh={isLaugh} />
            </g>
          )}

          {/* Soft Bangs + Side Framing Locks + Silver Hairclip */}
          <path
            d="M -44 -42 C -46 -84 -16 -94 0 -93 C 16 -94 46 -84 44 -42 C 36 -54 28 -58 22 -60 C 16 -46 8 -54 0 -60 C -8 -54 -16 -46 -22 -60 C -28 -58 -36 -54 -44 -42 Z"
            fill={hair}
            stroke={ink}
            strokeWidth={2.6}
          />
          <path d={`M -42 -48 C -48 -14 ${-44 + hairSway * 0.5} 18 -34 40 C -26 22 -28 -10 -32 -38 Z`} fill={hair} stroke={ink} strokeWidth={2.4} />
          {!isSide && (
            <path d={`M 42 -48 C 48 -14 ${44 + hairSway * 0.5} 18 34 40 C 26 22 28 -10 32 -38 Z`} fill={hair} stroke={ink} strokeWidth={2.4} />
          )}
          <path d="M -20 -76 Q 0 -82 20 -76" fill="none" stroke="#785546" strokeWidth={3.5} strokeLinecap="round" opacity={0.62} />
          {/* Signature Silver Hairclip */}
          <rect x={20} y={-64} width={12} height={4.2} rx={2} transform="rotate(-14 26 -62)" fill="#E2E8F2" stroke="#4D5566" strokeWidth={1.4} />

          <V3ReactionIcon kind={reaction} x={46} y={-74} frame={frame} />
        </g>
      </g>
    </g>
  );
};

// ============================================================================
// RANDY V3 — Popular Tall Transfer Student (Clean SMA Uniform / Varsity)
// ============================================================================
export const RandyV3: React.FC<{
  x: number;
  y: number;
  scale?: number;
  facing?: "left" | "right";
  view?: V3DramaView;
  pose?: "idle" | "walk" | "wave" | "lean" | "flower";
  varsity?: boolean;
  mouthOpen?: number;
  frame: number;
}> = ({
  x,
  y,
  scale = 1,
  facing = "left",
  view = "front",
  pose = "idle",
  varsity = false,
  mouthOpen = 0,
  frame,
}) => {
  const ink = AOER_V3_PALETTE.ink;
  const skin = "#F9E7D7";
  const hair = "#2E2520";
  const blink = getV3Blink(frame, 63);
  const flipX = facing === "left" ? -1 : 1;
  const isSide = view === "side";
  const breathY = Math.sin(frame * 0.08 + 1) * 1.6;
  const walkCycle = pose === "walk" ? Math.sin(frame * 0.28) : 0;
  const walkBob = pose === "walk" ? Math.abs(Math.cos(frame * 0.28)) * 4.5 : 0;
  const legA = walkCycle * 22;
  const legB = -walkCycle * 22;
  const armWave = pose === "wave" ? -125 + Math.sin(frame * 0.35) * 14 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      <ellipse cx={0} cy={3} rx={36} ry={8.5} fill="rgba(24,28,36,0.22)" />
      <g transform={`translate(0, ${breathY - walkBob})`}>
        {/* Taller Legs */}
        {isSide ? (
          <g>
            <g transform={`translate(0, -82) rotate(${legB})`}>
              <rect x={-10} y={0} width={20} height={74} rx={3} fill="#465264" stroke={ink} strokeWidth={2.6} />
              <path d="M -12 72 L 17 72 Q 20 82 14 82 L -12 82 Z" fill="#1F242E" stroke={ink} strokeWidth={2.4} />
              <rect x={-11} y={78} width={27} height={4} fill="#FFFFFF" />
            </g>
            <g transform={`translate(0, -82) rotate(${legA})`}>
              <rect x={-10} y={0} width={20} height={74} rx={3} fill="#536073" stroke={ink} strokeWidth={2.6} />
              <path d="M -12 72 L 17 72 Q 20 82 14 82 L -12 82 Z" fill="#1F242E" stroke={ink} strokeWidth={2.4} />
              <rect x={-11} y={78} width={27} height={4} fill="#FFFFFF" />
            </g>
          </g>
        ) : (
          <g>
            <rect x={-23} y={-82} width={20} height={74} rx={3} fill="#536073" stroke={ink} strokeWidth={2.6} />
            <rect x={3} y={-82} width={20} height={74} rx={3} fill="#536073" stroke={ink} strokeWidth={2.6} />
            <rect x={-25} y={-10} width={24} height={11} rx={4} fill="#1F242E" stroke={ink} strokeWidth={2.4} />
            <rect x={1} y={-10} width={24} height={11} rx={4} fill="#1F242E" stroke={ink} strokeWidth={2.4} />
            <rect x={-24} y={-4} width={22} height={4} fill="#FFFFFF" />
            <rect x={2} y={-4} width={22} height={4} fill="#FFFFFF" />
          </g>
        )}

        {/* Torso — Clean Varsity or Crisp SMA Shirt */}
        <g transform="translate(0, -158)">
          {varsity ? (
            <g>
              <rect x={isSide ? -20 : -32} y={0} width={isSide ? 40 : 64} height={80} rx={8} fill="#1F2A3E" stroke={ink} strokeWidth={2.7} />
              {!isSide && <rect x={-9} y={0} width={18} height={80} fill="#F8F9FA" stroke={ink} strokeWidth={2} />}
              {!isSide && <polygon points="-4,10 4,10 6,58 0,66 -6,58" fill="#465872" stroke={ink} strokeWidth={1.8} />}
            </g>
          ) : (
            <g>
              <rect x={isSide ? -19 : -31} y={0} width={isSide ? 38 : 62} height={80} rx={6} fill="#F9FAFC" stroke={ink} strokeWidth={2.7} />
              {!isSide && (
                <>
                  <polygon points="-14,0 0,15 14,0" fill="#FFFFFF" stroke={ink} strokeWidth={2.2} />
                  <polygon points="-4,13 4,13 6,62 0,70 -6,62" fill="#465872" stroke={ink} strokeWidth={2} />
                  <rect x={11} y={24} width={12} height={14} rx={2} fill="#D4A857" stroke={ink} strokeWidth={1.8} />
                </>
              )}
            </g>
          )}
          {/* Arms */}
          {!isSide && (
            <>
              <g transform={`translate(-32, 10) rotate(${armWave})`}>
                <rect x={-8} y={0} width={16} height={48} rx={7} fill={varsity ? "#EFECE6" : "#F9FAFC"} stroke={ink} strokeWidth={2.5} />
                <circle cx={0} cy={52} r={8} fill={skin} stroke={ink} strokeWidth={2.4} />
              </g>
              {pose === "flower" ? (
                <g transform="translate(30, 14) rotate(-52)">
                  <rect x={-8} y={0} width={16} height={44} rx={7} fill={varsity ? "#EFECE6" : "#F9FAFC"} stroke={ink} strokeWidth={2.5} />
                  <circle cx={0} cy={47} r={8} fill={skin} stroke={ink} strokeWidth={2.4} />
                  {/* Romantic Rose Bouquet held out to Gracee */}
                  <g transform="translate(4, 52) rotate(52)">
                    <polygon points="0,24 -18,-10 18,-10" fill="#E8D3B0" stroke={ink} strokeWidth={2.2} strokeLinejoin="round" />
                    <path d="M -8 10 Q 0 16 8 10" fill="none" stroke="#D95D6E" strokeWidth={3.5} strokeLinecap="round" />
                    <circle cx={-10} cy={-14} r={8} fill="#E65367" stroke={ink} strokeWidth={2} />
                    <circle cx={10} cy={-14} r={8} fill="#F28599" stroke={ink} strokeWidth={2} />
                    <circle cx={0} cy={-22} r={9} fill="#D93B52" stroke={ink} strokeWidth={2} />
                    <ellipse cx={-15} cy={-6} rx={6} ry={3.5} transform="rotate(-30 -15 -6)" fill="#59915E" stroke={ink} strokeWidth={1.6} />
                    <ellipse cx={15} cy={-6} rx={6} ry={3.5} transform="rotate(30 15 -6)" fill="#59915E" stroke={ink} strokeWidth={1.6} />
                  </g>
                </g>
              ) : (
                <g transform="translate(32, 10)">
                  <rect x={-8} y={0} width={16} height={48} rx={7} fill={varsity ? "#EFECE6" : "#F9FAFC"} stroke={ink} strokeWidth={2.5} />
                  <circle cx={0} cy={52} r={8} fill={skin} stroke={ink} strokeWidth={2.4} />
                </g>
              )}
            </>
          )}
        </g>

        {/* Head — Handsome Masculine Spiky Mullet / Wolf-Cut Idol Hair */}
        <g transform="translate(0, -162)">
          {/* Sharp Spiky Masculine Mullet Tail at Nape (narrower, spiky tips — not wide bob) */}
          <path
            d={
              isSide
                ? "M -34 -54 L -48 -18 L -38 -14 L -46 8 L -28 2 L -32 16 L -16 6 L -18 -48 Z"
                : "M -34 -34 L -42 -2 L -32 -4 L -36 12 L -20 4 L 20 4 L 36 12 L 32 -4 L 42 -2 L 34 -34 Z"
            }
            fill={hair}
            stroke={ink}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          <ellipse cx={0} cy={-44} rx={41} ry={39} fill={skin} stroke={ink} strokeWidth={2.8} />
          {!isSide && (
            <>
              <circle cx={-41} cy={-38} r={6} fill={skin} stroke={ink} strokeWidth={2.3} />
              <circle cx={41} cy={-38} r={6} fill={skin} stroke={ink} strokeWidth={2.3} />
            </>
          )}
          {isSide ? (
            <g>
              <path d="M 12 -50 L 27 -52" fill="none" stroke={ink} strokeWidth={2.8} strokeLinecap="round" />
              <ellipse cx={20} cy={-40} rx={5.2} ry={6.4 * blink} fill={ink} />
              <circle cx={18.5} cy={-42} r={2} fill="#FFFFFF" />
              <path d="M 16 -22 Q 24 -16 32 -23" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" />
            </g>
          ) : (
            <g>
              {/* Sharp Confident Idol Eyebrows */}
              <path d="M -27 -52 Q -17 -57 -7 -51" fill="none" stroke={ink} strokeWidth={2.8} strokeLinecap="round" />
              <path d="M 7 -51 Q 17 -57 27 -52" fill="none" stroke={ink} strokeWidth={2.8} strokeLinecap="round" />
              <ellipse cx={-16} cy={-40} rx={5.5} ry={6.6 * blink} fill={ink} />
              <circle cx={-18} cy={-42} r={2.2} fill="#FFFFFF" />
              <ellipse cx={16} cy={-40} rx={5.5} ry={6.6 * blink} fill={ink} />
              <circle cx={14} cy={-42} r={2.2} fill="#FFFFFF" />
              {/* Cool Warm Smirk or Talking Lip-Sync */}
              {mouthOpen > 0.1 ? (
                <V3LipSyncMouth x={0} y={-20} open={mouthOpen} />
              ) : (
                <path d="M -9 -21 Q 1 -14 11 -23" fill="none" stroke={ink} strokeWidth={2.6} strokeLinecap="round" />
              )}
            </g>
          )}
          {/* Mullet Wolf-Cut Curtain Bangs + Layered Crown */}
          <path
            d="M -45 -44 C -48 -88 -16 -98 2 -96 C 24 -96 48 -84 45 -44 C 38 -56 30 -64 20 -54 C 12 -64 4 -68 0 -58 C -6 -68 -16 -62 -24 -52 C -32 -62 -39 -54 -45 -44 Z"
            fill={hair}
            stroke={ink}
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
          <path d="M -22 -78 Q 0 -88 24 -76" fill="none" stroke="#5A4B43" strokeWidth={3.2} strokeLinecap="round" opacity={0.65} />
          <path d="M -38 -24 L -44 6" fill="none" stroke="#5A4B43" strokeWidth={2.4} strokeLinecap="round" opacity={0.55} />
          {!isSide && <path d="M 38 -24 L 44 6" fill="none" stroke="#5A4B43" strokeWidth={2.4} strokeLinecap="round" opacity={0.55} />}
        </g>
      </g>
    </g>
  );
};

// ============================================================================
// IAN ADULT V3 — 3-4 Years Later Glow-Up (Jogging / Study / Cafe Dark Shirt)
// ============================================================================
export const IanAdultV3: React.FC<{
  x: number;
  y: number;
  scale?: number;
  facing?: "left" | "right";
  view?: V3DramaView;
  pose?: "idle" | "walk" | "sit" | "jog" | "phone" | "lift" | "cv";
  outfit?: "cafe" | "jogging" | "casual";
  expression?: "calm" | "warm" | "focused" | "peaceful";
  perfect?: boolean;
  hydropack?: boolean;
  lookX?: number;
  mouthOpen?: number;
  frame: number;
}> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  view = "front",
  pose = "idle",
  outfit = "cafe",
  expression = "calm",
  perfect = false,
  hydropack = false,
  lookX = 0,
  mouthOpen = 0,
  frame,
}) => {
  const ink = AOER_V3_PALETTE.ink;
  const skin = perfect ? "#FFF5EB" : "#FBF3E8";
  const hair = "#181D26";
  const blink = getV3Blink(frame, 29);
  const flipX = facing === "left" ? -1 : 1;
  const isSide = view === "side";
  const breathY = Math.sin(frame * 0.075) * 1.4;
  const liftOffset = pose === "lift" ? Math.sin(frame * 0.22) * 18 : 0;
  const talkNod = mouthOpen > 0.14 ? Math.sin(frame * 0.42) * 1.8 : 0;
  const isRun = pose === "jog";
  const isMoving = pose === "walk" || isRun;
  const speed = isRun ? 0.52 : 0.28;
  const stride = isMoving ? Math.sin(frame * speed) : 0;
  const walkBob = isMoving ? Math.abs(Math.cos(frame * speed)) * (isRun ? 11 : 4.2) : 0;
  const runLean = isRun && isSide ? 12 : 0;
  const legA = stride * (isRun ? 44 : 22);
  const legB = -stride * (isRun ? 44 : 22);
  const kneeA = isRun ? Math.max(0, -stride) * 48 : 0;
  const kneeB = isRun ? Math.max(0, stride) * 48 : 0;

  const shirtFill = outfit === "cafe" ? "#263244" : outfit === "jogging" ? "#243B53" : "#3E4C5E";
  const pantsFill = outfit === "jogging" ? "#1E242E" : "#39424F";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {pose !== "sit" && <ellipse cx={0} cy={3} rx={isRun ? 42 : 36} ry={8.5} fill="rgba(24,28,36,0.22)" />}
      <g transform={`translate(0, ${breathY - walkBob})`}>
        {/* Hydropack Running Vest + Water Bottle in Side View */}
        {hydropack && isSide && (
          <g transform={`translate(-22, -138) rotate(${runLean})`}>
            <rect x={-16} y={-4} width={22} height={54} rx={8} fill="#1E2530" stroke={ink} strokeWidth={2.6} />
            <line x1={-12} y1={10} x2={2} y2={10} stroke="#5AC8FA" strokeWidth={3} strokeLinecap="round" />
            {/* Blue Soft-Flask Water Bottle tucked in Hydropack */}
            <rect x={-14} y={-22} width={13} height={24} rx={5} fill="#5AC8FA" stroke={ink} strokeWidth={2.2} />
            <rect x={-10.5} y={-28} width={6} height={7} rx={2} fill="#FAF7F0" stroke={ink} strokeWidth={1.8} />
          </g>
        )}

        {/* Upright Proportional Legs (True Running Knee-Bend when isRun!) */}
        {pose !== "sit" && (
          isSide ? (
            <g>
              {/* Back Leg */}
              <g transform={`translate(0, -82) rotate(${legB})`}>
                <rect x={-9} y={0} width={18} height={40} rx={5} fill="#2E3642" stroke={ink} strokeWidth={2.6} />
                <g transform={`translate(0, 36) rotate(${kneeB})`}>
                  <rect x={-8.5} y={0} width={17} height={38} rx={4} fill={isRun ? "#EED7C5" : "#2E3642"} stroke={ink} strokeWidth={2.5} />
                  <path d="M -11 36 L 17 36 Q 20 46 14 46 L -11 46 Z" fill={outfit === "cafe" ? "#3B2F28" : "#F5F5F5"} stroke={ink} strokeWidth={2.4} />
                </g>
              </g>
              {/* Front Leg */}
              <g transform={`translate(0, -82) rotate(${legA})`}>
                <rect x={-9} y={0} width={18} height={40} rx={5} fill={pantsFill} stroke={ink} strokeWidth={2.6} />
                <g transform={`translate(0, 36) rotate(${kneeA})`}>
                  <rect x={-8.5} y={0} width={17} height={38} rx={4} fill={isRun ? skin : pantsFill} stroke={ink} strokeWidth={2.5} />
                  <path d="M -11 36 L 17 36 Q 20 46 14 46 L -11 46 Z" fill={outfit === "cafe" ? "#3B2F28" : "#F5F5F5"} stroke={ink} strokeWidth={2.4} />
                </g>
              </g>
            </g>
          ) : (
            <g>
              <rect x={-23} y={-82} width={20} height={74} rx={3} fill={pantsFill} stroke={ink} strokeWidth={2.6} />
              <rect x={3} y={-82} width={20} height={74} rx={3} fill={pantsFill} stroke={ink} strokeWidth={2.6} />
              <rect x={-25} y={-10} width={24} height={11} rx={4} fill={outfit === "cafe" ? "#3B2F28" : "#F5F5F5"} stroke={ink} strokeWidth={2.4} />
              <rect x={1} y={-10} width={24} height={11} rx={4} fill={outfit === "cafe" ? "#3B2F28" : "#F5F5F5"} stroke={ink} strokeWidth={2.4} />
            </g>
          )
        )}

        {/* Torso — Athletic V-Shape (Super Perfect) or Sport Running Shirt w/ Hydropack Straps */}
        <g transform={`translate(0, -158) rotate(${runLean}, 0, 80)`}>
          {perfect && !isSide ? (
            <path
              d="M -38 0 L 38 0 L 31 82 L -31 82 Z"
              fill={shirtFill}
              stroke={ink}
              strokeWidth={2.7}
              strokeLinejoin="round"
            />
          ) : (
            <rect x={isSide ? -20 : -32} y={0} width={isSide ? 40 : 64} height={80} rx={8} fill={shirtFill} stroke={ink} strokeWidth={2.7} />
          )}
          {/* Sporty Hydropack Chest Strap & Accent Stripe when running */}
          {hydropack && isSide && (
            <>
              <rect x={-18} y={14} width={38} height={8} rx={3} fill="#5AC8FA" opacity={0.88} />
              <rect x={-6} y={0} width={10} height={68} rx={4} fill="#1E2530" stroke={ink} strokeWidth={2} />
            </>
          )}
          {outfit === "cafe" && !isSide && (
            <>
              {/* Clean Open Collar + Subtle Buttons */}
              <polygon points="-14,0 0,17 14,0" fill="#1C2533" stroke={ink} strokeWidth={2.2} />
              <line x1={0} y1={17} x2={0} y2={80} stroke="#1B2330" strokeWidth={2} />
              <circle cx={0} cy={31} r={2.1} fill="#D4A857" opacity={perfect ? 0.9 : 0.65} />
              <circle cx={0} cy={47} r={2.1} fill="#D4A857" opacity={perfect ? 0.9 : 0.65} />
              <circle cx={0} cy={63} r={2.1} fill="#D4A857" opacity={perfect ? 0.9 : 0.65} />
            </>
          )}
          {/* Arms: Gym Lifting Dumbbells OR Rolled-Up Sleeves + Luxury Watch */}
          {pose === "lift" && !isSide ? (
            <>
              {/* Left Arm Lifting Dumbbell */}
              <g transform={`translate(-34, ${10 - liftOffset * 0.35})`}>
                <rect x={-9} y={0} width={18} height={24} rx={7} fill={shirtFill} stroke={ink} strokeWidth={2.5} />
                <path d={`M 0 20 L -14 ${-10 - liftOffset}`} stroke={skin} strokeWidth={13} strokeLinecap="round" />
                <circle cx={-14} cy={-12 - liftOffset} r={7.5} fill={skin} stroke={ink} strokeWidth={2.3} />
                <g transform={`translate(-14, ${-14 - liftOffset})`}>
                  <rect x={-22} y={-4} width={44} height={8} rx={3} fill="#8C99AA" stroke={ink} strokeWidth={2} />
                  <rect x={-26} y={-13} width={10} height={26} rx={3} fill="#181C24" />
                  <rect x={16} y={-13} width={10} height={26} rx={3} fill="#181C24" />
                </g>
              </g>
              {/* Right Arm Lifting Dumbbell */}
              <g transform={`translate(34, ${10 - liftOffset * 0.35})`}>
                <rect x={-9} y={0} width={18} height={24} rx={7} fill={shirtFill} stroke={ink} strokeWidth={2.5} />
                <path d={`M 0 20 L 14 ${-10 - liftOffset}`} stroke={skin} strokeWidth={13} strokeLinecap="round" />
                <circle cx={14} cy={-12 - liftOffset} r={7.5} fill={skin} stroke={ink} strokeWidth={2.3} />
                <g transform={`translate(14, ${-14 - liftOffset})`}>
                  <rect x={-22} y={-4} width={44} height={8} rx={3} fill="#8C99AA" stroke={ink} strokeWidth={2} />
                  <rect x={-26} y={-13} width={10} height={26} rx={3} fill="#181C24" />
                  <rect x={16} y={-13} width={10} height={26} rx={3} fill="#181C24" />
                </g>
              </g>
            </>
          ) : isSide && isRun ? (
            <>
              {/* Bent-Elbow Running Arms Pumping Fast */}
              <g transform={`translate(2, 12) rotate(${-stride * 42})`}>
                <rect x={-7.5} y={0} width={15} height={26} rx={6} fill={shirtFill} stroke={ink} strokeWidth={2.5} />
                <g transform="translate(0, 22) rotate(-72)">
                  <rect x={-6} y={0} width={12} height={24} rx={5} fill={skin} stroke={ink} strokeWidth={2.2} />
                  <circle cx={0} cy={26} r={7} fill={skin} stroke={ink} strokeWidth={2.2} />
                </g>
              </g>
            </>
          ) : isSide ? (
            <g transform={`translate(2, 12) rotate(${-legA * 0.7})`}>
              <rect x={-8} y={0} width={16} height={26} rx={6} fill={shirtFill} stroke={ink} strokeWidth={2.5} />
              <rect x={-6.5} y={24} width={13} height={24} rx={5} fill={skin} stroke={ink} strokeWidth={2.3} />
              {perfect && <rect x={-7} y={39} width={14} height={5} rx={2} fill="#D4A857" stroke={ink} strokeWidth={1.4} />}
              <circle cx={0} cy={50} r={7.5} fill={skin} stroke={ink} strokeWidth={2.3} />
            </g>
          ) : pose === "cv" ? (
            <>
              {/* Holding Brown CV Application Envelope / Folder */}
              <g transform={`translate(${perfect ? -38 : -32}, 10)`}>
                <rect x={-9} y={0} width={18} height={28} rx={6} fill={shirtFill} stroke={ink} strokeWidth={2.5} />
                <rect x={-7} y={26} width={14} height={22} rx={5} fill={skin} stroke={ink} strokeWidth={2.3} />
                <circle cx={0} cy={50} r={7.5} fill={skin} stroke={ink} strokeWidth={2.3} />
              </g>
              <g transform={`translate(${perfect ? 38 : 32}, 10)`}>
                <rect x={-9} y={0} width={18} height={28} rx={6} fill={shirtFill} stroke={ink} strokeWidth={2.5} />
                <rect x={-7} y={26} width={14} height={22} rx={5} fill={skin} stroke={ink} strokeWidth={2.3} />
                <circle cx={0} cy={50} r={7.5} fill={skin} stroke={ink} strokeWidth={2.3} />
                {/* Brown CV / Surat Lamaran Folder */}
                <g transform="translate(8, 36) rotate(-10)">
                  <rect x={-22} y={-28} width={44} height={54} rx={4} fill="#C28E5C" stroke={ink} strokeWidth={2.5} />
                  <rect x={-16} y={-20} width={32} height={14} rx={2} fill="#FAF7F0" stroke={ink} strokeWidth={1.6} />
                  <text x={0} y={-9} textAnchor="middle" fill="#181C24" fontSize={10} fontWeight={900} fontFamily="sans-serif">
                    CV
                  </text>
                  <line x1={-14} y1={4} x2={14} y2={4} stroke="#8C5E35" strokeWidth={2.2} />
                  <line x1={-14} y1={12} x2={10} y2={12} stroke="#8C5E35" strokeWidth={2.2} />
                </g>
              </g>
            </>
          ) : (
            <>
              <g transform={`translate(${perfect ? -38 : -32}, 10)`}>
                <rect x={-9} y={0} width={18} height={28} rx={6} fill={shirtFill} stroke={ink} strokeWidth={2.5} />
                <rect x={-7} y={26} width={14} height={22} rx={5} fill={skin} stroke={ink} strokeWidth={2.3} />
                {perfect && <rect x={-7.5} y={39} width={15} height={5} rx={2} fill="#D4A857" stroke={ink} strokeWidth={1.4} />}
                <circle cx={0} cy={50} r={7.5} fill={skin} stroke={ink} strokeWidth={2.3} />
              </g>
              <g transform={`translate(${perfect ? 38 : 32}, 10)`}>
                <rect x={-9} y={0} width={18} height={28} rx={6} fill={shirtFill} stroke={ink} strokeWidth={2.5} />
                <rect x={-7} y={26} width={14} height={22} rx={5} fill={skin} stroke={ink} strokeWidth={2.3} />
                <circle cx={0} cy={50} r={7.5} fill={skin} stroke={ink} strokeWidth={2.3} />
              </g>
            </>
          )}
        </g>

        {/* Head — Same Identity, Neat Styled Hair, Sleek Thin Fitted Glasses */}
        <g transform={`translate(0, -162) rotate(${talkNod})`}>
          <ellipse cx={0} cy={-44} rx={42} ry={39} fill={skin} stroke={ink} strokeWidth={2.8} />
          {!isSide && (
            <>
              <circle cx={-42} cy={-38} r={6.5} fill={skin} stroke={ink} strokeWidth={2.4} />
              <circle cx={42} cy={-38} r={6.5} fill={skin} stroke={ink} strokeWidth={2.4} />
            </>
          )}

          {isSide ? (
            <g>
              <ellipse cx={22} cy={-40} rx={5.6} ry={6.6 * blink} fill={ink} />
              <circle cx={20} cy={-42} r={2} fill="#FFFFFF" />
              {/* Sleek Thin Fitted Glasses */}
              <rect x={12} y={-49} width={20} height={17} rx={5} fill="rgba(255,255,255,0.12)" stroke="#485364" strokeWidth={2.2} />
              <line x1={-4} y1={-41} x2={12} y2={-41} stroke="#485364" strokeWidth={2} />
              <V3LipSyncMouth x={25} y={-20} open={mouthOpen} smile={expression !== "focused"} />
            </g>
          ) : (
            <g>
              {/* Calm Confident Eyebrows */}
              <path d="M -26 -54 Q -17 -57 -8 -54" fill="none" stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
              <path d="M 8 -54 Q 17 -57 26 -54" fill="none" stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
              {expression === "peaceful" || blink < 0.16 ? (
                <>
                  <path d="M -24 -40 Q -17 -46 -10 -40" fill="none" stroke={ink} strokeWidth={2.6} strokeLinecap="round" />
                  <path d="M 10 -40 Q 17 -46 24 -40" fill="none" stroke={ink} strokeWidth={2.6} strokeLinecap="round" />
                </>
              ) : (
                <>
                  <ellipse cx={-17 + lookX * 0.4} cy={-40} rx={5.8} ry={6.8 * blink} fill={ink} />
                  <circle cx={-19 + lookX * 0.4} cy={-42} r={2} fill="#FFFFFF" />
                  <ellipse cx={17 + lookX * 0.4} cy={-40} rx={5.8} ry={6.8 * blink} fill={ink} />
                  <circle cx={15 + lookX * 0.4} cy={-42} r={2} fill="#FFFFFF" />
                </>
              )}
              {/* Sleek Thin Fitted Glasses (replacing thick slipping frames) */}
              <rect x={-30} y={-49} width={25} height={18} rx={5.5} fill="rgba(255,255,255,0.12)" stroke="#485364" strokeWidth={2.2} />
              <rect x={5} y={-49} width={25} height={18} rx={5.5} fill="rgba(255,255,255,0.12)" stroke="#485364" strokeWidth={2.2} />
              <line x1={-5} y1={-41} x2={5} y2={-41} stroke="#485364" strokeWidth={2} />
              <V3LipSyncMouth x={0} y={-20} open={mouthOpen} smile={expression !== "focused"} />
            </g>
          )}

          {/* Neat Well-Groomed Side-Parted Hair (No Messy Cowlick) */}
          <path
            d="M -44 -44 C -46 -84 -16 -93 2 -92 C 22 -92 46 -82 44 -44 C 36 -56 26 -62 14 -64 C 6 -56 -4 -66 -16 -64 C -28 -62 -37 -56 -44 -44 Z"
            fill={hair}
            stroke={ink}
            strokeWidth={2.6}
          />
          <path d="M -20 -78 Q 2 -84 22 -76" fill="none" stroke="#3A4558" strokeWidth={3.2} strokeLinecap="round" opacity={0.68} />
        </g>
      </g>
    </g>
  );
};

// ============================================================================
// GRACEE ADULT V3 — 4 Years Later (Warm Camel Blazer / Mature Cafe Look)
// ============================================================================
export const GraceeAdultV3: React.FC<{
  x: number;
  y: number;
  scale?: number;
  facing?: "left" | "right";
  pose?: "idle" | "sit" | "walk" | "phone";
  expression?: "surprised" | "warm" | "nostalgic" | "quiet";
  lookX?: number;
  mouthOpen?: number;
  headTilt?: number;
  gesture?: number;
  hairStyle?: "long" | "shoulder-length";
  tears?: number;
  frame: number;
}> = ({
  x,
  y,
  scale = 1,
  facing = "left",
  pose = "idle",
  expression = "warm",
  lookX = 0,
  mouthOpen = 0,
  headTilt = 0,
  gesture = 0,
  hairStyle = "long",
  tears = 0,
  frame,
}) => {
  const ink = AOER_V3_PALETTE.ink;
  const skin = "#FFF4EB";
  const hair = "#493026";
  const blink = getV3Blink(frame, 53);
  const flipX = facing === "left" ? -1 : 1;
  const breathY = Math.sin(frame * 0.08 + 1.2) * 1.5;
  const talkNod = mouthOpen > 0.14 ? Math.sin(frame * 0.25) * 0.85 : 0;
  const hairSway = Math.sin(frame * 0.06) * 2;
  const shoulderLength = hairStyle === "shoulder-length";
  const stride = pose === "walk" ? Math.sin(frame * 0.23) : 0;
  const stepLift = pose === "walk" ? Math.abs(Math.cos(frame * 0.23)) * 3 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}>
      {pose !== "sit" && <ellipse cx={0} cy={3} rx={34} ry={8} fill="rgba(24,28,36,0.22)" />}
      <g transform={`translate(0, ${breathY - stepLift})`}>
        {/* Flowing Long Dark-Brown Back Hair */}
        <path
          d={shoulderLength
            ? `M -42 -181 C -48 -158 -46 -129 ${-42 + hairSway * 0.4} -112 C -25 -102 20 -102 ${40 + hairSway * 0.4} -111 C 46 -130 48 -157 42 -181 Z`
            : `M -48 -178 C -56 -125 ${-54 + hairSway} -70 -46 -32 L 46 -32 C ${54 + hairSway} -70 56 -125 48 -178 Z`}
          fill={hair}
          stroke={ink}
          strokeWidth={2.8}
        />

        {/* Mature Trousers when standing */}
        {pose !== "sit" && (
          <g>
            {[-1, 1].map((side) => <g key={side} transform={`translate(${side * 12}, -74) rotate(${side * stride * 22})`}>
              <rect x={-9} y={-2} width={18} height={68} rx={3} fill="#3E4452" stroke={ink} strokeWidth={2.5} />
              <rect x={-11} y={64} width={22} height={11} rx={4} fill="#D5C4B1" stroke={ink} strokeWidth={2.3} />
            </g>)}
          </g>
        )}

        {/* Torso — Warm Cream/Camel Office Blazer over White Blouse */}
        <g transform="translate(0, -148)">
          <rect x={-30} y={0} width={60} height={74} rx={8} fill="#C9A882" stroke={ink} strokeWidth={2.6} />
          <polygon points="-13,0 0,34 13,0" fill="#FAF8F4" stroke={ink} strokeWidth={2} />
          <g transform={`translate(-30, 10) rotate(${stride * 12})`}>
            <rect x={-7} y={0} width={14} height={46} rx={6} fill="#C9A882" stroke={ink} strokeWidth={2.4} />
            <circle cx={0} cy={49} r={7.5} fill={skin} stroke={ink} strokeWidth={2.3} />
          </g>
          <g transform={`translate(30, 10) rotate(${pose === "phone" ? -158 : -stride * 12 - gesture * 39})`}>
            <rect x={-7} y={0} width={14} height={46} rx={6} fill="#C9A882" stroke={ink} strokeWidth={2.4} />
            <circle cx={0} cy={49} r={7.5} fill={skin} stroke={ink} strokeWidth={2.3} />
            {pose === "phone" && <rect x={-6} y={36} width={13} height={23} rx={3} fill="#3e4659" stroke={ink} strokeWidth={2} />}
          </g>
        </g>

        {/* Head — Recognizable Gracee, Softer Mature Eyes */}
        <g transform={`translate(0, -150) rotate(${headTilt + talkNod})`}>
          <ellipse cx={0} cy={-43} rx={42} ry={39} fill={skin} stroke={ink} strokeWidth={2.8} />
          <ellipse cx={-23} cy={-26} rx={8} ry={4} fill="#F28C92" opacity={0.3} />
          <ellipse cx={23} cy={-26} rx={8} ry={4} fill="#F28C92" opacity={0.3} />
          {tears > 0 && <g opacity={tears * 0.88} stroke="#dbe9ee" strokeLinecap="round">
            <path d="M -22 -31 Q -24 -19 -28 -10 M 20 -31 Q 23 -22 23 -15" fill="none" strokeWidth={2.2} />
            <ellipse cx={-28} cy={-9 + ((frame * 0.13) % 13)} rx={2.5} ry={3.8} fill="#c4dce9" strokeWidth={0.7} />
          </g>}

          {/* Subtle Expressive Brows */}
          {expression === "surprised" || expression === "quiet" || expression === "nostalgic" ? (
            <>
              <path d="M -25 -52 Q -17 -55 -10 -51" fill="none" stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
              <path d="M 10 -51 Q 17 -55 25 -52" fill="none" stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
            </>
          ) : null}

          {blink < 0.16 ? (
            <>
              <path d="M -24 -38 Q -17 -44 -10 -38" fill="none" stroke={ink} strokeWidth={2.6} strokeLinecap="round" />
              <path d="M 10 -38 Q 17 -44 24 -38" fill="none" stroke={ink} strokeWidth={2.6} strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx={-17 + lookX * 0.4} cy={-38} rx={6.8} ry={8 * blink} fill="#4D3024" />
              <circle cx={-19 + lookX * 0.4} cy={-41} r={2.3} fill="#FFFFFF" />
              <ellipse cx={17 + lookX * 0.4} cy={-38} rx={6.8} ry={8 * blink} fill="#4D3024" />
              <circle cx={15 + lookX * 0.4} cy={-41} r={2.3} fill="#FFFFFF" />
            </>
          )}
          {/* Thin Round Glasses */}
          <circle cx={-17} cy={-38} r={13} fill="rgba(255,255,255,0.12)" stroke="#5B4F4B" strokeWidth={2.1} />
          <circle cx={17} cy={-38} r={13} fill="rgba(255,255,255,0.12)" stroke="#5B4F4B" strokeWidth={2.1} />
          <line x1={-4} y1={-39} x2={4} y2={-39} stroke="#5B4F4B" strokeWidth={2} />

          <V3LipSyncMouth
            x={0}
            y={-20}
            open={mouthOpen}
            smile={expression === "warm" || expression === "nostalgic"}
            shy={expression === "quiet" || expression === "surprised"}
          />

          {/* Soft Bangs + Side Locks + Silver Hairclip */}
          <path
            d="M -44 -42 C -46 -84 -16 -94 0 -93 C 16 -94 46 -84 44 -42 C 36 -54 28 -58 22 -60 C 16 -46 8 -54 0 -60 C -8 -54 -16 -46 -22 -60 C -28 -58 -36 -54 -44 -42 Z"
            fill={hair}
            stroke={ink}
            strokeWidth={2.6}
          />
          <path d={shoulderLength ? "M -42 -48 Q -46 -17 -35 3 Q -31 -13 -32 -38 Z" : `M -42 -48 C -48 -14 ${-44 + hairSway * 0.5} 18 -34 40 C -26 22 -28 -10 -32 -38 Z`} fill={hair} stroke={ink} strokeWidth={2.4} />
          <path d={shoulderLength ? "M 42 -48 Q 46 -17 35 3 Q 31 -13 32 -38 Z" : `M 42 -48 C 48 -14 ${44 + hairSway * 0.5} 18 34 40 C 26 22 28 -10 32 -38 Z`} fill={hair} stroke={ink} strokeWidth={2.4} />
          <path d="M -20 -76 Q 0 -82 20 -76" fill="none" stroke="#785546" strokeWidth={3.5} strokeLinecap="round" opacity={0.62} />
          <rect x={20} y={-64} width={12} height={4.2} rx={2} transform="rotate(-14 26 -62)" fill="#E2E8F2" stroke="#4D5566" strokeWidth={1.4} />
        </g>
      </g>
    </g>
  );
};

// ============================================================================
// MARSEL SWIMMER V3 — Freestyle Swimming Animation with Goggles & Water Splash
// ============================================================================
export const MarselSwimmerV3: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
}> = ({ x, y, scale = 1.65, frame }) => {
  const ink = AOER_V3_PALETTE.ink;
  const skin = "#FCEEE2";
  const strokeAngle = (frame * 12) % 360;
  const kick = Math.sin(frame * 0.65) * 14;
  const bob = Math.sin(frame * 0.24) * 5;

  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${scale})`}>
      {/* Water Ripples & White Kick Foam Behind Legs */}
      <ellipse cx={-95} cy={12} rx={36 + Math.sin(frame * 0.4) * 8} ry={10} fill="rgba(255,255,255,0.62)" />
      <circle cx={-122} cy={-4 + kick * 0.4} r={7} fill="#FFFFFF" opacity={0.75} />
      <circle cx={-105} cy={-10 - kick * 0.3} r={5} fill="#FFFFFF" opacity={0.7} />

      {/* Kicking Legs */}
      <g transform={`translate(-55, 6) rotate(${kick})`}>
        <rect x={-48} y={-7} width={50} height={14} rx={7} fill={skin} stroke={ink} strokeWidth={2.4} />
      </g>
      <g transform={`translate(-55, 10) rotate(${-kick})`}>
        <rect x={-48} y={-7} width={50} height={14} rx={7} fill="#EED7C5" stroke={ink} strokeWidth={2.4} />
      </g>

      {/* Athletic Torso + Swim Trunks */}
      <rect x={-56} y={-10} width={30} height={24} rx={6} fill="#1E2C42" stroke={ink} strokeWidth={2.5} />
      <rect x={-30} y={-12} width={56} height={26} rx={10} fill={skin} stroke={ink} strokeWidth={2.6} />

      {/* Rotating Freestyle Stroke Arm */}
      <g transform={`translate(10, -4) rotate(${strokeAngle})`}>
        <rect x={-7} y={-44} width={14} height={46} rx={7} fill={skin} stroke={ink} strokeWidth={2.5} />
        <circle cx={0} cy={-46} r={7.5} fill={skin} stroke={ink} strokeWidth={2.3} />
      </g>

      {/* Head with Swimming Goggles */}
      <g transform="translate(52, -8)">
        <ellipse cx={0} cy={0} rx={26} ry={24} fill={skin} stroke={ink} strokeWidth={2.6} />
        <path d="M -26 -2 C -26 -26 24 -28 26 -4 C 14 -12 -10 -12 -26 -2 Z" fill="#181D26" stroke={ink} strokeWidth={2.4} />
        {/* Blue Swimming Goggles */}
        <line x1={-25} y1={-4} x2={16} y2={-4} stroke="#2C3B57" strokeWidth={4} />
        <rect x={6} y={-11} width={18} height={13} rx={5} fill="#5EC6F2" stroke={ink} strokeWidth={2.3} />
        <path d="M 10 10 Q 17 14 23 10" fill="none" stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
      </g>

      {/* Foreground Water Surface Wave covering lower edge */}
      <path
        d={`M -140 16 Q -70 ${8 + Math.sin(frame * 0.25) * 4} 0 16 Q 70 ${24 - Math.sin(frame * 0.25) * 4} 140 16`}
        fill="none"
        stroke="rgba(255, 255, 255, 0.78)"
        strokeWidth={5}
        strokeLinecap="round"
      />
    </g>
  );
};
