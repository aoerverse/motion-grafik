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
import { AOERVERSEMinimalLockup } from "../shared/Surreal2D";
import {
  DRAMA_FONTS,
  DramaticBenchScene,
  DramaticCritiqueBurst,
  DramaticDoorScene,
  DramaticGlowBadge,
  DramaticRainOverlay,
  DramaticShameLoopRing,
  DramaticSpotlight,
  DramaticTopHeader,
  PuppetCustomPalette,
  PuppetFigure,
} from "../shared/DarkDrama2D";

/**
 * =============================================================================
 * AOERVERSE EPISODE 034: KENAPA KITA PALING SUSAH MEMAAFKAN DIRI SENDIRI,
 *                        PADAHAL ORANG LAIN SUDAH LUPA?
 * =============================================================================
 * Style: AOERVERSE Dark-Stage 2D Storytelling (Rainy Night + Shame Loop)
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 2910 frames (97.00s @ 30 FPS)
 */

export const AOERVERSE_034_CONFIG = {
  id: "AOERVERSE-034",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 2910,
  audio: {
    vo01: { from: 20, duration: 577 }, // 20 - 597 (19.15s)
    vo02: { from: 625, duration: 508 }, // 625 - 1133 (16.86s)
    vo03: { from: 1160, duration: 489 }, // 1160 - 1649 (16.22s)
    vo04: { from: 1676, duration: 415 }, // 1676 - 2091 (13.75s)
    vo05: { from: 2118, duration: 608 }, // 2118 - 2726 (20.20s)
  },
};

const AOER_HEADER_COLORS = {
  pillColor: "#7BC6D4", // Ice-Teal
  textColor: "#F3EDE2", // Alabaster Cream
  highlightColor: "#F08C5D", // Terracotta-Coral Italic
};

const AOER_MALE_PALETTE: PuppetCustomPalette = {
  skin: "#EAD6C1",
  top: "#C86D44", // Burnt Terracotta long-sleeve sweater
  pants: "#293447", // Slate-Indigo pants
  shoes: "#E0D5C3",
  hair: "#1B2029",
  longSleeves: true,
};

const AOER_PAST_SELF_PALETTE: PuppetCustomPalette = {
  skin: "#D7C3AD",
  top: "#5A7485", // Muted Slate-Blue younger self
  pants: "#232B38",
  shoes: "#C8BEB0",
  hair: "#1B2029",
  longSleeves: true,
};

const AOER_OTHER_PERSON_PALETTE: PuppetCustomPalette = {
  skin: "#EAD6C1",
  top: "#7A8C99", // Neutral passerby moving on
  pants: "#293447",
  shoes: "#E0D5C3",
  hair: "#242A34",
  longSleeves: true,
};

interface HeaderCue {
  start: number;
  end: number;
  pill: string;
  parts: { text: string; highlight?: boolean }[];
}

