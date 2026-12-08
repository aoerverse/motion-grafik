import React from "react";
import { AbsoluteFill, interpolate } from "remotion";

/**
 * =============================================================================
 * AOERVERSE — TACTILE EDITORIAL PAPER & INK TEMPLATE (NEW THEME)
 * =============================================================================
 * Visual Identity:
 * - Warm archival cream paper canvas (#F4EFE4) with layered paper cutouts
 * - Deep charcoal ink (#1A1D24) full-anatomy human silhouettes (no stick figures)
 * - Muted Cobalt Blue (#3D6089) for light, calm elements (e.g., 100 praises)
 * - Vermilion Red-Ink (#D94A38) for sharp emotional focal points (1 critique)
 * - Lightweight pure SVG + CSS transforms (zero heavy full-screen filters)
 */

export const PAPER_PALETTE = {
  paperBase: "#F4EFE4",
  paperLayer: "#EAE1D0",
  paperEdge: "#DCD1BC",
  paperShadow: "rgba(26, 29, 36, 0.08)",
  ink: "#1A1D24",
  inkSoft: "#353B46",
  inkMuted: "#7A7367",
  inkHairline: "rgba(26, 29, 36, 0.14)",
  praiseBlue: "#3D6089",
  praiseBlueMid: "#5D80A8",
  praiseBlueLight: "#B6C9DD",
  praiseBlueTint: "#E3EBF3",
  critiqueRed: "#D94A38",
  critiqueRedDeep: "#A63022",
  critiqueRedSoft: "rgba(217, 74, 56, 0.16)",
  critiqueRedGlow: "rgba(217, 74, 56, 0.28)",
  ivory: "#F7F2E8",
  amberHighlight: "#F5B873",
  coralHighlight: "#F28B7D",
};

export const PAPER_FONTS = {
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  serif: '"Georgia", "Iowan Old Style", "Times New Roman", serif',
  mono: '"Courier New", Courier, monospace',
};

/**
 * Warm Editorial Paper Background with fine architectural journal grid,
 * layered paper-cutout corners, and smooth optional transition to the
 * official AOERVERSE Slate-Blue closing backdrop.
 */
export const EditorialPaperCanvas: React.FC<{
  frame: number;
  stageY?: number;
  tensionAmount?: number; // 0..1 subtle red tint bleed during intense moments
  outroSlateAmount?: number; // 0..1 cross-fade into official AOERVERSE closing canvas
}> = React.memo(
  ({ frame, stageY = 1140, tensionAmount = 0, outroSlateAmount = 0 }) => {
    const floatOffset = Math.sin(frame * 0.025) * 6;
    const clampedTension = Math.max(0, Math.min(1, tensionAmount));
    const clampedOutro = Math.max(0, Math.min(1, outroSlateAmount));

    return (
      <AbsoluteFill style={{ overflow: "hidden", backgroundColor: PAPER_PALETTE.paperBase }}>
        {/* Base warm archival paper gradient */}
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, ${PAPER_PALETTE.paperBase} 0%, #EFE8DA 58%, ${PAPER_PALETTE.paperLayer} 100%)`,
          }}
        />

        {/* Subtle layered paper-cutout lower plinth below stageY */}
        <div
          style={{
            position: "absolute",
            top: stageY,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: PAPER_PALETTE.paperLayer,
            borderTop: `2px solid ${PAPER_PALETTE.ink}`,
            boxShadow: `0 -10px 28px ${PAPER_PALETTE.paperShadow}`,
          }}
        />

        {/* Ultra-lightweight editorial journal framing & corner ticks */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          fill="none"
          style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
        >
          {/* Left & right vertical margin rules */}
          <line
            x1="68"
            y1="160"
            x2="68"
            y2="1760"
            stroke={PAPER_PALETTE.inkHairline}
            strokeWidth="1.2"
          />
          <line
            x1="1012"
            y1="160"
            x2="1012"
            y2="1760"
            stroke={PAPER_PALETTE.inkHairline}
            strokeWidth="1.2"
          />

          {/* Subtle floating cutout paper strip in upper background */}
          <g transform={`translate(0, ${floatOffset})`} opacity={0.45}>
            <rect
              x="120"
              y="260"
              width="840"
              height="1.2"
              fill={PAPER_PALETTE.inkHairline}
            />
            <circle cx="120" cy="260.5" r="3" fill={PAPER_PALETTE.inkMuted} opacity="0.4" />
            <circle cx="960" cy="260.5" r="3" fill={PAPER_PALETTE.inkMuted} opacity="0.4" />
          </g>

          {/* Architectural registration crosshairs */}
          <g opacity="0.35" stroke={PAPER_PALETTE.inkMuted} strokeWidth="1.2">
            <line x1="60" y1={stageY} x2="76" y2={stageY} />
            <line x1="1004" y1={stageY} x2="1020" y2={stageY} />
          </g>
        </svg>

        {/* Emotional tension red-ink ambient halo (subtle, never harsh) */}
        {clampedTension > 0.001 && (
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(circle at 50% 42%, rgba(217, 74, 56, 0.14) 0%, rgba(217, 74, 56, 0.04) 45%, transparent 75%)",
              opacity: clampedTension,
              pointerEvents: "none",
            }}
          />
        )}

        {/* Smooth cross-fade into official AOERVERSE Slate-Blue Canvas for Closing Lockup */}
        {clampedOutro > 0.001 && (
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, #7793AA 0%, #94AFC3 48%, #A6BFCE 54%, #526C83 54.2%, #3B5166 100%)",
              opacity: clampedOutro,
              pointerEvents: "none",
            }}
          />
        )}
      </AbsoluteFill>
    );
  }
);

