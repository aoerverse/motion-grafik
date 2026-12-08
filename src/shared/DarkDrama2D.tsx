import React from "react";

/**
 * =============================================================================
 * DARK DRAMA 2D TEMPLATE (ANIMARASA-INSPIRED STYLE)
 * =============================================================================
 * Key Visual Elements:
 * - Top Pill Badge: Golden outline capsule with uppercase tracking (Y ~360)
 * - Upper Headline: Editorial Serif typography with golden keyword highlights (Y ~430)
 * - Puppet 2D Characters: White circular heads, colored clothing (periwinkle blue / lilac),
 *   clean dark outlines, expressive joint poses (laptop desk, sofa, bed WA chat, door exit).
 * - Atmospheric Spotlight & Mood: Conical top-down spotlight, moody dark vignette.
 * - Minimal Storytelling Props: Desk + laptop, sofa + coffee table, bed + floating WA UI.
 */

export const DRAMA_PALETTE = {
  bgDark: "#090C12",
  bgVignette: "rgba(5, 7, 10, 0.85)",
  spotlightBeam: "rgba(240, 245, 255, 0.08)",
  spotlightCenter: "rgba(255, 255, 255, 0.16)",
  gold: "#F3BA47",
  goldLight: "#FCE2A6",
  goldDark: "#C99126",
  white: "#FFFFFF",
  whiteMuted: "#D3D7DF",
  outline: "#15181E",
  // Character skin / limbs (Warm Soft Ivory — distinct from stark pure-white competitors)
  characterSkin: "#EDE3D2",
  characterShoes: "#CFC5B4",
  // Male character (Muted Sage-Teal + Warm Charcoal)
  maleTorso: "#4F7E80",
  malePants: "#242933",
  // Female character (Warm Dusty Clay-Rose)
  femaleDress: "#C98D82",
  femaleHair: "#1C1F26",
  // Props
  deskWood: "#423226",
  deskTop: "#544031",
  sofaBase: "#3E2B37",
  sofaCushion: "#4D3645",
  laptopCase: "#CBD5E1",
  laptopScreen: "#E2F1FF",
  waGreen: "#128C7E",
  waBubble: "#DCF8C6",
  doorWood: "#3A2B20",
};

export const DRAMA_FONTS = {
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  serif: '"Georgia", "Iowan Old Style", "Times New Roman", serif',
};

/**
 * Top Pill Badge + Headline Subtitle
 * Positioned in the upper 30% of the screen (safe from bottom UI buttons on TikTok/Reels)
 */
export const DramaticTopHeader: React.FC<{
  pill?: string;
  parts: { text: string; highlight?: boolean }[];
  opacity?: number;
  yOffset?: number;
  pillColor?: string;
  textColor?: string;
  highlightColor?: string;
}> = React.memo(
  ({
    pill,
    parts,
    opacity = 1,
    yOffset = 0,
    pillColor = DRAMA_PALETTE.gold,
    textColor = DRAMA_PALETTE.white,
    highlightColor = DRAMA_PALETTE.gold,
  }) => {
    if (opacity <= 0.001) return null;

    return (
      <div
        style={{
          position: "absolute",
          top: 340 + yOffset,
          left: 80,
          right: 80,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          zIndex: 100,
          opacity,
          pointerEvents: "none",
        }}
      >
        {/* Pill Category Badge */}
        {pill && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 24px",
              borderRadius: 9999,
              border: `2px solid ${pillColor}`,
              backgroundColor: "rgba(12, 17, 25, 0.78)",
              backdropFilter: "blur(6px)",
              fontFamily: DRAMA_FONTS.sans,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.2em",
              color: pillColor,
              textTransform: "uppercase",
              marginBottom: 24,
              boxShadow: "0 4px 18px rgba(0,0,0,0.4)",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                backgroundColor: pillColor,
              }}
            />
            <span>{pill}</span>
          </div>
        )}

        {/* Main Headline Editorial Serif */}
        <h2
          style={{
            margin: 0,
            fontFamily: DRAMA_FONTS.serif,
            fontSize: 47,
            lineHeight: 1.42,
            letterSpacing: "-0.01em",
            color: textColor,
            fontWeight: 600,
            textAlign: "center",
            maxWidth: 920,
            textShadow: "0 4px 18px rgba(0, 0, 0, 0.85)",
          }}
        >
          {parts.map((p, idx) => (
            <span
              key={idx}
              style={
                p.highlight
                  ? {
                      color: highlightColor,
                      fontWeight: 700,
                      fontStyle: "italic",
                    }
                  : undefined
              }
            >
              {p.text}
            </span>
          ))}
        </h2>
      </div>
    );
  }
);

/**
 * Conical Dramatic Spotlight from Top
 */
export const DramaticSpotlight: React.FC<{
  centerX?: number;
  width?: number;
  opacity?: number;
}> = React.memo(({ centerX = 540, width = 420, opacity = 1 }) => {
  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        opacity,
        pointerEvents: "none",
      }}
    >
      <defs>
        <linearGradient id="spotlightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255, 255, 255, 0.18)" />
          <stop offset="40%" stopColor="rgba(235, 242, 255, 0.08)" />
          <stop offset="90%" stopColor="rgba(220, 235, 255, 0.02)" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>

      {/* Triangular Light Cone */}
      <polygon
        points={`${centerX - 80},0 ${centerX + 80},0 ${centerX + width / 2},1600 ${centerX - width / 2},1600`}
        fill="url(#spotlightGrad)"
      />
    </svg>
  );
});

/**
 * Desk + Laptop Scene (Act 1: Bekerja di malam hari)
 */
export const DramaticDeskScene: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  glowAmount?: number;
}> = React.memo(({ x = 540, y = 1180, scale = 1, glowAmount = 1 }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Desk Shadow */}
      <ellipse cx="0" cy="220" rx="360" ry="30" fill="rgba(0, 0, 0, 0.5)" />

      {/* Wooden Desk */}
      <rect
        x="-340"
        y="40"
        width="680"
        height="180"
        rx="6"
        fill={DRAMA_PALETTE.deskWood}
        stroke={DRAMA_PALETTE.outline}
        strokeWidth="3.5"
      />
      {/* Desk Bevel Edge */}
      <rect
        x="-345"
        y="25"
        width="690"
        height="22"
        rx="5"
        fill={DRAMA_PALETTE.deskTop}
        stroke={DRAMA_PALETTE.outline}
        strokeWidth="3.5"
      />

      {/* Laptop Glow onto User */}
      <ellipse
        cx="0"
        cy="-50"
        rx={160 * glowAmount}
        ry={90 * glowAmount}
        fill="rgba(200, 230, 255, 0.18)"
        filter="blur(16px)"
      />

      {/* Laptop Screen & Keyboard */}
      <g transform="translate(0, 10)">
        {/* Screen */}
        <rect
          x="-90"
          y="-110"
          width="180"
          height="125"
          rx="10"
          fill={DRAMA_PALETTE.laptopScreen}
          stroke={DRAMA_PALETTE.outline}
          strokeWidth="3.5"
        />
        {/* Apple/Logo Dot */}
        <circle cx="0" cy="-45" r="9" fill="rgba(255, 255, 255, 0.85)" />

        {/* Laptop Stand / Base */}
        <path
          d="M -110 15 L 110 15 L 90 22 L -90 22 Z"
          fill={DRAMA_PALETTE.laptopCase}
          stroke={DRAMA_PALETTE.outline}
          strokeWidth="3.5"
        />
      </g>
    </g>
  );
});

/**
 * Living Room Sofa Scene (Act 2: Duduk bersama pasangan tapi hening)
 */
