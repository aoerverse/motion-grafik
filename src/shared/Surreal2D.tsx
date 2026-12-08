import React from "react";
import { AbsoluteFill, interpolate } from "remotion";

/**
 * AOERVERSE V2.0 — Signature Minimalist Surreal 2D Palette
 * Airy Dusty Powder-Blue sky + Grounded Slate-Blue plane,
 * Ink Charcoal silhouette, Soft Ivory light/text, Muted Terracotta-Amber accent.
 */
export const SURREAL_PALETTE = {
  // Signature Dusty / Muted Blue Sky (airy matte editorial feel)
  skyTop: "#7793AA",
  skyMid: "#94AFC3",
  skyHorizon: "#A6BFCE",
  // Grounded Muted Slate-Blue Plane (below horizon line — crisp contrast for subtitles)
  groundTop: "#526C83",
  groundBottom: "#3B5166",
  // Nighttime shift (calm muted twilight indigo-slate)
  nightSkyTop: "#2E4054",
  nightSkyMid: "#3E546C",
  nightGroundTop: "#273748",
  nightGroundBottom: "#1C2836",
  // Charcoal / Near Black for silhouette & dark elements
  charcoal: "#14181E",
  charcoalSoft: "#222B36",
  // Soft Ivory / Cream for light elements & text
  ivory: "#F7F2E8",
  ivoryMuted: "#D8D3C8",
  ivoryLine: "rgba(247, 242, 232, 0.72)",
  // Muted Terracotta-Amber / Warm Ochre for accents & focal metaphors
  amber: "#D97F3E",
  amberBright: "#F5BE7C",
  amberText: "#F8C98E",
  amberSoft: "rgba(235, 152, 78, 0.34)",
  amberGlow: "rgba(245, 190, 124, 0.22)",
};

export const SURREAL_FONTS = {
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  serif: '"Georgia", "Iowan Old Style", "Times New Roman", serif',
};

/**
 * Signature AOERVERSE V2.0 Dusty Blue Two-Tone Horizon Canvas
 * Separates airy dusty-blue sky above the stage line (Y=1040) from
 * grounded muted slate-blue below, with minimal surreal drifting sky bands
 * and subtle night transition. Pure lightweight 2D SVG/CSS.
 */