EditorialPaperCanvas.displayName = "EditorialPaperCanvas";

/**
 * Editorial Section Tag & Running Number (Positioned inside Universal Safe Zone)
 */
export const EditorialTopBar: React.FC<{
  episodeLabel: string;
  chapterTag: string;
  opacity?: number;
}> = React.memo(({ episodeLabel, chapterTag, opacity = 1 }) => {
  if (opacity <= 0.005) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 215,
        left: 90,
        right: 160,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        opacity,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          fontFamily: PAPER_FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: PAPER_PALETTE.inkMuted,
          textTransform: "uppercase",
        }}
      >
        {episodeLabel}
      </div>

      <div
        style={{
          padding: "6px 16px",
          borderRadius: 999,
          border: `1.5px solid ${PAPER_PALETTE.ink}`,
          backgroundColor: PAPER_PALETTE.paperBase,
          fontFamily: PAPER_FONTS.mono,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: PAPER_PALETTE.ink,
          boxShadow: `3px 3px 0px ${PAPER_PALETTE.ink}`,
        }}
      >
        {chapterTag}
      </div>
    </div>
  );
});

EditorialTopBar.displayName = "EditorialTopBar";

/**
 * Full-Anatomy Editorial Human Silhouette (Ink Charcoal + Paper Cutout Shadow)
 * Strictly proportional human anatomy (head, neck, shoulders, torso, arms, hands, legs).
 */
export type EditorialPose = "standing" | "pensive" | "seated" | "calm_up";