const HEADER_CUES: HeaderCue[] = [
  // ACT 1: PENGADILAN MALAM (20 - 597)
  {
    start: 20,
    end: 166,
    pill: "01 · PENGADILAN MALAM",
    parts: [
      { text: "Pernah gak, lagi mau tidur... kepala muter ulang " },
      { text: "satu kesalahan lama?", highlight: true },
    ],
  },
  {
    start: 169,
    end: 364,
    pill: "01 · PENGADILAN MALAM",
    parts: [
      { text: "Ucapan canggung, keputusan salah, atau saat " },
      { text: "mengecewakan seseorang.", highlight: true },
    ],
  },
  {
    start: 367,
    end: 492,
    pill: "01 · PENGADILAN MALAM",
    parts: [
      { text: "Anehnya, orang di kejadian itu mungkin " },
      { text: "sudah lupa sejak lama.", highlight: true },
    ],
  },
  {
    start: 495,
    end: 597,
    pill: "01 · PENGADILAN MALAM",
    parts: [
      { text: "Tapi di kepala lu, sidangnya " },
      { text: "belum pernah ditutup.", highlight: true },
    ],
  },

  // ACT 2: YANG SUDAH LUPA (625 - 1133)
  {
    start: 625,
    end: 795,
    pill: "02 · YANG SUDAH LUPA",
    parts: [
      { text: "Orang lain sudah lanjut hidup, tertawa, dan punya " },
      { text: "masalah baru masing-masing.", highlight: true },
    ],
  },
  {
    start: 798,
    end: 964,
    pill: "02 · YANG SUDAH LUPA",
    parts: [
      { text: "Sementara lu masih berdiri di ruang yang sama, " },
      { text: "mengulang adegan itu...", highlight: true },
    ],
  },
  {
    start: 967,
    end: 1133,
    pill: "02 · YANG SUDAH LUPA",
    parts: [
      { text: "...menghukum diri untuk hal yang " },
      { text: "gak diingat siapa-siapa.", highlight: true },
    ],
  },

  // ACT 3: SHAME LOOP (1160 - 1649)
  {
    start: 1160,
    end: 1244,
    pill: "03 · SHAME LOOP",
    parts: [
      { text: "Dalam psikologi, ini disebut " },
      { text: "Shame Loop.", highlight: true },
    ],
  },
  {
    start: 1247,
    end: 1336,
    pill: "03 · SHAME LOOP",
    parts: [
      { text: "Masalahnya bukan karena kesalahan itu " },
      { text: "terlalu besar.", highlight: true },
    ],
  },
  {
    start: 1339,
    end: 1495,
    pill: "03 · SHAME LOOP",
    parts: [
      { text: "Otak menyamakan rasa bersalah dengan tanda bahwa " },
      { text: "kita peduli.", highlight: true },
    ],
  },
  {
    start: 1498,
    end: 1649,
    pill: "03 · SHAME LOOP",
    parts: [
      { text: "Seolah berhenti merasa bersalah berarti " },
      { text: "tidak bertanggung jawab.", highlight: true },
    ],
  },

  // ACT 4: HUKUMAN (1676 - 2091)
  {
    start: 1676,
    end: 1894,
    pill: "04 · HUKUMAN",
    parts: [
      { text: "Kita terus menghukum versi diri di masa lalu, " },
      { text: "dengan standar hari ini.", highlight: true },
    ],
  },
  {
    start: 1897,
    end: 2091,
    pill: "04 · HUKUMAN",
    parts: [
      { text: "Padahal waktu itu, lu cuma manusia yang berusaha " },
      { text: "semampunya saat itu.", highlight: true },
    ],
  },

  // ACT 5: MELEPASKAN (2118 - 2726)
  {
    start: 2118,
    end: 2244,
    pill: "05 · MELEPASKAN",
    parts: [
      { text: "Menyesal itu wajar, " },
      { text: "artinya lu tumbuh.", highlight: true },
    ],
  },
  {
    start: 2247,
    end: 2410,
    pill: "05 · MELEPASKAN",
    parts: [
      { text: "Tapi menghukum diri selamanya takkan " },
      { text: "mengubah masa lalu.", highlight: true },
    ],
  },
  {
    start: 2413,
    end: 2520,
    pill: "05 · MELEPASKAN",
    parts: [
      { text: "Orang lain sudah memaafkan dan " },
      { text: "melangkah pergi...", highlight: true },
    ],
  },
  {
    start: 2523,
    end: 2664,
    pill: "05 · MELEPASKAN",
    parts: [
      { text: "...tinggal satu orang yang menunggu izin darimu " },
      { text: "untuk pulang.", highlight: true },
    ],
  },
  {
    start: 2667,
    end: 2726,
    pill: "05 · MELEPASKAN",
    parts: [{ text: "Diri lu sendiri.", highlight: true }],
  },
];