export const SurrealBlueCanvas: React.FC<{
  frame: number;
  nightAmount?: number;
  stageY?: number;
}> = React.memo(({ frame, nightAmount = 0, stageY = 1040 }) => {
  const nightSpecks = React.useMemo(
    () => [
      { x: 145, y: 210, r: 1.8, phase: 0.4 },
      { x: 310, y: 155, r: 1.3, phase: 1.9 },
      { x: 475, y: 270, r: 2.0, phase: 3.1 },
      { x: 650, y: 190, r: 1.4, phase: 4.5 },
      { x: 920, y: 240, r: 1.7, phase: 2.2 },
      { x: 215, y: 425, r: 1.5, phase: 5.0 },
      { x: 390, y: 360, r: 2.1, phase: 0.9 },
      { x: 740, y: 470, r: 1.6, phase: 3.8 },
      { x: 945, y: 520, r: 1.3, phase: 1.2 },
      { x: 130, y: 610, r: 1.4, phase: 2.7 },
      { x: 610, y: 315, r: 1.2, phase: 4.1 },
      { x: 860, y: 645, r: 1.8, phase: 5.6 },
    ],
    []
  );

  const horizonPct = (stageY / 1920) * 100;

  // Ultra-subtle surreal flat cloud/mist pills drifting slowly in daytime sky
  const cloudDrift1 = ((frame * 0.14) % 1320) - 180;
  const cloudDrift2 = ((frame * 0.09 + 620) % 1320) - 180;
  const cloudDrift3 = ((frame * 0.11 + 310) % 1320) - 180;
  const dayCloudOpacity = Math.max(0, 1 - nightAmount * 1.25);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Daytime Signature Dusty Blue Sky & Grounded Slate Plane */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${SURREAL_PALETTE.skyTop} 0%, ${SURREAL_PALETTE.skyMid} ${horizonPct - 6}%, ${SURREAL_PALETTE.skyHorizon} ${horizonPct}%, ${SURREAL_PALETTE.groundTop} ${horizonPct + 0.15}%, ${SURREAL_PALETTE.groundBottom} 100%)`,
        }}
      />

      {/* Soft editorial paper-light glow near upper center */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 75% 42% at 50% 38%, rgba(247, 242, 232, 0.16) 0%, transparent 72%)",
          opacity: 1 - nightAmount * 0.7,
          pointerEvents: "none",
        }}
      />

      {/* Smooth Nighttime Twilight Muted Indigo Overlay */}
      {nightAmount > 0.001 && (
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, ${SURREAL_PALETTE.nightSkyTop} 0%, ${SURREAL_PALETTE.nightSkyMid} ${horizonPct}%, ${SURREAL_PALETTE.nightGroundTop} ${horizonPct + 0.15}%, ${SURREAL_PALETTE.nightGroundBottom} 100%)`,
            opacity: nightAmount,
          }}
        />
      )}

      {/* Minimalist Flat Surreal Atmosphere Elements (single lightweight SVG) */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {/* Minimalist flat surreal mist bands (daytime dusty-blue mood) */}
        {dayCloudOpacity > 0.01 && (
          <g opacity={dayCloudOpacity}>
            <rect
              x={cloudDrift1}
              y={260}
              width={210}
              height={16}
              rx={8}
              fill={SURREAL_PALETTE.ivory}
              opacity={0.14}
            />
            <rect
              x={cloudDrift2}
              y={395}
              width={150}
              height={12}
              rx={6}
              fill={SURREAL_PALETTE.ivory}
              opacity={0.11}
            />
            <rect
              x={cloudDrift3}
              y={530}
              width={260}
              height={14}
              rx={7}
              fill={SURREAL_PALETTE.ivory}
              opacity={0.09}
            />
          </g>
        )}

        {/* Quiet minimal specks appear ONLY during the nighttime beat */}
        {nightAmount > 0.05 &&
          nightSpecks.map((s, idx) => {
            const twinkle =
              (0.25 + 0.35 * (0.5 + 0.5 * Math.sin(frame * 0.04 + s.phase))) *
              nightAmount;
            return (
              <circle
                key={idx}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill={SURREAL_PALETTE.ivory}
                opacity={twinkle}
              />
            );
          })}
      </svg>

      {/* Delicate edge vignette for poster framing */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, transparent 50%, rgba(20, 28, 38, 0.24) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
});

SurrealBlueCanvas.displayName = "SurrealBlueCanvas";

export type SilhouetteArmPose =
  | "relaxed"
  | "awkward_neck"
  | "fix_hair"
  | "look_shoes"
  | "cross_arms"
  | "look_up"
  | "hands_pocket";

export interface HumanSilhouetteProps {
  /** Horizontal position in stage SVG coordinates */
  x: number;
  /** Ground contact Y coordinate (feet touch y) */
  y: number;
  /** Uniform scale (1.0 = ~172px tall) */
  scale?: number;
  /** 1 = facing right, -1 = facing left */
  facing?: 1 | -1;
  /** Opacity 0..1 */
  opacity?: number;
  /** Fill color (defaults to AOERVERSE Charcoal) */
  color?: string;
  /** Continuous walking phase in radians */
  walkPhase?: number;
  /** Walking amplitude 0 = standing still, 1 = full stride */
  walkAmount?: number;
  /** Stumble/trip impulse 0..1 (leans forward, arms catch balance) */
  stumble?: number;
  /** Self-conscious posture 0 = upright, 1 = slightly hunched/pulled in */
  hunch?: number;
  /** Smoothly transition to lying on back on the stage line (0..1) */
  lieDown?: number;
  /** Expressive upper-body pose */
  armPose?: SilhouetteArmPose;
  /** Subtle breathing/idle phase */
  idlePhase?: number;
  /** Optional glowing amber graphic on chest (for T-shirt experiment) */
  shirtBadgeOpacity?: number;
  /** Extra head tilt in degrees */
  headTilt?: number;
}