export const DramaticSofaScene: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  calendarDay?: number;
  showCalendar?: boolean;
}> = React.memo(({ x = 540, y = 1220, scale = 1, calendarDay = 15, showCalendar = true }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Sofa Shadow */}
      <ellipse cx="0" cy="180" rx="380" ry="32" fill="rgba(0,0,0,0.45)" />

      {/* Sofa Backrest */}
      <rect
        x="-330"
        y="-80"
        width="660"
        height="210"
        rx="28"
        fill={DRAMA_PALETTE.sofaBase}
        stroke={DRAMA_PALETTE.outline}
        strokeWidth="3.5"
      />
      {/* Sofa Armrests */}
      <rect
        x="-360"
        y="-30"
        width="70"
        height="180"
        rx="24"
        fill={DRAMA_PALETTE.sofaCushion}
        stroke={DRAMA_PALETTE.outline}
        strokeWidth="3.5"
      />
      <rect
        x="290"
        y="-30"
        width="70"
        height="180"
        rx="24"
        fill={DRAMA_PALETTE.sofaCushion}
        stroke={DRAMA_PALETTE.outline}
        strokeWidth="3.5"
      />
      {/* Seat Cushions */}
      <rect
        x="-290"
        y="60"
        width="285"
        height="90"
        rx="16"
        fill={DRAMA_PALETTE.sofaCushion}
        stroke={DRAMA_PALETTE.outline}
        strokeWidth="3"
      />
      <rect
        x="5"
        y="60"
        width="285"
        height="90"
        rx="16"
        fill={DRAMA_PALETTE.sofaCushion}
        stroke={DRAMA_PALETTE.outline}
        strokeWidth="3"
      />

      {/* Coffee Table in Front */}
      <g transform="translate(0, 140)">
        <ellipse cx="0" cy="10" rx="220" ry="24" fill={DRAMA_PALETTE.deskTop} stroke={DRAMA_PALETTE.outline} strokeWidth="3" />
        {/* Coffee Mug */}
        <rect x="15" y="-14" width="22" height="24" rx="4" fill={DRAMA_PALETTE.white} stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />
        <path d="M 37 -8 Q 44 -2 37 4" fill="none" stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />
      </g>

      {/* Wall Calendar (KAM 15) */}
      {showCalendar && (
        <g transform="translate(380, -220)">
        <rect x="0" y="0" width="105" height="120" rx="10" fill={DRAMA_PALETTE.white} stroke={DRAMA_PALETTE.outline} strokeWidth="3.5" />
        <rect x="0" y="0" width="105" height="38" rx="8" fill="#B33927" />
        <text
          x="52"
          y="26"
          textAnchor="middle"
          fill={DRAMA_PALETTE.white}
          fontFamily={DRAMA_FONTS.sans}
          fontWeight="800"
          fontSize="18"
          letterSpacing="0.1em"
        >
          KAM
        </text>
        <text
          x="52"
          y="95"
          textAnchor="middle"
          fill={DRAMA_PALETTE.outline}
          fontFamily={DRAMA_FONTS.sans}
          fontWeight="800"
          fontSize="50"
        >
          {calendarDay}
        </text>
      </g>
      )}
    </g>
  );
});

/**
 * Bed + Smartphone & Floating WhatsApp Chat Window (Act 3)
 */
export const DramaticBedScene: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  inputText?: string;
}> = React.memo(({ x = 540, y = 1280, scale = 1, inputText = "Aku mau ngomong..." }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Bed Base & Mattress */}
      <rect x="-480" y="40" width="460" height="140" rx="14" fill="#202A36" stroke={DRAMA_PALETTE.outline} strokeWidth="3.5" />
      <rect x="-490" y="25" width="480" height="40" rx="10" fill="#3A485A" stroke={DRAMA_PALETTE.outline} strokeWidth="3.5" />
      {/* Pillow */}
      <rect x="-450" y="-30" width="130" height="60" rx="18" fill={DRAMA_PALETTE.whiteMuted} stroke={DRAMA_PALETTE.outline} strokeWidth="3" />

      {/* Floating Smartphone WhatsApp Window on Right */}
      <g transform="translate(60, -280)">
        {/* Phone Shadow */}
        <rect x="-10" y="-10" width="340" height="520" rx="34" fill="rgba(0,0,0,0.55)" filter="blur(14px)" />
        {/* Phone Body */}
        <rect x="0" y="0" width="320" height="500" rx="28" fill="#ECE5DD" stroke={DRAMA_PALETTE.outline} strokeWidth="4" />

        {/* WhatsApp Header Bar */}
        <rect x="0" y="0" width="320" height="75" rx="26" fill={DRAMA_PALETTE.waGreen} />
        <rect x="0" y="45" width="320" height="30" fill={DRAMA_PALETTE.waGreen} />

        {/* Contact Avatar & Name */}
        <circle cx="45" cy="38" r="20" fill={DRAMA_PALETTE.white} />
        <text
          x="78"
          y="45"
          fill={DRAMA_PALETTE.white}
          fontFamily={DRAMA_FONTS.sans}
          fontWeight="700"
          fontSize="22"
        >
          Dia
        </text>

        {/* Chat Input Bar at Bottom */}
        <g transform="translate(18, 420)">
          <rect x="0" y="0" width="225" height="50" rx="25" fill={DRAMA_PALETTE.white} stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
          <text
            x="20"
            y="32"
            fill={DRAMA_PALETTE.outline}
            fontFamily={DRAMA_FONTS.sans}
            fontWeight="500"
            fontSize="18"
          >
            {inputText}
            <tspan fill="#3498DB">|</tspan>
          </text>
          {/* Send Button */}
          <circle cx="258" cy="25" r="22" fill={DRAMA_PALETTE.waGreen} />
          {/* Send Arrow Icon */}
          <polygon points="252,16 268,25 252,34" fill={DRAMA_PALETTE.white} />
        </g>
      </g>
    </g>
  );
});

/**
 * Puppet Character Rig (Male & Female)
 * Features:
 * - Clean white circle head
 * - Colored rounded torso
 * - High-contrast stroke outlines
 * - Modular posing
 */
export interface PuppetCustomPalette {
  skin?: string;
  top?: string;
  pants?: string;
  shoes?: string;
  hair?: string;
  longSleeves?: boolean;
}