export const EditorialHumanSilhouette: React.FC<{
  x: number;
  y: number; // Ground / feet or seat anchor Y
  scale?: number;
  pose?: EditorialPose;
  frame?: number;
  opacity?: number;
}> = React.memo(
  ({ x, y, scale = 1, pose = "standing", frame = 0, opacity = 1 }) => {
    if (opacity <= 0.005) return null;

    const breathe = Math.sin(frame * 0.05) * 2.2;
    const headBob = Math.sin(frame * 0.04) * 1.6;

    const renderFigureBody = (fill: string) => {
      if (pose === "seated") {
        // Seated thoughtfully on paper ledge (legs hanging/bent, torso leaning slightly)
        return (
          <g>
            {/* Back leg */}
            <path
              d="M -18 -58 L 28 -55 Q 42 -54 44 -38 L 48 22 Q 48 30 38 30 L 24 30 L 18 -26 L -22 -28 Z"
              fill={fill}
            />
            {/* Front leg */}
            <path
              d="M -26 -52 L 18 -48 Q 32 -46 34 -30 L 38 32 Q 38 40 26 40 L 14 40 L 10 -20 L -32 -22 Z"
              fill={fill}
            />
            {/* Torso */}
            <path
              d={`M -34 ${-52 + breathe * 0.4} C -38 -108, -28 -164, -8 -178 C 8 -182, 22 -170, 20 -145 C 18 -110, 10 -78, 8 -50 Z`}
              fill={fill}
            />
            {/* Arm resting on knee / chin */}
            <path
              d={`M -14 ${-156 + breathe * 0.4} C 8 -144, 24 -120, 26 -96 C 28 -80, 12 -64, 2 -68 C -4 -70, 6 -88, 6 -102 C 4 -118, -10 -132, -20 -140 Z`}
              fill={fill}
            />
            {/* Neck & slightly bowed head */}
            <path d={`M -12 ${-175 + breathe * 0.4} L -4 -198 L 10 -195 L 4 -172 Z`} fill={fill} />
            <ellipse
              cx={6}
              cy={-216 + breathe * 0.5 + headBob * 0.5}
              rx={21}
              ry={25}
              transform={`rotate(10 6 ${-216 + breathe * 0.5})`}
              fill={fill}
            />
          </g>
        );
      }

      if (pose === "pensive") {
        // Standing with bowed head, shoulders slightly inward, hand raised near chest/forehead
        return (
          <g>
            {/* Left leg */}
            <path d="M -22 -125 L -6 -125 L -12 0 L -28 0 Z" fill={fill} />
            {/* Right leg */}
            <path d="M 4 -125 L 22 -125 L 26 0 L 10 0 Z" fill={fill} />
            {/* Torso slightly hunched */}
            <path
              d={`M -28 ${-122} C -34 -180, -32 -238, -10 -254 C 12 -258, 28 -244, 28 -210 C 26 -175, 24 -145, 22 -122 Z`}
              fill={fill}
            />
            {/* Back arm */}
            <path
              d={`M -24 ${-240 + breathe * 0.5} C -38 -206, -38 -166, -28 -140 C -24 -132, -16 -134, -16 -144 C -22 -170, -20 -202, -12 -224 Z`}
              fill={fill}
            />
            {/* Front arm bent toward brow/chin */}
            <path
              d={`M 16 ${-236 + breathe * 0.5} C 38 -216, 44 -194, 34 -182 C 26 -174, 18 -196, 16 -212 L 24 -256 C 28 -264, 16 -266, 12 -256 L 2 -208 Z`}
              fill={fill}
            />
            {/* Neck & bowed head */}
            <path d={`M -6 ${-252 + breathe * 0.4} L 2 -274 L 16 -268 L 10 -248 Z`} fill={fill} />
            <ellipse
              cx={14}
              cy={-288 + breathe * 0.5 + headBob}
              rx={21}
              ry={25}
              transform={`rotate(18 14 ${-288 + breathe * 0.5})`}
              fill={fill}
            />
          </g>
        );
      }

      if (pose === "calm_up") {
        // Upright relaxed shoulders, head gently tilted upward looking at sky
        return (
          <g>
            {/* Legs */}
            <path d="M -20 -128 L -3 -128 L -9 0 L -25 0 Z" fill={fill} />
            <path d="M 3 -128 L 20 -128 L 25 0 L 9 0 Z" fill={fill} />
            {/* Smooth rounded shoulders & torso */}
            <path
              d="M -22 -126 C -26 -172, -32 -218, -30 -240 C -28 -254, -16 -258, 0 -258 C 16 -258, 28 -254, 30 -240 C 32 -218, 26 -172, 22 -126 Z"
              fill={fill}
            />
            {/* Relaxed arms flowing smoothly from rounded shoulders */}
            <path
              d={`M -29 ${-240 + breathe * 0.4} C -38 -204, -39 -162, -33 -132 C -31 -124, -22 -126, -22 -136 C -26 -166, -24 -202, -18 -226 Z`}
              fill={fill}
            />
            <path
              d={`M 29 ${-240 + breathe * 0.4} C 38 -204, 39 -162, 33 -132 C 31 -124, 22 -126, 22 -136 C 26 -166, 24 -202, 18 -226 Z`}
              fill={fill}
            />
            {/* Neck & gently upturned head */}
            <path d={`M -7 ${-256 + breathe * 0.4} L -6 -282 L 8 -282 L 9 -256 Z`} fill={fill} />
            <ellipse
              cx={2}
              cy={-304 + breathe * 0.5}
              rx={21}
              ry={25}
              transform={`rotate(-10 2 ${-304 + breathe * 0.5})`}
              fill={fill}
            />
          </g>
        );
      }

      // Default: "standing" — calm upright posture with natural rounded shoulders
      return (
        <g>
          <path d="M -20 -128 L -3 -128 L -9 0 L -25 0 Z" fill={fill} />
          <path d="M 3 -128 L 20 -128 L 25 0 L 9 0 Z" fill={fill} />
          <path
            d="M -22 -126 C -26 -172, -32 -218, -30 -240 C -28 -254, -16 -258, 0 -258 C 16 -258, 28 -254, 30 -240 C 32 -218, 26 -172, 22 -126 Z"
            fill={fill}
          />
          <path
            d={`M -29 ${-240 + breathe * 0.4} C -38 -204, -38 -162, -32 -134 C -30 -126, -20 -128, -20 -136 C -24 -166, -22 -202, -16 -226 Z`}
            fill={fill}
          />
          <path
            d={`M 29 ${-240 + breathe * 0.4} C 38 -204, 38 -162, 32 -134 C 30 -126, 20 -128, 20 -136 C 24 -166, 22 -202, 16 -226 Z`}
            fill={fill}
          />
          <path d={`M -7 ${-256 + breathe * 0.4} L -6 -280 L 6 -280 L 7 -256 Z`} fill={fill} />
          <ellipse cx={0} cy={-302 + breathe * 0.5 + headBob * 0.4} rx={21} ry={25} fill={fill} />
        </g>
      );
    };

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
        {/* Ground / floor contact shadow */}
        <ellipse
          cx={0}
          cy={pose === "seated" ? 38 : 2}
          rx={44}
          ry={7}
          fill="rgba(26, 29, 36, 0.14)"
        />
        {/* Paper-cutout offset shadow */}
        <g transform="translate(8, 6)" opacity={0.14}>
          {renderFigureBody(PAPER_PALETTE.ink)}
        </g>
        {/* Main Ink Charcoal Silhouette */}
        {renderFigureBody(PAPER_PALETTE.ink)}
      </g>
    );
  }
);

