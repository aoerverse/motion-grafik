import React from "react";

/**
 * AOERVERSE V3 — Shared Color Tokens matched directly to
 * `references/aoerverse-character-sheet-01.jpg`, `02.jpg`, & `03-friends.jpg`.
 */
export const AOER_V3_PALETTE = {
  ink: "#161A22",
  inkSoft: "#222936",
  charcoal: "#1D222C",
  hoodieCharcoal: "#26292E",
  brownPants: "#3D3430",
  slateDark: "#384354",
  slateMid: "#5D6B7E",
  slateLight: "#98A5B8",
  cream: "#F5EFE4",
  creamShadow: "#DFD5C3",
  oatCream: "#E6DAC8",
  skin: "#F8F6F1",
  skinShadow: "#EAE3D6",
  skinWarm: "#F2E2D4",
  skinWarmShadow: "#E2CCBB",
  hairBrown: "#5A463A",
  hairBrownHighlight: "#70594A",
  blush: "rgba(232, 128, 138, 0.52)",
  gold: "#D4A857",
  goldBright: "#EBCB82",
  goldDark: "#9F7632",
  white: "#FFFFFF",
  skyDayTop: "#84B2DB",
  skyDayMid: "#C3DDF2",
  skyDayLow: "#E6EFF7",
  skySunsetTop: "#636E96",
  skySunsetMid: "#D89378",
  skySunsetLow: "#F4C58D",
  skyNightTop: "#151C2C",
  skyNightMid: "#23304A",
  skyNightLow: "#334362",
  foliageDark: "#395244",
  foliageMid: "#4F705D",
  foliageLight: "#6A8F79",
};

export type AOERGender = "male" | "female";
export type AOERCharacterId = "male" | "female" | "quiet" | "cheerful";
export type AOERCharacterView = "auto" | "front" | "side";

export type AOERExpression =
  | "neutral"
  | "smile"
  | "happy"
  | "sad"
  | "tired"
  | "angry"
  | "surprised"
  | "confused"
  | "shy"
  | "closed";

export type AOERPose =
  | "idle"
  | "crossed"
  | "point"
  | "wave"
  | "think"
  | "phone"
  | "tablet"
  | "laptop"
  | "coffee"
  | "camera"
  | "sit_block"
  | "sit_floor"
  | "crouch"
  | "walk"
  | "run"
  | "jump"
  | "back";

export type AOERThoughtBadge = "none" | "tangle" | "idea" | "heart" | "shock";

export interface AOERCharacterProps {
  /** Select among all 4 AOERVERSE V3 characters ("male" | "female" | "quiet" | "cheerful"). Defaults via `gender` for backwards compatibility. */
  character?: AOERCharacterId;
  gender?: AOERGender;
  /** "auto" switches cleanly to crisp 2D side-profile view on `walk` & `run`. */
  view?: AOERCharacterView;
  pose?: AOERPose;
  expression?: AOERExpression;
  femaleOutfit?: "pants" | "skirt";
  backpack?: boolean;
  slingBag?: boolean;
  /** Optional dark unlit phone held calmly at side/in hand without glowing screen. */
  unlitPhone?: boolean;
  facing?: "right" | "left";
  x?: number;
  y?: number;
  scale?: number;
  frame?: number;
  thought?: AOERThoughtBadge;
  showShadow?: boolean;
  opacity?: number;
  performance?: { mouth: number; gaze: number; tilt: number; hand: number };
}

/**
 * Official geometric gold "AV" monogram emblem used on hoodies,
 * varsity jackets, backpacks, laptops, mugs, and studio facades.
 */
