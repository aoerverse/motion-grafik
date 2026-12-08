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
  AVHouse2Story,
  AVPropItem,
  AVStreetScene,
  AVStudioBuilding,
} from "../shared/AOEREnvironments2D";

/**
 * =============================================================================
 * AOERVERSE EPISODE 042: MASIH HIDUP DI BAGIAN MASA LALU (2-VOICE DUAL TIMELINE)
 * =============================================================================
 * Voices:
 *   - Male Present & Flashback: Charon
 *   - Female Flashback Memory: Sulafat (warm memory audio filter)
 * Clean Standard: Zero top header, zero VO subtitles, zero closing AOER lockup,
 *   no default BGM (enableMusic: false for TikTok/Reels song overlay + [PAUSE-MUSIK]).
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS) — 2310 frames (77.00s)
 */

export const AOERVERSE_042_CONFIG = {
  id: "AOERVERSE-042",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 2310,
  audio: {
    vo01: { from: 12, duration: 215 }, // Male Present: 12 - 227
    vo02: { from: 242, duration: 70 }, // Female Flashback: 242 - 312
    vo03: { from: 322, duration: 53 }, // Male Flashback: 322 - 375
    vo04: { from: 385, duration: 111 }, // Female Flashback: 385 - 496
    vo05: { from: 514, duration: 469 }, // Male Present: 514 - 983
    vo06: { from: 998, duration: 93 }, // Female Flashback: 998 - 1091
    vo07: { from: 1106, duration: 149 }, // Male Present: 1106 - 1255
    vo08: { from: 1270, duration: 59 }, // Female Flashback: 1270 - 1329
    vo09: { from: 1344, duration: 181 }, // Male Present: 1344 - 1525 (+ 80f PAUSE MUSIK)
    vo10: { from: 1605, duration: 349 }, // Male Present: 1605 - 1954
    vo11: { from: 1972, duration: 284 }, // Male End Walkout: 1972 - 2256
  },
};

export interface AOERVERSE042Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

/**
 * Shared Cafe Window Table Scene (supports Present Night w/ empty opposite chair
 * OR Warm Golden Flashback w/ both characters & 2 coffee cups).
 */