EditorialHumanSilhouette.displayName = "EditorialHumanSilhouette";

/**
 * Editorial Praise Paper Card (Muted Cobalt Blue)
 */
export const PraisePaperCard: React.FC<{
  x: number;
  y: number;
  width?: number;
  height?: number;
  rotation?: number;
  label?: string;
  opacity?: number;
  scale?: number;
}> = React.memo(
  ({
    x,
    y,
    width = 112,
    height = 54,
    rotation = 0,
    label,
    opacity = 1,
    scale = 1,
  }) => {
    if (opacity <= 0.005) return null;

    return (
      <g
        transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}
        opacity={opacity}
      >
        {/* Crisp offset paper shadow */}
        <rect
          x={-width / 2 + 4}
          y={-height / 2 + 4}
          width={width}
          height={height}
          rx={6}
          fill="rgba(26, 29, 36, 0.14)"
        />
        {/* Main cobalt paper card */}
        <rect
          x={-width / 2}
          y={-height / 2}
          width={width}
          height={height}
          rx={6}
          fill={PAPER_PALETTE.praiseBlueTint}
          stroke={PAPER_PALETTE.praiseBlue}
          strokeWidth={2}
        />
        {/* Small star stamp or editorial text lines */}
        {label ? (
          <text
            x={0}
            y={5}
            textAnchor="middle"
            fill={PAPER_PALETTE.praiseBlue}
            fontFamily={PAPER_FONTS.serif}
            fontSize={18}
            fontStyle="italic"
            fontWeight={700}
          >
            {label}
          </text>
        ) : (
          <g>
            <line
              x1={-width * 0.28}
              y1={-6}
              x2={width * 0.28}
              y2={-6}
              stroke={PAPER_PALETTE.praiseBlueMid}
              strokeWidth={3}
              strokeLinecap="round"
            />
            <line
              x1={-width * 0.18}
              y1={7}
              x2={width * 0.18}
              y2={7}
              stroke={PAPER_PALETTE.praiseBlueLight}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </g>
        )}
      </g>
    );
  }
);

PraisePaperCard.displayName = "PraisePaperCard";

/**
 * Editorial Critique Stamp Card (Vermilion Red-Ink — Sharp Visual Contrast)
 */