export const PuppetFigure: React.FC<{
  type?: "male" | "female";
  pose?: "desk" | "sofa" | "bed" | "standing" | "door" | "presenting" | "bench";
  x?: number;
  y?: number;
  scale?: number;
  glow?: boolean;
  opacity?: number;
  customPalette?: PuppetCustomPalette;
}> = React.memo(({ type = "male", pose = "standing", x = 540, y = 1100, scale = 1, glow = false, opacity = 1, customPalette }) => {
  if (opacity <= 0.001) return null;

  const skin = customPalette?.skin ?? DRAMA_PALETTE.characterSkin;
  const top = customPalette?.top ?? DRAMA_PALETTE.maleTorso;
  const pants = customPalette?.pants ?? DRAMA_PALETTE.malePants;
  const shoes = customPalette?.shoes ?? DRAMA_PALETTE.characterShoes;
  const hair = customPalette?.hair;
  const armColor = customPalette?.longSleeves ? top : skin;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* Optional Aura / Emotional Glow behind character */}
      {glow && (
        <ellipse
          cx="0"
          cy="-160"
          rx="120"
          ry="190"
          fill="rgba(240, 245, 255, 0.16)"
          filter="blur(28px)"
        />
      )}

      {/* ----------------------------------------------------------------- */}
      {/* MALE FIGURE                                                       */}
      {/* ----------------------------------------------------------------- */}
      {type === "male" && (
        <>
          {/* 1. Standing Pose (Default) */}
          {pose === "standing" && (
            <g>
              {/* Ground Shadow */}
              <ellipse cx="0" cy="5" rx="55" ry="12" fill="rgba(0,0,0,0.4)" />

              {/* Legs */}
              <rect x="-24" y="-160" width="18" height="165" rx="8" fill={pants} stroke={DRAMA_PALETTE.outline} strokeWidth="3.5" />
              <rect x="6" y="-160" width="18" height="165" rx="8" fill={pants} stroke={DRAMA_PALETTE.outline} strokeWidth="3.5" />
              {/* Shoes */}
              <ellipse cx="-15" cy="5" rx="13" ry="6.5" fill={shoes} stroke={DRAMA_PALETTE.outline} strokeWidth="3" />
              <ellipse cx="15" cy="5" rx="13" ry="6.5" fill={shoes} stroke={DRAMA_PALETTE.outline} strokeWidth="3" />

              {/* Torso */}
              <path
                d="M -38 -275 L 38 -275 L 26 -155 L -26 -155 Z"
                fill={top}
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="4"
              />
              {customPalette?.longSleeves && (
                <path d="M -14 -275 Q 0 -260 14 -275" fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth="3.5" />
              )}

              {/* Arms */}
              <path
                d="M -36 -265 L -62 -200 L -30 -160"
                fill="none"
                stroke={armColor}
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M -36 -265 L -62 -200 L -30 -160"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 36 -265 L 62 -200 L 30 -160"
                fill="none"
                stroke={armColor}
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 36 -265 L 62 -200 L 30 -160"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {customPalette?.longSleeves && (
                <>
                  <circle cx="-30" cy="-160" r="7" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />
                  <circle cx="30" cy="-160" r="7" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />
                </>
              )}

              {/* Head + Optional Hair Cap */}
              <circle cx="0" cy="-325" r="38" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="4" />
              {hair && (
                <path
                  d="M -36 -335 C -32 -368, 32 -368, 36 -335 C 20 -346, -10 -344, -36 -335 Z"
                  fill={hair}
                  stroke={DRAMA_PALETTE.outline}
                  strokeWidth="3"
                />
              )}
            </g>
          )}

          {/* 1B. Presenting / Gallery Pose (Standing beside artwork easel) */}
          {pose === "presenting" && (
            <g>
              <ellipse cx="0" cy="5" rx="58" ry="12" fill="rgba(0,0,0,0.45)" />
              <rect x="-24" y="-160" width="18" height="165" rx="8" fill={pants} stroke={DRAMA_PALETTE.outline} strokeWidth="3.5" />
              <rect x="6" y="-160" width="18" height="165" rx="8" fill={pants} stroke={DRAMA_PALETTE.outline} strokeWidth="3.5" />
              <ellipse cx="-15" cy="5" rx="13" ry="6.5" fill={shoes} stroke={DRAMA_PALETTE.outline} strokeWidth="3" />
              <ellipse cx="15" cy="5" rx="13" ry="6.5" fill={shoes} stroke={DRAMA_PALETTE.outline} strokeWidth="3" />

              <path
                d="M -38 -275 L 38 -275 L 26 -155 L -26 -155 Z"
                fill={top}
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="4"
              />
              {customPalette?.longSleeves && (
                <path d="M -14 -275 Q 0 -260 14 -275" fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth="3.5" />
              )}

              {/* Left arm gesturing calmly toward easel */}
              <path
                d="M -36 -265 L -76 -230 L -102 -245"
                fill="none"
                stroke={armColor}
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M -36 -265 L -76 -230 L -102 -245"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Right arm relaxed at side */}
              <path
                d="M 36 -265 L 54 -198 L 42 -152"
                fill="none"
                stroke={armColor}
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 36 -265 L 54 -198 L 42 -152"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {customPalette?.longSleeves && (
                <>
                  <circle cx="-102" cy="-245" r="7" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />
                  <circle cx="42" cy="-152" r="7" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />
                </>
              )}

              <circle cx="0" cy="-325" r="38" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="4" />
              {hair && (
                <path
                  d="M -36 -335 C -32 -368, 32 -368, 36 -335 C 20 -346, -10 -344, -36 -335 Z"
                  fill={hair}
                  stroke={DRAMA_PALETTE.outline}
                  strokeWidth="3"
                />
              )}
            </g>
          )}

          {/* 1C. Night Bench Sitting Pose (Holding small glowing phone at streetlamp bench) */}
          {pose === "bench" && (
            <g>
              {/* Bent legs resting on ground */}
              <path
                d="M -18 -25 L -34 38 L -28 96"
                fill="none"
                stroke={pants}
                strokeWidth="17"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M -18 -25 L -34 38 L -28 96"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 14 -25 L 28 38 L 22 96"
                fill="none"
                stroke={pants}
                strokeWidth="17"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 14 -25 L 28 38 L 22 96"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <ellipse cx="-26" cy="99" rx="12" ry="6" fill={shoes} stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />
              <ellipse cx="24" cy="99" rx="12" ry="6" fill={shoes} stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />

              {/* Slightly hunched torso */}
              <path
                d="M -36 -142 L 36 -142 L 26 -22 L -26 -22 Z"
                fill={top}
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="4"
              />
              {/* Arms holding dim phone */}
              <path
                d="M -34 -132 L -52 -72 L -12 -54"
                fill="none"
                stroke={armColor}
                strokeWidth="14"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M -34 -132 L -52 -72 L -12 -54"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 34 -132 L 52 -72 L 12 -54"
                fill="none"
                stroke={armColor}
                strokeWidth="14"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 34 -132 L 52 -72 L 12 -54"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {customPalette?.longSleeves && (
                <>
                  <circle cx="-12" cy="-54" r="6" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="2" />
                  <circle cx="12" cy="-54" r="6" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="2" />
                </>
              )}
              <rect x="-13" y="-72" width="26" height="40" rx="5" fill="#7BC6D4" stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />

              {/* Head tilted slightly downward */}
              <circle cx="0" cy="-190" r="38" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="4" />
              {hair && (
                <path
                  d="M -35 -198 C -30 -232, 32 -232, 35 -198 C 18 -209, -12 -207, -35 -198 Z"
                  fill={hair}
                  stroke={DRAMA_PALETTE.outline}
                  strokeWidth="3"
                />
              )}
            </g>
          )}

          {/* 2. Desk Sitting Pose (Working at Laptop) */}
          {pose === "desk" && (
            <g>
              {/* Torso behind laptop */}
              <path
                d="M -45 -115 L 45 -115 L 34 20 L -34 20 Z"
                fill={DRAMA_PALETTE.maleTorso}
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="4"
              />
              {/* Arms reaching to keyboard */}
              <path
                d="M -40 -105 L -75 -40 L -25 15"
                fill="none"
                stroke={DRAMA_PALETTE.characterSkin}
                strokeWidth="14"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M -40 -105 L -75 -40 L -25 15"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 40 -105 L 75 -40 L 25 15"
                fill="none"
                stroke={DRAMA_PALETTE.characterSkin}
                strokeWidth="14"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 40 -105 L 75 -40 L 25 15"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Head with subtle lean */}
              <circle cx="0" cy="-165" r="40" fill={DRAMA_PALETTE.characterSkin} stroke={DRAMA_PALETTE.outline} strokeWidth="4" />
            </g>
          )}

          {/* 3. Sofa Sitting Pose */}
          {pose === "sofa" && (
            <g>
              {/* Legs bent in front */}
              <rect x="-24" y="-30" width="16" height="90" rx="8" fill={pants} stroke={DRAMA_PALETTE.outline} strokeWidth="3.5" />
              <rect x="8" y="-30" width="16" height="90" rx="8" fill={pants} stroke={DRAMA_PALETTE.outline} strokeWidth="3.5" />

              {/* Torso */}
              <path
                d="M -38 -150 L 38 -150 L 26 -30 L -26 -30 Z"
                fill={top}
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="4"
              />
              {/* Arms on lap */}
              <path
                d="M -36 -140 L -55 -80 L -10 -30"
                fill="none"
                stroke={armColor}
                strokeWidth="13"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M -36 -140 L -55 -80 L -10 -30"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 36 -140 L 55 -80 L 10 -30"
                fill="none"
                stroke={armColor}
                strokeWidth="13"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 36 -140 L 55 -80 L 10 -30"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {customPalette?.longSleeves && (
                <>
                  <circle cx="-10" cy="-30" r="6" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="2" />
                  <circle cx="10" cy="-30" r="6" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="2" />
                </>
              )}

              {/* Head + Optional Hair Cap */}
              <circle cx="0" cy="-200" r="38" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="4" />
              {hair && (
                <path
                  d="M -36 -210 C -32 -243, 32 -243, 36 -210 C 20 -221, -10 -219, -36 -210 Z"
                  fill={hair}
                  stroke={DRAMA_PALETTE.outline}
                  strokeWidth="3"
                />
              )}
            </g>
          )}

          {/* 4. Bed Sitting Pose with Smartphone in Hand */}
          {pose === "bed" && (
            <g>
              {/* Legs hanging off bed edge */}
              <path
                d="M -22 -20 L -35 40 L -25 90"
                fill="none"
                stroke={DRAMA_PALETTE.malePants}
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M -22 -20 L -35 40 L -25 90"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 12 -20 L 25 40 L 15 90"
                fill="none"
                stroke={DRAMA_PALETTE.malePants}
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 12 -20 L 25 40 L 15 90"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Torso */}
              <path
                d="M -38 -140 L 38 -140 L 26 -20 L -26 -20 Z"
                fill={DRAMA_PALETTE.maleTorso}
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="4"
              />

              {/* Arms holding smartphone in lap */}
              <path
                d="M -34 -130 L -55 -70 L -12 -55"
                fill="none"
                stroke={DRAMA_PALETTE.characterSkin}
                strokeWidth="13"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M -34 -130 L -55 -70 L -12 -55"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 34 -130 L 55 -70 L 12 -55"
                fill="none"
                stroke={DRAMA_PALETTE.characterSkin}
                strokeWidth="13"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 34 -130 L 55 -70 L 12 -55"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Small Glowing Phone in Hands */}
              <rect x="-14" y="-72" width="28" height="42" rx="5" fill="#3B82F6" stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />

              {/* Head leaning slightly forward */}
              <circle cx="0" cy="-190" r="38" fill={DRAMA_PALETTE.characterSkin} stroke={DRAMA_PALETTE.outline} strokeWidth="4" />
            </g>
          )}

          {/* 5. Doorway Exit Pose (Standing at door) */}
          {pose === "door" && (
            <g>
              {/* Legs */}
              <rect x="-24" y="-160" width="18" height="165" rx="8" fill={pants} stroke={DRAMA_PALETTE.outline} strokeWidth="3.5" />
              <rect x="6" y="-160" width="18" height="165" rx="8" fill={pants} stroke={DRAMA_PALETTE.outline} strokeWidth="3.5" />
              {/* Torso seen from back */}
              <path
                d="M -38 -275 L 38 -275 L 26 -155 L -26 -155 Z"
                fill={top}
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="4"
              />
              {/* Arms at sides */}
              <path
                d="M -36 -265 L -52 -180 L -46 -130"
                fill="none"
                stroke={armColor}
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M -36 -265 L -52 -180 L -46 -130"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M 36 -265 L 52 -180 L 46 -130"
                fill="none"
                stroke={armColor}
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M 36 -265 L 52 -180 L 46 -130"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {customPalette?.longSleeves && (
                <>
                  <circle cx="-46" cy="-130" r="6.5" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />
                  <circle cx="46" cy="-130" r="6.5" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />
                </>
              )}
              {/* Head (seen from back, full hair back if hair specified) */}
              <circle cx="0" cy="-325" r="38" fill={hair ?? skin} stroke={DRAMA_PALETTE.outline} strokeWidth="4" />
            </g>
          )}
        </>
      )}

      {/* ----------------------------------------------------------------- */}
      {/* FEMALE FIGURE (Dusty clay-rose dress, ponytail)                   */}
      {/* ----------------------------------------------------------------- */}
      {type === "female" && (
        <g>
          {/* Sitting on sofa looking at phone */}
          {pose === "sofa" && (
            <g>
              {/* Legs */}
              <rect x="-18" y="-30" width="14" height="85" rx="7" fill={pants} stroke={DRAMA_PALETTE.outline} strokeWidth="3" />
              <rect x="4" y="-30" width="14" height="85" rx="7" fill={pants} stroke={DRAMA_PALETTE.outline} strokeWidth="3" />

              {/* Dusty Clay-Rose Dress A-line */}
              <path
                d="M -28 -140 L 28 -140 L 40 -20 L -40 -20 Z"
                fill={customPalette?.top ?? DRAMA_PALETTE.femaleDress}
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="4"
              />

              {/* Arms holding phone with screen glow */}
              <path
                d="M -26 -130 L -42 -70 L -8 -45"
                fill="none"
                stroke={customPalette?.longSleeves ? (customPalette?.top ?? DRAMA_PALETTE.femaleDress) : skin}
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M -26 -130 L -42 -70 L -8 -45"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 26 -130 L 42 -70 L 8 -45"
                fill="none"
                stroke={customPalette?.longSleeves ? (customPalette?.top ?? DRAMA_PALETTE.femaleDress) : skin}
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 26 -130 L 42 -70 L 8 -45"
                fill="none"
                stroke={DRAMA_PALETTE.outline}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Glowing Phone in Hand */}
              <rect x="-10" y="-60" width="20" height="34" rx="4" fill="#7BC6D4" stroke={DRAMA_PALETTE.outline} strokeWidth="2.5" />

              {/* Head with Ponytail Hair on Right */}
              <g transform="translate(0, -185)">
                <circle cx="0" cy="0" r="35" fill={skin} stroke={DRAMA_PALETTE.outline} strokeWidth="4" />
                {hair && (
                  <path
                    d="M -33 -8 C -28 -38, 30 -38, 33 -8 C 16 -18, -10 -16, -33 -8 Z"
                    fill={hair}
                    stroke={DRAMA_PALETTE.outline}
                    strokeWidth="2.5"
                  />
                )}
                {/* Ponytail */}
                <path
                  d="M 28 -10 Q 55 0 45 35 Q 32 30 25 15"
                  fill={hair ?? skin}
                  stroke={DRAMA_PALETTE.outline}
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
              </g>
            </g>
          )}
        </g>
      )}
    </g>
  );
});