const CafeTableBackdrop: React.FC<{
  timeOfDay: "night" | "sunset";
  frame: number;
}> = ({ timeOfDay, frame }) => {
  const isNight = timeOfDay === "night";
  return (
    <AbsoluteFill>
      <AOERSkyBackdrop timeOfDay={timeOfDay} horizonY={920} frame={frame} />
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          {/* Interior Cafe Walls Framing Huge Glass Window */}
          <path
            d="M 0 0 H 1080 V 1420 H 0 Z M 75 210 H 1005 V 940 H 75 Z"
            fill={isNight ? "#1E2534" : "#3A312C"}
            fillRule="evenodd"
          />
          <rect
            x={75}
            y={210}
            width={930}
            height={730}
            fill="none"
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={6}
          />
          <line
            x1={540}
            y1={210}
            x2={540}
            y2={940}
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={4}
          />

          {/* Subtle Neon/Wood Wall Sign AV centered cleanly between pendant lamps */}
          <rect
            x={465}
            y={68}
            width={150}
            height={94}
            rx={12}
            fill={AOER_V3_PALETTE.charcoal}
            stroke={AOER_V3_PALETTE.gold}
            strokeWidth={2.5}
          />
          <AVGoldMonogram x={540} y={115} scale={1.25} strokeWidth={2.6} />

          {/* Hanging Warm Pendant Lamps */}
          {[330, 750].map((lx) => (
            <g key={lx}>
              <line
                x1={lx}
                y1={0}
                x2={lx}
                y2={185}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={4}
              />
              <polygon
                points={`${lx - 38},225 ${lx + 38},225 ${lx + 20},185 ${lx - 20},185`}
                fill={isNight ? "#D9B066" : "#FFE0A3"}
                stroke={AOER_V3_PALETTE.ink}
                strokeWidth={2.6}
              />
              <ellipse
                cx={lx}
                cy={285}
                rx={110}
                ry={65}
                fill={
                  isNight
                    ? "rgba(235, 190, 110, 0.08)"
                    : "rgba(255, 220, 150, 0.16)"
                }
              />
            </g>
          ))}

          {/* Cafe Floor */}
          <rect
            x={0}
            y={1420}
            width={1080}
            height={500}
            fill={isNight ? "#151924" : "#2D2521"}
            stroke={AOER_V3_PALETTE.ink}
            strokeWidth={3}
          />

          {/* Wooden Cafe Table & Empty/Occupied Chairs */}
          {/* Left Chair (Male side) */}
          <g transform="translate(275, 1420)">
            <rect
              x={-48}
              y={-195}
              width={18}
              height={195}
              rx={4}
              fill="#4E3B30"
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.6}
            />
            <rect
              x={-48}
              y={-96}
              width={92}
              height={16}
              rx={4}
              fill="#624B3D"
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.4}
            />
            <rect
              x={22}
              y={-80}
              width={14}
              height={80}
              fill="#4E3B30"
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.2}
            />
          </g>

          {/* Right Chair (Opposite Empty Seat in Present / Cewek side in Flashback) */}
          <g transform="translate(805, 1420)">
            <rect
              x={30}
              y={-195}
              width={18}
              height={195}
              rx={4}
              fill="#4E3B30"
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.6}
            />
            <rect
              x={-44}
              y={-96}
              width={92}
              height={16}
              rx={4}
              fill="#624B3D"
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.4}
            />
            <rect
              x={-36}
              y={-80}
              width={14}
              height={80}
              fill="#4E3B30"
              stroke={AOER_V3_PALETTE.ink}
              strokeWidth={2.2}
            />
          </g>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const CafeTableForeground: React.FC<{
  twoCups: boolean;
}> = ({ twoCups }) => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <g transform="translate(540, 1420)">
      {/* Table Top & Pedestal */}
      <rect
        x={-165}
        y={-148}
        width={330}
        height={22}
        rx={6}
        fill="#785B49"
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={3}
      />
      <rect
        x={-16}
        y={-126}
        width={32}
        height={118}
        fill={AOER_V3_PALETTE.charcoal}
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.6}
      />
      <rect
        x={-90}
        y={-12}
        width={180}
        height={12}
        rx={4}
        fill={AOER_V3_PALETTE.charcoal}
        stroke={AOER_V3_PALETTE.ink}
        strokeWidth={2.6}
      />

      {/* Male's Coffee Cup */}
      <AVPropItem kind="coffee" x={-68} y={-172} scale={0.78} />

      {/* Second Coffee Cup only in Flashback */}
      {twoCups && <AVPropItem kind="coffee" x={68} y={-172} scale={0.78} />}
    </g>
  </svg>
);