export const CritiqueStampCard: React.FC<{
  x: number;
  y: number;
  width?: number;
  height?: number;
  rotation?: number;
  label?: string;
  opacity?: number;
  scale?: number;
  ripplePhase?: number; // 0..1 repeating pulse wave
}> = React.memo(
  ({
    x,
    y,
    width = 286,
    height = 96,
    rotation = -3,
    label = "“Kurang bagus.”",
    opacity = 1,
    scale = 1,
    ripplePhase = 0,
  }) => {
    if (opacity <= 0.005) return null;

    const r1Scale = 1 + ripplePhase * 0.55;
    const r1Opacity = (1 - ripplePhase) * 0.42;

    return (
      <g
        transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}
        opacity={opacity}
      >
        {/* Expanding ink ripple */}
        {ripplePhase > 0.001 && (
          <rect
            x={(-width / 2) * r1Scale}
            y={(-height / 2) * r1Scale}
            width={width * r1Scale}
            height={height * r1Scale}
            rx={10}
            fill="none"
            stroke={PAPER_PALETTE.critiqueRed}
            strokeWidth={2.5}
            opacity={r1Opacity}
          />
        )}

        {/* Hard ink drop shadow */}
        <rect
          x={-width / 2 + 7}
          y={-height / 2 + 7}
          width={width}
          height={height}
          rx={8}
          fill={PAPER_PALETTE.ink}
        />

        {/* Vermilion Critique Card */}
        <rect
          x={-width / 2}
          y={-height / 2}
          width={width}
          height={height}
          rx={8}
          fill={PAPER_PALETTE.critiqueRed}
          stroke={PAPER_PALETTE.ink}
          strokeWidth={2.5}
        />

        {/* Inner editorial border */}
        <rect
          x={-width / 2 + 7}
          y={-height / 2 + 7}
          width={width - 14}
          height={height - 14}
          rx={4}
          fill="none"
          stroke="rgba(247, 242, 232, 0.35)"
          strokeWidth={1.2}
        />

        <text
          x={0}
          y={8}
          textAnchor="middle"
          fill={PAPER_PALETTE.ivory}
          fontFamily={PAPER_FONTS.serif}
          fontSize={28}
          fontStyle="italic"
          fontWeight={700}
        >
          {label}
        </text>
      </g>
    );
  }
);

CritiqueStampCard.displayName = "CritiqueStampCard";

/**
 * Editorial Balance Scale (Left: 100 Light Blue Praises | Right: 1 Heavy Red Critique)
 */
export const EditorialBalanceScale: React.FC<{
  x: number;
  y: number;
  tiltDeg: number; // Positive tilts right side down (critique heavier)
  opacity?: number;
  scale?: number;
}> = React.memo(({ x, y, tiltDeg, opacity = 1, scale = 1 }) => {
  if (opacity <= 0.005) return null;

  const armLength = 225;
  const rad = (tiltDeg * Math.PI) / 180;
  const leftPanX = -Math.cos(rad) * armLength;
  const leftPanY = -Math.sin(rad) * armLength;
  const rightPanX = Math.cos(rad) * armLength;
  const rightPanY = Math.sin(rad) * armLength;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* Central standing column */}
      <path
        d="M -70 250 L 70 250 L 52 224 L -52 224 Z"
        fill={PAPER_PALETTE.ink}
      />
      <rect x={-7} y={-20} width={14} height={246} fill={PAPER_PALETTE.ink} />
      <circle cx={0} cy={-20} r={16} fill={PAPER_PALETTE.paperBase} stroke={PAPER_PALETTE.ink} strokeWidth={4} />
      <circle cx={0} cy={-20} r={5} fill={PAPER_PALETTE.ink} />

      {/* Rotating beam */}
      <g transform={`translate(0, -20) rotate(${tiltDeg})`}>
        <rect
          x={-armLength - 10}
          y={-5}
          width={(armLength + 10) * 2}
          height={10}
          rx={5}
          fill={PAPER_PALETTE.ink}
        />
        <circle cx={-armLength} cy={0} r={6} fill={PAPER_PALETTE.praiseBlue} />
        <circle cx={armLength} cy={0} r={6} fill={PAPER_PALETTE.critiqueRed} />
      </g>

      {/* Left Pan (100 Blue Praise Tokens — Stacked, Light) */}
      <g transform={`translate(${leftPanX}, ${leftPanY - 20})`}>
        <line x1={0} y1={0} x2={-48} y2={115} stroke={PAPER_PALETTE.ink} strokeWidth={2} />
        <line x1={0} y1={0} x2={48} y2={115} stroke={PAPER_PALETTE.ink} strokeWidth={2} />
        <path
          d="M -68 115 Q 0 144 68 115 Z"
          fill={PAPER_PALETTE.praiseBlueTint}
          stroke={PAPER_PALETTE.ink}
          strokeWidth={2.5}
        />
        {/* Stack of 6 thin light-blue cards representing 100 praises */}
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <rect
            key={idx}
            x={-44 + (idx % 2) * 3}
            y={99 - idx * 12}
            width={86}
            height={9}
            rx={3}
            fill={idx % 2 === 0 ? PAPER_PALETTE.praiseBlueMid : PAPER_PALETTE.praiseBlueLight}
            stroke={PAPER_PALETTE.ink}
            strokeWidth={1.5}
          />
        ))}
        <text
          x={0}
          y={166}
          textAnchor="middle"
          fill={PAPER_PALETTE.praiseBlue}
          fontFamily={PAPER_FONTS.mono}
          fontSize={22}
          fontWeight={800}
        >
          100x PUJIAN
        </text>
      </g>

      {/* Right Pan (1 Heavy Vermilion Critique Block) */}
      <g transform={`translate(${rightPanX}, ${rightPanY - 20})`}>
        <line x1={0} y1={0} x2={-48} y2={115} stroke={PAPER_PALETTE.ink} strokeWidth={2} />
        <line x1={0} y1={0} x2={48} y2={115} stroke={PAPER_PALETTE.ink} strokeWidth={2} />
        <path
          d="M -68 115 Q 0 144 68 115 Z"
          fill={PAPER_PALETTE.critiqueRedSoft}
          stroke={PAPER_PALETTE.ink}
          strokeWidth={2.5}
        />
        {/* Single dense heavy red block */}
        <rect
          x={-36}
          y={58}
          width={72}
          height={56}
          rx={6}
          fill={PAPER_PALETTE.critiqueRed}
          stroke={PAPER_PALETTE.ink}
          strokeWidth={2.5}
        />
        <text
          x={0}
          y={94}
          textAnchor="middle"
          fill={PAPER_PALETTE.ivory}
          fontFamily={PAPER_FONTS.mono}
          fontSize={24}
          fontWeight={800}
        >
          1x
        </text>
      </g>
    </g>
  );
});