/**
 * AOERVERSE V2.0 Signature Character:
 * Minimalist, natural-proportioned flat 2D black human silhouette.
 * Origin (x, y) sits precisely at the ground contact point (feet).
 */
export const HumanSilhouette: React.FC<HumanSilhouetteProps> = React.memo(
  ({
    x,
    y,
    scale = 1,
    facing = 1,
    opacity = 1,
    color = SURREAL_PALETTE.charcoal,
    walkPhase = 0,
    walkAmount = 0,
    stumble = 0,
    hunch = 0,
    lieDown = 0,
    armPose = "relaxed",
    idlePhase = 0,
    shirtBadgeOpacity = 0,
    headTilt = 0,
  }) => {
    // Natural walking kinematics
    const stride = Math.sin(walkPhase) * walkAmount;
    const bounce = Math.abs(Math.sin(walkPhase)) * 3.5 * walkAmount;
    const breath = Math.sin(idlePhase) * 1.1;

    // Torso lean & posture
    const torsoLean =
      stumble * 19 +
      hunch * 6 +
      (armPose === "look_shoes" ? 7 : 0) +
      (armPose === "look_up" ? -4 : 0) +
      walkAmount * 3;

    // Hip & shoulder base points (feet touch y = 0)
    const hipY = -78 - bounce + hunch * 4;
    const shoulderX = torsoLean * 0.45;
    const shoulderY = -132 - bounce + hunch * 6 + breath;

    // Head coordinates
    const headBaseTilt =
      headTilt +
      stumble * 14 +
      hunch * 12 +
      (armPose === "look_shoes" ? 24 : 0) +
      (armPose === "look_up" ? -18 : 0) +
      (armPose === "awkward_neck" ? 10 : 0);
    const headX = shoulderX + 3 + hunch * 3;
    const headY = shoulderY - 21;

    // Legs (front leg & back leg with knee articulation and natural resting stance)
    const stanceSpread = (1 - walkAmount) * 6;
    const frontFootX = stride * 24 + stumble * 18 + stanceSpread;
    const frontFootY = Math.max(0, -Math.cos(walkPhase) * 7 * walkAmount) * -1;
    const frontKneeX = frontFootX * 0.55 + 5 + stumble * 8;
    const frontKneeY = -40 - bounce * 0.5;

    const backFootX = -stride * 24 - stumble * 12 - stanceSpread;
    const backFootY = Math.max(0, Math.cos(walkPhase) * 7 * walkAmount) * -1;
    const backKneeX = backFootX * 0.5 + 2;
    const backKneeY = -40 - bounce * 0.5;

    // Arms based on pose / walk / stumble
    let frontElbow = { x: shoulderX - 3 - stride * 12, y: shoulderY + 26 };
    let frontHand = { x: shoulderX + 2 - stride * 20, y: shoulderY + 52 };
    let backElbow = { x: shoulderX + 4 + stride * 12, y: shoulderY + 26 };
    let backHand = { x: shoulderX + 8 + stride * 20, y: shoulderY + 52 };

    if (stumble > 0.05) {
      frontElbow = {
        x: shoulderX + 18 * stumble,
        y: shoulderY + 18 - 10 * stumble,
      };
      frontHand = {
        x: shoulderX + 36 * stumble,
        y: shoulderY + 26 - 24 * stumble,
      };
      backElbow = {
        x: shoulderX - 18 * stumble,
        y: shoulderY + 20 - 8 * stumble,
      };
      backHand = {
        x: shoulderX - 32 * stumble,
        y: shoulderY + 30 - 16 * stumble,
      };
    } else if (armPose === "awkward_neck") {
      frontElbow = { x: shoulderX - 15, y: shoulderY + 5 };
      frontHand = { x: headX - 9, y: headY + 6 };
      backElbow = { x: shoulderX + 6, y: shoulderY + 28 };
      backHand = { x: shoulderX + 4, y: shoulderY + 54 };
    } else if (armPose === "fix_hair") {
      const fidget = Math.sin(idlePhase * 1.4) * 3;
      frontElbow = { x: shoulderX + 24, y: shoulderY - 6 };
      frontHand = { x: headX + 6 + fidget, y: headY - 12 };
      backElbow = { x: shoulderX - 10, y: shoulderY + 25 };
      backHand = { x: shoulderX - 6, y: shoulderY + 50 };
    } else if (armPose === "cross_arms") {
      frontElbow = { x: shoulderX - 9, y: shoulderY + 26 };
      frontHand = { x: shoulderX + 12, y: shoulderY + 24 };
      backElbow = { x: shoulderX + 10, y: shoulderY + 27 };
      backHand = { x: shoulderX - 8, y: shoulderY + 26 };
    } else if (armPose === "hands_pocket") {
      frontElbow = { x: shoulderX - 7, y: shoulderY + 27 };
      frontHand = { x: 2, y: hipY + 4 };
      backElbow = { x: shoulderX + 7, y: shoulderY + 27 };
      backHand = { x: 4, y: hipY + 4 };
    } else if (armPose === "look_shoes") {
      frontElbow = { x: shoulderX - 4, y: shoulderY + 27 };
      frontHand = { x: shoulderX + 6, y: shoulderY + 48 };
      backElbow = { x: shoulderX + 6, y: shoulderY + 27 };
      backHand = { x: shoulderX + 12, y: shoulderY + 48 };
    }

    // Lying-down smooth transform (character rests centered directly under stage X)
    const lieRot = interpolate(lieDown, [0, 1], [0, -88]);
    const lieOffsetX = interpolate(lieDown, [0, 1], [0, 76]);
    const lieOffsetY = interpolate(lieDown, [0, 1], [0, -14]);

    // When lying down, bend front knee slightly upward for natural relaxed bedtime pose
    const finalFrontKneeX = interpolate(lieDown, [0, 1], [frontKneeX, 24]);
    const finalFrontKneeY = interpolate(lieDown, [0, 1], [frontKneeY, -44]);
    const finalFrontFootX = interpolate(lieDown, [0, 1], [frontFootX, 4]);
    const finalFrontFootY = interpolate(lieDown, [0, 1], [frontFootY, -4]);

    // When lying down, one hand gently rests behind head
    const finalFrontElbowX = interpolate(
      lieDown,
      [0, 1],
      [frontElbow.x, shoulderX + 14]
    );
    const finalFrontElbowY = interpolate(
      lieDown,
      [0, 1],
      [frontElbow.y, shoulderY - 8]
    );
    const finalFrontHandX = interpolate(
      lieDown,
      [0, 1],
      [frontHand.x, headX - 4]
    );
    const finalFrontHandY = interpolate(
      lieDown,
      [0, 1],
      [frontHand.y, headY - 12]
    );

    // Organic torso path (natural shoulders, gentle waist, grounded hips)
    const torsoPath = `
      M ${shoulderX - 11} ${shoulderY + 2}
      Q ${shoulderX} ${shoulderY - 4} ${shoulderX + 11} ${shoulderY + 2}
      C ${shoulderX + 13} ${shoulderY + 18}, ${10} ${hipY - 16}, ${10} ${hipY + 2}
      Q ${0} ${hipY + 8} ${-10} ${hipY + 2}
      C ${-10} ${hipY - 16}, ${shoulderX - 13} ${shoulderY + 18}, ${shoulderX - 11} ${shoulderY + 2}
      Z
    `;

    return (
      <g
        transform={`translate(${x}, ${y}) scale(${scale * facing}, ${scale})`}
        opacity={opacity}
      >
        <g transform={`translate(${lieOffsetX}, ${lieOffsetY}) rotate(${lieRot})`}>
          {/* Crisp flat ground contact shadow */}
          <ellipse
            cx={0}
            cy={2}
            rx={21}
            ry={3.5}
            fill="rgba(20, 24, 30, 0.28)"
            opacity={1 - lieDown * 0.85}
          />

          {/* Back Arm */}
          <path
            d={`M ${shoulderX + 5} ${shoulderY + 5} Q ${backElbow.x} ${backElbow.y} ${backHand.x} ${backHand.y}`}
            fill="none"
            stroke={color}
            strokeWidth={7.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Back Leg */}
          <path
            d={`M ${-4} ${hipY} L ${backKneeX} ${backKneeY} L ${backFootX} ${backFootY}`}
            fill="none"
            stroke={color}
            strokeWidth={9.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Natural Organic Torso */}
          <path d={torsoPath} fill={color} />

          {/* Neck */}
          <line
            x1={shoulderX}
            y1={shoulderY}
            x2={headX - 1}
            y2={headY + 10}
            stroke={color}
            strokeWidth={7}
            strokeLinecap="round"
          />

          {/* Head */}
          <g transform={`translate(${headX}, ${headY}) rotate(${headBaseTilt})`}>
            <ellipse cx={0} cy={0} rx={11.5} ry={13.2} fill={color} />
          </g>

          {/* Front Leg */}
          <path
            d={`M ${4} ${hipY} L ${finalFrontKneeX} ${finalFrontKneeY} L ${finalFrontFootX} ${finalFrontFootY}`}
            fill="none"
            stroke={color}
            strokeWidth={10}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Optional Loud Amber T-Shirt Graphic (Gilovich Experiment) */}
          {shirtBadgeOpacity > 0.01 && (
            <g
              transform={`translate(${shoulderX * 0.65 + 3}, ${shoulderY + 24})`}
              opacity={shirtBadgeOpacity}
            >
              <circle
                cx={0}
                cy={0}
                r={13}
                fill={SURREAL_PALETTE.amber}
                opacity={0.35}
              />
              <polygon
                points="0,-9 2.6,-2.6 9,0 2.6,2.6 0,9 -2.6,2.6 -9,0 -2.6,-2.6"
                fill={SURREAL_PALETTE.amberBright}
              />
              <circle cx={0} cy={0} r={2.2} fill={SURREAL_PALETTE.charcoal} />
            </g>
          )}

          {/* Front Arm */}
          <path
            d={`M ${shoulderX - 5} ${shoulderY + 5} Q ${finalFrontElbowX} ${finalFrontElbowY} ${finalFrontHandX} ${finalFrontHandY}`}
            fill="none"
            stroke={color}
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    );
  }
);