export interface AOERVERSE034Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE034: React.FC<AOERVERSE034Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();

  // =========================================================================
  // ACT 1: RAINY NIGHT BENCH + REPLAYING OLD REGRET (0 - 615)
  // =========================================================================
  const act1Opacity = interpolate(
    frame,
    [0, 25, 585, 615],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const regretEchoCycle = (frame * 0.025) % 1;

  // =========================================================================
  // ACT 2: OTHERS WALK AWAY INTO LIGHT VS SELF TRAPPED IN SPOTLIGHT (600 - 1150)
  // =========================================================================
  const act2Opacity = interpolate(
    frame,
    [600, 635, 1115, 1150],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const passerbyWalkX = interpolate(
    frame,
    [635, 920],
    [610, 930],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const passerbyOpacity = interpolate(
    frame,
    [635, 675, 860, 940],
    [0, 0.85, 0.85, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 3: SHAME LOOP RING — "PEDULI" LINKED TO "HUKUM DIRI" (1135 - 1665)
  // =========================================================================
  const act3Opacity = interpolate(
    frame,
    [1135, 1175, 1630, 1665],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 4: PRESENT SELF FACING SMALLER PAST SELF (1650 - 2110)
  // =========================================================================
  const act4Opacity = interpolate(
    frame,
    [1650, 1690, 2075, 2110],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const pastSelfApproach = interpolate(
    frame,
    [1720, 1980],
    [0, 35],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 5: BREAKING THE LOOP & WALKING HOME (2095 - 2740)
  // =========================================================================
  const act5Opacity = interpolate(
    frame,
    [2095, 2135, 2705, 2740],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const loopBreakAmount = interpolate(
    frame,
    [2240, 2460],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const warmOrbsReveal = interpolate(
    frame,
    [2440, 2670],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const doorOpenAngle = interpolate(
    frame,
    [2515, 2650],
    [0.12, 0.72],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 6: OFFICIAL LOCKUP OUTRO (2735 - 2910)
  // =========================================================================
  const outroSlateAmount = interpolate(
    frame,
    [2720, 2775],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const outroOpacity = interpolate(
    frame,
    [2735, 2785, 2910],
    [0, 1, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const outroProgress = interpolate(
    frame,
    [2740, 2835],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeHeader = HEADER_CUES.find(
    (c) => frame >= c.start && frame <= c.end
  );
  const headerOpacity = activeHeader
    ? interpolate(
        frame,
        [activeHeader.start, activeHeader.start + 6, activeHeader.end - 6, activeHeader.end],
        [0, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 0;

  const watermarkOpacity = interpolate(
    frame,
    [15, 45, 2700, 2740],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1018", overflow: "hidden" }}>
      {/* Deep Midnight-Slate Room Gradient + Floor Horizon */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 44%, #182334 0%, #0D131D 68%, #070A10 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 1320,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(180deg, rgba(24, 34, 49, 0.78) 0%, #0A0E15 100%)",
          borderTop: "1px solid rgba(123, 198, 212, 0.14)",
        }}
      />

      {/* Smooth Cross-Fade to Signature Slate-Blue Backdrop for Official Outro */}
      {outroSlateAmount > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, #7793AA 0%, #94AFC3 48%, #A6BFCE 54%, #526C83 54.2%, #3B5166 100%)",
            opacity: outroSlateAmount,
          }}
        />
      )}

      {/* =================================================================== */}
      {/* TOP HEADERS & ICE-TEAL PILLS                                        */}
      {/* =================================================================== */}
      {showSubtitles && activeHeader && (
        <DramaticTopHeader
          pill={activeHeader.pill}
          parts={activeHeader.parts}
          opacity={headerOpacity}
          pillColor={AOER_HEADER_COLORS.pillColor}
          textColor={AOER_HEADER_COLORS.textColor}
          highlightColor={AOER_HEADER_COLORS.highlightColor}
        />
      )}

      {/* =================================================================== */}
      {/* ACT 1: RAINY NIGHT BENCH & REPLAYING REGRET (0 - 615)               */}
      {/* =================================================================== */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity }}>
          <DramaticSpotlight centerX={540} width={540} opacity={0.62} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Atmospheric light rain in Act 1 */}
            <DramaticRainOverlay frame={frame} opacity={0.85} floorY={1335} />

            <DramaticBenchScene x={540} y={1330} scale={1.02} />
            <PuppetFigure
              type="male"
              pose="bench"
              x={555}
              y={1242}
              scale={1.08}
              glow={true}
              customPalette={AOER_MALE_PALETTE}
            />

            {/* Replaying regret memory burst */}
            <DramaticGlowBadge
              x={305}
              y={875}
              variant="alert"
              color="red"
              scale={0.95}
              pulse={0.94 + 0.06 * Math.sin(frame * 0.22)}
            />
            <DramaticCritiqueBurst
              x={585}
              y={805}
              text="“Kenapa dulu gitu?”"
              scale={0.96}
              ripplePhase={regretEchoCycle}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 2: OTHERS MOVED ON VS SELF TRAPPED IN SPOTLIGHT (600 - 1150)    */}
      {/* =================================================================== */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity }}>
          <DramaticSpotlight centerX={345} width={410} opacity={0.88} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Other person walking away freely on the right */}
            <PuppetFigure
              type="male"
              pose="standing"
              x={passerbyWalkX}
              y={1330}
              scale={0.96}
              opacity={passerbyOpacity}
              customPalette={AOER_OTHER_PERSON_PALETTE}
            />

            {/* Main self standing locked in narrow spotlight on left */}
            <PuppetFigure
              type="male"
              pose="standing"
              x={345}
              y={1350}
              scale={1.14}
              glow={true}
              customPalette={AOER_MALE_PALETTE}
            />

            <DramaticGlowBadge
              x={345}
              y={840}
              variant="critique_x"
              color="red"
              scale={0.95}
              pulse={0.94 + 0.06 * Math.sin(frame * 0.2)}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 3: SHAME LOOP — "PEDULI" LINKED TO "HUKUM DIRI" (1135 - 1665)   */}
      {/* =================================================================== */}
      {act3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Opacity }}>
          <DramaticSpotlight centerX={540} width={500} opacity={0.92} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Orbiting Shame Loop Ring */}
            <DramaticShameLoopRing
              x={540}
              y={1100}
              frame={frame}
              radius={250}
              opacity={0.95}
            />

            {/* Left Badge: PEDULI */}
            <DramaticGlowBadge
              x={245}
              y={910}
              variant="praise_star"
              color="blue"
              scale={1.05}
            />
            <text
              x={245}
              y={990}
              textAnchor="middle"
              fill="#7BC6D4"
              fontFamily={DRAMA_FONTS.sans}
              fontSize={20}
              fontWeight={800}
            >
              PEDULI
            </text>

            {/* Right Badge: HUKUM DIRI */}
            <DramaticGlowBadge
              x={835}
              y={910}
              variant="alert"
              color="red"
              scale={1.05}
              pulse={0.94 + 0.06 * Math.sin(frame * 0.2)}
            />
            <text
              x={835}
              y={990}
              textAnchor="middle"
              fill="#F08C5D"
              fontFamily={DRAMA_FONTS.sans}
              fontSize={20}
              fontWeight={800}
            >
              HUKUM DIRI
            </text>

            {/* Connecting dashed link */}
            <line
              x1={305}
              y1={910}
              x2={775}
              y2={910}
              stroke="#F08C5D"
              strokeWidth={2.5}
              strokeDasharray="8 8"
              opacity={0.55}
            />

            <PuppetFigure
              type="male"
              pose="standing"
              x={540}
              y={1350}
              scale={1.15}
              glow={true}
              customPalette={AOER_MALE_PALETTE}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 4: PRESENT SELF FACING SMALLER PAST SELF (1650 - 2110)          */}
      {/* =================================================================== */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity }}>
          <DramaticSpotlight centerX={540} width={580} opacity={0.86} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Smaller, younger past self on left */}
            <PuppetFigure
              type="male"
              pose="standing"
              x={365 + pastSelfApproach}
              y={1350}
              scale={0.84}
              opacity={0.82}
              customPalette={AOER_PAST_SELF_PALETTE}
            />
            <text
              x={365 + pastSelfApproach}
              y={1405}
              textAnchor="middle"
              fill="#7BC6D4"
              fontFamily={DRAMA_FONTS.sans}
              fontSize={18}
              fontWeight={700}
              opacity={0.78}
            >
              DIRI MASA LALU
            </text>

            {/* Larger present self on right */}
            <PuppetFigure
              type="male"
              pose="presenting"
              x={705}
              y={1350}
              scale={1.15}
              glow={true}
              customPalette={AOER_MALE_PALETTE}
            />
            <text
              x={705}
              y={1405}
              textAnchor="middle"
              fill="#F3EDE2"
              fontFamily={DRAMA_FONTS.sans}
              fontSize={18}
              fontWeight={700}
              opacity={0.78}
            >
              DIRI HARI INI
            </text>
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 5: DISSOLVING THE LOOP & PERMISSION TO COME HOME (2095 - 2740)  */}
      {/* =================================================================== */}
      {act5Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Opacity }}>
          <DramaticSpotlight centerX={540} width={580} opacity={0.95} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Warm welcoming doorway opening softly on right */}
            <DramaticDoorScene x={845} y={1330} doorOpenAngle={doorOpenAngle} />

            {/* Shame loop dissolving outward */}
            <DramaticShameLoopRing
              x={475}
              y={1120}
              frame={frame}
              radius={230}
              opacity={0.75}
              breakAmount={loopBreakAmount}
            />

            {/* Calm blue & warm gold release orbs */}
            {[
              { x: 265, y: 890 },
              { x: 475, y: 785 },
              { x: 685, y: 890 },
            ].map((orb, idx) => {
              const appear = interpolate(
                warmOrbsReveal,
                [idx * 0.2, idx * 0.2 + 0.4],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              return (
                <DramaticGlowBadge
                  key={idx}
                  x={orb.x}
                  y={orb.y + Math.sin(frame * 0.04 + idx) * 6}
                  variant="praise_star"
                  color={idx === 1 ? "gold" : "blue"}
                  scale={0.85 * appear}
                  opacity={appear}
                />
              );
            })}

            <PuppetFigure
              type="male"
              pose="standing"
              x={475}
              y={1350}
              scale={1.15}
              glow={true}
              customPalette={AOER_MALE_PALETTE}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 6: SILENT OFFICIAL LOCKUP OUTRO (2735 - 2910)                   */}
      {/* =================================================================== */}
      {outroOpacity > 0.001 && (
        <AbsoluteFill>
          <AOERVERSEMinimalLockup
            opacity={outroOpacity}
            progress={outroProgress}
            frame={frame}
          />
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* AUDIO: Scott Buckley Piano + Clean Charon VO                        */}
      {/* =================================================================== */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            if (f < 55) return interpolate(f, [0, 55], [0, 0.22]);
            if (f > 2720) {
              return interpolate(
                f,
                [2720, 2770, 2875, 2910],
                [0.22, 0.42, 0.42, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
            }
            return 0.2;
          }}
        />
      )}

      <Sequence
        from={AOERVERSE_034_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_034_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse034/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_034_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_034_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse034/audio/vo-02-forgotten.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_034_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_034_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse034/audio/vo-03-shame-loop.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_034_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_034_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse034/audio/vo-04-punishment.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_034_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_034_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse034/audio/vo-05-release.wav")} volume={1.0} />
      </Sequence>

      {/* Subtle Bottom Handle */}
      {watermarkOpacity > 0.005 && (
        <div
          style={{
            position: "absolute",
            bottom: 135,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: DRAMA_FONTS.sans,
            fontSize: 22,
            fontWeight: 600,
            color: "rgba(123, 198, 212, 0.42)",
            letterSpacing: "0.12em",
            pointerEvents: "none",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 8,
            opacity: watermarkOpacity,
          }}
        >
          <span>◆</span>
          <span>@aoerverse</span>
        </div>
      )}

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