EditorialBalanceScale.displayName = "EditorialBalanceScale";

/**
 * Clean Editorial Subtitle Bar (Strictly inside Universal Safe Zone)
 */
export interface EditorialSubtitlePart {
  text: string;
  accent?: "red" | "blue" | "gold";
}

export const EditorialSubtitle: React.FC<{
  parts: EditorialSubtitlePart[];
  opacity?: number;
  bottomOffset?: number;
}> = React.memo(({ parts, opacity = 1, bottomOffset = 445 }) => {
  if (opacity <= 0.005 || parts.length === 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: bottomOffset,
        left: 90,
        right: 160,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
        zIndex: 120,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(26, 29, 36, 0.92)",
          padding: "16px 26px",
          borderRadius: 12,
          border: "1.5px solid rgba(247, 242, 232, 0.14)",
          boxShadow: "0 10px 26px rgba(26, 29, 36, 0.22)",
          textAlign: "center",
          maxWidth: 820,
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: PAPER_FONTS.serif,
            fontSize: 33,
            lineHeight: 1.44,
            fontWeight: 500,
            color: PAPER_PALETTE.ivory,
            letterSpacing: "0.005em",
          }}
        >
          {parts.map((part, i) => {
            let color = PAPER_PALETTE.ivory;
            if (part.accent === "red") color = PAPER_PALETTE.coralHighlight;
            if (part.accent === "blue") color = "#9EC2E6";
            if (part.accent === "gold") color = PAPER_PALETTE.amberHighlight;

            return (
              <span
                key={i}
                style={{
                  color,
                  fontStyle: part.accent ? "italic" : "normal",
                  fontWeight: part.accent ? 700 : 500,
                }}
              >
                {part.text}
              </span>
            );
          })}
        </p>
      </div>
    </div>
  );
});

EditorialSubtitle.displayName = "EditorialSubtitle";

/**
 * Helper to compute smooth opacity for sequential subtitle cues
 */
export function getCueOpacity(frame: number, start: number, end: number): number {
  const fadeIn = Math.min(8, Math.max(1, (end - start) * 0.15));
  const fadeOut = Math.min(8, Math.max(1, (end - start) * 0.15));
  return interpolate(
    frame,
    [start, start + fadeIn, end - fadeOut, end],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
}
