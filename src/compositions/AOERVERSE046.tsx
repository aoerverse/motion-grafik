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
  AVPropItem,
  AVSpeechBubble,
  AVStreetScene,
  AVTree,
  AOERTimeOfDay,
} from "../shared/AOEREnvironments2D";

export interface AOERVERSE046Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

const DRAMA_FONTS = {
  sans: '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif',
};

/** Helper for gentle speech bubble pop-in & fade-out window */
const bubbleWin = (frame: number, start: number, end: number) => {
  const op = interpolate(frame, [start, start + 10, end - 10, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sc = interpolate(frame, [start, start + 10], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { op, sc };
};

/**
 * Reusable Wide Park / Sunset Bench Stage for Scene 01 & Scene 02
 */
const ParkLongBenchStage: React.FC<{
  timeOfDay: AOERTimeOfDay;
  frame: number;
  children?: React.ReactNode;
}> = ({ timeOfDay, frame, children }) => (
  <AbsoluteFill style={{ backgroundColor: "#141A24" }}>
    <AOERSkyBackdrop timeOfDay={timeOfDay} horizonY={1320} showCity frame={frame} />
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <rect x={0} y={1315} width={1080} height={110} fill="#2A3E36" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
        <rect x={0} y={1420} width={1080} height={500} fill="#222936" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
        <AVTree x={110} y={1350} scale={1.15} />
        <AVTree x={970} y={1350} scale={1.15} />

        {/* Extra-Wide Wooden Park Bench */}
        <g transform="translate(540, 1412)">
          <rect x={-295} y={-122} width={590} height={38} rx={7} fill="#6F5645" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
          <rect x={-295} y={-68} width={590} height={24} rx={6} fill="#7E6250" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
          <rect x={-255} y={-136} width={14} height={136} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
          <rect x={241} y={-136} width={14} height={136} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
        </g>

        {children}
      </svg>
    </AbsoluteFill>
  </AbsoluteFill>
);

/**
 * Pure-SVG Cozy Cafe Booth Stage for Scene 01 Opening
 */
const CoupleCafeStage: React.FC<{
  timeOfDay: AOERTimeOfDay;
  frame: number;
}> = ({ timeOfDay, frame }) => {
  const strawBob = Math.sin(frame * 0.22) * 4;
  return (
    <AbsoluteFill style={{ backgroundColor: "#3A302A" }}>
      <AOERSkyBackdrop timeOfDay={timeOfDay} horizonY={790} showCity frame={frame} />
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <path
            d="M 0 0 H 1080 V 1420 H 0 Z M 80 180 H 1000 V 920 H 80 Z"
            fill="#443831"
            fillRule="evenodd"
          />
          <rect x={80} y={180} width={920} height={740} fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
          <line x1={540} y1={180} x2={540} y2={920} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
          {[320, 760].map((lx) => (
            <g key={`cafe-lamp-${lx}`}>
              <line x1={lx} y1={0} x2={lx} y2={160} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
              <polygon points={`${lx - 26},160 ${lx + 26},160 ${lx + 40},200 ${lx - 40},200`} fill="#F4CF87" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
            </g>
          ))}
          <rect x={0} y={1420} width={1080} height={500} fill="#2D2520" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

          {/* Wooden Chairs */}
          <g transform="translate(285, 1420)">
            <rect x={-48} y={-195} width={18} height={195} rx={4} fill="#4E3B30" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <rect x={-48} y={-96} width={92} height={16} rx={4} fill="#624B3D" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
          </g>
          <g transform="translate(795, 1420)">
            <rect x={30} y={-195} width={18} height={195} rx={4} fill="#4E3B30" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <rect x={-44} y={-96} width={92} height={16} rx={4} fill="#624B3D" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
          </g>

          <AOERCharacter character="male" pose="sit_block" expression="happy" x={325} y={1420} scale={1.65} frame={frame} />
          <AOERCharacter character="female" pose="sit_block" expression="happy" facing="left" femaleOutfit="skirt" x={755} y={1420} scale={1.65} frame={frame} />

          {/* Foreground Cafe Table + Snacks & Drinks */}
          <g transform="translate(540, 1420)">
            <rect x={-175} y={-148} width={350} height={22} rx={6} fill="#785B49" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
            <rect x={-16} y={-126} width={32} height={118} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <rect x={-90} y={-12} width={180} height={12} rx={4} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <ellipse cx={-75} cy={-152} rx={34} ry={10} fill="#F5EFE4" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
            <AVPropItem kind="cafe_cup" x={-118} y={-172} scale={0.75} />
            <ellipse cx={75} cy={-152} rx={34} ry={10} fill="#F5EFE4" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
            <g transform={`translate(118, -174) rotate(${strawBob})`}>
              <AVPropItem kind="iced_coffee" x={0} y={0} scale={0.75} />
            </g>
          </g>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Pure-SVG Social Post Card for Scene 04 ("Kabar Dari Kejauhan")
 */
const SocialStoryCard: React.FC<{
  x: number;
  y: number;
  title: string;
  subtitle: string;
  accentColor?: string;
  isMountainScene?: boolean;
}> = ({ x, y, title, subtitle, accentColor = AOER_V3_PALETTE.goldBright, isMountainScene = false }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={-165} y={-130} width={330} height={260} rx={22} fill="#141923" stroke={accentColor} strokeWidth={2.6} />
    <circle cx={-122} cy={-92} r={18} fill="#2A3447" stroke={accentColor} strokeWidth={2} />
    <text x={-92} y={-86} fontSize={16} fontWeight={700} fill={AOER_V3_PALETTE.cream} fontFamily={DRAMA_FONTS.sans}>
      {title}
    </text>
    <rect x={-142} y={-60} width={284} height={134} rx={12} fill={isMountainScene ? "#3B4F73" : "#4A3C35"} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
    {isMountainScene ? (
      <>
        <circle cx={78} cy={-26} r={18} fill="#F3D6A3" opacity={0.8} />
        <path d="M -142 74 L -60 4 L -4 42 L 62 -10 L 142 74 Z" fill="#1E2738" />
      </>
    ) : (
      <>
        <rect x={-142} y={14} width={284} height={60} fill="#2D2520" />
        <AVPropItem kind="cafe_cup" x={-45} y={24} scale={0.72} />
        <AVPropItem kind="notebook" x={45} y={28} scale={0.72} />
      </>
    )}
    <text x={0} y={104} textAnchor="middle" fontSize={15} fontWeight={600} fill={AOER_V3_PALETTE.slateLight} fontFamily={DRAMA_FONTS.sans}>
      {subtitle}
    </text>
  </g>
);

export const AOERVERSE046: React.FC<AOERVERSE046Props> = ({
  showSafeZoneGuide = false,
  enableMusic = false,
}) => {
  const frame = useCurrentFrame();

  // =========================================================================
  // EXACT SCENE TIMELINE (30 FPS, Total 5010 frames = 167.00s / ~2m 47s)
  // =========================================================================
  // S1: 0 - 752     (vo-01: 16..545, vo-02: 560..619, vo-03: 631..728)
  // S2: 744 - 1450  (vo-04: 772..864, vo-05: 880..1426)
  // S3: 1436 - 2408 (vo-06: 1470..1947, vo-07: 1965..2381)
  // S4: 2398 - 3240 (vo-08: 2425..2958, vo-09: 2976..3036, vo-10: 3052..3219)
  // S5: 3226 - 3988 (vo-11: 3260..3371, vo-12: 3387..3722, vo-13: 3740..3962)
  // S6: 3972 - 5010 (vo-14: 4005..4376, vo-15: 4396..4459, vo-16: 4480..4937, fade: 4937..5010)

  const s1Op = interpolate(frame, [0, 16, 738, 754], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s2Op = interpolate(frame, [738, 754, 1436, 1452], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s3Op = interpolate(frame, [1436, 1452, 2392, 2408], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s4Op = interpolate(frame, [2392, 2408, 3226, 3242], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s5Op = interpolate(frame, [3226, 3242, 3972, 3988], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s6Op = interpolate(frame, [3972, 3988, 5010], [0, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // S1 Cafe hangout -> Sunset Park Bench
  const s1AtBench = frame >= 340;

  // S2 Bench quiet talk -> Female steps away briefly while male sits watching
  const s2SteppingAway = frame >= 1220;
  const s2FemaleX = interpolate(frame, [1220, 1445], [705, 895], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // S3 Split Focus Brightness + Activities (NO walking!)
  const s3TopDim = interpolate(frame, [1940, 1975], [1, 0.72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s3BottomDim = interpolate(frame, [1940, 1975], [0.72, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s3MaleAtCafeLaptop = frame < 1820;
  const s3SteamBob = Math.sin(frame * 0.14) * 5;
  const s3FemaleSkipping = frame >= 2040 && frame <= 2260;

  // S4 Split Indoor Night Updates
  const s4TopHighlight = frame < 2965 ? 1 : 0.78;
  const s4BotHighlight = frame >= 2965 && frame < 3060 ? 1 : 0.85;

  // S5 Split stillness -> Dream Street Crossing (curb Y = 1440 & 1456!)
  const s5IsImagining = frame >= 3410;
  const s5MalePassX =
    frame < 3545
      ? interpolate(frame, [3410, 3545], [270, 440], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : frame < 3645
        ? 440
        : interpolate(frame, [3645, 3960], [440, 770], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s5FemalePassX =
    frame < 3545
      ? interpolate(frame, [3410, 3545], [810, 640], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : frame < 3645
        ? 640
        : interpolate(frame, [3645, 3960], [640, 310], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s5PauseSmile = frame >= 3545 && frame < 3645;

  // S6 Calm Separate Spaces (3972..4520) -> Gentle Walk Pull-Out (4520..5010, on curb Y = 1442 & 1456!)
  const s6WalkFinale = frame >= 4520;
  const s6MaleX = interpolate(frame, [4520, 4980], [465, 255], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s6FemaleX = interpolate(frame, [4520, 4980], [615, 825], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s6CameraZoomOut = interpolate(frame, [4540, 4985], [1.0, 0.82], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const finalDarkFade = interpolate(frame, [4850, 4990], [0, 0.98], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const watermarkOpacity =
    interpolate(frame, [15, 45], [0, 0.55], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    (1 - finalDarkFade);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0E16", overflow: "hidden" }}>
      {/* =====================================================================
          SCENE 01 — KITA PERNAH PUNYA DUNIA SENDIRI (0 - 754)
      ===================================================================== */}
      {s1Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s1Op }}>
          {!s1AtBench ? (
            <CoupleCafeStage timeOfDay="sunset" frame={frame} />
          ) : (
            <ParkLongBenchStage timeOfDay="sunset" frame={frame}>
              <AOERCharacter character="male" pose="sit_block" expression="happy" x={430} y={1420} scale={1.65} frame={frame} />
              <AOERCharacter character="female" pose="sit_block" expression="happy" facing="left" femaleOutfit="skirt" x={650} y={1420} scale={1.65} frame={frame} />
              <AVPropItem kind="cafe_cup" x={540} y={1330} scale={0.75} />
              {frame >= 554 && frame <= 630 && (
                <AVSpeechBubble
                  x={615}
                  y={995}
                  width={310}
                  height={88}
                  lines={["Aku harap kita bisa", "terus begini, ya."]}
                  fontSize={22}
                  tail="right"
                  opacity={bubbleWin(frame, 554, 630).op}
                  scale={bubbleWin(frame, 554, 630).sc}
                />
              )}
            </ParkLongBenchStage>
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 02 — JALAN YANG BERBEDA (738 - 1452)
      ===================================================================== */}
      {s2Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s2Op }}>
          <ParkLongBenchStage timeOfDay="sunset" frame={frame}>
            {!s2SteppingAway ? (
              <>
                <AOERCharacter character="male" pose="sit_block" expression="sad" x={365} y={1420} scale={1.65} frame={frame} />
                <AOERCharacter character="female" pose="sit_block" expression="neutral" facing="left" x={715} y={1420} scale={1.65} frame={frame} />
                {frame >= 768 && frame <= 874 && (
                  <AVSpeechBubble
                    x={665}
                    y={995}
                    width={340}
                    height={88}
                    lines={["Kayaknya sekarang", "semuanya udah beda, ya."]}
                    fontSize={21}
                    tail="right"
                    opacity={bubbleWin(frame, 768, 874).op}
                    scale={bubbleWin(frame, 768, 874).sc}
                  />
                )}
              </>
            ) : (
              <>
                <AOERCharacter character="male" pose="sit_block" expression="sad" x={365} y={1420} scale={1.65} frame={frame} />
                <AOERCharacter character="female" pose="walk" view="side" facing="right" expression="sad" x={s2FemaleX} y={1444} scale={1.68} frame={frame} />
              </>
            )}
          </ParkLongBenchStage>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 03 — HIDUP YANG TERUS BERJALAN (SPLIT: CAFE LAPTOP + SOFA)
      ===================================================================== */}
      {s3Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s3Op }}>
          {/* TOP PANEL: MALE AT CAFE WITH OPEN LAPTOP + COFFEE -> FRIENDS */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 1080,
              height: 956,
              overflow: "hidden",
              opacity: s3TopDim,
            }}
          >
            <AOERSkyBackdrop timeOfDay="day" horizonY={1220} showCity frame={frame} />
            <AbsoluteFill>
              <svg viewBox="0 560 1080 956" width="100%" height="100%">
                {s3MaleAtCafeLaptop ? (
                  <>
                    {/* Bright Modern Cafe Interior */}
                    <path
                      d="M 0 560 H 1080 V 1420 H 0 Z M 110 640 H 970 V 1140 H 110 Z"
                      fill="#DCD5CA"
                      fillRule="evenodd"
                    />
                    <rect x={110} y={640} width={860} height={500} fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
                    <line x1={540} y1={640} x2={540} y2={1140} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
                    <rect x={0} y={1420} width={1080} height={150} fill="#7B7368" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

                    {/* Male Seated at Cafe Table Working on Laptop + Warm Coffee */}
                    <AOERCharacter character="male" pose="sit_block" expression="smile" x={450} y={1380} scale={1.62} frame={frame} />
                    <g transform="translate(540, 1420)">
                      <rect x={-215} y={-152} width={430} height={20} rx={6} fill="#7E614D" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                      <rect x={-165} y={-132} width={16} height={132} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                      <rect x={149} y={-132} width={16} height={132} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                      <AVPropItem kind="laptop" x={30} y={-186} scale={1.12} />
                      <AVPropItem kind="cafe_cup" x={-125} y={-176} scale={0.82} />
                      {/* Gentle Coffee Steam Wisps */}
                      <path
                        d={`M -131 -204 Q -138 ${-216 + s3SteamBob * 0.4} -129 -228`}
                        fill="none"
                        stroke="rgba(255,255,255,0.65)"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                      />
                      <path
                        d={`M -119 -202 Q -112 ${-215 - s3SteamBob * 0.4} -121 -226`}
                        fill="none"
                        stroke="rgba(255,255,255,0.55)"
                        strokeWidth={2.2}
                        strokeLinecap="round"
                      />
                    </g>
                  </>
                ) : (
                  <>
                    {/* Hanging out & laughing with friends outside AV Studio */}
                    <rect x={0} y={1420} width={1080} height={150} fill="#252A36" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                    <AVStreetScene y={1420} timeOfDay="day" />
                    <AOERCharacter character="quiet" pose="idle" expression="smile" x={295} y={1446} scale={1.58} frame={frame} />
                    <AOERCharacter character="male" pose="coffee" expression="happy" x={540} y={1446} scale={1.62} frame={frame} />
                    <AOERCharacter character="cheerful" pose="wave" expression="happy" x={785} y={1446} scale={1.58} frame={frame} />
                  </>
                )}

                <rect x={48} y={608} width={196} height={40} rx={12} fill="rgba(20, 25, 35, 0.85)" stroke={AOER_V3_PALETTE.gold} strokeWidth={1.8} />
                <text x={146} y={634} textAnchor="middle" fontSize={14} fontWeight={700} letterSpacing={2} fill={AOER_V3_PALETTE.goldBright} fontFamily={DRAMA_FONTS.sans}>
                  SISI LAKI-LAKI
                </text>
              </svg>
            </AbsoluteFill>
          </div>

          {/* BOTTOM PANEL: FEMALE ON COZY LIVING SOFA READING + MUSIC SKIP */}
          <div
            style={{
              position: "absolute",
              top: 964,
              left: 0,
              width: 1080,
              height: 956,
              overflow: "hidden",
              opacity: s3BottomDim,
            }}
          >
            <AOERSkyBackdrop timeOfDay="sunset" horizonY={1220} showCity frame={frame} />
            <AbsoluteFill>
              <svg viewBox="0 560 1080 956" width="100%" height="100%">
                {/* Cozy Living Room Wall & Wide Window */}
                <path
                  d="M 0 560 H 1080 V 1420 H 0 Z M 180 650 H 900 V 1110 H 180 Z"
                  fill="#D6CFC4"
                  fillRule="evenodd"
                />
                <rect x={180} y={650} width={720} height={460} fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={5} />
                <line x1={540} y1={650} x2={540} y2={1110} stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
                <rect x={0} y={1420} width={1080} height={150} fill="#6F685F" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

                {/* Sofa Behind Her */}
                <g transform="translate(540, 1420)">
                  <rect x={-240} y={-175} width={480} height={135} rx={22} fill={AOER_V3_PALETTE.slateDark} stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                  <rect x={-265} y={-125} width={56} height={100} rx={15} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
                  <rect x={209} y={-125} width={56} height={100} rx={15} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
                </g>

                <AOERCharacter
                  character="female"
                  pose="sit_block"
                  expression={s3FemaleSkipping ? "sad" : "smile"}
                  femaleOutfit="pants"
                  x={540}
                  y={1356}
                  scale={1.6}
                  frame={frame}
                />

                {/* Cozy Side Coffee Table with Notebook + Warm Drink */}
                <g transform="translate(825, 1420)">
                  <rect x={-72} y={-76} width={144} height={16} rx={5} fill="#785B49" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
                  <rect x={-56} y={-60} width={12} height={60} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
                  <rect x={44} y={-60} width={12} height={60} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
                  <AVPropItem kind="notebook" x={-22} y={-102} scale={0.76} />
                  <AVPropItem kind="cafe_cup" x={32} y={-98} scale={0.72} />
                </g>

                {/* Music Player Skip Widget */}
                {s3FemaleSkipping && (
                  <g transform="translate(540, 820)">
                    <rect x={-165} y={-52} width={330} height={104} rx={20} fill="rgba(20, 25, 35, 0.92)" stroke={AOER_V3_PALETTE.gold} strokeWidth={2.2} />
                    <circle cx={-108} cy={0} r={24} fill="#2A3447" stroke={AOER_V3_PALETTE.goldBright} strokeWidth={2} />
                    <text x={-108} y={7} textAnchor="middle" fontSize={20} fill={AOER_V3_PALETTE.goldBright}>♪</text>
                    <text x={-64} y={-8} fontSize={16} fontWeight={700} fill={AOER_V3_PALETTE.cream} fontFamily={DRAMA_FONTS.sans}>
                      Lagu kenangan...
                    </text>
                    <text x={-64} y={18} fontSize={14} fontWeight={600} fill={AOER_V3_PALETTE.slateLight} fontFamily={DRAMA_FONTS.sans}>
                      Dilewati ⏭
                    </text>
                  </g>
                )}

                <rect x={48} y={608} width={216} height={40} rx={12} fill="rgba(20, 25, 35, 0.85)" stroke={AOER_V3_PALETTE.gold} strokeWidth={1.8} />
                <text x={156} y={634} textAnchor="middle" fontSize={14} fontWeight={700} letterSpacing={2} fill={AOER_V3_PALETTE.goldBright} fontFamily={DRAMA_FONTS.sans}>
                  SISI PEREMPUAN
                </text>
              </svg>
            </AbsoluteFill>
          </div>

          <div
            style={{
              position: "absolute",
              top: 956,
              left: 0,
              width: 1080,
              height: 8,
              backgroundColor: AOER_V3_PALETTE.gold,
            }}
          />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 04 — KABAR DARI KEJAUHAN (INDOOR NIGHT SPLIT 2392 - 3242)
      ===================================================================== */}
      {s4Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s4Op }}>
          {/* TOP PANEL: MALE SITTING ON BED CHECKING HER UPDATE */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 1080,
              height: 956,
              overflow: "hidden",
              opacity: s4TopHighlight,
            }}
          >
            <AbsoluteFill style={{ backgroundColor: "#1D2433" }}>
              <svg viewBox="0 560 1080 956" width="100%" height="100%">
                <rect x={0} y={560} width={1080} height={860} fill="#252E40" />
                <rect x={0} y={1420} width={1080} height={150} fill="#181D29" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                {/* Moonlight Blinds Window on Left */}
                <rect x={95} y={640} width={310} height={360} rx={6} fill="#394E70" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
                {[0, 1, 2, 3, 4, 5, 6].map((sl) => (
                  <rect key={`s4-slat-${sl}`} x={105} y={658 + sl * 48} width={290} height={16} fill="#222A3A" />
                ))}
                {/* Bed Silhouette Behind */}
                <g transform="translate(340, 1420)">
                  <rect x={-230} y={-105} width={450} height={105} rx={10} fill="#3B4559" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
                  <rect x={-222} y={-148} width={435} height={64} rx={12} fill="#505C73" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
                </g>
                <AOERCharacter character="male" pose="sit_block" expression="thinking" x={315} y={1340} scale={1.64} frame={frame} />
                <SocialStoryCard
                  x={725}
                  y={1040}
                  title="Update Hari Ini"
                  subtitle="Kafe baru · Sore tadi"
                />
              </svg>
            </AbsoluteFill>
          </div>

          {/* BOTTOM PANEL: FEMALE AT NIGHT CAFE CHECKING HIS PHOTO */}
          <div
            style={{
              position: "absolute",
              top: 964,
              left: 0,
              width: 1080,
              height: 956,
              overflow: "hidden",
              opacity: s4BotHighlight,
            }}
          >
            <AOERSkyBackdrop timeOfDay="night" horizonY={1220} showCity frame={frame} />
            <AbsoluteFill>
              <svg viewBox="0 560 1080 956" width="100%" height="100%">
                <path
                  d="M 0 560 H 1080 V 1420 H 0 Z M 85 645 H 995 V 1110 H 85 Z"
                  fill="#1C2332"
                  fillRule="evenodd"
                />
                <rect x={85} y={645} width={910} height={465} fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
                <rect x={0} y={1420} width={1080} height={150} fill="#141822" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />

                <AOERCharacter character="female" pose="sit_block" expression="sad" facing="left" x={765} y={1380} scale={1.62} frame={frame} />
                {/* Small Night Cafe Table beside her */}
                <g transform="translate(650, 1420)">
                  <rect x={-70} y={-136} width={140} height={16} rx={5} fill="#5A4539" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                  <rect x={-10} y={-120} width={20} height={120} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2} />
                  <AVPropItem kind="cafe_cup" x={-20} y={-160} scale={0.74} />
                </g>

                <SocialStoryCard
                  x={355}
                  y={1040}
                  title="Foto Baru"
                  subtitle="Perjalanan akhir pekan"
                  isMountainScene
                />
                {frame >= 2970 && frame <= 3048 && (
                  <AVSpeechBubble
                    x={710}
                    y={1000}
                    width={290}
                    height={88}
                    lines={["Dia sekarang", "baik-baik aja, ya?"]}
                    fontSize={22}
                    tail="right"
                    opacity={bubbleWin(frame, 2970, 3048).op}
                    scale={bubbleWin(frame, 2970, 3048).sc}
                  />
                )}
              </svg>
            </AbsoluteFill>
          </div>

          <div
            style={{
              position: "absolute",
              top: 956,
              left: 0,
              width: 1080,
              height: 8,
              backgroundColor: AOER_V3_PALETTE.gold,
            }}
          />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 05 — SEANDAINYA BERTEMU LAGI (3226 - 3988)
      ===================================================================== */}
      {s5Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s5Op }}>
          <AOERSkyBackdrop timeOfDay="sunset" horizonY={1320} showCity frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <rect x={0} y={1420} width={1080} height={500} fill="#252A36" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
              <AVStreetScene y={1420} timeOfDay="sunset" />

              {!s5IsImagining ? (
                <>
                  {/* Standing separately looking off into distance */}
                  <AOERCharacter character="male" pose="coffee" expression="thinking" x={355} y={1448} scale={1.68} frame={frame} />
                  <AOERCharacter character="female" pose="idle" expression="thinking" facing="left" x={725} y={1448} scale={1.68} frame={frame} />
                  {frame >= 3255 && frame <= 3402 && (
                    <AVSpeechBubble
                      x={670}
                      y={960}
                      width={335}
                      height={88}
                      lines={["Kalau suatu hari ketemu", "lagi, kira-kira gimana ya?"]}
                      fontSize={20}
                      tail="right"
                      opacity={bubbleWin(frame, 3255, 3402).op}
                      scale={bubbleWin(frame, 3255, 3402).sc}
                    />
                  )}
                </>
              ) : (
                <>
                  <rect
                    x={36}
                    y={120}
                    width={1008}
                    height={1620}
                    rx={36}
                    fill="none"
                    stroke="rgba(212, 168, 87, 0.42)"
                    strokeWidth={4}
                    strokeDasharray="16 12"
                  />
                  {/* Both cleanly planted ON the grey sidewalk curb (y = 1438 & y = 1456!) */}
                  <AOERCharacter
                    character="female"
                    pose={s5PauseSmile ? "wave" : "walk"}
                    view="side"
                    facing="left"
                    expression={s5PauseSmile ? "happy" : "smile"}
                    x={s5FemalePassX}
                    y={1438}
                    scale={1.58}
                    frame={frame + 4}
                  />
                  <AOERCharacter
                    character="male"
                    pose={s5PauseSmile ? "stand" : "walk"}
                    view="side"
                    facing="right"
                    expression={s5PauseSmile ? "happy" : "smile"}
                    x={s5MalePassX}
                    y={1456}
                    scale={1.66}
                    frame={frame}
                  />
                  {frame >= 3550 && frame <= 3640 && (
                    <AVSpeechBubble
                      x={495}
                      y={978}
                      width={210}
                      height={68}
                      text="Apa kabar?"
                      fontSize={22}
                      tail="left"
                      opacity={bubbleWin(frame, 3550, 3640).op}
                      scale={bubbleWin(frame, 3550, 3640).sc}
                    />
                  )}
                </>
              )}
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 06 — DUA KEHIDUPAN, SATU KENANGAN (3972 - 5010)
      ===================================================================== */}
      {s6Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s6Op }}>
          {!s6WalkFinale ? (
            /* 3972..4520: Calm Split Night Moments + "Aku harap kamu bahagia." */
            <>
              <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 956, overflow: "hidden" }}>
                <AOERSkyBackdrop timeOfDay="night" horizonY={1220} showCity frame={frame} />
                <AbsoluteFill>
                  <svg viewBox="0 560 1080 956" width="100%" height="100%">
                    <rect x={0} y={1420} width={1080} height={150} fill="#141925" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                    <AVStreetScene y={1420} timeOfDay="night" />
                    <AOERCharacter character="male" pose="idle" expression="smile" x={540} y={1446} scale={1.66} frame={frame} />
                  </svg>
                </AbsoluteFill>
              </div>
              <div style={{ position: "absolute", top: 964, left: 0, width: 1080, height: 956, overflow: "hidden" }}>
                <AOERSkyBackdrop timeOfDay="night" horizonY={1220} showCity frame={frame} />
                <AbsoluteFill>
                  <svg viewBox="0 560 1080 956" width="100%" height="100%">
                    <path d="M 0 560 H 1080 V 1420 H 0 Z M 140 650 H 940 V 1110 H 140 Z" fill="#1C2332" fillRule="evenodd" />
                    <rect x={140} y={650} width={800} height={460} fill="none" stroke={AOER_V3_PALETTE.ink} strokeWidth={4} />
                    <rect x={0} y={1420} width={1080} height={150} fill="#141822" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                    <AOERCharacter character="female" pose="coffee" expression="smile" facing="left" x={540} y={1446} scale={1.66} frame={frame} />
                    {frame >= 4390 && frame <= 4475 && (
                      <AVSpeechBubble
                        x={495}
                        y={955}
                        width={265}
                        height={84}
                        lines={["Aku harap kamu", "bahagia."]}
                        fontSize={22}
                        tail="right"
                        opacity={bubbleWin(frame, 4390, 4475).op}
                        scale={bubbleWin(frame, 4390, 4475).sc}
                      />
                    )}
                  </svg>
                </AbsoluteFill>
              </div>
              <div style={{ position: "absolute", top: 956, left: 0, width: 1080, height: 8, backgroundColor: AOER_V3_PALETTE.gold }} />
            </>
          ) : (
            /* 4520..5010: Brief Gentle Opposite Walk on Curb + Full-Bleed Pull-Out */
            <>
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

                    {/* Both planted cleanly ON the grey sidewalk surface (1440 & 1456) */}
                    <AOERCharacter
                      character="female"
                      pose="walk"
                      view="side"
                      facing="right"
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
                      facing="left"
                      expression="smile"
                      x={s6MaleX}
                      y={1456}
                      scale={1.64}
                      frame={frame}
                    />
                  </g>

                  {finalDarkFade > 0.005 && (
                    <rect x={0} y={0} width={1080} height={1920} fill="#06080D" opacity={finalDarkFade} />
                  )}
                </svg>
              </AbsoluteFill>
            </>
          )}
        </AbsoluteFill>
      )}

      {/* Subtle Bottom Brand Watermark */}
      {watermarkOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            bottom:
              (frame >= 1436 && frame <= 3242) || (frame >= 3972 && frame < 4520)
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
          AUDIO MIX — 16 Dual-Voice Clips (Zero Overlap) + Clean SFX
      ===================================================================== */}
      {enableMusic && (
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.04} />
      )}

      <Sequence from={744} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.13} />
      </Sequence>
      <Sequence from={1442} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.13} />
      </Sequence>
      <Sequence from={2398} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={3232} durationInFrames={55}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={3978} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.13} />
      </Sequence>

      <Sequence from={16} durationInFrames={530}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-01-s1-male.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={560} durationInFrames={60}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-02-s1-female.wav")} volume={0.90} />
      </Sequence>
      <Sequence from={631} durationInFrames={98}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-03-s1-male-end.wav")} volume={0.96} />
      </Sequence>

      <Sequence from={772} durationInFrames={94}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-04-s2-female.wav")} volume={0.94} />
      </Sequence>
      <Sequence from={880} durationInFrames={548}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-05-s2-male.wav")} volume={0.96} />
      </Sequence>

      <Sequence from={1470} durationInFrames={478}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-06-s3-male.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={1965} durationInFrames={418}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-07-s3-female.wav")} volume={0.95} />
      </Sequence>

      <Sequence from={2425} durationInFrames={534}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-08-s4-male-a.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={2976} durationInFrames={62}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-09-s4-female.wav")} volume={0.94} />
      </Sequence>
      <Sequence from={3052} durationInFrames={168}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-10-s4-male-b.wav")} volume={0.96} />
      </Sequence>

      <Sequence from={3260} durationInFrames={112}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-11-s5-female-a.wav")} volume={0.95} />
      </Sequence>
      <Sequence from={3387} durationInFrames={336}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-12-s5-male.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={3740} durationInFrames={224}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-13-s5-female-b.wav")} volume={0.95} />
      </Sequence>

      <Sequence from={4005} durationInFrames={372}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-14-s6-male-a.wav")} volume={0.96} />
      </Sequence>
      <Sequence from={4396} durationInFrames={64}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-15-s6-female.wav")} volume={0.88} />
      </Sequence>
      <Sequence from={4480} durationInFrames={460}>
        <Audio src={staticFile("assets/aoerverse046/audio/vo-16-s6-male-end.wav")} volume={0.96} />
      </Sequence>
    </AbsoluteFill>
  );
};