/**
 * Open Doorway Frame Scene (Act 5: Pamit & Menutup Pintu Hening)
 */
export const DramaticDoorScene: React.FC<{
  x?: number;
  y?: number;
  doorOpenAngle?: number; // 0 (closed) to 1 (wide open)
}> = React.memo(({ x = 180, y = 1100, doorOpenAngle = 0.6 }) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Outer Door Frame */}
      <rect
        x="-90"
        y="-360"
        width="180"
        height="360"
        fill="#120E0A"
        stroke={DRAMA_PALETTE.doorWood}
        strokeWidth="12"
      />

      {/* Light coming from outside door gap */}
      <polygon
        points={`-80,-350 ${-80 + doorOpenAngle * 120},-350 ${-80 + doorOpenAngle * 140},0 -80,0`}
        fill="rgba(240, 245, 255, 0.2)"
        filter="blur(8px)"
      />

      {/* Door Leaf (Pintu Kayu yang Terbuka) */}
      <polygon
        points={`-80,-350 ${-80 + doorOpenAngle * 110},-345 ${-80 + doorOpenAngle * 110},-5 -80,0`}
        fill={DRAMA_PALETTE.doorWood}
        stroke={DRAMA_PALETTE.outline}
        strokeWidth="3.5"
      />
      {/* Door Handle */}
      <circle cx={-80 + doorOpenAngle * 95} cy="-175" r="5" fill={DRAMA_PALETTE.gold} />
    </g>
  );
});

/**
 * Speech / Dialogue Bubble
 */
