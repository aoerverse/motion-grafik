import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SafeZoneGuide } from "../shared/SafeZone";
import { DRAMA_FONTS } from "../shared/DarkDrama2D";
import {
  AOERCharacter,
  AOER_V3_PALETTE,
  AVGoldMonogram,
} from "../shared/AOERCharacters2D";
import {
  AOERSkyBackdrop,
  AVBedroomNight,
  AVPropItem,
  AVStreetScene,
  AVStudioBuilding,
  AVTree,
  AVWorkspaceRoom,
} from "../shared/AOEREnvironments2D";

/**
 * =============================================================================
 * AOERVERSE EPISODE 043 — YANG BELUM SEMPAT KITA SELESAIKAN
 * =============================================================================
 * Theme: Unfinished relationship (5 scenes, ± 2 minutes)
 * Voices:
 *   - Voice 1 (Male): Charon — calm, restrained, quiet fatigue
 *   - Voice 2 (Female): Sulafat — warm flashback memories + calm Scene 03 talk
 * Cast: All 4 V3 Pure-SVG Characters ("male", "female", "quiet", "cheerful")
 *   with True 2D Side-Profile Walk & Actions.
 * Clean Format: No header bar, no VO subtitles, no closing AOER lockup.
 * Duration: 3390 frames (113.00s @ 30 FPS)
 */

export const AOERVERSE_043_CONFIG = {
  id: "AOERVERSE-043",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3390,
  audio: {
    vo01: { from: 18, duration: 143 }, // S1 Female flashback: 18 - 161
    vo02: { from: 178, duration: 376 }, // S1 Male: 178 - 554
    vo03: { from: 580, duration: 444 }, // S2 Male A: 580 - 1024
    vo04: { from: 1042, duration: 81 }, // S2 Female flashback: 1042 - 1123
    vo05: { from: 1140, duration: 326 }, // S2 Male B: 1140 - 1466
    vo06: { from: 1522, duration: 95 }, // S3 Female break talk: 1522 - 1617
    vo07: { from: 1638, duration: 429 }, // S3 Male breakup: 1638 - 2067
    vo08: { from: 2100, duration: 452 }, // S4 Male post-breakup: 2100 - 2552
    vo09: { from: 2630, duration: 69 }, // S5 Female flashback: 2630 - 2699
    vo10: { from: 2722, duration: 362 }, // S5 Male A: 2722 - 3084
    vo11: { from: 3110, duration: 196 }, // S5 Male ending: 3110 - 3306
  },
};

export interface AOERVERSE043Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

const DRAFT_MSG = "Hari ini lumayan berat, tadinya mau cerita...";