HumanSilhouette.displayName = "HumanSilhouette";

/**
 * Minimalist Surreal Terracotta-Amber Spotlight Cone
 * Designed to cut cleanly with warm graphic-poster radiance across the airy dusty-blue sky.
 */
export const SpotlightCone: React.FC<{
  id: string;
  x: number;
  topY: number;
  bottomY: number;
  topWidth?: number;
  bottomWidth?: number;
  opacity?: number;
  showLampCap?: boolean;
}> = React.memo(
  ({
    id,
    x,
    topY,
    bottomY,
    topWidth = 24,
    bottomWidth = 175,
    opacity = 1,
    showLampCap = true,
  }) => {
    if (opacity <= 0.005) return null;

    const halfTop = topWidth / 2;
    const halfBottom = bottomWidth / 2;

    return (
      <g opacity={opacity}>
        <defs>
          <linearGradient id={`beam-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={SURREAL_PALETTE.ivory} stopOpacity="0.62" />
            <stop offset="35%" stopColor={SURREAL_PALETTE.amberBright} stopOpacity="0.42" />
            <stop offset="80%" stopColor={SURREAL_PALETTE.amber} stopOpacity="0.22" />
            <stop offset="100%" stopColor={SURREAL_PALETTE.amber} stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Warm architectural light beam cone */}
        <polygon
          points={`${x - halfTop},${topY} ${x + halfTop},${topY} ${x + halfBottom},${bottomY} ${x - halfBottom},${bottomY}`}
          fill={`url(#beam-${id})`}
        />

        {/* Delicate crisp beam rim lines for minimalist 2D graphic clarity */}
        <line
          x1={x - halfTop}
          y1={topY}
          x2={x - halfBottom}
          y2={bottomY}
          stroke={SURREAL_PALETTE.ivory}
          strokeWidth={1}
          opacity={0.22}
        />
        <line
          x1={x + halfTop}
          y1={topY}
          x2={x + halfBottom}
          y2={bottomY}
          stroke={SURREAL_PALETTE.ivory}
          strokeWidth={1}
          opacity={0.22}
        />

        {/* Warm light pool ellipse resting on the stage line */}
        <ellipse
          cx={x}
          cy={bottomY}
          rx={halfBottom * 0.92}
          ry={8.5}
          fill={SURREAL_PALETTE.amberBright}
          opacity={0.38}
        />

        {/* Minimalist geometric lamp cap at top */}
        {showLampCap && (
          <g>
            <line
              x1={x}
              y1={topY - 64}
              x2={x}
              y2={topY - 4}
              stroke={SURREAL_PALETTE.charcoal}
              strokeWidth={1.6}
              opacity={0.65}
            />
            <path
              d={`M ${x - halfTop - 5} ${topY} Q ${x} ${topY - 13} ${x + halfTop + 5} ${topY} Z`}
              fill={SURREAL_PALETTE.charcoal}
            />
            <line
              x1={x - halfTop + 2}
              y1={topY + 1}
              x2={x + halfTop - 2}
              y2={topY + 1}
              stroke={SURREAL_PALETTE.ivory}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
          </g>
        )}
      </g>
    );
  }
);

SpotlightCone.displayName = "SpotlightCone";

export interface SubtitlePart {
  text: string;
  accent?: boolean;
}

/**
 * Clean Editorial Subtitle placed over the grounded muted-slate lower plane,
 * strictly inside the Universal Safe Zone (Y: 1215 - 1380, X: 95..985).
 */
export const MinimalSubtitle: React.FC<{
  parts: SubtitlePart[];
  opacity: number;
  translateY?: number;
}> = React.memo(({ parts, opacity, translateY = 0 }) => {
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 1215,
        left: 95,
        right: 95,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
        willChange: "transform, opacity",
      }}
    >
      <div
        style={{
          maxWidth: 820,
          textAlign: "center",
          fontFamily: SURREAL_FONTS.sans,
          fontSize: 34,
          fontWeight: 500,
          lineHeight: 1.5,
          letterSpacing: 0.2,
          color: SURREAL_PALETTE.ivory,
          textShadow: "0 2px 12px rgba(20, 28, 38, 0.35)",
        }}
      >
        {parts.map((part, idx) =>
          part.accent ? (
            <span
              key={idx}
              style={{
                fontFamily: SURREAL_FONTS.serif,
                fontStyle: "italic",
                fontWeight: 600,
                color: SURREAL_PALETTE.amberText,
              }}
            >
              {part.text}
            </span>
          ) : (
            <React.Fragment key={idx}>{part.text}</React.Fragment>
          )
        )}
      </div>
    </div>
  );
});