export const DramaticSpeechBubble: React.FC<{
  text: string;
  x: number;
  y: number;
  opacity?: number;
}> = React.memo(({ text, x, y, opacity = 1 }) => {
  if (opacity <= 0.001) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: "translate(-50%, -100%)",
        background: "rgba(245, 247, 250, 0.92)",
        color: DRAMA_PALETTE.outline,
        padding: "16px 32px",
        borderRadius: "28px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        fontFamily: DRAMA_FONTS.sans,
        fontSize: 32,
        fontWeight: 600,
        opacity,
        pointerEvents: "none",
        border: `3px solid ${DRAMA_PALETTE.outline}`,
      }}
    >
      {text}
      {/* Tail */}
      <div
        style={{
          position: "absolute",
          bottom: -14,
          left: "50%",
          transform: "translateX(-50%)",
          width: 0,
          height: 0,
          borderLeft: "14px solid transparent",
          borderRight: "14px solid transparent",
          borderTop: `14px solid ${DRAMA_PALETTE.outline}`,
        }}
      />
    </div>
  );
});

/**
 * Circular Glowing Icon Badge (matches floating dark-glow badges in Animarasa style)
 */
export const DramaticGlowBadge: React.FC<{
  x: number;
  y: number;
  variant: "critique_x" | "alert" | "praise_star" | "fruit" | "bush_threat";
  color?: "red" | "blue" | "gold";
  scale?: number;
  opacity?: number;
  pulse?: number;
}> = React.memo(
  ({
    x,
    y,
    variant,
    color = "red",
    scale = 1,
    opacity = 1,
    pulse = 1,
  }) => {
    if (opacity <= 0.005) return null;

    const strokeColor =
      color === "red"
        ? "#EF4444"
        : color === "gold"
          ? DRAMA_PALETTE.gold
          : "#60A5FA";
    const glowFill =
      color === "red"
        ? "rgba(239, 68, 68, 0.16)"
        : color === "gold"
          ? "rgba(243, 186, 71, 0.16)"
          : "rgba(96, 165, 250, 0.16)";

    return (
      <g
        transform={`translate(${x}, ${y}) scale(${scale})`}
        opacity={opacity}
      >
        {/* Outer soft ambient glow */}
        <circle cx={0} cy={0} r={54 * pulse} fill={glowFill} />
        {/* Badge circle */}
        <circle
          cx={0}
          cy={0}
          r={42}
          fill="rgba(15, 20, 28, 0.9)"
          stroke={strokeColor}
          strokeWidth={3.5}
        />

        {variant === "critique_x" && (
          <g stroke={strokeColor} strokeWidth={5} strokeLinecap="round">
            <line x1={-14} y1={-14} x2={14} y2={14} />
            <line x1={14} y1={-14} x2={-14} y2={14} />
          </g>
        )}

        {variant === "alert" && (
          <g>
            <line
              x1={0}
              y1={-16}
              x2={0}
              y2={4}
              stroke={strokeColor}
              strokeWidth={5.5}
              strokeLinecap="round"
            />
            <circle cx={0} cy={15} r={3.5} fill={strokeColor} />
          </g>
        )}

        {variant === "praise_star" && (
          <path
            d="M 0 -18 L 5 -6 L 18 -6 L 8 3 L 12 16 L 0 8 L -12 16 L -8 3 L -18 -6 L -5 -6 Z"
            fill={strokeColor}
          />
        )}

        {variant === "fruit" && (
          <g>
            <circle cx={0} cy={4} r={14} fill={strokeColor} />
            <path
              d="M 0 -10 Q 10 -22 18 -16 Q 10 -6 0 -10 Z"
              fill="#93C5FD"
            />
          </g>
        )}

        {variant === "bush_threat" && (
          <g>
            <path
              d="M -22 12 Q -25 -4 -12 -9 Q -6 -22 6 -16 Q 19 -19 21 -5 Q 27 2 20 12 Z"
              fill="#1E293B"
              stroke={strokeColor}
              strokeWidth={2}
            />
            <circle cx={-5} cy={0} r={3.2} fill={strokeColor} />
            <circle cx={7} cy={0} r={3.2} fill={strokeColor} />
          </g>
        )}
      </g>
    );
  }
);

DramaticGlowBadge.displayName = "DramaticGlowBadge";

/**
 * Jagged Red Critique Bubble (matches Animarasa red zig-zag scribble burst)
 */
export const DramaticCritiqueBurst: React.FC<{
  x: number;
  y: number;
  text?: string;
  scale?: number;
  opacity?: number;
  ripplePhase?: number;
}> = React.memo(
  ({
    x,
    y,
    text = "“Kurang bagus.”",
    scale = 1,
    opacity = 1,
    ripplePhase = 0,
  }) => {
    if (opacity <= 0.005) return null;

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
        {ripplePhase > 0.001 && (
          <rect
            x={-135 * (1 + ripplePhase * 0.45)}
            y={-42 * (1 + ripplePhase * 0.45)}
            width={270 * (1 + ripplePhase * 0.45)}
            height={84 * (1 + ripplePhase * 0.45)}
            rx={28}
            fill="none"
            stroke="#EF4444"
            strokeWidth={3}
            opacity={(1 - ripplePhase) * 0.5}
          />
        )}
        {/* Jagged red glow halo */}
        <rect
          x={-136}
          y={-42}
          width={272}
          height={84}
          rx={24}
          fill="#2B0E12"
          stroke="#EF4444"
          strokeWidth={3.5}
        />
        {/* Small zig-zag scribble accent on top */}
        <path
          d="M -38 -24 L -26 -30 L -14 -22 L -2 -30 L 10 -22 L 22 -30 L 34 -24"
          fill="none"
          stroke="#EF4444"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={0}
          y={14}
          textAnchor="middle"
          fill={DRAMA_PALETTE.white}
          fontFamily={DRAMA_FONTS.sans}
          fontSize={27}
          fontWeight={700}
        >
          {text}
        </text>
      </g>
    );
  }
);

DramaticCritiqueBurst.displayName = "DramaticCritiqueBurst";

/**
 * Dark Dramatic Balance Scale (100 glowing blue praises vs 1 heavy red critique)
 */
export const DramaticBalanceScale: React.FC<{
  x: number;
  y: number;
  tiltDeg: number;
  scale?: number;
  opacity?: number;
}> = React.memo(({ x, y, tiltDeg, scale = 1, opacity = 1 }) => {
  if (opacity <= 0.005) return null;

  const arm = 210;
  const rad = (tiltDeg * Math.PI) / 180;
  const lx = -Math.cos(rad) * arm;
  const ly = -Math.sin(rad) * arm;
  const rx = Math.cos(rad) * arm;
  const ry = Math.sin(rad) * arm;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* Ground shadow */}
      <ellipse cx={0} cy={252} rx={120} ry={16} fill="rgba(0,0,0,0.5)" />
      {/* Base & pillar */}
      <path
        d="M -72 250 L 72 250 L 54 222 L -54 222 Z"
        fill="#232B38"
        stroke={DRAMA_PALETTE.outline}
        strokeWidth={3.5}
      />
      <rect
        x={-8}
        y={-20}
        width={16}
        height={244}
        fill="#334155"
        stroke={DRAMA_PALETTE.outline}
        strokeWidth={3}
      />
      <circle
        cx={0}
        cy={-20}
        r={16}
        fill={DRAMA_PALETTE.gold}
        stroke={DRAMA_PALETTE.outline}
        strokeWidth={3.5}
      />

      {/* Beam */}
      <g transform={`translate(0, -20) rotate(${tiltDeg})`}>
        <rect
          x={-arm - 10}
          y={-6}
          width={(arm + 10) * 2}
          height={12}
          rx={6}
          fill={DRAMA_PALETTE.whiteMuted}
          stroke={DRAMA_PALETTE.outline}
          strokeWidth={3}
        />
      </g>

      {/* Left Pan: 100x Light Blue Bars */}
      <g transform={`translate(${lx}, ${ly - 20})`}>
        <line x1={0} y1={0} x2={-46} y2={112} stroke={DRAMA_PALETTE.whiteMuted} strokeWidth={2.5} />
        <line x1={0} y1={0} x2={46} y2={112} stroke={DRAMA_PALETTE.whiteMuted} strokeWidth={2.5} />
        <path
          d="M -64 112 Q 0 138 64 112 Z"
          fill="#334155"
          stroke={DRAMA_PALETTE.outline}
          strokeWidth={3}
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={-40}
            y={96 - i * 12}
            width={80}
            height={10}
            rx={4}
            fill={i % 2 === 0 ? "#8EAFDC" : "#60A5FA"}
            stroke={DRAMA_PALETTE.outline}
            strokeWidth={2}
          />
        ))}
        <text
          x={0}
          y={162}
          textAnchor="middle"
          fill="#93C5FD"
          fontFamily={DRAMA_FONTS.sans}
          fontSize={22}
          fontWeight={800}
        >
          100x PUJIAN
        </text>
      </g>

      {/* Right Pan: 1 Heavy Glowing Red Block */}
      <g transform={`translate(${rx}, ${ry - 20})`}>
        <line x1={0} y1={0} x2={-46} y2={112} stroke={DRAMA_PALETTE.whiteMuted} strokeWidth={2.5} />
        <line x1={0} y1={0} x2={46} y2={112} stroke={DRAMA_PALETTE.whiteMuted} strokeWidth={2.5} />
        <circle cx={0} cy={84} r={54} fill="rgba(239, 68, 68, 0.22)" />
        <path
          d="M -64 112 Q 0 138 64 112 Z"
          fill="#334155"
          stroke={DRAMA_PALETTE.outline}
          strokeWidth={3}
        />
        <rect
          x={-36}
          y={54}
          width={72}
          height={58}
          rx={10}
          fill="#EF4444"
          stroke={DRAMA_PALETTE.outline}
          strokeWidth={3.5}
        />
        <text
          x={0}
          y={91}
          textAnchor="middle"
          fill={DRAMA_PALETTE.white}
          fontFamily={DRAMA_FONTS.sans}
          fontSize={26}
          fontWeight={800}
        >
          1x
        </text>
      </g>
    </g>
  );
});