const CafeTableStage: React.FC<{
  timeOfDay: "sunset" | "night";
  frame: number;
  malePose: React.ComponentProps<typeof AOERCharacter>["pose"];
  maleExp: React.ComponentProps<typeof AOERCharacter>["expression"];
  showFemale: boolean;
  femalePose?: React.ComponentProps<typeof AOERCharacter>["pose"];
  femaleExp?: React.ComponentProps<typeof AOERCharacter>["expression"];
  twoDrinks: boolean;
}> = ({
  timeOfDay,
  frame,
  malePose,
  maleExp,
  showFemale,
  femalePose = "coffee",
  femaleExp = "smile",
  twoDrinks,
}) => {
  const isNight = timeOfDay === "night";
  return (
    <AbsoluteFill>
      <AOERSkyBackdrop timeOfDay={timeOfDay} horizonY={920} frame={frame} />
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          {/* Cafe Walls Framing Wide City Window */}
          <path
            d="M 0 0 H 1080 V 1420 H 0 Z M 75 200 H 1005 V 930 H 75 Z"
            fill={isNight ? "#1D2432" : "#3E332C"}
            fillRule="evenodd"
          />
          <rect
            x={75}
            y={200}
            width={930}
            height={730}
            fill="none"
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={6}
          />
          <line
            x1={540}
            y1={200}
            x2={540}
            y2={930}
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={4}
          />
          {/* Centered AV Wall Sign */}
          <rect
            x={465}
            y={64}
            width={150}
            height={92}
            rx={12}
            fill={AOER_V3_PALETTE.charcoal}
            stroke={AOER_V3_PALETTE.gold}
            strokeWidth={2.4}
          />
          <AVGoldMonogram x={540} y={110} scale={1.2} strokeWidth={2.5} />

          {/* Hanging Pendant Lamps */}
          {[310, 770].map((lx) => (
            <g key={lx}>
              <line
                x1={lx}
                y1={0}
                x2={lx}
                y2={175}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={4}
              />
              <polygon
                points={`${lx - 36},215 ${lx + 36},215 ${lx + 18},175 ${lx - 18},175`}
                fill={isNight ? "#D4A857" : "#FFE0A3"}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.6}
              />
            </g>
          ))}

          {/* Floor */}
          <rect
            x={0}
            y={1420}
            width={1080}
            height={500}
            fill={isNight ? "#141822" : "#2D2520"}
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={3}
          />

          {/* Left & Right Wooden Chairs */}
          <g transform="translate(275, 1420)">
            <rect x={-48} y={-195} width={18} height={195} rx={4} fill="#4E3B30" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <rect x={-48} y={-96} width={92} height={16} rx={4} fill="#624B3D" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
            <rect x={22} y={-80} width={14} height={80} fill="#4E3B30" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
          </g>
          <g transform="translate(805, 1420)">
            <rect x={30} y={-195} width={18} height={195} rx={4} fill="#4E3B30" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <rect x={-44} y={-96} width={92} height={16} rx={4} fill="#624B3D" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
            <rect x={-36} y={-80} width={14} height={80} fill="#4E3B30" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
          </g>

          {/* Characters */}
          <AOERCharacter
            character="male"
            pose={malePose}
            expression={maleExp}
            x={315}
            y={1420}
            scale={1.65}
            frame={frame}
          />
          {showFemale && (
            <AOERCharacter
              character="female"
              pose={femalePose}
              expression={femaleExp}
              femaleOutfit="skirt"
              facing="left"
              x={765}
              y={1420}
              scale={1.65}
              frame={frame}
            />
          )}

          {/* Foreground Cafe Table & Drinks */}
          <g transform="translate(540, 1420)">
            <rect x={-165} y={-148} width={330} height={22} rx={6} fill="#785B49" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
            <rect x={-16} y={-126} width={32} height={118} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <rect x={-90} y={-12} width={180} height={12} rx={4} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.6} />
            <AVPropItem kind="cafe_cup" x={-68} y={-172} scale={0.78} />
            {twoDrinks && (
              <g
                transform={
                  showFemale && frame < 165
                    ? `translate(68, -174) rotate(${Math.sin(frame * 0.28) * 5})`
                    : "translate(68, -174)"
                }
              >
                <AVPropItem kind="iced_coffee" x={0} y={0} scale={0.78} />
              </g>
            )}
          </g>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const AOERVERSE043: React.FC<AOERVERSE043Props> = ({
  showSafeZoneGuide = false,
  enableMusic = false,
}) => {
  const frame = useCurrentFrame();

  // SCENE 01 — CAFE AFTERNOON (0 - 575)
  const s1Op = interpolate(frame, [0, 18, 550, 580], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s1Zoom = interpolate(frame, [0, 560], [1, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // SCENE 02 — DAYS GROWING APART (565 - 1510)
  // 2A: Delayed Replies (565 - 835)
  const s2aOp = interpolate(frame, [565, 590, 815, 840], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // 2B: Waiting Alone at Bus-Stop Halte + Rain/Cancel Bubble (825 - 1150)
  const s2bOp = interpolate(frame, [825, 850, 1130, 1155], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s2CancelNotifOp = interpolate(frame, [1038, 1055, 1135, 1150], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // 2C: Female Walking Alone in True Side Profile (1138 - 1510)
  const s2cOp = interpolate(frame, [1138, 1165, 1485, 1512], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s2FemaleWalkX = interpolate(frame, [1145, 1495], [220, 820], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // SCENE 03 — QUIET PARTING ON PARK BENCH (1495 - 2090)
  const s3Op = interpolate(frame, [1495, 1525, 2065, 2095], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s3FemaleExitX = interpolate(frame, [1900, 2080], [670, 990], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // SCENE 04 — LIFE GOES ON: WORK -> FRIENDS (4 CHARS) -> SAME CAFE ALONE (2078 - 2620)
  const s4WorkOp = interpolate(frame, [2078, 2102, 2235, 2260], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s4FriendsOp = interpolate(frame, [2242, 2268, 2410, 2435], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s4CafeOp = interpolate(frame, [2418, 2445, 2595, 2622], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // SCENE 05 — UNSENT MESSAGE AT NIGHT BEDROOM (2605 - 3390)
  const s5Op = interpolate(frame, [2605, 2635, 3355, 3390], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const typeLenProgress = interpolate(frame, [2750, 2870], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const deleteProgress = interpolate(frame, [2940, 3055], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const typedDraftLen =
    frame < 2750
      ? 0
      : frame < 2940
        ? Math.round(typeLenProgress * DRAFT_MSG.length)
        : Math.max(0, Math.round((1 - deleteProgress) * DRAFT_MSG.length));
  const currentDraft = DRAFT_MSG.slice(0, typedDraftLen);
  const chatUIOp = interpolate(frame, [2655, 2690, 3060, 3095], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneNightstandOp = interpolate(frame, [3085, 3125], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const endWindowDim = interpolate(frame, [3295, 3375], [0, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const watermarkOpacity = interpolate(frame, [18, 45, 3330, 3365], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1119", overflow: "hidden" }}>
      {/* =====================================================================
          SCENE 01 — CAFE, LATE AFTERNOON TOGETHER (0 - 580)
      ===================================================================== */}
      {s1Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: s1Op,
            transform: `scale(${s1Zoom})`,
            transformOrigin: "50% 60%",
          }}
        >
          <CafeTableStage
            timeOfDay="sunset"
            frame={frame}
            malePose="sit_block"
            maleExp="smile"
            showFemale
            femalePose="sit_block"
            femaleExp={frame < 165 ? "smile" : "happy"}
            twoDrinks
          />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 02A — DELAYED REPLIES AT WORKSPACE EVENING (565 - 840)
      ===================================================================== */}
      {s2aOp > 0.001 && (
        <AbsoluteFill style={{ opacity: s2aOp }}>
          <AVWorkspaceRoom timeOfDay="sunset" floorY={1390} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <AOERCharacter
                character="male"
                pose="phone"
                expression="tired"
                x={365}
                y={1410}
                scale={1.76}
                frame={frame - 565}
              />
              {/* Delayed Chat Bubble Overlay */}
              <g transform="translate(725, 920)">
                <rect
                  x={-185}
                  y={-120}
                  width={370}
                  height={240}
                  rx={26}
                  fill="rgba(22, 26, 36, 0.92)"
                  stroke={AOER_V3_PALETTE.slateLight}
                  strokeWidth={2.5}
                />
                <rect x={-145} y={-82} width={215} height={46} rx={14} fill="#364154" />
                <text x={-38} y={-53} textAnchor="middle" fontSize={18} fill={AOER_V3_PALETTE.cream} fontFamily={DRAMA_FONTS.sans}>
                  Nanti malam jadi ketemu?
                </text>
                <text x={-95} y={-14} fontSize={15} fill={AOER_V3_PALETTE.slateLight} fontFamily={DRAMA_FONTS.sans}>
                  Terkirim · 4 jam lalu
                </text>
                <rect x={-60} y={24} width={205} height={48} rx={14} fill="#2A3242" stroke={AOER_V3_PALETTE.slateMid} strokeWidth={1.6} />
                <text x={42} y={55} textAnchor="middle" fontSize={18} fill={AOER_V3_PALETTE.slateLight} fontFamily={DRAMA_FONTS.sans}>
                  Belum dibaca
                </text>
              </g>
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 02B — WAITING ALONE AT BUS-STOP HALTE (825 - 1155)
      ===================================================================== */}
      {s2bOp > 0.001 && (
        <AbsoluteFill style={{ opacity: s2bOp }}>
          <AOERSkyBackdrop
            timeOfDay="night"
            horizonY={1260}
            frame={frame - 825}
          />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <AVStreetScene y={1260} timeOfDay="night" />
              {/* Bus Stop Halte Shelter */}
              <g transform="translate(490, 1260)">
                <rect x={-230} y={-320} width={460} height={18} rx={4} fill="#3A4456" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
                <rect x={-205} y={-302} width={14} height={302} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                <rect x={190} y={-302} width={14} height={302} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                <rect x={-190} y={-275} width={380} height={190} fill="rgba(160, 195, 230, 0.14)" stroke={AOER_V3_PALETTE.slateDark} strokeWidth={2.2} />
                {/* Halte Bench */}
                <rect x={-155} y={-78} width={310} height={16} rx={4} fill="#6C5242" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
                <rect x={-135} y={-62} width={12} height={62} fill={AOER_V3_PALETTE.ink} />
                <rect x={123} y={-62} width={12} height={62} fill={AOER_V3_PALETTE.ink} />
              </g>

              <AOERCharacter
                character="male"
                pose="phone"
                expression="sad"
                backpack
                x={445}
                y={1315}
                scale={1.55}
                frame={frame - 825}
              />

              {/* Subtle Phone Notification for "Besok aja" */}
              {s2CancelNotifOp > 0.01 && (
                <g transform="translate(690, 860)" opacity={s2CancelNotifOp}>
                  <rect
                    x={-180}
                    y={-42}
                    width={360}
                    height={84}
                    rx={20}
                    fill="rgba(22, 26, 36, 0.94)"
                    stroke={AOER_V3_PALETTE.gold}
                    strokeWidth={2.2}
                  />
                  <text x={0} y={-4} textAnchor="middle" fontSize={19} fontWeight={700} fill={AOER_V3_PALETTE.goldBright} fontFamily={DRAMA_FONTS.sans}>
                    Pesan masuk
                  </text>
                  <text x={0} y={24} textAnchor="middle" fontSize={18} fill={AOER_V3_PALETTE.cream} fontFamily={DRAMA_FONTS.sans}>
                    "Maaf, hari ini nggak jadi, ya..."
                  </text>
                </g>
              )}
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 02C — FEMALE WALKING ALONE SIDE-PROFILE (1138 - 1512)
      ===================================================================== */}
      {s2cOp > 0.001 && (
        <AbsoluteFill style={{ opacity: s2cOp }}>
          <AOERSkyBackdrop
            timeOfDay="sunset"
            horizonY={1260}
            frame={frame - 1138}
          />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <AVStreetScene y={1260} timeOfDay="sunset" />
              <AOERCharacter
                character="female"
                pose="walk"
                expression="sad"
                femaleOutfit="pants"
                slingBag
                x={s2FemaleWalkX}
                y={1318}
                scale={1.58}
                frame={frame - 1138}
              />
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 03 — QUIET PARTING ON PARK BENCH (1495 - 2095)
      ===================================================================== */}
      {s3Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s3Op }}>
          <AOERSkyBackdrop
            timeOfDay="sunset"
            horizonY={1260}
            frame={frame - 1495}
          />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              {/* Lush Park Lawn & Pathway */}
              <rect x={0} y={1260} width={1080} height={660} fill="#36463C" stroke={AOER_V3_PALETTE.ink} strokeWidth={3} />
              <rect x={0} y={1360} width={1080} height={240} fill="#4D5462" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
              <AVTree x={165} y={1260} scale={1.35} />
              <AVTree x={915} y={1260} scale={1.25} />

              {/* Wooden Park Bench */}
              <g transform="translate(540, 1365)">
                <rect x={-210} y={-148} width={420} height={58} rx={8} fill="#705443" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
                <rect x={-215} y={-82} width={430} height={22} rx={6} fill="#856551" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
                <rect x={-185} y={-60} width={16} height={60} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
                <rect x={169} y={-60} width={16} height={60} fill={AOER_V3_PALETTE.charcoal} stroke={AOER_V3_PALETTE.ink} strokeWidth={2.4} />
              </g>

              {/* Quiet Male Seated */}
              <AOERCharacter
                character="male"
                pose="sit_block"
                expression={frame < 1635 ? "neutral" : "sad"}
                x={415}
                y={1370}
                scale={1.55}
                frame={frame - 1495}
              />

              {/* Female Quietly Parting Around Frame 1900 */}
              <AOERCharacter
                character="female"
                pose={frame < 1900 ? "sit_block" : "walk"}
                expression={frame < 1625 ? "sad" : "closed"}
                femaleOutfit="skirt"
                facing={frame < 1900 ? "left" : "right"}
                x={frame < 1900 ? 670 : s3FemaleExitX}
                y={1370}
                scale={1.55}
                frame={frame - 1495}
              />
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 04A — BACK TO WORK (2078 - 2260)
      ===================================================================== */}
      {s4WorkOp > 0.001 && (
        <AbsoluteFill style={{ opacity: s4WorkOp }}>
          <AVWorkspaceRoom timeOfDay="day" floorY={1390} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <AOERCharacter
                character="male"
                pose="laptop"
                expression="neutral"
                x={545}
                y={1410}
                scale={1.72}
                frame={frame - 2078}
              />
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 04B — MEETING FRIENDS ("QUIET" & "CHEERFUL") (2242 - 2435)
      ===================================================================== */}
      {s4FriendsOp > 0.001 && (
        <AbsoluteFill style={{ opacity: s4FriendsOp }}>
          <AOERSkyBackdrop timeOfDay="day" horizonY={1260} frame={frame - 2242} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <AVStudioBuilding x={540} y={1260} scale={0.92} timeOfDay="day" />
              <AVStreetScene y={1260} timeOfDay="day" />

              {/* Full Friend Trio Using All New V3 Characters */}
              <AOERCharacter
                character="quiet"
                view="side"
                pose="idle"
                expression="neutral"
                backpack
                x={255}
                y={1318}
                scale={1.48}
                frame={frame - 2242}
              />
              <AOERCharacter
                character="male"
                pose="coffee"
                expression="smile"
                x={535}
                y={1318}
                scale={1.52}
                frame={frame - 2242}
              />
              <AOERCharacter
                character="cheerful"
                pose="wave"
                expression="happy"
                slingBag
                facing="left"
                x={820}
                y={1318}
                scale={1.48}
                frame={frame - 2242}
              />
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 04C — SAME CAFE, EMPTY OPPOSITE SEAT (2418 - 2622)
      ===================================================================== */}
      {s4CafeOp > 0.001 && (
        <AbsoluteFill style={{ opacity: s4CafeOp }}>
          <CafeTableStage
            timeOfDay="night"
            frame={frame - 2418}
            malePose="sit_block"
            maleExp="sad"
            showFemale={false}
            twoDrinks={false}
          />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 05 — UNSENT MESSAGE AT NIGHT BEDROOM (2605 - 3390)
      ===================================================================== */}
      {s5Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s5Op }}>
          <AVBedroomNight floorY={1420} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              {/* Male opening old thread -> erasing -> turning calmly toward window */}
              <AOERCharacter
                character="male"
                view={frame >= 3110 ? "side" : "front"}
                pose={frame < 3110 ? "phone" : "idle"}
                expression={
                  frame < 3110
                    ? "sad"
                    : frame < 3270
                      ? "closed"
                      : "neutral"
                }
                x={frame < 3110 ? 360 : 540}
                y={1435}
                scale={1.8}
                frame={frame - 2605}
              />

              {/* Old Thread Chat UI + Unsent Typed Draft + Backspace Wipe */}
              {chatUIOp > 0.01 && (
                <g transform="translate(740, 900)" opacity={chatUIOp}>
                  <rect
                    x={-195}
                    y={-220}
                    width={390}
                    height={440}
                    rx={34}
                    fill="#141923"
                    stroke={AOER_V3_PALETTE.gold}
                    strokeWidth={3}
                  />
                  <rect x={-176} y={-200} width={352} height={400} rx={24} fill="#1C2332" />

                  {/* Flashback Past Message */}
                  <rect x={-152} y={-155} width={304} height={74} rx={18} fill="#2A3346" />
                  <text x={-136} y={-122} fontSize={16} fontWeight={700} fill={AOER_V3_PALETTE.goldBright} fontFamily={DRAMA_FONTS.sans}>
                    Pesan lama
                  </text>
                  <text x={-136} y={-96} fontSize={16.8} fill={AOER_V3_PALETTE.cream} fontFamily={DRAMA_FONTS.sans}>
                    "Kalau ada apa-apa, cerita aja, ya."
                  </text>

                  {/* Active Draft Input Box */}
                  <rect
                    x={-152}
                    y={64}
                    width={304}
                    height={92}
                    rx={16}
                    fill="#111620"
                    stroke={typedDraftLen > 0 ? AOER_V3_PALETTE.goldBright : AOER_V3_PALETTE.slateDark}
                    strokeWidth={2}
                  />
                  <text
                    x={-136}
                    y={104}
                    fontSize={16.5}
                    fill={AOER_V3_PALETTE.cream}
                    fontFamily={DRAMA_FONTS.sans}
                  >
                    {currentDraft.slice(0, 24)}
                  </text>
                  <text
                    x={-136}
                    y={130}
                    fontSize={16.5}
                    fill={AOER_V3_PALETTE.cream}
                    fontFamily={DRAMA_FONTS.sans}
                  >
                    {currentDraft.slice(24).trimStart()}
                  </text>

                  {/* Backspace Hint Pill while deleting */}
                  {frame >= 2935 && frame <= 3060 && (
                    <g transform="translate(115, 18)">
                      <rect x={-26} y={-18} width={52} height={36} rx={9} fill="#362F24" stroke={AOER_V3_PALETTE.goldBright} strokeWidth={1.8} />
                      <text x={0} y={7} textAnchor="middle" fontSize={18} fontWeight={800} fill={AOER_V3_PALETTE.goldBright} fontFamily={DRAMA_FONTS.sans}>
                        ⌫
                      </text>
                    </g>
                  )}
                </g>
              )}

              {/* Locked Phone Resting Quietly on Nightstand (clear of lamp stem) */}
              {phoneNightstandOp > 0.01 && (
                <g transform="translate(158, 1291)" opacity={phoneNightstandOp}>
                  <polygon
                    points="-18,4 20,4 27,-7 -11,-7"
                    fill={AOER_V3_PALETTE.charcoal}
                    stroke={AOER_V3_PALETTE.ink}
                    strokeWidth={2.2}
                  />
                  <AVGoldMonogram x={4} y={-1.5} scale={0.22} strokeWidth={2.2} />
                </g>
              )}

              {/* Quiet Night Window Fade */}
              {endWindowDim > 0.005 && (
                <rect x={0} y={0} width={1080} height={1920} fill="#0A0D14" opacity={endWindowDim} />
              )}
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* Subtle Bottom Brand Watermark */}
      {watermarkOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            bottom: 132,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
            opacity: watermarkOpacity * 0.58,
            pointerEvents: "none",
          }}
        >
          <svg width="24" height="22" viewBox="-16 -14 34 28">
            <AVGoldMonogram x={0} y={0} scale={0.85} strokeWidth={2.6} />
          </svg>
          <span
            style={{
              fontFamily: DRAMA_FONTS.sans,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 4.5,
              color: AOER_V3_PALETTE.cream,
              textShadow: "0 2px 8px rgba(0,0,0,0.65)",
            }}
          >
            AOERVERSE
          </span>
        </div>
      )}

      {showSafeZoneGuide && <SafeZoneGuide />}

      {/* Dual-Voice Audio Sequences */}
      <Sequence from={AOERVERSE_043_CONFIG.audio.vo01.from} durationInFrames={AOERVERSE_043_CONFIG.audio.vo01.duration}>
        <Audio src={staticFile("assets/aoerverse043/audio/vo-01-s1-female.wav")} />
      </Sequence>
      <Sequence from={AOERVERSE_043_CONFIG.audio.vo02.from} durationInFrames={AOERVERSE_043_CONFIG.audio.vo02.duration}>
        <Audio src={staticFile("assets/aoerverse043/audio/vo-02-s1-male.wav")} />
      </Sequence>
      <Sequence from={AOERVERSE_043_CONFIG.audio.vo03.from} durationInFrames={AOERVERSE_043_CONFIG.audio.vo03.duration}>
        <Audio src={staticFile("assets/aoerverse043/audio/vo-03-s2-male-a.wav")} />
      </Sequence>
      <Sequence from={AOERVERSE_043_CONFIG.audio.vo04.from} durationInFrames={AOERVERSE_043_CONFIG.audio.vo04.duration}>
        <Audio src={staticFile("assets/aoerverse043/audio/vo-04-s2-female.wav")} />
      </Sequence>
      <Sequence from={AOERVERSE_043_CONFIG.audio.vo05.from} durationInFrames={AOERVERSE_043_CONFIG.audio.vo05.duration}>
        <Audio src={staticFile("assets/aoerverse043/audio/vo-05-s2-male-b.wav")} />
      </Sequence>
      <Sequence from={AOERVERSE_043_CONFIG.audio.vo06.from} durationInFrames={AOERVERSE_043_CONFIG.audio.vo06.duration}>
        <Audio src={staticFile("assets/aoerverse043/audio/vo-06-s3-female.wav")} />
      </Sequence>
      <Sequence from={AOERVERSE_043_CONFIG.audio.vo07.from} durationInFrames={AOERVERSE_043_CONFIG.audio.vo07.duration}>
        <Audio src={staticFile("assets/aoerverse043/audio/vo-07-s3-male.wav")} />
      </Sequence>
      <Sequence from={AOERVERSE_043_CONFIG.audio.vo08.from} durationInFrames={AOERVERSE_043_CONFIG.audio.vo08.duration}>
        <Audio src={staticFile("assets/aoerverse043/audio/vo-08-s4-male.wav")} />
      </Sequence>
      <Sequence from={AOERVERSE_043_CONFIG.audio.vo09.from} durationInFrames={AOERVERSE_043_CONFIG.audio.vo09.duration}>
        <Audio src={staticFile("assets/aoerverse043/audio/vo-09-s5-female.wav")} />
      </Sequence>
      <Sequence from={AOERVERSE_043_CONFIG.audio.vo10.from} durationInFrames={AOERVERSE_043_CONFIG.audio.vo10.duration}>
        <Audio src={staticFile("assets/aoerverse043/audio/vo-10-s5-male-a.wav")} />
      </Sequence>
      <Sequence from={AOERVERSE_043_CONFIG.audio.vo11.from} durationInFrames={AOERVERSE_043_CONFIG.audio.vo11.duration}>
        <Audio src={staticFile("assets/aoerverse043/audio/vo-11-s5-male-end.wav")} />
      </Sequence>

      {/* Subtle Transitional & Symbolic SFX Accents */}
      <Sequence from={565} durationInFrames={35}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={1040} durationInFrames={30}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={1500} durationInFrames={45}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={2082} durationInFrames={35}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={2610} durationInFrames={45}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={3050} durationInFrames={30}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.20} />
      </Sequence>
      <Sequence from={3110} durationInFrames={45}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.22} />
      </Sequence>

      {enableMusic && (
        <Sequence durationInFrames={3340}>
          <Audio
            src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")}
            volume={0.07}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
