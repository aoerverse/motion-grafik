import React from "react";
import { Img, staticFile } from "remotion";

export type SpriteMood = "warm" | "cool_night";
export type IanSpriteVariant = "full" | "desk" | "hoodie" | "closeup";
export type GraceeSpriteVariant = "full" | "desk" | "boba" | "closeup";

/**
 * Animated transparent sprite puppet extracted directly from Ian's official sheet.
 * Supports:
 * - Audio-reactive expression/mouth swapping in "closeup" mode (neutral / open / talkwide / happy / blush)
 * - Living breathing, talking micro-bounce & head tilt, walking stride bob, and mood rim-glow
 */
export const IanSpritePuppet: React.FC<{
  variant: IanSpriteVariant;
  expression?: "neutral" | "happy" | "blush";
  mouthOpen?: number;
  x?: number;
  y?: number;
  height?: number;
  flipX?: boolean;
  walking?: boolean;
  mood?: SpriteMood;
  frame: number;
  opacity?: number;
}> = ({
  variant,
  expression = "neutral",
  mouthOpen = 0,
  x = 540,
  y = 1920,
  height = 1120,
  flipX = false,
  walking = false,
  mood = "warm",
  frame,
  opacity = 1,
}) => {
  const breathScaleY = 1 + Math.sin(frame * 0.08) * 0.008;
  const walkBob = walking ? Math.abs(Math.sin(frame * 0.19)) * 18 : 0;
  const walkSway = walking ? Math.sin(frame * 0.19) * 1.6 : 0;
  const talkBounce = mouthOpen * 9 * Math.abs(Math.sin(frame * 0.55));
  const talkTilt = mouthOpen * 1.8 * Math.sin(frame * 0.42);

  let file = "ian-full.png";
  if (variant === "desk") file = "ian-desk.png";
  else if (variant === "hoodie") file = "ian-hoodie.png";
  else if (variant === "closeup") file = "ian-closeup-hi.png";

  const filter =
    mood === "cool_night"
      ? "brightness(0.84) saturate(0.82) contrast(1.04) drop-shadow(0px 0px 26px rgba(120, 198, 255, 0.36))"
      : expression === "blush"
        ? "brightness(1.03) saturate(1.12) drop-shadow(0px 0px 24px rgba(255, 175, 175, 0.38))"
        : "brightness(1.01) saturate(1.03) drop-shadow(0px 10px 26px rgba(20, 26, 38, 0.32)) drop-shadow(0px 0px 18px rgba(255, 232, 188, 0.25))";

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y - walkBob - talkBounce,
        transform: `translate(-50%, -100%) scaleX(${flipX ? -1 : 1}) scaleY(${breathScaleY}) rotate(${walkSway + talkTilt}deg)`,
        transformOrigin: "50% 100%",
        opacity,
        pointerEvents: "none",
      }}
    >
      <Img
        src={staticFile(`assets/unseen-love-ep01/sprites/${file}`)}
        style={{
          height,
          width: "auto",
          display: "block",
          filter,
        }}
      />
    </div>
  );
};

/**
 * Animated transparent sprite puppet extracted directly from Gracee's official sheet.
 * Supports:
 * - Audio-reactive expression/mouth swapping in "closeup" mode (neutral / open / laugh / blush)
 * - Living breathing, talking micro-bounce & head tilt, walking stride bob, and warm rim-glow
 */
export const GraceeSpritePuppet: React.FC<{
  variant: GraceeSpriteVariant;
  expression?: "neutral" | "laugh" | "blush";
  mouthOpen?: number;
  x?: number;
  y?: number;
  height?: number;
  flipX?: boolean;
  walking?: boolean;
  mood?: SpriteMood;
  frame: number;
  opacity?: number;
}> = ({
  variant,
  expression = "neutral",
  mouthOpen = 0,
  x = 540,
  y = 1920,
  height = 1120,
  flipX = false,
  walking = false,
  mood = "warm",
  frame,
  opacity = 1,
}) => {
  const breathScaleY = 1 + Math.sin(frame * 0.085 + 1.1) * 0.008;
  const walkBob = walking ? Math.abs(Math.sin(frame * 0.19 + 0.6)) * 18 : 0;
  const walkSway = walking ? Math.sin(frame * 0.19 + 0.6) * 1.6 : 0;
  const talkBounce = mouthOpen * 10 * Math.abs(Math.sin(frame * 0.58));
  const talkTilt = mouthOpen * 2.1 * Math.sin(frame * 0.45);

  let file = "gracee-full.png";
  if (variant === "desk") file = "gracee-desk.png";
  else if (variant === "boba") file = "gracee-boba.png";
  else if (variant === "closeup") file = "gracee-closeup-hi.png";

  const filter =
    mood === "cool_night"
      ? "brightness(0.86) saturate(0.85) drop-shadow(0px 0px 24px rgba(120, 198, 255, 0.34))"
      : expression === "laugh"
        ? "brightness(1.04) saturate(1.08) drop-shadow(0px 0px 22px rgba(255, 224, 168, 0.42))"
        : "brightness(1.02) saturate(1.04) drop-shadow(0px 10px 26px rgba(20, 26, 38, 0.3)) drop-shadow(0px 0px 18px rgba(255, 232, 188, 0.28))";

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y - walkBob - talkBounce,
        transform: `translate(-50%, -100%) scaleX(${flipX ? -1 : 1}) scaleY(${breathScaleY}) rotate(${walkSway + talkTilt}deg)`,
        transformOrigin: "50% 100%",
        opacity,
        pointerEvents: "none",
      }}
    >
      <Img
        src={staticFile(`assets/unseen-love-ep01/sprites/${file}`)}
        style={{
          height,
          width: "auto",
          display: "block",
          filter,
        }}
      />
    </div>
  );
};