DramaticBalanceScale.displayName = "DramaticBalanceScale";

/**
 * Original Gallery / Artwork Easel Scene (replaces laptop desk opening)
 */
export const DramaticEaselScene: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  marred?: boolean; // turns slightly muted when 1 red critique hits
}> = React.memo(({ x = 410, y = 1290, scale = 1, marred = false }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Floor shadow */}
      <ellipse cx={0} cy={12} rx={125} ry={18} fill="rgba(0,0,0,0.48)" />

      {/* Wooden Easel Legs */}
      <line x1={0} y1={-390} x2={-95} y2={10} stroke="#5C4433" strokeWidth={14} strokeLinecap="round" />
      <line x1={0} y1={-390} x2={95} y2={10} stroke="#5C4433" strokeWidth={14} strokeLinecap="round" />
      <line x1={0} y1={-390} x2={0} y2={-10} stroke="#3D2C20" strokeWidth={12} strokeLinecap="round" />

      {/* Support ledge */}
      <rect x={-130} y={-110} width={260} height={16} rx={5} fill="#6E523E" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />

      {/* Framed Artwork Canvas */}
      <rect
        x={-115}
        y={-350}
        width={230}
        height={240}
        rx={8}
        fill={marred ? "#1A222E" : "#223042"}
        stroke="#D4A373"
        strokeWidth={6}
      />

      {/* Abstract Warm Artwork Inside Canvas */}
      <circle cx={-25} cy={-255} r={42} fill={marred ? "#4A5B6E" : "#7BC6D4"} opacity={0.88} />
      <path
        d="M -90 -145 Q -20 -220 45 -165 Q 80 -140 95 -180 L 95 -125 L -90 -125 Z"
        fill={marred ? "#483530" : "#C86D44"}
        opacity={0.9}
      />
      <circle cx={48} cy={-275} r={18} fill={marred ? "#6E655A" : "#F2B880"} opacity={0.9} />
    </g>
  );
});

DramaticEaselScene.displayName = "DramaticEaselScene";

/**
 * Original Night Park Bench + Streetlamp Scene (replaces bed + WhatsApp UI)
 */
export const DramaticBenchScene: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
}> = React.memo(({ x = 540, y = 1320, scale = 1 }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Streetlamp Post on Left */}
      <g transform="translate(-260, 0)">
        <rect x={-7} y={-520} width={14} height={520} fill="#1F2633" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
        <path d="M 0 -520 Q 50 -560 110 -525" fill="none" stroke="#1F2633" strokeWidth={12} strokeLinecap="round" />
        {/* Warm Lamp Head */}
        <ellipse cx={110} cy={-518} rx={26} ry={10} fill="#2A3342" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
        <circle cx={110} cy={-508} r={14} fill="#F2B880" />
        {/* Soft Cone Light */}
        <polygon
          points="95,-508 125,-508 280,20 -60,20"
          fill="rgba(242, 184, 128, 0.08)"
        />
      </g>

      {/* Minimalist Park Bench */}
      <ellipse cx={0} cy={20} rx={240} ry={22} fill="rgba(0,0,0,0.45)" />
      {/* Bench Backrest */}
      <rect x={-190} y={-145} width={380} height={52} rx={8} fill="#364152" stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
      {/* Bench Legs */}
      <rect x={-165} y={-95} width={16} height={110} rx={4} fill="#1E2530" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
      <rect x={149} y={-95} width={16} height={110} rx={4} fill="#1E2530" stroke={DRAMA_PALETTE.outline} strokeWidth={3} />
      {/* Bench Seat */}
      <rect x={-200} y={-95} width={400} height={24} rx={6} fill="#465469" stroke={DRAMA_PALETTE.outline} strokeWidth={3.5} />
    </g>
  );
});

DramaticBenchScene.displayName = "DramaticBenchScene";

/**
 * Sleek Dark-Mode Chat Card (Original AOERVERSE midnight-slate UI, not WhatsApp clone)
 */
export const DramaticDarkChatCard: React.FC<{
  x?: number;
  y?: number;
  contactName?: string;
  inputText?: string;
  opacity?: number;
}> = React.memo(
  ({
    x = 560,
    y = 780,
    contactName = "Dia",
    inputText = "",
    opacity = 1,
  }) => {
    if (opacity <= 0.005) return null;

    return (
      <g transform={`translate(${x}, ${y})`} opacity={opacity}>
        {/* Soft drop shadow */}
        <rect
          x={-8}
          y={-8}
          width={346}
          height={456}
          rx={30}
          fill="rgba(0, 0, 0, 0.55)"
        />
        {/* Midnight Slate Card Body */}
        <rect
          x={0}
          y={0}
          width={330}
          height={440}
          rx={24}
          fill="#141C28"
          stroke="#7BC6D4"
          strokeWidth={2.5}
        />
        {/* Header */}
        <rect x={0} y={0} width={330} height={68} rx={22} fill="#1E2A3B" />
        <rect x={0} y={40} width={330} height={28} fill="#1E2A3B" />
        <circle cx={42} cy={34} r={16} fill="#C98D82" />
        <text
          x={72}
          y={41}
          fill="#F3EDE2"
          fontFamily={DRAMA_FONTS.sans}
          fontSize={21}
          fontWeight={700}
        >
          {contactName}
        </text>
        <circle cx={292} cy={34} r={5} fill="#7BC6D4" opacity={0.75} />

        {/* Empty quiet thread hints */}
        <rect x={28} y={108} width={175} height={32} rx={12} fill="#1E2836" />
        <rect x={145} y={158} width={155} height={32} rx={12} fill="#223244" />

        {/* Input box at bottom */}
        <g transform="translate(16, 362)">
          <rect
            x={0}
            y={0}
            width={240}
            height={52}
            rx={26}
            fill="#0D131D"
            stroke="rgba(123, 198, 212, 0.45)"
            strokeWidth={1.8}
          />
          <text
            x={18}
            y={32}
            fill={inputText ? "#F3EDE2" : "rgba(243, 237, 226, 0.4)"}
            fontFamily={DRAMA_FONTS.sans}
            fontSize={16}
            fontWeight={500}
          >
            {inputText || "Ketik pesan..."}
            <tspan fill="#F08C5D">|</tspan>
          </text>
          {/* Send button */}
          <circle cx={274} cy={26} r={22} fill="#C86D44" />
          <polygon points="268,17 284,26 268,35" fill="#F3EDE2" />
        </g>
      </g>
    );
  }
);