export const AVGoldMonogram: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  strokeWidth?: number;
}> = ({ x = 0, y = 0, scale = 1, strokeWidth = 2.8 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path
      d="M -12 10 L -3 -11 L 4 10"
      fill="none"
      stroke={AOER_V3_PALETTE.goldBright}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M -9 3 L -1 3"
      fill="none"
      stroke={AOER_V3_PALETTE.gold}
      strokeWidth={strokeWidth * 0.8}
      strokeLinecap="round"
    />
    <path
      d="M -1 -10 L 6 10 L 14 -10"
      fill="none"
      stroke={AOER_V3_PALETTE.gold}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

const SneakerSVG: React.FC<{
  x: number;
  y: number;
  angle?: number;
  mirror?: boolean;
  whiteMode?: boolean;
}> = ({ x, y, angle = 0, mirror = false, whiteMode = false }) => (
  <g
    transform={`translate(${x}, ${y}) rotate(${angle}) scale(${mirror ? -1 : 1}, 1)`}
  >
    {/* White sole */}
    <path
      d="M -17 0 L 22 0 C 25 0 26 -3 25 -6 L -16 -6 C -18 -6 -19 -2 -17 0 Z"
      fill={AOER_V3_PALETTE.white}
      stroke={AOER_V3_PALETTE.ink}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    {/* Upper sneaker */}
    <path
      d="M -15 -6 L 24 -6 C 24 -13 15 -18 5 -19 L -11 -21 C -15 -21 -17 -14 -15 -6 Z"
      fill={whiteMode ? "#F3F1EC" : AOER_V3_PALETTE.charcoal}
      stroke={AOER_V3_PALETTE.ink}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    {/* Toe & lace detail */}
    {!whiteMode ? (
      <>
        <path
          d="M 8 -6 L 23 -6 C 23 -11 18 -14 11 -14 Z"
          fill={AOER_V3_PALETTE.cream}
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={1.8}
        />
        <path
          d="M -7 -13 L 5 -11"
          stroke={AOER_V3_PALETTE.goldBright}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
        <path
          d="M 1 -17 L 7 -15"
          stroke={AOER_V3_PALETTE.cream}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
      </>
    ) : (
      <path
        d="M -4 -14 L 8 -12"
        stroke={AOER_V3_PALETTE.slateLight}
        strokeWidth={2}
        strokeLinecap="round"
      />
    )}
  </g>
);

const ArmLimb: React.FC<{
  shoulderX: number;
  shoulderY: number;
  elbowX: number;
  elbowY: number;
  handX: number;
  handY: number;
  sleeveColor: string;
  trimColor: string;
  isBehind?: boolean;
  shortSleeve?: boolean;
  skinColor?: string;
}> = ({
  shoulderX,
  shoulderY,
  elbowX,
  elbowY,
  handX,
  handY,
  sleeveColor,
  trimColor,
  isBehind = false,
  shortSleeve = false,
  skinColor = AOER_V3_PALETTE.skin,
}) => {
  const cuffX = elbowX + (handX - elbowX) * 0.84;
  const cuffY = elbowY + (handY - elbowY) * 0.84;
  const midUpperX = shoulderX + (elbowX - shoulderX) * 0.72;
  const midUpperY = shoulderY + (elbowY - shoulderY) * 0.72;

  if (shortSleeve) {
    return (
      <g opacity={isBehind ? 0.94 : 1}>
        {/* Bare forearm from short-sleeve edge down to hand */}
        <path
          d={`M ${midUpperX} ${midUpperY} L ${elbowX} ${elbowY} L ${handX} ${handY}`}
          fill="none"
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={16}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M ${midUpperX} ${midUpperY} L ${elbowX} ${elbowY} L ${handX} ${handY}`}
          fill="none"
          stroke={skinColor}
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Oversized short-sleeve upper cuff */}
        <path
          d={`M ${shoulderX} ${shoulderY} L ${midUpperX} ${midUpperY}`}
          fill="none"
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={26}
          strokeLinecap="round"
        />
        <path
          d={`M ${shoulderX} ${shoulderY} L ${midUpperX} ${midUpperY}`}
          fill="none"
          stroke={sleeveColor}
          strokeWidth={20.5}
          strokeLinecap="round"
        />
        <circle
          cx={handX}
          cy={handY}
          r={8}
          fill={skinColor}
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={2.4}
        />
      </g>
    );
  }

  return (
    <g opacity={isBehind ? 0.96 : 1}>
      <path
        d={`M ${shoulderX} ${shoulderY} L ${elbowX} ${elbowY} L ${cuffX} ${cuffY}`}
        fill="none"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={23}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${shoulderX} ${shoulderY} L ${elbowX} ${elbowY} L ${cuffX} ${cuffY}`}
        fill="none"
        stroke={sleeveColor}
        strokeWidth={17.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Ribbed cuff */}
      <circle
        cx={cuffX}
        cy={cuffY}
        r={9}
        fill={AOER_V3_PALETTE.charcoal}
        stroke={trimColor}
        strokeWidth={2}
      />
      {/* Stylized anime hand */}
      <circle
        cx={handX}
        cy={handY}
        r={8.2}
        fill={skinColor}
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.4}
      />
    </g>
  );
};

const ExpressionFace: React.FC<{
  expression: AOERExpression;
  frame: number;
  isBack: boolean;
  performance?: AOERCharacterProps["performance"];
}> = ({ expression, frame, isBack, performance }) => {
  if (isBack) return null;

  // Periodic natural blink every ~4s
  const blinkCycle = frame % 125;
  const isBlinking =
    expression !== "closed" &&
    expression !== "happy" &&
    blinkCycle >= 118 &&
    blinkCycle <= 122;

  const renderEyes = () => {
    if (isBlinking || expression === "closed") {
      return (
        <g stroke={AOER_V3_PALETTE.ink} strokeWidth={3} fill="none" strokeLinecap="round">
          <path d="M -22 -3 Q -15 3 -8 -3" />
          <path d="M 8 -3 Q 15 3 22 -3" />
        </g>
      );
    }

    if (expression === "happy") {
      return (
        <g stroke={AOER_V3_PALETTE.ink} strokeWidth={3.2} fill="none" strokeLinecap="round">
          <path d="M -22 -2 Q -15 -10 -8 -2" />
          <path d="M 8 -2 Q 15 -10 22 -2" />
        </g>
      );
    }

    if (expression === "tired") {
      return (
        <g>
          {/* Half-closed heavy eyelids */}
          <ellipse cx={-15} cy={-2} rx={6.2} ry={5.5} fill={AOER_V3_PALETTE.ink} />
          <ellipse cx={15} cy={-2} rx={6.2} ry={5.5} fill={AOER_V3_PALETTE.ink} />
          <rect x={-23} y={-9} width={16} height={6} fill={AOER_V3_PALETTE.skin} />
          <rect x={7} y={-9} width={16} height={6} fill={AOER_V3_PALETTE.skin} />
          <line x1={-22} y1={-3} x2={-8} y2={-3} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} strokeLinecap="round" />
          <line x1={8} y1={-3} x2={22} y2={-3} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} strokeLinecap="round" />
          {/* Subtle tired under-eye arc */}
          <path d="M -20 6 Q -15 9 -10 6" stroke={AOER_V3_PALETTE.slateLight} strokeWidth={1.6} fill="none" />
          <path d="M 10 6 Q 15 9 20 6" stroke={AOER_V3_PALETTE.slateLight} strokeWidth={1.6} fill="none" />
        </g>
      );
    }

    if (expression === "surprised") {
      return (
        <g>
          <circle cx={-15} cy={-3} r={7.2} fill={AOER_V3_PALETTE.white} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
          <circle cx={15} cy={-3} r={7.2} fill={AOER_V3_PALETTE.white} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
          <circle cx={-15} cy={-3} r={2.8} fill={AOER_V3_PALETTE.ink} />
          <circle cx={15} cy={-3} r={2.8} fill={AOER_V3_PALETTE.ink} />
        </g>
      );
    }

    const gaze = performance?.gaze ?? 0;
    const eyeShiftX = gaze + (expression === "shy" ? 2.5 : 0);
    const eyeRy = expression === "sad" ? 6.8 : 7.5;
    return (
      <g>
        <ellipse cx={-15 + gaze} cy={-3} rx={6.4} ry={eyeRy} fill={AOER_V3_PALETTE.ink} />
        <ellipse cx={15 + gaze} cy={-3} rx={6.4} ry={eyeRy} fill={AOER_V3_PALETTE.ink} />
        {/* Crisp anime eye catchlights */}
        <circle cx={-16.5 + eyeShiftX} cy={-6} r={2.3} fill={AOER_V3_PALETTE.white} />
        <circle cx={13.5 + eyeShiftX} cy={-6} r={2.3} fill={AOER_V3_PALETTE.white} />
        <circle cx={-13} cy={0.5} r={1.1} fill={AOER_V3_PALETTE.white} opacity={0.8} />
        <circle cx={17} cy={0.5} r={1.1} fill={AOER_V3_PALETTE.white} opacity={0.8} />
      </g>
    );
  };

  const renderBrows = () => {
    if (expression === "angry") {
      return (
        <g stroke={AOER_V3_PALETTE.ink} strokeWidth={2.7} strokeLinecap="round">
          <line x1={-22} y1={-15} x2={-9} y2={-11} />
          <line x1={22} y1={-15} x2={9} y2={-11} />
        </g>
      );
    }
    if (expression === "sad" || expression === "shy") {
      return (
        <g stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} strokeLinecap="round">
          <line x1={-22} y1={-12} x2={-10} y2={-15} />
          <line x1={22} y1={-12} x2={10} y2={-15} />
        </g>
      );
    }
    if (expression === "confused") {
      return (
        <g stroke={AOER_V3_PALETTE.ink} strokeWidth={2.3} strokeLinecap="round">
          <line x1={-22} y1={-15} x2={-10} y2={-16} />
          <line x1={9} y1={-12} x2={22} y2={-14} />
        </g>
      );
    }
    return null;
  };

  const renderMouth = () => {
    const mouth = performance?.mouth ?? 0;
    if (mouth > 0.055) {
      return <ellipse cx={0} cy={14} rx={4 + mouth * 4} ry={1 + mouth * 6}
        fill="#6d3540" stroke={AOER_V3_PALETTE.ink} strokeWidth={1.8} />;
    }
    switch (expression) {
      case "smile":
        return (
          <path
            d="M -6 12 Q 0 18 6 12"
            fill="none"
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        );
      case "happy":
        return (
          <path
            d="M -8 10 Q 0 21 8 10 Z"
            fill="#E07D7D"
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        );
      case "sad":
        return (
          <path
            d="M -5 15 Q 0 11 5 15"
            fill="none"
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={2.3}
            strokeLinecap="round"
          />
        );
      case "tired":
        return (
          <ellipse
            cx={0}
            cy={14}
            rx={4}
            ry={2.8}
            fill="#C77979"
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={2}
          />
        );
      case "angry":
        return (
          <path
            d="M -6 15 L -2 12 L 2 15 L 6 12"
            fill="none"
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={2.3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case "surprised":
        return (
          <circle
            cx={0}
            cy={14}
            r={4.2}
            fill="#D98383"
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={2.2}
          />
        );
      case "confused":
        return (
          <path
            d="M -6 14 Q -2 11 0 14 Q 3 17 6 13"
            fill="none"
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
        );
      case "shy":
        return (
          <path
            d="M -4 13 Q -1 16 2 13 Q 4 16 6 13"
            fill="none"
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={2.1}
            strokeLinecap="round"
          />
        );
      default:
        return (
          <line
            x1={-4.5}
            y1={13.5}
            x2={4.5}
            y2={13.5}
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={2.3}
            strokeLinecap="round"
          />
        );
    }
  };

  return (
    <g transform="translate(0, 8)">
      {(expression === "shy" || expression === "happy" || expression === "smile") && (
        <>
          <ellipse cx={-23} cy={7} rx={7} ry={3.8} fill={AOER_V3_PALETTE.blush} />
          <ellipse cx={23} cy={7} rx={7} ry={3.8} fill={AOER_V3_PALETTE.blush} />
        </>
      )}
      {renderEyes()}
      {renderBrows()}
      {renderMouth()}
    </g>
  );
};

const OverheadReaction: React.FC<{
  expression: AOERExpression;
  thought: AOERThoughtBadge;
  frame: number;
}> = ({ expression, thought, frame }) => {
  const floatY = Math.sin(frame * 0.12) * 3.5;

  if (thought === "tangle") {
    return (
      <g transform={`translate(0, ${-306 + floatY}) rotate(${frame * 0.6})`}>
        <path
          d="M -16 4 C -24 -12 10 -22 14 -6 C 18 10 -14 14 -8 -4 C -2 -18 22 -10 10 8 C -4 16 -20 -4 4 -12"
          fill="none"
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={2.8}
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (thought === "idea") {
    return (
      <g transform={`translate(42, ${-292 + floatY})`}>
        <circle cx={0} cy={0} r={14} fill={AOER_V3_PALETTE.goldBright} opacity={0.32} />
        <path
          d="M -7 -2 C -7 -10 7 -10 7 -2 C 7 3 4 5 4 9 L -4 9 C -4 5 -7 3 -7 -2 Z"
          fill={AOER_V3_PALETTE.goldBright}
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={2.2}
        />
        <line x1={-3} y1={12} x2={3} y2={12} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={0} y1={-16} x2={0} y2={-12} stroke={AOER_V3_PALETTE.gold} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={13} y1={-9} x2={10} y2={-6} stroke={AOER_V3_PALETTE.gold} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={-13} y1={-9} x2={-10} y2={-6} stroke={AOER_V3_PALETTE.gold} strokeWidth={2.4} strokeLinecap="round" />
      </g>
    );
  }

  if (thought === "heart") {
    return (
      <g transform={`translate(42, ${-272 + floatY}) scale(${1 + Math.sin(frame * 0.16) * 0.08})`}>
        <path
          d="M 0 8 C -10 0 -13 -10 -5 -12 C -1 -13 0 -8 0 -8 C 0 -8 1 -13 5 -12 C 13 -10 10 0 0 8 Z"
          fill="#E5747B"
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={2}
        />
      </g>
    );
  }

  if (thought === "shock" || expression === "surprised") {
    return (
      <g transform={`translate(48, ${-268 + floatY})`}>
        <path
          d="M 0 -16 L 0 2"
          stroke={AOER_V3_PALETTE.ink}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <circle cx={0} cy={10} r={2.8} fill={AOER_V3_PALETTE.ink} />
      </g>
    );
  }

  if (expression === "confused") {
    return (
      <text
        x={44}
        y={-260 + floatY}
        fontSize={32}
        fontWeight={800}
        fill={AOER_V3_PALETTE.ink}
        fontFamily="sans-serif"
      >
        ?
      </text>
    );
  }

  if (expression === "angry") {
    return (
      <g transform={`translate(34, ${-258 + floatY})`} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} fill="none" strokeLinecap="round">
        <path d="M -8 -3 Q -2 -2 -3 -8" />
        <path d="M 8 -3 Q 2 -2 3 -8" />
        <path d="M -8 4 Q -2 3 -3 9" />
        <path d="M 8 4 Q 2 3 3 9" />
      </g>
    );
  }

  return null;
};

/**
 * AOERCharacter — Official AOERVERSE V3 Pure-SVG Chibi Character Rig.
 * Supports male (black hoodie + gold AV crest) and female (long hair + gold
 * triangle hairclip + cream varsity + gold AV crest), 17 poses, and 10 expressions.
 * Ground anchor is `(x, y)` at shoe contact center (`local y = 0`).
 */
export const AOERCharacter: React.FC<AOERCharacterProps> = React.memo(
  ({
    character,
    gender = "male",
    view = "auto",
    pose = "idle",
    expression = "neutral",
    femaleOutfit = "pants",
    backpack = false,
    slingBag = false,
    unlitPhone = false,
    facing = "right",
    x = 0,
    y = 0,
    scale = 1,
    frame = 0,
    thought = "none",
    showShadow = true,
    opacity = 1,
    performance,
  }) => {
    const activeChar: AOERCharacterId =
      character ?? (gender === "female" ? "female" : "male");
    const isMaleAV = activeChar === "male";
    const isFemale = activeChar === "female";
    const isQuiet = activeChar === "quiet";
    const isCheerful = activeChar === "cheerful";
    const hasAVBadge = isMaleAV || isFemale;
    const isBack = pose === "back";

    const skinTone =
      isQuiet || isCheerful ? AOER_V3_PALETTE.skinWarm : AOER_V3_PALETTE.skin;
    const skinShadowTone =
      isQuiet || isCheerful
        ? AOER_V3_PALETTE.skinWarmShadow
        : AOER_V3_PALETTE.skinShadow;
    const hairColor = isCheerful ? AOER_V3_PALETTE.hairBrown : AOER_V3_PALETTE.ink;
    const hairHighlight = isCheerful
      ? AOER_V3_PALETTE.hairBrownHighlight
      : "#343D4D";
    const sleeveColor = isCheerful
      ? AOER_V3_PALETTE.oatCream
      : isFemale
        ? AOER_V3_PALETTE.cream
        : isQuiet
          ? AOER_V3_PALETTE.hoodieCharcoal
          : AOER_V3_PALETTE.charcoal;
    const jacketFill = sleeveColor;
    const jacketTrim = isMaleAV ? AOER_V3_PALETTE.gold : AOER_V3_PALETTE.ink;
    const pantsColor = isCheerful
      ? AOER_V3_PALETTE.brownPants
      : AOER_V3_PALETTE.charcoal;
    const pantsShadowColor = isCheerful ? "#312925" : AOER_V3_PALETTE.inkSoft;
    const useWhiteSneakers = isQuiet || isCheerful;
    const shortSleeveMode = isCheerful;
    const activeView: "front" | "side" =
      view === "auto"
        ? pose === "walk" || pose === "run"
          ? "side"
          : "front"
        : view;

    // Gentle living breathing & kinetic rhythms driven by `frame`
    const breath = Math.sin(frame * 0.08) * 1.8;
    const hairSway = Math.sin(frame * 0.07) * 3.5;

    const walkPhase = frame * 0.17;
    const runPhase = frame * 0.32;
    const activePhase = pose === "run" ? runPhase : walkPhase;
    const strideSin =
      pose === "walk" || pose === "run" ? Math.sin(activePhase) : 0;

    let bodyShiftY = 0;
    let bodyTiltDeg = 0;
    let headTiltDeg = expression === "confused" ? 5 : Math.sin(frame * 0.05) * 1.1;

    if (pose === "walk") {
      // Soft grounded stride weight shift (smooth 1.5px dip, no harsh bounce)
      bodyShiftY = (Math.cos(activePhase * 2) - 1) * 1.4;
      bodyTiltDeg = 2.0 + Math.sin(activePhase * 2) * 0.7;
      headTiltDeg += Math.sin(activePhase * 2 - 0.5) * 0.9;
    } else if (pose === "run") {
      bodyShiftY = -Math.abs(Math.sin(activePhase)) * 6 + 3;
      bodyTiltDeg = 13 + Math.sin(activePhase * 2) * 2;
      headTiltDeg -= 3;
    } else if (pose === "jump") {
      bodyShiftY = -36 - Math.abs(Math.sin(frame * 0.16)) * 14;
      bodyTiltDeg = -4;
    } else if (pose === "sit_block") {
      bodyShiftY = 48;
    } else if (pose === "sit_floor") {
      bodyShiftY = 82;
    } else if (pose === "crouch") {
      bodyShiftY = 66;
      bodyTiltDeg = 8;
    } else if (pose === "think") {
      headTiltDeg = -5;
    }
    headTiltDeg += performance?.tilt ?? 0;

    const maxStrideDeg = pose === "run" ? 27 : pose === "walk" ? 17 : 0;
    const leftStrideAngle = -strideSin * maxStrideDeg;
    const rightStrideAngle = strideSin * maxStrideDeg;
    const leftSwingLift =
      pose === "walk" || pose === "run"
        ? -Math.max(0, strideSin) * (pose === "run" ? 14 : 8)
        : 0;
    const rightSwingLift =
      pose === "walk" || pose === "run"
        ? -Math.max(0, -strideSin) * (pose === "run" ? 14 : 8)
        : 0;
    const flipX = facing === "left" ? -1 : 1;

    // Render Lower Body (pants / skirt + socks / seated block + sneakers)
    const renderLegs = () => {
      if (pose === "sit_block") {
        return (
          <g>
            {/* Concrete seat block */}
            {!performance && <><rect
              x={-36}
              y={-64}
              width={72}
              height={64}
              rx={5}
              fill={AOER_V3_PALETTE.slateLight}
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.6}
            />
            <line
              x1={-34}
              y1={-54}
              x2={34}
              y2={-54}
              stroke="rgba(255,255,255,0.28)"
              strokeWidth={3}
            /></>}
            {/* Seated thighs & knees */}
            <path
              d="M -22 -64 L 18 -64 C 28 -64 32 -54 28 -44 L 22 -14 L 4 -14 L 8 -46 L -22 -46 Z"
              fill={AOER_V3_PALETTE.charcoal}
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.6}
              strokeLinejoin="round"
            />
            <path
              d="M -18 -62 L 6 -62 C 14 -62 18 -54 14 -44 L 8 -14 L -10 -14 L -6 -46 L -18 -46 Z"
              fill={AOER_V3_PALETTE.inkSoft}
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.6}
              strokeLinejoin="round"
            />
            <SneakerSVG x={-2} y={-2} />
            <SneakerSVG x={16} y={-2} />
          </g>
        );
      }

      if (pose === "sit_floor") {
        return (
          <g>
            {/* Legs stretched diagonally sitting on ground */}
            <path
              d="M -24 -26 L 26 -24 C 36 -24 40 -14 34 -6 L -26 -6 Z"
              fill={AOER_V3_PALETTE.charcoal}
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.6}
              strokeLinejoin="round"
            />
            <SneakerSVG x={42} y={-2} angle={-14} />
            <SneakerSVG x={22} y={0} angle={-6} />
          </g>
        );
      }

      if (pose === "crouch") {
        return (
          <g>
            <path
              d="M -24 -44 Q 0 -64 26 -38 L 20 -14 L -22 -14 Z"
              fill={AOER_V3_PALETTE.charcoal}
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.6}
              strokeLinejoin="round"
            />
            <SneakerSVG x={-10} y={0} />
            <SneakerSVG x={14} y={0} />
          </g>
        );
      }

      const leftFootY = pose === "jump" ? -10 : leftSwingLift;
      const rightFootY = pose === "jump" ? -16 : rightSwingLift;

      if (isFemale && femaleOutfit === "skirt") {
        return (
          <g>
            {/* Back leg & sock scissoring naturally along walk axis */}
            <g transform={`rotate(${leftStrideAngle}, -9, -108)`}>
              <rect
                x={-16}
                y={-82}
                width={14}
                height={Math.max(42, 68 + leftFootY)}
                rx={5}
                fill={skinTone}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.4}
              />
              {/* Knee-high black sock */}
              <rect
                x={-16.5}
                y={-48 + leftFootY * 0.45}
                width={15}
                height={Math.max(24, 36 + leftFootY * 0.55)}
                rx={3}
                fill={AOER_V3_PALETTE.charcoal}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.4}
              />
              <SneakerSVG x={-9} y={leftFootY} angle={leftStrideAngle * 0.35} whiteMode={useWhiteSneakers} />
            </g>
            {/* Front leg & sock */}
            <g transform={`rotate(${rightStrideAngle}, 9, -108)`}>
              <rect
                x={2}
                y={-82}
                width={14}
                height={Math.max(42, 68 + rightFootY)}
                rx={5}
                fill={skinTone}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.4}
              />
              <rect
                x={1.5}
                y={-48 + rightFootY * 0.45}
                width={15}
                height={Math.max(24, 36 + rightFootY * 0.55)}
                rx={3}
                fill={AOER_V3_PALETTE.charcoal}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.4}
              />
              <SneakerSVG x={9} y={rightFootY} angle={rightStrideAngle * 0.35} whiteMode={useWhiteSneakers} />
            </g>
            {/* Pleated black skirt with subtle gait sway */}
            <g transform={`rotate(${strideSin * 2.5}, 0, -112)`}>
              <path
                d="M -23 -112 L 23 -112 L 34 -72 L -34 -72 Z"
                fill={AOER_V3_PALETTE.charcoal}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.6}
                strokeLinejoin="round"
              />
              <line x1={-12} y1={-106} x2={-16} y2={-74} stroke={AOER_V3_PALETTE.ink} strokeWidth={1.8} />
              <line x1={0} y1={-106} x2={0} y2={-74} stroke={AOER_V3_PALETTE.ink} strokeWidth={1.8} />
              <line x1={12} y1={-106} x2={16} y2={-74} stroke={AOER_V3_PALETTE.ink} strokeWidth={1.8} />
            </g>
          </g>
        );
      }

      // Baggy streetwear pants (dark charcoal or brown for Cheerful)
      return (
        <g>
          {/* Left pant leg */}
          <g transform={`rotate(${leftStrideAngle}, -10, -108)`}>
            <path
              d={`M -23 -112 L -1 -112 L 1 ${-16 + leftFootY} L -26 ${-16 + leftFootY} Z`}
              fill={pantsShadowColor}
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.6}
              strokeLinejoin="round"
            />
            <SneakerSVG x={-12} y={leftFootY} angle={leftStrideAngle * 0.32} whiteMode={useWhiteSneakers} />
          </g>
          {/* Right pant leg */}
          <g transform={`rotate(${rightStrideAngle}, 10, -108)`}>
            <path
              d={`M 1 -112 L 23 -112 L 26 ${-16 + rightFootY} L -1 ${-16 + rightFootY} Z`}
              fill={pantsColor}
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.6}
              strokeLinejoin="round"
            />
            <SneakerSVG x={13} y={rightFootY} angle={rightStrideAngle * 0.32} whiteMode={useWhiteSneakers} />
          </g>
        </g>
      );
    };

    // Determine dynamic arm keypoints based on Pose
    const torsoBaseY = -108 + bodyShiftY + breath;
    const renderArmsAndProps = () => {
      const sLX = -24;
      const sRX = 24;
      const sY = torsoBaseY - 56;

      switch (pose) {
        case "crossed":
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-30}
                elbowY={sY + 26}
                handX={12}
                handY={sY + 28}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
              <ArmLimb
                shoulderX={sRX}
                shoulderY={sY}
                elbowX={30}
                elbowY={sY + 24}
                handX={-12}
                handY={sY + 26}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
            </g>
          );

        case "point":
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-32}
                elbowY={sY + 26}
                handX={-24}
                handY={sY + 48}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
                isBehind
              />
              <ArmLimb
                shoulderX={sRX}
                shoulderY={sY}
                elbowX={52}
                elbowY={sY - 6}
                handX={78}
                handY={sY - 12}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
            </g>
          );

        case "wave": {
          const waveAngle = Math.sin(frame * 0.25) * 14;
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-34}
                elbowY={sY + 28}
                handX={-28}
                handY={sY + 52}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
              <g transform={`rotate(${waveAngle}, ${sRX}, ${sY})`}>
                <ArmLimb
                  shoulderX={sRX}
                  shoulderY={sY}
                  elbowX={46}
                  elbowY={sY - 26}
                  handX={56}
                  handY={sY - 56}
                  sleeveColor={sleeveColor}
                  trimColor={jacketTrim}
                />
              </g>
            </g>
          );
        }

        case "think":
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-32}
                elbowY={sY + 28}
                handX={-12}
                handY={sY + 42}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
              <ArmLimb
                shoulderX={sRX}
                shoulderY={sY}
                elbowX={34}
                elbowY={sY + 12}
                handX={12}
                handY={sY - 16}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
            </g>
          );

        case "phone":
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-30}
                elbowY={sY + 28}
                handX={-14}
                handY={sY + 44}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
                isBehind
              />
              <ArmLimb
                shoulderX={sRX}
                shoulderY={sY}
                elbowX={32}
                elbowY={sY + 26}
                handX={20}
                handY={sY + 8}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
              {/* Smartphone glowing */}
              <g transform={`translate(${24}, ${sY + 2}) rotate(-18)`}>
                <rect
                  x={-8}
                  y={-14}
                  width={16}
                  height={28}
                  rx={3.5}
                  fill={AOER_V3_PALETTE.ink}
                  stroke={AOER_V3_PALETTE.gold}
                  strokeWidth={1.6}
                />
                <rect x={-5.5} y={-11} width={11} height={21} rx={2} fill="#BBD9F7" />
              </g>
            </g>
          );

        case "tablet":
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-30}
                elbowY={sY + 28}
                handX={-6}
                handY={sY + 34}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
              <rect
                x={-8}
                y={sY + 8}
                width={32}
                height={40}
                rx={4}
                fill={AOER_V3_PALETTE.charcoal}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.2}
              />
              <AVGoldMonogram x={8} y={sY + 28} scale={0.48} strokeWidth={2.4} />
              <ArmLimb
                shoulderX={sRX}
                shoulderY={sY}
                elbowX={34}
                elbowY={sY + 26}
                handX={24}
                handY={sY + 34}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
            </g>
          );

        case "laptop":
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-28}
                elbowY={sY + 26}
                handX={-4}
                handY={sY + 36}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
                isBehind
              />
              {/* Open laptop held clearly in view */}
              <g transform={`translate(26, ${sY + 26})`}>
                <polygon
                  points="-20,0 18,-4 28,-32 -10,-28"
                  fill={AOER_V3_PALETTE.charcoal}
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={2.4}
                />
                <AVGoldMonogram x={5} y={-17} scale={0.48} strokeWidth={2.4} />
                <polygon
                  points="-26,8 16,8 18,-2 -20,0"
                  fill={AOER_V3_PALETTE.slateDark}
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={2.2}
                />
              </g>
              <ArmLimb
                shoulderX={sRX}
                shoulderY={sY}
                elbowX={34}
                elbowY={sY + 22}
                handX={16}
                handY={sY + 34}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
            </g>
          );

        case "coffee":
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-32}
                elbowY={sY + 28}
                handX={-24}
                handY={sY + 52}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
                isBehind
              />
              {/* Coffee Cup AV */}
              <g transform={`translate(26, ${sY + 12})`}>
                <path
                  d="M -9 -10 L 9 -10 L 6 12 L -6 12 Z"
                  fill={AOER_V3_PALETTE.charcoal}
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={2.2}
                />
                <rect x={-10.5} y={-13} width={21} height={4.5} rx={1.5} fill={AOER_V3_PALETTE.cream} stroke={AOER_V3_PALETTE.ink} strokeWidth={1.8} />
                <AVGoldMonogram x={0} y={1} scale={0.34} strokeWidth={2.2} />
                {/* Gentle steam */}
                <path
                  d={`M -3 -16 Q ${-6 + Math.sin(frame * 0.14) * 3} -24 -2 -30`}
                  fill="none"
                  stroke={AOER_V3_PALETTE.cream}
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  opacity={0.75}
                />
              </g>
              <ArmLimb
                shoulderX={sRX}
                shoulderY={sY}
                elbowX={34}
                elbowY={sY + 26}
                handX={26}
                handY={sY + 14}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
            </g>
          );

        case "camera":
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-32}
                elbowY={sY + 16}
                handX={-4}
                handY={sY - 12}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
              <ArmLimb
                shoulderX={sRX}
                shoulderY={sY}
                elbowX={34}
                elbowY={sY + 16}
                handX={14}
                handY={sY - 12}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
              {/* Compact camera held near eyes */}
              <g transform={`translate(10, ${sY - 16})`}>
                <rect x={-14} y={-10} width={28} height={20} rx={4} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
                <circle cx={4} cy={0} r={7.5} fill={AOER_V3_PALETTE.slateDark} stroke={AOER_V3_PALETTE.gold} strokeWidth={2} />
                <circle cx={4} cy={0} r={3.2} fill="#7CAAD9" />
              </g>
            </g>
          );

        case "jump":
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-42}
                elbowY={sY - 18}
                handX={-46}
                handY={sY - 46}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
              <ArmLimb
                shoulderX={sRX}
                shoulderY={sY}
                elbowX={42}
                elbowY={sY - 18}
                handX={46}
                handY={sY - 46}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
            </g>
          );

        case "sit_block":
        case "crouch":
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-24}
                elbowY={sY + 34}
                handX={-6}
                handY={sY + 32}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
              <ArmLimb
                shoulderX={sRX}
                shoulderY={sY}
                elbowX={26}
                elbowY={sY + 34}
                handX={6}
                handY={sY + 32}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
            </g>
          );

        case "walk":
        case "run": {
          // Cross-body counter-swing along walking direction with bent elbow lift
          const amp = pose === "run" ? 24 : 15;
          const leftFwd = -strideSin * amp;
          const rightFwd = strideSin * amp;
          const leftElbowLift = Math.max(0, -strideSin) * (pose === "run" ? 12 : 6);
          const rightElbowLift = Math.max(0, strideSin) * (pose === "run" ? 12 : 6);
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-24 + leftFwd * 0.55}
                elbowY={sY + 24 - leftElbowLift * 0.4}
                handX={-18 + leftFwd * 1.15}
                handY={sY + 46 - leftElbowLift}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
                isBehind
              />
              <ArmLimb
                shoulderX={sRX}
                shoulderY={sY}
                elbowX={24 + rightFwd * 0.55}
                elbowY={sY + 24 - rightElbowLift * 0.4}
                handX={18 + rightFwd * 1.15}
                handY={sY + 46 - rightElbowLift}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
            </g>
          );
        }

        default: {
          // Subtle living micro-sway in idle/back/sit_floor
          const idleSway = Math.sin(frame * 0.06) * 1.6;
          const hand = performance?.hand ?? 0;
          return (
            <g>
              <ArmLimb
                shoulderX={sLX}
                shoulderY={sY}
                elbowX={-34 - idleSway}
                elbowY={sY + 26}
                handX={-24}
                handY={sY + 48 + idleSway * 0.6}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
              <ArmLimb
                shoulderX={sRX}
                shoulderY={sY}
                elbowX={34 + idleSway + hand * 8}
                elbowY={sY + 26 - hand * 8}
                handX={24 + hand * 27}
                handY={sY + 48 + idleSway * 0.6 - hand * 42}
                sleeveColor={sleeveColor}
                trimColor={jacketTrim}
                shortSleeve={shortSleeveMode}
                skinColor={skinTone}
              />
            </g>
          );
        }
      }
    };

    const headCenterY = torsoBaseY - 108;
    const isBlinking =
      expression !== "closed" &&
      expression !== "happy" &&
      frame % 125 >= 118 &&
      frame % 125 <= 122;

    // =========================================================================
    // TRUE 2D SIDE-PROFILE RENDERER (active on `walk`, `run`, or `view="side"`)
    // Matches `references/aoerverse-character-sheet-03-friends.jpg` side gait.
    // =========================================================================
    if (!isBack && activeView === "side") {
      const isMoving = pose === "walk" || pose === "run";
      const sideArmAmp = pose === "run" ? 26 : pose === "walk" ? 13 : 0;
      const sidePocketIdle = pose === "idle";
      const sBaseY = -108 + bodyShiftY + breath * 0.7;
      const sHeadY = sBaseY - 106;

      // Smooth curved 2-segment side-profile leg solver (no harsh knee snaps or floating heels)
      const renderSideLeg = (legPhase: number, hipX: number, legColor: string) => {
        const s = isMoving ? Math.sin(legPhase) : 0;
        const c = isMoving ? Math.cos(legPhase) : -1;
        const hipAmpRad = ((pose === "run" ? 25 : 13.5) * Math.PI) / 180;
        const hipRad = s * hipAmpRad;

        const maxKneeRad = ((pose === "run" ? 34 : 18) * Math.PI) / 180;
        const pushKneeRad = ((pose === "run" ? 22 : 10) * Math.PI) / 180;
        const kneeBendRad = isMoving
          ? (3 * Math.PI) / 180 +
            Math.max(0, c) * maxKneeRad +
            Math.max(0, -s) * pushKneeRad * 0.55
          : 0;

        const thighLen = 47;
        const shinLen = 46;
        const hipY = -108 + bodyShiftY * 0.4;
        const kneeX = hipX + thighLen * Math.sin(hipRad);
        const kneeY = hipY + thighLen * Math.cos(hipRad);
        const shinRad = hipRad - kneeBendRad;
        const ankleX = kneeX + shinLen * Math.sin(shinRad);

        // Soft continuous ground clearance curve (0px on stance, gentle arc lift on swing)
        const swingLift = isMoving
          ? Math.pow(Math.max(0, c), 1.25) * (pose === "run" ? 9 : 4.5)
          : 0;
        const footY = -swingLift;
        const ankleY = footY - 15;

        // Subtle heel-strike to push-off pitch
        const footPitchDeg = isMoving
          ? s * -4.5 + Math.max(0, -s) * 7.5
          : 0;

        return (
          <g>
            {isFemale && femaleOutfit === "skirt" ? (
              <>
                <path
                  d={`M ${hipX} ${hipY + 14} Q ${kneeX} ${kneeY} ${ankleX} ${kneeY + (ankleY - kneeY) * 0.52}`}
                  fill="none"
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={17}
                  strokeLinecap="butt"
                />
                <path
                  d={`M ${hipX} ${hipY + 14} Q ${kneeX} ${kneeY} ${ankleX} ${kneeY + (ankleY - kneeY) * 0.52}`}
                  fill="none"
                  stroke={skinTone}
                  strokeWidth={12}
                  strokeLinecap="butt"
                />
                <path
                  d={`M ${kneeX + (ankleX - kneeX) * 0.48} ${kneeY + (ankleY - kneeY) * 0.48} L ${ankleX} ${ankleY + 3}`}
                  fill="none"
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={17.5}
                  strokeLinecap="butt"
                />
                <path
                  d={`M ${kneeX + (ankleX - kneeX) * 0.48} ${kneeY + (ankleY - kneeY) * 0.48} L ${ankleX} ${ankleY + 3}`}
                  fill="none"
                  stroke={AOER_V3_PALETTE.charcoal}
                  strokeWidth={12.5}
                  strokeLinecap="butt"
                />
              </>
            ) : (
              <>
                {/* Smooth quadratic curve trouser silhouette with flat cuff sitting cleanly over sneaker */}
                <path
                  d={`M ${hipX} ${hipY - 2} Q ${kneeX + 2} ${kneeY} ${ankleX} ${ankleY + 4}`}
                  fill="none"
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={27.5}
                  strokeLinecap="butt"
                  strokeLinejoin="round"
                />
                <path
                  d={`M ${hipX} ${hipY - 2} Q ${kneeX + 2} ${kneeY} ${ankleX} ${ankleY + 4}`}
                  fill="none"
                  stroke={legColor}
                  strokeWidth={22}
                  strokeLinecap="butt"
                  strokeLinejoin="round"
                />
                <circle cx={hipX} cy={hipY - 2} r={11} fill={legColor} />
              </>
            )}
            <SneakerSVG
              x={ankleX + 2}
              y={footY}
              angle={footPitchDeg}
              whiteMode={useWhiteSneakers}
            />
          </g>
        );
      };

      return (
        <g
          transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}
          opacity={opacity}
        >
          {showShadow && (
            <ellipse
              cx={0}
              cy={4}
              rx={isMoving ? 36 + Math.abs(strideSin) * 6 : 28}
              ry={8}
              fill="rgba(22, 26, 34, 0.22)"
            />
          )}

          <g transform={`rotate(${bodyTiltDeg}, 0, -40)`}>
            {/* Unified flowing long back hair cascade for female in side profile (connects seamlessly to crown) */}
            {isFemale && (
              <path
                d={`M -16 ${sHeadY - 38} C -38 ${sHeadY - 26}, -48 ${sHeadY + 28}, -48 ${sBaseY - 14} C -48 ${sBaseY + 2}, -42 ${sBaseY + 14 + hairSway * 0.35}, -32 ${sBaseY + 16 + hairSway * 0.45} C -20 ${sBaseY + 14}, -10 ${sBaseY + 8}, -6 ${sBaseY + 2} L -4 ${sHeadY - 24} Z`}
                fill={hairColor}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.6}
                strokeLinejoin="round"
              />
            )}

            {/* Back Arm */}
            <ArmLimb
              shoulderX={0}
              shoulderY={sBaseY - 54}
              elbowX={-4 - strideSin * sideArmAmp * 0.5}
              elbowY={sBaseY - 29}
              handX={
                sidePocketIdle ? -4 : -2 - strideSin * sideArmAmp * 1.15
              }
              handY={
                sidePocketIdle
                  ? sBaseY - 8
                  : sBaseY - 7 - Math.abs(strideSin) * 4.5
              }
              sleeveColor={sleeveColor}
              trimColor={jacketTrim}
              shortSleeve={shortSleeveMode}
              skinColor={skinTone}
              isBehind
            />

            {/* Back Leg (opposite phase by PI) */}
            {renderSideLeg(activePhase + Math.PI, -3, pantsShadowColor)}

            {/* Side Backpack */}
            {(backpack || pose === "run") && (
              <g transform={`translate(-22, ${sBaseY - 36})`}>
                <rect
                  x={-15}
                  y={-24}
                  width={26}
                  height={48}
                  rx={9}
                  fill={AOER_V3_PALETTE.charcoal}
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={2.5}
                />
                {hasAVBadge && (
                  <AVGoldMonogram x={-3} y={0} scale={0.42} strokeWidth={2.4} />
                )}
              </g>
            )}

            {/* Front Leg */}
            {renderSideLeg(activePhase, 3, pantsColor)}

            {/* Skirt flare in side view */}
            {isFemale && femaleOutfit === "skirt" && (
              <path
                d="M -18 -112 L 18 -112 L 26 -72 L -25 -72 Z"
                fill={AOER_V3_PALETTE.charcoal}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.6}
                strokeLinejoin="round"
              />
            )}

            {/* Side Torso */}
            <g transform={`translate(0, ${sBaseY})`}>
              <path
                d="M -16 -64 C -6 -68 10 -68 17 -62 L 19 -4 L -18 -4 Z"
                fill={jacketFill}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.8}
                strokeLinejoin="round"
              />
              {/* Draped hood hump at back for Male / Quiet */}
              {(isMaleAV || isQuiet) && (
                <path
                  d="M -16 -64 C -26 -62 -26 -46 -15 -44 Z"
                  fill={jacketFill}
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={2.4}
                  strokeLinejoin="round"
                />
              )}
              {/* White inner tee edge on Quiet open hoodie */}
              {isQuiet && (
                <path
                  d="M 10 -63 L 18 -62 L 19 -4 L 11 -4 Z"
                  fill="#F4F2ED"
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={1.8}
                />
              )}
              {/* Bottom hem trim for jackets (not t-shirt Cheerful) */}
              {!isCheerful && (
                <rect
                  x={-18}
                  y={-8}
                  width={37}
                  height={6}
                  rx={2}
                  fill={AOER_V3_PALETTE.charcoal}
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={1.8}
                />
              )}
              {/* Crossbody sling bag strap */}
              {slingBag && (
                <line
                  x1={-12}
                  y1={-62}
                  x2={14}
                  y2={-6}
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
              )}
              {hasAVBadge && (
                <AVGoldMonogram x={8} y={-36} scale={0.44} strokeWidth={2.5} />
              )}
            </g>

            {/* Front Arm */}
            <ArmLimb
              shoulderX={2}
              shoulderY={sBaseY - 54}
              elbowX={
                sidePocketIdle
                  ? -4
                  : 4 + strideSin * sideArmAmp * 0.55
              }
              elbowY={sBaseY - 28}
              handX={
                sidePocketIdle
                  ? 4
                  : pose === "coffee"
                    ? 24
                    : pose === "phone"
                      ? 22
                      : 6 + strideSin * sideArmAmp * 1.15
              }
              handY={
                sidePocketIdle
                  ? sBaseY - 6
                  : pose === "coffee" || pose === "phone"
                    ? sBaseY - 40
                    : sBaseY - 6 - Math.max(0, strideSin) * 8
              }
              sleeveColor={sleeveColor}
              trimColor={jacketTrim}
              shortSleeve={shortSleeveMode}
              skinColor={skinTone}
            />

            {/* Side Coffee Cup / Phone Prop */}
            {pose === "coffee" && (
              <g transform={`translate(28, ${sBaseY - 44})`}>
                <path
                  d="M -8 -10 L 8 -10 L 5 11 L -5 11 Z"
                  fill={AOER_V3_PALETTE.charcoal}
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={2.2}
                />
                <rect x={-9} y={-12.5} width={18} height={4} rx={1.5} fill={AOER_V3_PALETTE.cream} stroke={AOER_V3_PALETTE.ink} strokeWidth={1.8} />
              </g>
            )}
            {pose === "phone" && (
              <g transform={`translate(26, ${sBaseY - 46}) rotate(-18)`}>
                <rect x={-6} y={-12} width={12} height={24} rx={3} fill={AOER_V3_PALETTE.ink} stroke={AOER_V3_PALETTE.gold} strokeWidth={1.5} />
                <rect x={-4} y={-9} width={8} height={18} rx={2} fill="#BBD9F7" />
              </g>
            )}
            {unlitPhone && pose !== "phone" && pose !== "coffee" && (
              <g
                transform={`translate(${
                  sidePocketIdle ? 6 : 7 + strideSin * sideArmAmp * 1.15
                }, ${
                  sidePocketIdle ? sBaseY - 2 : sBaseY - 2 - Math.max(0, strideSin) * 8
                }) rotate(${sidePocketIdle ? 10 : strideSin * 20})`}
              >
                <rect
                  x={-4.5}
                  y={-9}
                  width={9}
                  height={18}
                  rx={2.5}
                  fill="#0B0E16"
                  stroke="#4B5568"
                  strokeWidth={1.8}
                />
              </g>
            )}

            {/* Neck */}
            <rect
              x={-6}
              y={sBaseY - 76}
              width={12}
              height={16}
              rx={4}
              fill={skinShadowTone}
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.2}
            />

            {/* Side-Profile Head (matches Sheet 04 Side & Walk Perspectives) */}
            <g transform={`translate(2, ${sHeadY}) rotate(${headTiltDeg})`}>
              {/* Smooth Rounded Chibi Side Profile */}
              <path
                d="M -34 -4 C -36 -34, -18 -44, 3 -44 C 24 -44, 35 -30, 35 -8 C 35 1, 39 7, 39 10 C 39 13, 35 14, 34 19 C 32 30, 19 36, 0 36 C -21 36, -33 22, -34 -4 Z"
                fill={skinTone}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.8}
              />
              {/* Small Side Ear */}
              <circle cx={-8} cy={8} r={5.4} fill={skinTone} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.1} />

              {/* Side Expression Eye, Blush & Mouth */}
              {(expression === "shy" || expression === "happy" || expression === "smile") && (
                <ellipse cx={16} cy={13} rx={5.8} ry={3.2} fill={AOER_V3_PALETTE.blush} />
              )}
              {isBlinking || expression === "closed" ? (
                <path d="M 15 3 Q 20 7 25 3" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} fill="none" strokeLinecap="round" />
              ) : expression === "happy" ? (
                <path d="M 15 4 Q 20 -3 25 4" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
              ) : (
                <g>
                  <ellipse cx={20} cy={3} rx={4.3} ry={expression === "sad" ? 5.8 : 6.5} fill={AOER_V3_PALETTE.ink} />
                  <circle cx={21.5} cy={0} r={1.7} fill={AOER_V3_PALETTE.white} />
                </g>
              )}
              {expression === "smile" || expression === "happy" ? (
                <path d="M 26 20 Q 30 24 33 19" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} fill="none" strokeLinecap="round" />
              ) : expression === "sad" || expression === "tired" ? (
                <path d="M 26 23 Q 29 19 32 22" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} fill="none" strokeLinecap="round" />
              ) : (
                <line x1={26} y1={21} x2={32} y2={21} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} strokeLinecap="round" />
              )}

              {/* Side-Profile Hair — Dedicated Silhouette for Female vs Male/Friends */}
              {isFemale ? (
                <>
                  {/* Seamless crown + side-swept bangs + delicate side-lock merging smoothly into back cascade */}
                  <path
                    d="M -42 30 C -44 -20, -24 -53, 4 -53 C 26 -53, 40 -34, 38 -8 Q 30 -12, 20 -9 Q 8 -6, -1 14 L -4 26 C -8 24, -10 10, -10 1 C -12 -2, -16 4, -17 18 L -28 34 Z"
                    fill={hairColor}
                  />
                  {/* Outer stroke only along top crown, bangs, side-lock & back edge (no horizontal seam across back hair!) */}
                  <path
                    d="M -42 28 C -44 -20, -24 -53, 4 -53 C 26 -53, 40 -34, 38 -8 Q 30 -12, 20 -9 Q 8 -6, -1 14 L -4 26 C -8 24, -10 10, -10 1"
                    fill="none"
                    stroke={AOER_V3_PALETTE.ink}
                    strokeWidth={2.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Soft crown highlight arc */}
                  <path
                    d="M -18 -38 Q 2 -43 18 -34"
                    fill="none"
                    stroke="#2B3240"
                    strokeWidth={3}
                    strokeLinecap="round"
                  />
                  {/* Signature gold triangle hairclip */}
                  <polygon
                    points="-2,-23 10,-26 7,-14"
                    fill="none"
                    stroke={AOER_V3_PALETTE.goldBright}
                    strokeWidth={2.6}
                    strokeLinejoin="round"
                  />
                </>
              ) : (
                <>
                  {/* Boy / Quiet / Cheerful side hair: layered crown, soft forehead bangs, sideburn & nape tufts */}
                  <path
                    d={`M -35 10 L -41 18 L -26 16 L -18 18 L -14 3 L -9 17 L -4 2 C 4 -10, 12 -4, 15 -2 L 21 -10 L 28 -3 L 38 -9 C 40 -34, 24 -54, 2 -54 C -24 -54, -42 -26, -37 6 Z`}
                    fill={hairColor}
                    stroke={AOER_V3_PALETTE.ink}
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                  />
                  {/* Subtle top tuft (ahoge) on male & cheerful */}
                  {!isQuiet && (
                    <path
                      d="M -4 -52 Q -1 -62 6 -54"
                      fill={hairColor}
                      stroke={AOER_V3_PALETTE.ink}
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                  <path
                    d="M -16 -39 Q 2 -44 16 -35"
                    fill="none"
                    stroke={isCheerful ? "#685549" : "#2B3240"}
                    strokeWidth={2.8}
                    strokeLinecap="round"
                  />
                </>
              )}
            </g>

            <OverheadReaction expression={expression} thought={thought} frame={frame} />
          </g>
        </g>
      );
    }

    return (
      <g
        transform={`translate(${x}, ${y}) scale(${scale * flipX}, ${scale})`}
        opacity={opacity}
      >
        {/* Ground shadow */}
        {showShadow && (
          <ellipse
            cx={0}
            cy={4}
            rx={pose === "jump" ? 28 : 42}
            ry={8.5}
            fill="rgba(22, 26, 34, 0.22)"
          />
        )}

        {/* Whole Articulated Character Rig */}
        <g transform={`rotate(${bodyTiltDeg}, 0, -40)`}>
          {/* Long flowing back hair for female BEFORE torso so shoulders sit in front (except in back pose) */}
          {isFemale && !isBack && (
            <path
              d={`M -44 ${headCenterY - 10} C -56 ${headCenterY + 35}, -58 ${headCenterY + 95}, -46 ${torsoBaseY + 12} Q -18 ${torsoBaseY + 24 + hairSway} 4 ${torsoBaseY + 14} Q 26 ${torsoBaseY + 22 - hairSway} 48 ${torsoBaseY + 10} C 56 ${headCenterY + 90}, 54 ${headCenterY + 35}, 44 ${headCenterY - 10} Z`}
              fill={AOER_V3_PALETTE.ink}
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          )}

          {/* Optional AV Backpack behind torso */}
          {(backpack || pose === "run") && !isBack && (
            <rect
              x={-35}
              y={torsoBaseY - 62}
              width={24}
              height={46}
              rx={7}
              fill={AOER_V3_PALETTE.charcoal}
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.4}
            />
          )}

          {/* Legs stay planted at ground y=0 during walk/run; lift only on jump */}
          <g
            transform={`translate(0, ${pose === "jump" ? bodyShiftY : 0})`}
          >
            {renderLegs()}
          </g>

          {/* Torso & Jacket */}
          <g transform={`translate(0, ${torsoBaseY})`}>
            {/* Outer Jacket / Hoodie */}
            <path
              d="M -25 -64 C -14 -68 14 -68 25 -64 L 30 -4 L -30 -4 Z"
              fill={jacketFill}
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.8}
              strokeLinejoin="round"
            />

            {!isBack ? (
              <>
                {/* Inner Shirt / Hoodie opening (omitted for Cheerful t-shirt) */}
                {!isCheerful && (
                  <path
                    d={
                      isMaleAV
                        ? "M -11 -65 L 0 -10 L 11 -65 Z"
                        : isQuiet
                          ? "M -10 -65 L -8 -4 L 8 -4 L 10 -65 Z"
                          : "M -13 -65 L -11 -4 L 11 -4 L 13 -65 Z"
                    }
                    fill={
                      isMaleAV
                        ? "#9DA6B3"
                        : isQuiet
                          ? "#F4F2ED"
                          : AOER_V3_PALETTE.inkSoft
                    }
                    stroke={AOER_V3_PALETTE.ink}
                    strokeWidth={2.2}
                  />
                )}
                {/* Collar & Hem Trim */}
                <path
                  d="M -22 -64 Q 0 -54 22 -64"
                  fill="none"
                  stroke={isMaleAV ? AOER_V3_PALETTE.gold : AOER_V3_PALETTE.ink}
                  strokeWidth={3.2}
                />
                {!isCheerful && (
                  <rect
                    x={-29}
                    y={-8}
                    width={58}
                    height={6}
                    rx={2}
                    fill={AOER_V3_PALETTE.charcoal}
                    stroke={AOER_V3_PALETTE.ink}
                    strokeWidth={1.8}
                  />
                )}
                {/* Gold piping on AV male hoodie */}
                {isMaleAV && (
                  <line
                    x1={-12}
                    y1={-60}
                    x2={-11}
                    y2={-8}
                    stroke={AOER_V3_PALETTE.gold}
                    strokeWidth={1.8}
                  />
                )}
                {/* Chest AV Gold Monogram (AV Male/Female only) */}
                {hasAVBadge && (
                  <AVGoldMonogram
                    x={isMaleAV ? 19 : 21}
                    y={-36}
                    scale={0.54}
                    strokeWidth={2.8}
                  />
                )}
                {/* Crossbody sling bag strap */}
                {slingBag && (
                  <line
                    x1={-22}
                    y1={-63}
                    x2={24}
                    y2={-4}
                    stroke={AOER_V3_PALETTE.ink}
                    strokeWidth={5.2}
                    strokeLinecap="round"
                  />
                )}
              </>
            ) : (
              <>
                {/* Rear hoodie hood / collar */}
                {!isCheerful && (
                  <path
                    d="M -20 -64 Q 0 -46 20 -64 Q 0 -76 -20 -64 Z"
                    fill={
                      isMaleAV || isQuiet
                        ? AOER_V3_PALETTE.inkSoft
                        : AOER_V3_PALETTE.creamShadow
                    }
                    stroke={AOER_V3_PALETTE.ink}
                    strokeWidth={2.2}
                  />
                )}
                {/* Crossbody sling bag & strap on back */}
                {slingBag && (
                  <g>
                    <line
                      x1={-22}
                      y1={-62}
                      x2={24}
                      y2={-4}
                      stroke={AOER_V3_PALETTE.ink}
                      strokeWidth={5.5}
                      strokeLinecap="round"
                    />
                    <rect
                      x={12}
                      y={-22}
                      width={24}
                      height={22}
                      rx={5}
                      fill={AOER_V3_PALETTE.charcoal}
                      stroke={AOER_V3_PALETTE.ink}
                      strokeWidth={2.2}
                    />
                  </g>
                )}
                {/* Large rear gold AV monogram */}
                {hasAVBadge && (
                  <AVGoldMonogram x={0} y={-32} scale={1.1} strokeWidth={3} />
                )}
              </>
            )}
          </g>

          {/* Backpack full view on back pose */}
          {isBack && backpack && (
            <g transform={`translate(0, ${torsoBaseY - 34})`}>
              <rect
                x={-24}
                y={-26}
                width={48}
                height={52}
                rx={10}
                fill={AOER_V3_PALETTE.charcoal}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.6}
              />
              {hasAVBadge && (
                <AVGoldMonogram x={0} y={-2} scale={0.8} strokeWidth={2.6} />
              )}
            </g>
          )}

          {/* Arms + Props (skip overlay over back hair cleanly) */}
          {renderArmsAndProps()}

          {/* Neck */}
          <rect
            x={-7}
            y={torsoBaseY - 76}
            width={14}
            height={16}
            rx={4}
            fill={skinShadowTone}
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={2.2}
          />

          {/* Head Assembly */}
          <g transform={`translate(0, ${headCenterY}) rotate(${headTiltDeg})`}>
            {/* Ears */}
            <circle cx={-42} cy={4} r={7} fill={skinTone} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.3} />
            <circle cx={42} cy={4} r={7} fill={skinTone} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.3} />

            {/* Stylized Chibi Face Contour */}
            <path
              d="M -42 -4 C -44 -34, -22 -44, 0 -44 C 22 -44, 44 -34, 42 -4 C 41 24, 24 38, 0 38 C -24 38, -41 24, -42 -4 Z"
              fill={skinTone}
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.8}
            />

            {/* Dynamic Eyes + Mouth */}
            <ExpressionFace expression={expression} frame={frame} isBack={isBack} performance={performance} />

            {/* Hair Crown + Bangs */}
            {!isFemale ? (
              isBack ? (
                <path
                  d="M -46 -2 C -50 -36, -24 -58, 0 -58 C 24 -58, 50 -36, 46 -2 C 44 26, 26 42, 0 42 C -26 42, -44 26, -46 -2 Z"
                  fill={hairColor}
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={2.4}
                />
              ) : (
                <g>
                  <path
                    d="M -45 6 C -52 -24, -36 -52, -10 -56 L -4 -66 L 8 -55 C 32 -54, 52 -32, 46 6 L 38 -8 L 32 4 L 22 -14 L 12 2 L 2 -16 L -8 3 L -20 -14 L -32 4 L -38 -6 Z"
                    fill={hairColor}
                    stroke={AOER_V3_PALETTE.ink}
                    strokeWidth={2.2}
                    strokeLinejoin="round"
                  />
                  {/* Subtle specular hair highlight */}
                  <path
                    d="M -22 -36 Q -6 -44 12 -37"
                    fill="none"
                    stroke={hairHighlight}
                    strokeWidth={3.5}
                    strokeLinecap="round"
                  />
                </g>
              )
            ) : isBack ? (
              <g>
                <path
                  d={`M -48 -6 C -52 -40, -24 -56, 0 -56 C 24 -56, 52 -40, 48 -6 L 52 110 Q 0 124 -52 110 Z`}
                  fill={hairColor}
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={2.6}
                  strokeLinejoin="round"
                />
                {/* Subtle vertical sheen lines on rear long hair */}
                <path
                  d="M -26 6 Q -28 52 -30 96 M 0 2 Q 2 56 0 102 M 26 6 Q 28 52 30 96"
                  fill="none"
                  stroke="#2C3444"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
              </g>
            ) : (
              <g>
                {/* Female bangs + side locks */}
                <path
                  d="M -45 24 C -50 -26, -32 -55, 0 -55 C 32 -55, 50 -26, 45 24 L 36 16 L 34 -12 L 22 -8 L 12 -18 L 2 -7 L -10 -17 L -24 -8 L -35 -12 L -36 18 Z"
                  fill={hairColor}
                  stroke={AOER_V3_PALETTE.ink}
                  strokeWidth={2.2}
                  strokeLinejoin="round"
                />
                {/* Signature Gold Triangle Hairclip */}
                <polygon
                  points="20,-22 33,-26 29,-13"
                  fill="none"
                  stroke={AOER_V3_PALETTE.goldBright}
                  strokeWidth={2.8}
                  strokeLinejoin="round"
                />
                <path
                  d="M -20 -38 Q 0 -46 20 -38"
                  fill="none"
                  stroke={hairHighlight}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
              </g>
            )}
          </g>

          {/* Overhead Emote / Thought Symbol */}
          {!isBack && (
            <OverheadReaction
              expression={expression}
              thought={thought}
              frame={frame}
            />
          )}
        </g>
      </g>
    );
  }
);