MinimalSubtitle.displayName = "MinimalSubtitle";

/**
 * Official AOERVERSE Brand Lockup (Pure Transparent 2D Vector SVG)
 * Faithful recreation of the official AOERVERSE emblem:
 * - Architectural crossbar-less 'A' chevron
 * - Sweeping tapered elliptical orbital ring (behind & in front of the 'A')
 * - 4-point star flare at upper-right orbit apex + thin celestial halo arc
 * - Custom 'Λ O E R V E R S E' wordmark, '— ✦ —' divider, and 'BEYOND WHAT YOU SEE.'
 */
export const AOERVERSEMinimalLockup: React.FC<{
  opacity: number;
  scale?: number;
  progress?: number;
  frame?: number;
}> = React.memo(({ opacity, scale = 1, progress = 1, frame = 0 }) => {
  if (opacity <= 0.01) return null;

  const p = Math.max(0, Math.min(1, progress));
  const markOpacity = interpolate(p, [0, 0.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const markLift = interpolate(p, [0, 0.45], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbitOpacity = interpolate(p, [0.15, 0.6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbitScale = interpolate(p, [0.15, 0.65], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const haloOpacity = interpolate(p, [0.25, 0.78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textOpacity = interpolate(p, [0.35, 0.85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textLift = interpolate(p, [0.35, 0.85], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const starPulse = 0.86 + 0.14 * Math.sin(frame * 0.1);

  return (
    <div
      style={{
        position: "absolute",
        top: 470,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
        opacity,
        transform: `scale(${scale})`,
        willChange: "transform, opacity",
      }}
    >
      {/* Pure Transparent Vector Official AOERVERSE Monogram & Celestial Halo */}
      <svg
        width="420"
        height="310"
        viewBox="0 0 420 310"
        fill="none"
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* Warm gold-amber metallic sweep gradient for the orbital ring */}
          <linearGradient id="aoer-orbit-front" x1="0%" y1="80%" x2="100%" y2="15%">
            <stop offset="0%" stopColor="#D97F3E" />
            <stop offset="45%" stopColor="#F0AE64" />
            <stop offset="85%" stopColor="#F9DFB2" />
            <stop offset="100%" stopColor="#FFF7E6" />
          </linearGradient>
          <linearGradient id="aoer-orbit-back" x1="0%" y1="60%" x2="100%" y2="30%">
            <stop offset="0%" stopColor="#D97F3E" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#F5BE7C" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFF4DC" stopOpacity="0.95" />
          </linearGradient>
          {/* Crisp charcoal depth gradient for the 'A' chevron */}
          <linearGradient id="aoer-chevron-fill" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#1B222D" />
            <stop offset="100%" stopColor="#12161D" />
          </linearGradient>
          {/* Soft radial star glow */}
          <radialGradient id="aoer-star-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7E6" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#F5BE7C" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D97F3E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer delicate celestial halo arc + crown 4-point star sitting cleanly on apex */}
        <g opacity={haloOpacity}>
          {/* Thin celestial arc centered at (210, 214), radius 174 -> exact apex at (210, 40) */}
          <path
            d="M 50 282 A 174 174 0 1 1 370 282"
            stroke={SURREAL_PALETTE.ivory}
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity="0.58"
          />
          {/* Subtle vertical meridian hairline passing through the crown star */}
          <line
            x1="210"
            y1="8"
            x2="210"
            y2="90"
            stroke={SURREAL_PALETTE.ivory}
            strokeWidth="0.9"
            opacity="0.35"
          />
          {/* Top crown 4-point star seated directly on arc apex (210, 40) */}
          <g transform={`translate(210, 40) scale(${starPulse})`}>
            <path
              d="M 0 -13 Q 1.6 -1.6 13 0 Q 1.6 1.6 0 13 Q -1.6 1.6 -13 0 Q -1.6 -1.6 0 -13 Z"
              fill={SURREAL_PALETTE.ivory}
            />
          </g>
          {/* Delicate tiny accent stars matching brand feel */}
          <circle cx="134" cy="126" r="2.2" fill={SURREAL_PALETTE.ivory} opacity="0.62" />
          <circle cx="256" cy="88" r="1.8" fill={SURREAL_PALETTE.ivory} opacity="0.58" />
          {/* Subtle minimalist shooting streak on upper-left */}
          <line
            x1="86"
            y1="142"
            x2="130"
            y2="112"
            stroke={SURREAL_PALETTE.ivory}
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.4"
          />
        </g>

        {/* Central Monogram Group (A Chevron + Back/Front Layered Orbit) */}
        <g transform={`translate(0, ${markLift})`}>
          {/* LAYER 1: Back half of the tilted orbital ring (passes BEHIND the 'A') */}
          <g
            transform={`translate(210, 198) scale(${orbitScale}) translate(-210, -198)`}
            opacity={orbitOpacity}
          >
            <path
              d="M 88 242 C 74 222, 134 172, 212 148 C 272 130, 322 126, 332 142"
              fill="none"
              stroke="url(#aoer-orbit-back)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>

          {/* LAYER 2: Architectural Crossbar-less 'A' Chevron */}
          <path
            d="M 210 112 L 292 252 L 260 252 L 210 166 L 160 252 L 128 252 Z"
            fill="url(#aoer-chevron-fill)"
            opacity={markOpacity}
          />

          {/* LAYER 3: Front half of the sleek tapered orbital swoosh (passes IN FRONT of the 'A') */}
          <g
            transform={`translate(210, 198) scale(${orbitScale}) translate(-210, -198)`}
            opacity={orbitOpacity}
          >
            {/* Sleek razor-elegant tapered crescent ribbon (thick at bottom-left, fine up to star flare) */}
            <path
              d="M 88 242
                 C 82 260, 152 246, 234 210
                 C 298 182, 338 154, 332 142
                 C 329 136, 314 146, 286 164
                 C 246 190, 174 224, 122 234
                 C 98 239, 91 236, 88 242 Z"
              fill="url(#aoer-orbit-front)"
            />

            {/* Soft radiant star glow at upper-right orbit apex */}
            <circle
              cx="329"
              cy="144"
              r={20 * starPulse}
              fill="url(#aoer-star-glow)"
            />
            {/* Crisp 4-point star flare at upper-right tip */}
            <g transform={`translate(329, 144) scale(${starPulse})`}>
              <path
                d="M 0 -18 Q 2 -2 18 0 Q 2 2 0 18 Q -2 2 -18 0 Q -2 -2 0 -18 Z"
                fill="#FFF8EB"
              />
            </g>
          </g>
        </g>
      </svg>

      {/* Official Wordmark: Λ O E R V E R S E + '— ✦ —' + BEYOND WHAT YOU SEE. */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: -22,
          opacity: textOpacity,
          transform: `translate3d(0, ${textLift}px, 0)`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: SURREAL_FONTS.sans,
            fontSize: 40,
            fontWeight: 700,
            color: SURREAL_PALETTE.charcoal,
            letterSpacing: 14,
            paddingLeft: 14,
          }}
        >
          {/* Custom crossbar-less Λ matching the brand wordmark */}
          <svg
            width="28"
            height="32"
            viewBox="0 0 28 32"
            fill="none"
            style={{ marginBottom: 1 }}
          >
            <path
              d="M 14 2 L 26 30 L 21.5 30 L 14 11.5 L 6.5 30 L 2 30 Z"
              fill={SURREAL_PALETTE.charcoal}
            />
          </svg>
          <span>OERVERSE</span>
        </div>

        {/* Tapered Horizontal Divider with Center 4-Point Diamond Star */}
        <svg
          width="340"
          height="24"
          viewBox="0 0 340 24"
          fill="none"
          style={{ marginTop: 14, marginBottom: 12 }}
        >
          <defs>
            <linearGradient id="aoer-rule-l" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.charcoal} stopOpacity="0" />
              <stop offset="100%" stopColor={SURREAL_PALETTE.charcoal} stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="aoer-rule-r" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.charcoal} stopOpacity="0.45" />
              <stop offset="100%" stopColor={SURREAL_PALETTE.charcoal} stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="10" y1="12" x2="152" y2="12" stroke="url(#aoer-rule-l)" strokeWidth="1.4" />
          <line x1="188" y1="12" x2="330" y2="12" stroke="url(#aoer-rule-r)" strokeWidth="1.4" />
          <path
            d="M 170 2 Q 171.6 10.4 180 12 Q 171.6 13.6 170 22 Q 168.4 13.6 160 12 Q 168.4 10.4 170 2 Z"
            fill={SURREAL_PALETTE.ivory}
          />
        </svg>

        {/* Tagline: BEYOND WHAT YOU SEE. */}
        <div
          style={{
            fontFamily: SURREAL_FONTS.sans,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 7,
            color: SURREAL_PALETTE.charcoalSoft,
            textTransform: "uppercase",
            paddingLeft: 7,
            opacity: 0.85,
          }}
        >
          BEYOND WHAT YOU SEE.
        </div>
      </div>
    </div>
  );
});

AOERVERSEMinimalLockup.displayName = "AOERVERSEMinimalLockup";