DramaticDarkChatCard.displayName = "DramaticDarkChatCard";

/**
 * Lightweight Atmospheric Night Rain Overlay (Pure SVG lines + floor ripples)
 */
const RAIN_STREAKS = Array.from({ length: 28 }, (_, i) => ({
  x: ((i * 137) % 980) + 50,
  yOffset: (i * 211) % 1350,
  len: 32 + (i % 4) * 14,
  speed: 22 + (i % 5) * 4,
  opacity: 0.1 + (i % 4) * 0.05,
}));

export const DramaticRainOverlay: React.FC<{
  frame: number;
  opacity?: number;
  floorY?: number;
}> = React.memo(({ frame, opacity = 1, floorY = 1335 }) => {
  if (opacity <= 0.005) return null;

  return (
    <g opacity={opacity}>
      {RAIN_STREAKS.map((drop, i) => {
        const y = ((drop.yOffset + frame * drop.speed) % (floorY - 120)) + 120;
        return (
          <line
            key={i}
            x1={drop.x}
            y1={y}
            x2={drop.x - 4}
            y2={y + drop.len}
            stroke="#94B8C9"
            strokeWidth={1.6}
            strokeLinecap="round"
            opacity={drop.opacity}
          />
        );
      })}

      {/* Subtle floor raindrop ripples */}
      {[230, 410, 680, 845].map((rx, idx) => {
        const phase = ((frame * 0.035 + idx * 0.27) % 1);
        return (
          <ellipse
            key={idx}
            cx={rx}
            cy={floorY + (idx % 2) * 14}
            rx={6 + phase * 22}
            ry={2 + phase * 6}
            fill="none"
            stroke="#7BC6D4"
            strokeWidth={1.3}
            opacity={(1 - phase) * 0.28}
          />
        );
      })}
    </g>
  );
});

DramaticRainOverlay.displayName = "DramaticRainOverlay";

/**
 * Orbiting Shame Loop Ring (dashed crimson cycle that tightens or dissolves)
 */
export const DramaticShameLoopRing: React.FC<{
  x: number;
  y: number;
  frame: number;
  radius?: number;
  opacity?: number;
  breakAmount?: number; // 0 = closed loop, 1 = opened/dissolved
}> = React.memo(({ x, y, frame, radius = 235, opacity = 1, breakAmount = 0 }) => {
  if (opacity <= 0.005) return null;

  const rot = (frame * 0.8) % 360;
  const r = radius + breakAmount * 65;

  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity * (1 - breakAmount)}>
      {/* Subtle outer crimson aura */}
      <circle
        cx={0}
        cy={0}
        r={r}
        fill="none"
        stroke="rgba(239, 68, 68, 0.14)"
        strokeWidth={16}
      />
      {/* Rotating dashed cycle */}
      <g transform={`rotate(${rot})`}>
        <circle
          cx={0}
          cy={0}
          r={r}
          fill="none"
          stroke="#EF4444"
          strokeWidth={3}
          strokeDasharray="24 18"
          strokeLinecap="round"
          opacity={0.78}
        />
        <circle cx={r} cy={0} r={7} fill="#F08C5D" />
        <circle cx={-r} cy={0} r={7} fill="#EF4444" />
      </g>
    </g>
  );
});

DramaticShameLoopRing.displayName = "DramaticShameLoopRing";

/**
 * Achievement Podium + Glowing Star Pedestal (for Impostor Phenomenon Act 1)
 */
export const DramaticPodiumScene: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  dimmed?: boolean;
}> = React.memo(({ x = 350, y = 1330, scale = 1, dimmed = false }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={8} rx={95} ry={14} fill="rgba(0,0,0,0.45)" />
      {/* Pedestal column */}
      <rect
        x={-55}
        y={-155}
        width={110}
        height={160}
        rx={6}
        fill="#1F2938"
        stroke={DRAMA_PALETTE.outline}
        strokeWidth={3.5}
      />
      <rect
        x={-68}
        y={-170}
        width={136}
        height={22}
        rx={5}
        fill="#2E3D52"
        stroke={DRAMA_PALETTE.outline}
        strokeWidth={3.5}
      />
      {/* Trophy / Star Plaque on top */}
      <circle
        cx={0}
        cy={-232}
        r={44}
        fill={dimmed ? "rgba(123, 198, 212, 0.08)" : "rgba(123, 198, 212, 0.2)"}
      />
      <rect
        x={-28}
        y={-215}
        width={56}
        height={45}
        rx={6}
        fill={dimmed ? "#283445" : "#344A60"}
        stroke={dimmed ? "#4B5E73" : "#7BC6D4"}
        strokeWidth={2.5}
      />
      <path
        d="M 0 -264 L 8 -244 L 30 -244 L 13 -231 L 19 -211 L 0 -223 L -19 -211 L -13 -231 L -30 -244 L -8 -244 Z"
        fill={dimmed ? "#64748B" : "#F2B880"}
        stroke={DRAMA_PALETTE.outline}
        strokeWidth={2.5}
      />
    </g>
  );
});

DramaticPodiumScene.displayName = "DramaticPodiumScene";

/**
 * Tilted Confidence Mask / Card (held in front of figure in Impostor Act 3)
 */
