import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  AOER_V3_PALETTE,
  AOERCharacter,
  AVGoldMonogram,
} from "../shared/AOERCharacters2D";
import {
  AOERSkyBackdrop,
  AVBedroomNight,
  AVPropItem,
  AVSpeechBubble,
  AVStreetScene,
  AVWorkspaceRoom,
} from "../shared/AOEREnvironments2D";
import { AOERVERSEMinimalLockup } from "../shared/Surreal2D";

export interface AOERVERSE047Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

const DRAMA_FONTS = {
  sans: '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif',
  serif: '"Playfair Display", Georgia, serif',
};

const cl = (val: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, val));

const bubbleWin = (frame: number, start: number, end: number) => {
  const op = interpolate(frame, [start, start + 10, end - 10, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sc = interpolate(frame, [start, start + 10], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { op, sc };
};

/**
 * Interactive Chat Draft Card (Typing -> Hesitating -> Deleting)
 */
const ChatDraftCard: React.FC<{
  x: number;
  y: number;
  typedText: string;
  showCursor?: boolean;
  headerLabel?: string;
  muted?: boolean;
}> = ({
  x,
  y,
  typedText,
  showCursor = true,
  headerLabel = "Pesan",
  muted = false,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect
      x={-260}
      y={-125}
      width={520}
      height={250}
      rx={24}
      fill="rgba(18, 23, 33, 0.94)"
      stroke={AOER_V3_PALETTE.gold}
      strokeWidth={2.8}
    />
    {/* Top Bar */}
    <circle cx={-215} cy={-78} r={18} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.gold} strokeWidth={2} />
    <AVGoldMonogram x={-215} y={-78} scale={0.48} strokeWidth={2.5} />
    <text
      x={-182}
      y={-72}
      fontSize={20}
      fontWeight={700}
      fill={AOER_V3_PALETTE.cream}
      fontFamily={DRAMA_FONTS.sans}
    >
      {headerLabel}
    </text>
    <line x1={-236} y1={-46} x2={236} y2={-46} stroke="rgba(152,165,184,0.22)" strokeWidth={1.6} />

    {/* Draft Input Pill */}
    <rect
      x={-230}
      y={8}
      width={460}
      height={78}
      rx={20}
      fill="#111621"
      stroke="rgba(212, 168, 87, 0.45)"
      strokeWidth={2}
    />
    <text
      x={-206}
      y={54}
      fontSize={23}
      fontWeight={600}
      fill={muted ? AOER_V3_PALETTE.slateMid : AOER_V3_PALETTE.cream}
      fontFamily={DRAMA_FONTS.sans}
    >
      {typedText}
      {showCursor ? "|" : ""}
    </text>

    {/* Send Icon Circle (inactive / muted) */}
    <circle cx={194} cy={47} r={22} fill={typedText && !muted ? AOER_V3_PALETTE.gold : "#262F3F"} />
    <polygon
      points="187,39 205,47 187,55 190,47"
      fill={typedText && !muted ? AOER_V3_PALETTE.ink : AOER_V3_PALETTE.slateMid}
    />
  </g>
);

/**
 * Minimal Social Media Feed Card (Scene 04)
 */
const SocialUpdateCard: React.FC<{
  x: number;
  y: number;
  handle: string;
  caption: string;
  variant: "coffee_sunset" | "city_evening";
}> = ({ x, y, handle, caption, variant }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect
      x={-175}
      y={-155}
      width={350}
      height={310}
      rx={22}
      fill="rgba(21, 26, 36, 0.94)"
      stroke={AOER_V3_PALETTE.gold}
      strokeWidth={2.5}
    />
    {/* Header */}
    <circle cx={-136} cy={-118} r={14} fill={AOER_V3_PALETTE.slateDark} stroke={AOER_V3_PALETTE.gold} strokeWidth={1.8} />
    <text x={-112} y={-113} fontSize={17} fontWeight={700} fill={AOER_V3_PALETTE.cream} fontFamily={DRAMA_FONTS.sans}>
      {handle}
    </text>

    {/* Photo Window */}
    <rect x={-148} y={-88} width={296} height={174} rx={14} fill={variant === "coffee_sunset" ? "#6C5663" : "#22304A"} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
    {variant === "coffee_sunset" ? (
      <g>
        <rect x={-148} y={-88} width={296} height={174} rx={14} fill="#D89378" opacity={0.45} />
        <circle cx={58} cy={-38} r={24} fill="#F4C58D" opacity={0.85} />
        <rect x={-148} y={30} width={296} height={56} fill="#3E322C" />
        <AVPropItem kind="cafe_cup" x={-40} y={14} scale={0.78} />
      </g>
    ) : (
      <g>
        <rect x={-108} y={-18} width={44} height={104} fill="#344666" />
        <rect x={-52} y={-48} width={56} height={134} fill="#2A3A55" />
        <rect x={16} y={-28} width={50} height={114} fill="#3A4F72" />
        <rect x={78} y={-6} width={38} height={92} fill="#2D3D59" />
        <circle cx={-92} cy={-56} r={12} fill="#EFE6D2" opacity={0.8} />
      </g>
    )}

    {/* Caption */}
    <text x={-144} y={118} fontSize={18} fontWeight={600} fill={AOER_V3_PALETTE.slateLight} fontFamily={DRAMA_FONTS.sans}>
      {caption}
    </text>
  </g>
);

/**
 * Keepsake Box Storing Old Photo (Scene 05)
 */
const PhotoMemoryBox: React.FC<{
  x: number;
  y: number;
  closeProgress: number;
}> = ({ x, y, closeProgress }) => {
  const lidY = interpolate(closeProgress, [0, 1], [-58, -32]);
  const lidRot = interpolate(closeProgress, [0, 1], [-14, 0]);
  const photoY = interpolate(closeProgress, [0, 0.75], [-66, -12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const photoOp = interpolate(closeProgress, [0.55, 0.9], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-165} y={-125} width={330} height={240} rx={22} fill="rgba(18, 22, 32, 0.92)" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.5} />
      {/* Sliding Old Polaroid */}
      <g transform={`translate(0, ${photoY}) rotate(-4)`} opacity={photoOp}>
        <rect x={-44} y={-36} width={88} height={68} rx={6} fill="#F5EFE4" stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
        <rect x={-36} y={-28} width={72} height={44} rx={3} fill="#D89378" opacity={0.75} />
        <circle cx={-12} cy={-8} r={7} fill={AOER_V3_PALETTE.ink} />
        <circle cx={12} cy={-8} r={7} fill={AOER_V3_PALETTE.ink} />
      </g>
      {/* Box Base */}
      <rect x={-105} y={-16} width={210} height={86} rx={10} fill="#6F5340" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
      <AVGoldMonogram x={0} y={26} scale={0.82} strokeWidth={2.4} />
      {/* Box Lid */}
      <rect
        x={-112}
        y={lidY}
        width={224}
        height={26}
        rx={7}
        fill="#8A6952"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.6}
        transform={`rotate(${lidRot}, -105, -16)`}
      />
      <text x={0} y={96} textAnchor="middle" fontSize={16} fontWeight={600} fill={AOER_V3_PALETTE.slateLight} fontFamily={DRAMA_FONTS.sans}>
        Disimpan dalam kenangan
      </text>
    </g>
  );
};

export const AOERVERSE047: React.FC<AOERVERSE047Props> = ({
  showSafeZoneGuide = false,
  enableMusic = false,
}) => {
  const frame = useCurrentFrame();

  // =========================================================================
  // SCENE OPACITIES — Total 3150 frames (105.00s = 1m 45s @ 30 FPS)
  // =========================================================================
  const s1Op = interpolate(frame, [0, 18, 550, 576], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s2Op = interpolate(frame, [554, 578, 1002, 1026], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s3Op = interpolate(frame, [1004, 1028, 1482, 1506], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s4Op = interpolate(frame, [1484, 1508, 1962, 1986], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s5Op = interpolate(frame, [1964, 1988, 2472, 2496], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s6Op = interpolate(frame, [2474, 2498, 3045, 3065], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Scene 01 Beats: 0..270 sitting facing each other, 270..576 walking apart on sidewalk
  const s1SitOp = interpolate(frame, [0, 18, 250, 276], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s1WalkOp = interpolate(frame, [252, 278, 550, 576], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s1MaleX = interpolate(frame, [260, 570], [600, 910], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s1FemaleX = interpolate(frame, [260, 570], [480, 170], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s1ZoomOut = interpolate(frame, [270, 570], [1.02, 0.90], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Scene 03 Beats: 1020..1205 female hesitating, 1205..1500 male typing -> pausing -> deleting
  const s3FemaleBeat = frame < 1205;
  const fullDraft = "Hai, apa kabar sekarang?";
  let draftChars = 0;
  if (frame >= 1230 && frame < 1290) {
    draftChars = Math.round(interpolate(frame, [1230, 1288], [0, fullDraft.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  } else if (frame >= 1290 && frame < 1345) {
    draftChars = fullDraft.length;
  } else if (frame >= 1345) {
    draftChars = Math.round(interpolate(frame, [1345, 1405], [fullDraft.length, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  }
  const typedMsg = draftChars > 0 ? fullDraft.slice(0, draftChars) : "Tulis pesan...";
  const isDraftMuted = draftChars === 0;
  const cursorBlink = Math.floor(frame / 12) % 2 === 0 && frame >= 1230 && frame <= 1435;

  // Scene 05: Cewek stores photo (close progress), Cowok walks past AV Cafe & pauses briefly
  const s5BoxClose = cl((frame - 2040) / 110);
  const s5MaleWalkPause = frame >= 2295 && frame <= 2350;
  let s5MaleX = 240;
  if (frame < 2295) {
    s5MaleX = interpolate(frame, [1988, 2295], [240, 515], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  } else if (frame <= 2350) {
    s5MaleX = 515;
  } else {
    s5MaleX = interpolate(frame, [2350, 2496], [515, 760], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  }

  // Scene 06: Walking separately away + zoom out -> dark fade -> ending text -> outro lockup
  const s6FemaleX = interpolate(frame, [2490, 2930], [455, 130], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s6MaleX = interpolate(frame, [2490, 2930], [625, 950], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s6CameraZoomOut = interpolate(frame, [2520, 2935], [1.0, 0.78], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const finalDarkFade = interpolate(frame, [2895, 2940], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const endingTextOp = interpolate(frame, [2932, 2955, 3032, 3052], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Official Outro Lockup (3045..3150)
  const outroOp = interpolate(frame, [3045, 3064, 3132, 3150], [0, 1, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const outroProg = cl((frame - 3045) / 55);

  const watermarkOpacity =
    frame >= 2895
      ? 0
      : interpolate(frame, [20, 45], [0, 0.44], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0E14", overflow: "hidden" }}>
      {/* =====================================================================
          SCENE 01 — PERPISAHAN (0 - 570)
      ===================================================================== */}
      {s1Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s1Op }}>
          {/* Beat 1: Sitting Facing Each Other in Sunset Cafe */}
          {s1SitOp > 0.001 && (
            <AbsoluteFill style={{ opacity: s1SitOp }}>
              <AOERSkyBackdrop timeOfDay="sunset" horizonY={840} showCity frame={frame} />
              <AbsoluteFill>
                <svg viewBox="0 0 1080 1920" width="100%" height="100%">
                  {/* Cafe Wall Framing Window */}
                  <path
                    d="M 0 0 H 1080 V 1420 H 0 Z M 110 210 H 970 V 870 H 110 Z"
                    fill="#342C2B"
                    fillRule="evenodd"
                  />
                  <rect x={110} y={210} width={860} height={660} fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={6} />
                  <line x1={396} y1={210} x2={396} y2={870} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
                  <line x1={684} y1={210} x2={684} y2={870} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
                  {/* Cafe Floor */}
                  <rect x={0} y={1420} width={1080} height={500} fill="#252124" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

                  {/* Two Cafe Chairs Facing Each Other */}
                  <g transform="translate(340, 1420)">
                    <rect x={-56} y={-205} width={18} height={205} rx={4} fill="#5C4436" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                    <rect x={-52} y={-95} width={98} height={18} rx={4} fill="#6E5242" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                    <rect x={28} y={-77} width={14} height={77} fill="#5C4436" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                  </g>
                  <g transform="translate(740, 1420)">
                    <rect x={38} y={-205} width={18} height={205} rx={4} fill="#5C4436" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                    <rect x={-46} y={-95} width={98} height={18} rx={4} fill="#6E5242" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                    <rect x={-42} y={-77} width={14} height={77} fill="#5C4436" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                  </g>

                  {/* Male & Female Sitting Facing Each Other */}
                  <AOERCharacter character="male" pose="sit_block" expression="sad" facing="right" x={375} y={1420} scale={1.65} frame={frame} />
                  <AOERCharacter character="female" pose="sit_block" expression="sad" facing="left" x={705} y={1420} scale={1.62} frame={frame + 12} />

                  {/* Cafe Table in Foreground Center + 2 Cups */}
                  <g transform="translate(540, 1420)">
                    <rect x={-125} y={-158} width={250} height={18} rx={5} fill="#7B5E4A" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
                    <rect x={-12} y={-140} width={24} height={134} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                    <rect x={-64} y={-10} width={128} height={10} rx={4} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
                  </g>
                  <AVPropItem kind="cafe_cup" x={470} y={1242} scale={0.76} />
                  <AVPropItem kind="cafe_cup" x={610} y={1242} scale={0.76} />
                </svg>
              </AbsoluteFill>
            </AbsoluteFill>
          )}

          {/* Beat 2: Walking in Opposite Directions on Wide Sunset Sidewalk */}
          {s1WalkOp > 0.001 && (
            <AbsoluteFill style={{ opacity: s1WalkOp }}>
              <AOERSkyBackdrop timeOfDay="sunset" horizonY={1320} showCity frame={frame} />
              <AbsoluteFill>
                <svg viewBox="0 0 1080 1920" width="100%" height="100%">
                  <g transform={`translate(540, 1420) scale(${s1ZoomOut}) translate(-540, -1420)`}>
                    <rect x={-540} y={1420} width={2160} height={850} fill="#252A36" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                    <g transform="translate(-1080, 0)">
                      <AVStreetScene y={1420} timeOfDay="sunset" />
                    </g>
                    <AVStreetScene y={1420} timeOfDay="sunset" />
                    <g transform="translate(1080, 0)">
                      <AVStreetScene y={1420} timeOfDay="sunset" />
                    </g>

                    <AOERCharacter
                      character="female"
                      pose="walk"
                      view="side"
                      facing="left"
                      expression="sad"
                      x={s1FemaleX}
                      y={1440}
                      scale={1.58}
                      frame={frame + 8}
                    />
                    <AOERCharacter
                      character="male"
                      pose="walk"
                      view="side"
                      facing="right"
                      expression="tired"
                      x={s1MaleX}
                      y={1456}
                      scale={1.64}
                      frame={frame}
                    />
                  </g>
                </svg>
              </AbsoluteFill>
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 02 — KEBIASAAN YANG HILANG (570 - 1020)
      ===================================================================== */}
      {s2Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s2Op }}>
          {/* Top Panel: Cowok Baru Pulang & Refleks Buka Chat */}
          <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 956, overflow: "hidden" }}>
            <AOERSkyBackdrop timeOfDay="night" horizonY={1200} showCity frame={frame} />
            <AbsoluteFill>
              <svg viewBox="0 560 1080 956" width="100%" height="100%">
                <path d="M 0 560 H 1080 V 1420 H 0 Z M 120 650 H 960 V 1090 H 120 Z" fill="#1F2737" fillRule="evenodd" />
                <rect x={120} y={650} width={840} height={440} fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
                <rect x={0} y={1420} width={1080} height={150} fill="#141925" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                {/* Entry Console & Warm Table Lamp on Left */}
                <g transform="translate(185, 1420)">
                  <rect x={-55} y={-110} width={110} height={110} rx={5} fill="#362E2B" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
                  <line x1={0} y1={-110} x2={0} y2={-165} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
                  <polygon points="-24,-165 24,-165 16,-195 -16,-195" fill="#F0C272" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
                </g>
                <AOERCharacter character="male" pose="phone" expression="tired" backpack x={375} y={1444} scale={1.66} frame={frame} />
                <ChatDraftCard
                  x={705}
                  y={1080}
                  typedText="Udah sampai rumah..."
                  headerLabel="Chat Lama"
                  showCursor={Math.floor(frame / 14) % 2 === 0}
                />
              </svg>
            </AbsoluteFill>
          </div>

          {/* Bottom Panel: Cewek Makan Sendirian di Meja Biasa Mereka */}
          <div style={{ position: "absolute", top: 964, left: 0, width: 1080, height: 956, overflow: "hidden" }}>
            <AOERSkyBackdrop timeOfDay="night" horizonY={1220} showCity frame={frame} />
            <AbsoluteFill>
              <svg viewBox="0 560 1080 956" width="100%" height="100%">
                <path d="M 0 560 H 1080 V 1420 H 0 Z M 130 650 H 950 V 1090 H 130 Z" fill="#2A262B" fillRule="evenodd" />
                <rect x={130} y={650} width={820} height={440} fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
                <rect x={0} y={1420} width={1080} height={150} fill="#1E1B20" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

                {/* Empty Chair on Left Side */}
                <g transform="translate(230, 1420)">
                  <rect x={-48} y={-190} width={16} height={190} rx={4} fill="#5C4436" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
                  <rect x={-44} y={-90} width={88} height={16} rx={4} fill="#6E5242" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
                  <rect x={28} y={-74} width={14} height={74} fill="#5C4436" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
                </g>
                {/* Female Chair on Right */}
                <g transform="translate(558, 1420)">
                  <rect x={34} y={-190} width={16} height={190} rx={4} fill="#5C4436" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
                  <rect x={-42} y={-90} width={88} height={16} rx={4} fill="#6E5242" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
                  <rect x={-40} y={-74} width={14} height={74} fill="#5C4436" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
                </g>

                <AOERCharacter character="female" pose="sit_block" expression="sad" facing="left" x={535} y={1420} scale={1.6} frame={frame} />

                {/* Dining Table in Front of Female & Empty Seat */}
                <g transform="translate(382, 1420)">
                  <rect x={-110} y={-152} width={220} height={16} rx={4} fill="#7B5E4A" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
                  <rect x={-10} y={-136} width={20} height={128} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
                  <rect x={-52} y={-8} width={104} height={8} rx={3} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
                  {/* Dinner Plate */}
                  <ellipse cx={28} cy={-156} rx={36} ry={6} fill="#EFE7D9" stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
                  {/* Small Lit Phone Beside Plate */}
                  <polygon points="56,-152 84,-152 90,-160 62,-160" fill="#89B4E8" stroke={AOER_V3_PALETTE.ink} strokeWidth={1.8} />
                </g>
                <AVPropItem kind="cafe_cup" x={335} y={1248} scale={0.72} />

                {/* Contact Search Overlay Card */}
                <g transform="translate(815, 1085)">
                  <rect x={-165} y={-72} width={330} height={144} rx={20} fill="rgba(18, 23, 33, 0.94)" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.5} />
                  <rect x={-138} y={-38} width={276} height={46} rx={12} fill="#111621" stroke="rgba(152,165,184,0.35)" strokeWidth={1.8} />
                  <circle cx={-112} cy={-15} r={8} fill="none" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.4} />
                  <line x1={-106} y1={-9} x2={-100} y2={-3} stroke={AOER_V3_PALETTE.gold} strokeWidth={2.4} strokeLinecap="round" />
                  <text x={-86} y={-9} fontSize={18} fontWeight={600} fill={AOER_V3_PALETTE.cream} fontFamily={DRAMA_FONTS.sans}>
                    Cari nama...
                  </text>
                  <text x={0} y={42} textAnchor="middle" fontSize={15} fontWeight={600} fill={AOER_V3_PALETTE.slateLight} fontFamily={DRAMA_FONTS.sans}>
                    Kebiasaan yang belum hilang
                  </text>
                </g>
              </svg>
            </AbsoluteFill>
          </div>

          <div style={{ position: "absolute", top: 956, left: 0, width: 1080, height: 8, backgroundColor: AOER_V3_PALETTE.gold }} />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 03 — PESAN YANG DIHAPUS (1020 - 1500)
      ===================================================================== */}
      {s3Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s3Op }}>
          {s3FemaleBeat ? (
            <>
              <AVBedroomNight floorY={1420} />
              <AbsoluteFill>
                <svg viewBox="0 0 1080 1920" width="100%" height="100%">
                  <AOERCharacter character="female" pose="phone" expression="sad" facing="left" x={495} y={1420} scale={1.74} frame={frame} />
                  {frame >= 1055 && frame <= 1190 && (
                    <AVSpeechBubble
                      x={685}
                      y={940}
                      width={275}
                      height={84}
                      lines={["Hubungi lagi,", "jangan ya...?"]}
                      fontSize={21}
                      tail="left"
                      opacity={bubbleWin(frame, 1055, 1190).op}
                      scale={bubbleWin(frame, 1055, 1190).sc}
                    />
                  )}
                </svg>
              </AbsoluteFill>
            </>
          ) : (
            <>
              <AVWorkspaceRoom timeOfDay="night" floorY={1420} />
              <AbsoluteFill>
                <svg viewBox="0 0 1080 1920" width="100%" height="100%">
                  <AVPropItem kind="cafe_cup" x={380} y={1252} scale={0.78} />
                  <AOERCharacter character="male" pose="sit_block" expression="tired" x={580} y={1420} scale={1.7} frame={frame} />
                  <ChatDraftCard
                    x={540}
                    y={510}
                    typedText={typedMsg}
                    showCursor={cursorBlink}
                    muted={isDraftMuted}
                    headerLabel="Pesan yang Dihapus"
                  />
                </svg>
              </AbsoluteFill>
            </>
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 04 — MELIHAT DARI JAUH (1500 - 1980)
      ===================================================================== */}
      {s4Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s4Op }}>
          {/* Top Panel: Cowok Tersenyum Melihat Update Cewek */}
          <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 956, overflow: "hidden" }}>
            <AOERSkyBackdrop timeOfDay="night" horizonY={1200} showCity frame={frame} />
            <AbsoluteFill>
              <svg viewBox="0 560 1080 956" width="100%" height="100%">
                <path d="M 0 560 H 1080 V 1420 H 0 Z M 120 650 H 960 V 1090 H 120 Z" fill="#1F2737" fillRule="evenodd" />
                <rect x={120} y={650} width={840} height={440} fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
                <rect x={0} y={1420} width={1080} height={150} fill="#141925" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                {/* Cozy Sofa Silhouette on Left */}
                <g transform="translate(275, 1420)">
                  <rect x={-135} y={-135} width={270} height={75} rx={16} fill="#313E54" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
                  <rect x={-148} y={-95} width={34} height={82} rx={10} fill="#2A3548" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
                  <rect x={114} y={-95} width={34} height={82} rx={10} fill="#2A3548" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
                  <rect x={-120} y={-68} width={240} height={54} rx={8} fill="#3B4A64" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
                </g>
                <AOERCharacter character="male" pose="phone" expression="smile" x={320} y={1440} scale={1.64} frame={frame} />
                <SocialUpdateCard
                  x={720}
                  y={1085}
                  handle="@kamu"
                  caption="Sore yang tenang"
                  variant="coffee_sunset"
                />
              </svg>
            </AbsoluteFill>
          </div>

          {/* Bottom Panel: Cewek Melihat Update Cowok dengan Tanya di Hati */}
          <div style={{ position: "absolute", top: 964, left: 0, width: 1080, height: 956, overflow: "hidden" }}>
            <AOERSkyBackdrop timeOfDay="night" horizonY={1220} showCity frame={frame} />
            <AbsoluteFill>
              <svg viewBox="0 560 1080 956" width="100%" height="100%">
                <path d="M 0 560 H 1080 V 1420 H 0 Z M 130 650 H 950 V 1090 H 130 Z" fill="#1B2231" fillRule="evenodd" />
                <rect x={130} y={650} width={820} height={440} fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
                <rect x={0} y={1420} width={1080} height={150} fill="#131823" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

                <SocialUpdateCard
                  x={355}
                  y={1085}
                  handle="@kamu"
                  caption="Perjalanan pulang"
                  variant="city_evening"
                />
                <AOERCharacter character="female" pose="phone" expression="sad" facing="left" x={745} y={1440} scale={1.64} frame={frame} />
                {frame >= 1720 && frame <= 1875 && (
                  <AVSpeechBubble
                    x={700}
                    y={975}
                    width={290}
                    height={84}
                    lines={["Apa kamu juga", "sesekali ingat?"]}
                    fontSize={21}
                    tail="right"
                    opacity={bubbleWin(frame, 1720, 1875).op}
                    scale={bubbleWin(frame, 1720, 1875).sc}
                  />
                )}
              </svg>
            </AbsoluteFill>
          </div>

          <div style={{ position: "absolute", top: 956, left: 0, width: 1080, height: 8, backgroundColor: AOER_V3_PALETTE.gold }} />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 05 — MENERIMA (1980 - 2490)
      ===================================================================== */}
      {s5Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s5Op }}>
          {/* Top Panel: Cewek Menyimpan Foto Lama dengan Senyum Tenang */}
          <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 956, overflow: "hidden" }}>
            <AOERSkyBackdrop timeOfDay="night" horizonY={1200} showCity frame={frame} />
            <AbsoluteFill>
              <svg viewBox="0 560 1080 956" width="100%" height="100%">
                <path d="M 0 560 H 1080 V 1420 H 0 Z" fill="#1D2433" />
                <rect x={0} y={1420} width={1080} height={150} fill="#141925" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                <AOERCharacter character="female" pose="idle" expression="smile" facing="right" x={335} y={1444} scale={1.64} frame={frame} />
                <PhotoMemoryBox x={715} y={1085} closeProgress={s5BoxClose} />
              </svg>
            </AbsoluteFill>
          </div>

          {/* Bottom Panel: Cowok Berjalan Melewati Tempat Kenangan Mereka */}
          <div style={{ position: "absolute", top: 964, left: 0, width: 1080, height: 956, overflow: "hidden" }}>
            <AOERSkyBackdrop timeOfDay="sunset" horizonY={1250} showCity frame={frame} />
            <AbsoluteFill>
              <svg viewBox="0 560 1080 956" width="100%" height="100%">
                {/* Cozy Cafe Facade Backdrop on Right */}
                <g transform="translate(765, 1420)">
                  <rect x={-165} y={-285} width={330} height={285} fill="#362F33" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                  <rect x={-135} y={-230} width={180} height={135} rx={6} fill="#F4C58D" opacity={0.38} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                  <rect x={64} y={-195} width={75} height={195} fill="#4D3D36" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                  <rect x={-85} y={-268} width={170} height={28} rx={6} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.gold} strokeWidth={2} />
                  <AVGoldMonogram x={0} y={-254} scale={0.48} strokeWidth={2.2} />
                </g>

                <rect x={0} y={1420} width={1080} height={180} fill="#252A36" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                <AVStreetScene y={1420} timeOfDay="sunset" />

                <AOERCharacter
                  character="male"
                  pose={s5MaleWalkPause ? "idle" : "walk"}
                  view={s5MaleWalkPause ? "front" : "side"}
                  facing="right"
                  expression="smile"
                  x={s5MaleX}
                  y={1446}
                  scale={1.62}
                  frame={frame}
                />
              </svg>
            </AbsoluteFill>
          </div>

          <div style={{ position: "absolute", top: 956, left: 0, width: 1080, height: 8, backgroundColor: AOER_V3_PALETTE.gold }} />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 06 — MELANJUTKAN HIDUP + ENDING & OUTRO (2490 - 3150)
      ===================================================================== */}
      {s6Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s6Op }}>
          <AOERSkyBackdrop timeOfDay="night" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <g transform={`translate(540, 1420) scale(${s6CameraZoomOut}) translate(-540, -1420)`}>
                <rect x={-540} y={1420} width={2160} height={850} fill="#141925" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                <g transform="translate(-1080, 0)">
                  <AVStreetScene y={1420} timeOfDay="night" />
                </g>
                <AVStreetScene y={1420} timeOfDay="night" />
                <g transform="translate(1080, 0)">
                  <AVStreetScene y={1420} timeOfDay="night" />
                </g>

                <AOERCharacter
                  character="female"
                  pose="walk"
                  view="side"
                  facing="left"
                  expression="smile"
                  x={s6FemaleX}
                  y={1440}
                  scale={1.58}
                  frame={frame + 6}
                />
                <AOERCharacter
                  character="male"
                  pose="walk"
                  view="side"
                  facing="right"
                  expression="smile"
                  x={s6MaleX}
                  y={1456}
                  scale={1.64}
                  frame={frame}
                />
              </g>

              {finalDarkFade > 0.005 && (
                <rect x={0} y={0} width={1080} height={1920} fill="#070A10" opacity={finalDarkFade} />
              )}
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* Ending Text Screen (2932 - 3052) */}
      {endingTextOp > 0.005 && (
        <AbsoluteFill style={{ backgroundColor: "#070A10", opacity: endingTextOp }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: 28,
              padding: "0 110px",
              textAlign: "center",
            }}
          >
            <span
              style={{
                fontFamily: DRAMA_FONTS.serif,
                fontStyle: "italic",
                fontSize: 40,
                fontWeight: 500,
                lineHeight: 1.45,
                letterSpacing: 0.6,
                color: AOER_V3_PALETTE.cream,
              }}
            >
              Leaving is one thing. Letting go is another.
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 10, opacity: 0.72 }}>
              <svg width="24" height="16" viewBox="-15 -10 30 20">
                <AVGoldMonogram x={0} y={0} scale={0.78} strokeWidth={2.5} />
              </svg>
              <span
                style={{
                  fontFamily: DRAMA_FONTS.sans,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: 4.5,
                  color: AOER_V3_PALETTE.goldBright,
                }}
              >
                AOERVERSE
              </span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Official AOERVERSE Outro Lockup (3045 - 3150) */}
      {outroOp > 0.005 && (
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #C7D3DF 0%, #E1E7ED 55%, #F2ECE2 100%)",
            opacity: outroOp,
          }}
        >
          <AOERVERSEMinimalLockup opacity={outroOp} progress={outroProg} frame={frame} />
        </AbsoluteFill>
      )}

      {/* Subtle Bottom Brand Watermark */}
      {watermarkOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            bottom:
              (frame >= 570 && frame < 1020) || (frame >= 1500 && frame < 2490)
                ? 36
                : 128,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
            opacity: watermarkOpacity,
            pointerEvents: "none",
          }}
        >
          <svg width="24" height="16" viewBox="-15 -10 30 20">
            <AVGoldMonogram x={0} y={0} scale={0.78} strokeWidth={2.5} />
          </svg>
          <span
            style={{
              fontFamily: DRAMA_FONTS.sans,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 4.5,
              color: AOER_V3_PALETTE.cream,
            }}
          >
            AOERVERSE
          </span>
        </div>
      )}

      {showSafeZoneGuide && (
        <div
          style={{
            position: "absolute",
            inset: "120px 60px 260px 60px",
            border: "2px dashed rgba(212, 168, 87, 0.35)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* =====================================================================
          AUDIO MIX — 13 Dual-Voice Clips (Zero Overlap) + Clean SFX
      ===================================================================== */}
      {enableMusic && (
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.04} />
      )}

      <Sequence from={35} durationInFrames={45}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={555} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.13} />
      </Sequence>
      <Sequence from={1005} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.13} />
      </Sequence>
      <Sequence from={1485} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={1965} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.13} />
      </Sequence>
      <Sequence from={2475} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.13} />
      </Sequence>
      <Sequence from={2925} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.13} />
      </Sequence>

      {/* VOICEOVERS */}
      <Sequence from={65} durationInFrames={169}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-01-s1-male.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={285} durationInFrames={200}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-02-s1-female.wav")} volume={0.95} />
      </Sequence>

      <Sequence from={615} durationInFrames={116}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-03-s2-male.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={790} durationInFrames={135}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-04-s2-female.wav")} volume={0.95} />
      </Sequence>

      <Sequence from={1065} durationInFrames={110}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-05-s3-female.wav")} volume={0.95} />
      </Sequence>
      <Sequence from={1240} durationInFrames={161}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-06-s3-male.wav")} volume={0.96} />
      </Sequence>

      <Sequence from={1545} durationInFrames={104}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-07-s4-male.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={1710} durationInFrames={181}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-08-s4-female.wav")} volume={0.95} />
      </Sequence>

      <Sequence from={2025} durationInFrames={142}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-09-s5-female.wav")} volume={0.95} />
      </Sequence>
      <Sequence from={2230} durationInFrames={194}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-10-s5-male.wav")} volume={0.96} />
      </Sequence>

      <Sequence from={2535} durationInFrames={104}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-11-s6-female-a.wav")} volume={0.95} />
      </Sequence>
      <Sequence from={2675} durationInFrames={90}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-12-s6-male-a.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={2805} durationInFrames={104}>
        <Audio src={staticFile("assets/aoerverse047/audio/vo-13-s6-female-end.wav")} volume={0.95} />
      </Sequence>
    </AbsoluteFill>
  );
};