export const AOERVERSE042: React.FC<AOERVERSE042Props> = ({
  showSafeZoneGuide = false,
  enableMusic = false,
}) => {
  const frame = useCurrentFrame();

  // SECTION CROSSFADES
  // 1. Opening Night Cafe (0 - 238) -> Flashback 1 Sunset Cafe (235 - 510) -> Present Cafe Night (505 - 785)
  const opOpenNightCafe = interpolate(frame, [0, 14, 224, 244], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const openPushZoom = interpolate(frame, [0, 235], [1, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opFlashback1Cafe = interpolate(frame, [230, 248, 496, 518], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opPresentReflectionCafe = interpolate(
    frame,
    [504, 524, 770, 795],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // 2. Street Montage Walking Home Together Flashback (775 - 1098)
  const opStreetTogether = interpolate(frame, [775, 800, 1085, 1108], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const streetCoupleWalk = interpolate(frame, [785, 995], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 3. Present Home Bedroom Alone (1092 - 1268)
  const opBedroomAlone = interpolate(frame, [1092, 1114, 1252, 1272], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 4. Flashback 3 Quick Warm Promise -> Fades to Present Cafe + [PAUSE MUSIK] + Mid Reflection (1258 - 1965)
  const opFlashbackPromise = interpolate(frame, [1258, 1272, 1328, 1348], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opLateNightCafeHold = interpolate(
    frame,
    [1336, 1354, 1945, 1974],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  // Subtle push-in during [PAUSE - MUSIK] (1525 - 1605) & reflection (1605 - 1954)
  const pauseZoom = interpolate(
    frame,
    [1510, 1605, 1955],
    [1, 1.07, 1.09],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  // Faint echo silhouette at opposite seat when asking "kenapa yang gue cari tetap dia?" (1800 - 1945)
  const ghostChairOp = interpolate(frame, [1810, 1855, 1925, 1960], [0, 0.34, 0.34, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 5. Ending Departure Walkout into Night Without Calling Anyone (1958 - 2310)
  const opEndingWalkout = interpolate(frame, [1958, 1986, 2272, 2310], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walkHomeNightX = interpolate(frame, [1972, 2290], [260, 740], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const watermarkOpacity = interpolate(frame, [14, 36, 2245, 2285], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1119", overflow: "hidden" }}>
      {/* =====================================================================
          1. OPENING NIGHT CAFE — EMPTY OPPOSITE CHAIR (0 - 244)
      ===================================================================== */}
      {opOpenNightCafe > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: opOpenNightCafe,
            transform: `scale(${openPushZoom})`,
            transformOrigin: "55% 62%",
          }}
        >
          <CafeTableBackdrop timeOfDay="night" frame={frame} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <AOERCharacter
                gender="male"
                pose={frame < 120 ? "coffee" : "sit_block"}
                expression={frame < 120 ? "neutral" : "sad"}
                backpack
                x={305}
                y={1420}
                scale={1.65}
                frame={frame}
              />
            </svg>
          </AbsoluteFill>
          <AbsoluteFill>
            <CafeTableForeground twoCups={false} />
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          2. FLASHBACK 1 — TWO COFFEES TOGETHER IN WARM GLOW (230 - 518)
      ===================================================================== */}
      {opFlashback1Cafe > 0.001 && (
        <AbsoluteFill style={{ opacity: opFlashback1Cafe }}>
          <CafeTableBackdrop timeOfDay="sunset" frame={frame - 230} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              {/* Soft warm nostalgic amber atmosphere */}
              <rect
                x={0}
                y={0}
                width={1080}
                height={1920}
                fill="rgba(244, 190, 120, 0.14)"
              />
              {/* Male Flashback (left) */}
              <AOERCharacter
                gender="male"
                pose={frame >= 320 && frame <= 385 ? "coffee" : "sit_block"}
                expression="smile"
                x={315}
                y={1420}
                scale={1.65}
                frame={frame - 230}
              />
              {/* Female Flashback (right) */}
              <AOERCharacter
                gender="female"
                pose={frame < 318 ? "point" : frame < 385 ? "coffee" : "wave"}
                expression={frame >= 385 ? "happy" : "smile"}
                femaleOutfit="skirt"
                facing="left"
                x={765}
                y={1420}
                scale={1.65}
                frame={frame - 230}
              />
            </svg>
          </AbsoluteFill>
          <AbsoluteFill>
            <CafeTableForeground twoCups />
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          3. RETURN TO PRESENT NIGHT CAFE (504 - 795)
      ===================================================================== */}
      {opPresentReflectionCafe > 0.001 && (
        <AbsoluteFill style={{ opacity: opPresentReflectionCafe }}>
          <CafeTableBackdrop timeOfDay="night" frame={frame - 504} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <AOERCharacter
                gender="male"
                pose="sit_block"
                expression="tired"
                x={305}
                y={1420}
                scale={1.65}
                frame={frame - 504}
              />
            </svg>
          </AbsoluteFill>
          <AbsoluteFill>
            <CafeTableForeground twoCups={false} />
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          4. STREET FLASHBACK WALKING HOME TOGETHER + HOUSE WAVE (775 - 1108)
      ===================================================================== */}
      {opStreetTogether > 0.001 && (
        <AbsoluteFill style={{ opacity: opStreetTogether }}>
          <AOERSkyBackdrop
            timeOfDay="sunset"
            horizonY={1260}
            frame={frame - 775}
          />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <rect
                x={0}
                y={0}
                width={1080}
                height={1920}
                fill="rgba(244, 190, 120, 0.10)"
              />
              <AVHouse2Story x={790} y={1260} scale={0.92} timeOfDay="sunset" />
              <AVStreetScene y={1260} timeOfDay="sunset" />

              {/* Walking side-by-side then Female waving at gate ("Kabarin gue, ya.") */}
              <AOERCharacter
                gender="male"
                pose={frame < 995 ? "walk" : "idle"}
                expression="smile"
                backpack
                x={270 + streetCoupleWalk * 170}
                y={1318}
                scale={1.55}
                frame={frame - 775}
              />
              <AOERCharacter
                gender="female"
                pose={frame < 995 ? "walk" : "wave"}
                expression="happy"
                femaleOutfit="skirt"
                facing={frame < 995 ? "right" : "left"}
                x={415 + streetCoupleWalk * 245}
                y={1318}
                scale={1.55}
                frame={frame - 775}
              />
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          5. PRESENT HOME NIGHT — NOBODY TO TEXT (1092 - 1272)
      ===================================================================== */}
      {opBedroomAlone > 0.001 && (
        <AbsoluteFill style={{ opacity: opBedroomAlone }}>
          <AVBedroomNight floorY={1415} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <AOERCharacter
                gender="male"
                pose="phone"
                expression="sad"
                x={545}
                y={1435}
                scale={1.8}
                frame={frame - 1092}
              />
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          6. FLASHBACK 3 — "BESOK KE SINI LAGI YA?" (1258 - 1348)
      ===================================================================== */}
      {opFlashbackPromise > 0.001 && (
        <AbsoluteFill style={{ opacity: opFlashbackPromise }}>
          <CafeTableBackdrop timeOfDay="sunset" frame={frame - 1258} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <rect
                x={0}
                y={0}
                width={1080}
                height={1920}
                fill="rgba(244, 190, 120, 0.16)"
              />
              <AOERCharacter
                gender="female"
                pose="wave"
                expression="happy"
                femaleOutfit="skirt"
                facing="left"
                thought="heart"
                x={645}
                y={1420}
                scale={1.85}
                frame={frame - 1258}
              />
            </svg>
          </AbsoluteFill>
          <AbsoluteFill>
            <CafeTableForeground twoCups />
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          7. PRESENT CAFE NIGHT + [PAUSE - MUSIK] + EMPTY SEAT ECHO (1336 - 1974)
      ===================================================================== */}
      {opLateNightCafeHold > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: opLateNightCafeHold,
            transform: `scale(${pauseZoom})`,
            transformOrigin: "54% 62%",
          }}
        >
          <CafeTableBackdrop timeOfDay="night" frame={frame - 1336} />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <AOERCharacter
                gender="male"
                pose={frame < 1605 ? "sit_block" : "think"}
                expression={frame < 1605 ? "closed" : "sad"}
                x={305}
                y={1420}
                scale={1.65}
                frame={frame - 1336}
              />

              {/* Faint translucent echo across the table when looking for her */}
              {ghostChairOp > 0.01 && (
                <AOERCharacter
                  gender="female"
                  pose="coffee"
                  expression="smile"
                  facing="left"
                  x={765}
                  y={1420}
                  scale={1.65}
                  frame={frame - 1336}
                  opacity={ghostChairOp}
                  showShadow={false}
                />
              )}
            </svg>
          </AbsoluteFill>
          <AbsoluteFill>
            <CafeTableForeground twoCups={false} />
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          8. ENDING — WALKING OUT INTO NIGHT WITHOUT TEXTING (1958 - 2310)
      ===================================================================== */}
      {opEndingWalkout > 0.001 && (
        <AbsoluteFill style={{ opacity: opEndingWalkout }}>
          <AOERSkyBackdrop
            timeOfDay="night"
            horizonY={1260}
            frame={frame - 1958}
          />
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <AVStudioBuilding
                x={210}
                y={1260}
                scale={0.86}
                timeOfDay="night"
              />
              <AVStreetScene y={1260} timeOfDay="night" />

              {/* Male leaves cafe behind, hands off phone, walking into night */}
              <AOERCharacter
                gender="male"
                pose={frame < 2180 ? "walk" : "back"}
                expression="sad"
                backpack
                x={walkHomeNightX}
                y={1318}
                scale={1.58}
                frame={frame - 1958}
              />
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* Subtle Bottom Watermark during Active Film */}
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

      {/* 2-Voice Audio Tracks */}
      <Sequence
        from={AOERVERSE_042_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_042_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse042/audio/vo-01-male-open.wav")} />
      </Sequence>
      <Sequence
        from={AOERVERSE_042_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_042_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse042/audio/vo-02-female-ask.wav")} />
      </Sequence>
      <Sequence
        from={AOERVERSE_042_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_042_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse042/audio/vo-03-male-order.wav")} />
      </Sequence>
      <Sequence
        from={AOERVERSE_042_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_042_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse042/audio/vo-04-female-tease.wav")} />
      </Sequence>
      <Sequence
        from={AOERVERSE_042_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_042_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse042/audio/vo-05-male-miss.wav")} />
      </Sequence>
      <Sequence
        from={AOERVERSE_042_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_042_CONFIG.audio.vo06.duration}
      >
        <Audio src={staticFile("assets/aoerverse042/audio/vo-06-female-home.wav")} />
      </Sequence>
      <Sequence
        from={AOERVERSE_042_CONFIG.audio.vo07.from}
        durationInFrames={AOERVERSE_042_CONFIG.audio.vo07.duration}
      >
        <Audio src={staticFile("assets/aoerverse042/audio/vo-07-male-home.wav")} />
      </Sequence>
      <Sequence
        from={AOERVERSE_042_CONFIG.audio.vo08.from}
        durationInFrames={AOERVERSE_042_CONFIG.audio.vo08.duration}
      >
        <Audio src={staticFile("assets/aoerverse042/audio/vo-08-female-tomorrow.wav")} />
      </Sequence>
      <Sequence
        from={AOERVERSE_042_CONFIG.audio.vo09.from}
        durationInFrames={AOERVERSE_042_CONFIG.audio.vo09.duration}
      >
        <Audio src={staticFile("assets/aoerverse042/audio/vo-09-male-wait.wav")} />
      </Sequence>
      <Sequence
        from={AOERVERSE_042_CONFIG.audio.vo10.from}
        durationInFrames={AOERVERSE_042_CONFIG.audio.vo10.duration}
      >
        <Audio src={staticFile("assets/aoerverse042/audio/vo-10-male-mid.wav")} />
      </Sequence>
      <Sequence
        from={AOERVERSE_042_CONFIG.audio.vo11.from}
        durationInFrames={AOERVERSE_042_CONFIG.audio.vo11.duration}
      >
        <Audio src={staticFile("assets/aoerverse042/audio/vo-11-male-end.wav")} />
      </Sequence>

      {/* Subtle Transitional SFX Accents */}
      <Sequence from={232} durationInFrames={35}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={506} durationInFrames={35}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={780} durationInFrames={35}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.20} />
      </Sequence>
      <Sequence from={1095} durationInFrames={35}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={1262} durationInFrames={30}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={1530} durationInFrames={45}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={1962} durationInFrames={35}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.22} />
      </Sequence>

      {enableMusic && (
        <Sequence durationInFrames={2270}>
          <Audio
            src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")}
            volume={0.07}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