export const DramaticMaskCard: React.FC<{
  x: number;
  y: number;
  label?: string;
  opacity?: number;
  tiltDeg?: number;
}> = React.memo(({ x, y, label = "TERLIHAT MAMPU", opacity = 1, tiltDeg = -8 }) => {
  if (opacity <= 0.005) return null;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${tiltDeg})`} opacity={opacity}>
      <rect
        x={-110}
        y={-36}
        width={220}
        height={72}
        rx={16}
        fill="rgba(20, 28, 40, 0.94)"
        stroke="#7BC6D4"
        strokeWidth={2.5}
      />
      <text
        x={0}
        y={7}
        textAnchor="middle"
        fill="#F3EDE2"
        fontFamily={DRAMA_FONTS.sans}
        fontSize={19}
        fontWeight={800}
        letterSpacing={1.5}
      >
        {label}
      </text>
    </g>
  );
});

DramaticMaskCard.displayName = "DramaticMaskCard";

/**
 * Glowing Stepping Stones Path (visualizes earned journey in Act 5)
 */
export const DramaticSteppingPath: React.FC<{
  reveal?: number; // 0..1
  opacity?: number;
}> = React.memo(({ reveal = 1, opacity = 1 }) => {
  if (opacity <= 0.005) return null;

  const stones = [
    { x: 170, y: 1365, rx: 38, ry: 9 },
    { x: 265, y: 1358, rx: 42, ry: 10 },
    { x: 375, y: 1352, rx: 46, ry: 11 },
    { x: 500, y: 1348, rx: 52, ry: 12 },
  ];

  return (
    <g opacity={opacity}>
      {stones.map((s, idx) => {
        const appear = Math.max(
          0,
          Math.min(1, (reveal - idx * 0.16) / 0.28)
        );
        return (
          <g key={idx} opacity={appear}>
            <ellipse
              cx={s.x}
              cy={s.y}
              rx={s.rx}
              ry={s.ry}
              fill="rgba(123, 198, 212, 0.2)"
              stroke="#7BC6D4"
              strokeWidth={2}
            />
            <circle cx={s.x} cy={s.y - 14} r={3.5} fill="#F2B880" opacity={0.8} />
          </g>
        );
      })}
    </g>
  );
});

DramaticSteppingPath.displayName = "DramaticSteppingPath";

/**
 * Stylized White Bear Silhouette inside a Crimson Prohibition Ring (1987 Experiment)
 */
export const DramaticWhiteBearBadge: React.FC<{
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  forbidden?: boolean;
  pulse?: number;
}> = React.memo(
  ({ x, y, scale = 1, opacity = 1, forbidden = true, pulse = 1 }) => {
    if (opacity <= 0.005) return null;

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
        {/* Ambient glow */}
        <circle
          cx={0}
          cy={0}
          r={88 * pulse}
          fill={forbidden ? "rgba(239, 68, 68, 0.14)" : "rgba(243, 237, 226, 0.12)"}
        />
        <circle
          cx={0}
          cy={0}
          r={74}
          fill="rgba(16, 22, 32, 0.94)"
          stroke={forbidden ? "#EF4444" : "#7BC6D4"}
          strokeWidth={4}
        />

        {/* Minimalist Polar Bear Silhouette facing right */}
        <g fill="#F3EDE2">
          {/* Ears */}
          <circle cx={14} cy={-26} r={6} />
          <circle cx={24} cy={-24} r={5} />
          {/* Head & snout */}
          <ellipse cx={24} cy={-12} rx={17} ry={13} />
          <rect x={28} y={-14} width={15} height={10} rx={5} />
          {/* Body */}
          <ellipse cx={-6} cy={2} rx={28} ry={19} />
          {/* Legs */}
          <rect x={-26} y={10} width={11} height={22} rx={5} />
          <rect x={-8} y={12} width={11} height={20} rx={5} />
          <rect x={10} y={10} width={11} height={22} rx={5} />
          {/* Tail */}
          <circle cx={-34} cy={-2} r={5} />
        </g>

        {/* Prohibition slash */}
        {forbidden && (
          <line
            x1={-52}
            y1={-52}
            x2={52}
            y2={52}
            stroke="#EF4444"
            strokeWidth={5.5}
            strokeLinecap="round"
            opacity={0.85}
          />
        )}
      </g>
    );
  }
);

DramaticWhiteBearBadge.displayName = "DramaticWhiteBearBadge";

/**
 * Floating Memory Portrait Bubble (silhouette of "someone" in memory)
 */
export const DramaticMemoryPortrait: React.FC<{
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  color?: string;
  ripplePhase?: number;
}> = React.memo(
  ({ x, y, scale = 1, opacity = 1, color = "#C98D82", ripplePhase = 0 }) => {
    if (opacity <= 0.005) return null;

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
        {ripplePhase > 0.001 && (
          <circle
            cx={0}
            cy={0}
            r={48 + ripplePhase * 56}
            fill="none"
            stroke={color}
            strokeWidth={2.5}
            opacity={(1 - ripplePhase) * 0.5}
          />
        )}
        <circle
          cx={0}
          cy={0}
          r={48}
          fill="#141C28"
          stroke={color}
          strokeWidth={3}
        />
        {/* Head & shoulders silhouette inside bubble */}
        <circle cx={0} cy={-12} r={14} fill={color} />
        <path
          d="M -24 30 C -22 8, 22 8, 24 30 Z"
          fill={color}
        />
      </g>
    );
  }
);

DramaticMemoryPortrait.displayName = "DramaticMemoryPortrait";

/**
 * Floating Midnight-Slate Chat / Notification Pill (SVG)
 */
export const DramaticChatPingBubble: React.FC<{
  x: number;
  y: number;
  text: string;
  color?: string;
  unreadDot?: boolean;
  scale?: number;
  opacity?: number;
}> = React.memo(
  ({
    x,
    y,
    text,
    color = "#7BC6D4",
    unreadDot = true,
    scale = 1,
    opacity = 1,
  }) => {
    if (opacity <= 0.005) return null;

    const pillW = Math.max(190, text.length * 11 + 58);

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
        <rect
          x={-pillW / 2}
          y={-28}
          width={pillW}
          height={56}
          rx={28}
          fill="rgba(18, 25, 36, 0.94)"
          stroke={color}
          strokeWidth={2.5}
        />
        {unreadDot && (
          <circle cx={-pillW / 2 + 24} cy={0} r={6} fill={color} />
        )}
        <text
          x={unreadDot ? 10 : 0}
          y={6}
          textAnchor="middle"
          fill="#F3EDE2"
          fontFamily={DRAMA_FONTS.sans}
          fontSize={19}
          fontWeight={600}
        >
          {text}
        </text>
      </g>
    );
  }
);

DramaticChatPingBubble.displayName = "DramaticChatPingBubble";

/**
 * Protective Caretaker Shield / Armor Ring around character shoulders
 */
export const DramaticCaretakerShield: React.FC<{
  x: number;
  y: number;
  scale?: number;
  crackAmount?: number; // 0 = intact uniform, 1 = hairline stress cracks
  opacity?: number;
  color?: string;
}> = React.memo(
  ({
    x,
    y,
    scale = 1,
    crackAmount = 0,
    opacity = 1,
    color = "#7BC6D4",
  }) => {
    if (opacity <= 0.005) return null;

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
        <path
          d="M 0 -138 L 96 -96 L 82 28 C 72 88, 34 128, 0 144 C -34 128, -72 88, -82 28 L -96 -96 Z"
          fill="rgba(123, 198, 212, 0.09)"
          stroke={color}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        <path
          d="M 0 -116 L 74 -82 L 62 20 C 54 68, 25 100, 0 112 C -25 100, -54 68, -62 20 L -74 -82 Z"
          fill="none"
          stroke={color}
          strokeWidth={1.6}
          strokeDasharray="8 6"
          opacity={0.55}
        />
        {crackAmount > 0.05 && (
          <g
            stroke="#F08C5D"
            strokeWidth={3}
            strokeLinecap="round"
            fill="none"
            opacity={crackAmount}
          >
            <path d="M -8 -62 L 16 -24 L -10 12 L 14 54" />
            <path d="M 16 -24 L 46 -12" />
          </g>
        )}
      </g>
    );
  }
);

DramaticCaretakerShield.displayName = "DramaticCaretakerShield";

/**
 * Minimalist Anchor Emblem (visualizes being everyone's unshakable anchor)
 */
export const DramaticAnchorEmblem: React.FC<{
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  color?: string;
  cracked?: boolean;
  wavePhase?: number;
}> = React.memo(
  ({
    x,
    y,
    scale = 1,
    opacity = 1,
    color = "#7BC6D4",
    cracked = false,
    wavePhase = 0,
  }) => {
    if (opacity <= 0.005) return null;

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
        {wavePhase > 0.001 && (
          <circle
            cx={0}
            cy={0}
            r={62 + wavePhase * 52}
            fill="none"
            stroke={cracked ? "#F08C5D" : color}
            strokeWidth={2}
            opacity={(1 - wavePhase) * 0.45}
          />
        )}
        <circle
          cx={0}
          cy={0}
          r={64}
          fill="rgba(16, 22, 32, 0.92)"
          stroke={cracked ? "#F08C5D" : color}
          strokeWidth={3}
        />
        {/* Anchor Ring */}
        <circle
          cx={0}
          cy={-28}
          r={9}
          fill="none"
          stroke="#F3EDE2"
          strokeWidth={3.5}
        />
        {/* Anchor Shaft & Crossbar */}
        <line
          x1={0}
          y1={-19}
          x2={0}
          y2={30}
          stroke="#F3EDE2"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <line
          x1={-18}
          y1={-4}
          x2={18}
          y2={-4}
          stroke="#F3EDE2"
          strokeWidth={4}
          strokeLinecap="round"
        />
        {/* Anchor Flukes */}
        <path
          d="M -28 10 C -26 32, 26 32, 28 10"
          fill="none"
          stroke="#F3EDE2"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <polygon points="-32,12 -22,6 -24,18" fill="#F3EDE2" />
        <polygon points="32,12 22,6 24,18" fill="#F3EDE2" />
        {cracked && (
          <path
            d="M -12 -18 L 10 2 L -8 18"
            fill="none"
            stroke="#F08C5D"
            strokeWidth={3}
            strokeLinecap="round"
          />
        )}
      </g>
    );
  }
);

DramaticAnchorEmblem.displayName = "DramaticAnchorEmblem";
