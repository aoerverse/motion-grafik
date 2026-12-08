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
  DramaticCritiqueBurst,
  DramaticGlowBadge,
  DramaticMemoryPortrait,
  DramaticSpotlight,
  DramaticTopHeader,
  DramaticWhiteBearBadge,
  PuppetCustomPalette,
  PuppetFigure,
} from "../shared/DarkDrama2D";

/**
 * =============================================================================
 * AOERVERSE EPISODE 037: KENAPA SEMAKIN MEMAKSA MELUPAKAN SESEORANG,
 *                        DIA JUSTRU MAKIN SERING MUNCUL DI KEPALA?
 * =============================================================================
 * Topic: Ironic Process Theory & White Bear Effect (1987)
 * Style: AOERVERSE Dark-Stage 2D Storytelling
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 3285 frames (109.50s @ 30 FPS)
 */

export const AOERVERSE_037_CONFIG = {
  id: "AOERVERSE-037",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3285,
  audio: {
    vo01: { from: 20, duration: 551 }, // 20 - 571 (18.28s)
    vo02: { from: 598, duration: 754 }, // 598 - 1352 (25.04s)
    vo03: { from: 1380, duration: 806 }, // 1380 - 2186 (26.80s)
    vo04: { from: 2214, duration: 431 }, // 2214 - 2645 (14.28s)
    vo05: { from: 2673, duration: 426 }, // 2673 - 3099 (14.13s)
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

interface HeaderCue {
  start: number;
  end: number;
  pill: string;
  parts: { text: string; highlight?: boolean }[];
}

const HEADER_CUES: HeaderCue[] = [
  // ACT 1: PERANG KEPALA (20 - 571)
  {
    start: 20,
    end: 174,
    pill: "01 · PERANG KEPALA",
    parts: [
      { text: "Pernah gak, semakin keras lu nyuruh diri sendiri " },
      { text: "buat melupakan seseorang...", highlight: true },
    ],
  },
  {
    start: 177,
    end: 258,
    pill: "01 · PERANG KEPALA",
    parts: [
      { text: "...wajahnya justru " },
      { text: "makin sering lewat di kepala?", highlight: true },
    ],
  },
  {
    start: 261,
    end: 430,
    pill: "01 · PERANG KEPALA",
    parts: [
      { text: "Lu hapus fotonya, bisukan akunnya, " },
      { text: "sibukin diri seharian.", highlight: true },
    ],
  },
  {
    start: 433,
    end: 571,
    pill: "01 · PERANG KEPALA",
    parts: [
      { text: "Tapi pas malam tiba, pikiran balik lagi " },
      { text: "ke orang yang sama.", highlight: true },
    ],
  },

  // ACT 2: EKSPERIMEN 1987 (598 - 1352)
  {
    start: 598,
    end: 832,
    pill: "02 · EKSPERIMEN 1987",
    parts: [
      { text: "Tahun 1987, psikolog Daniel Wegner " },
      { text: "melakukan eksperimen sederhana.", highlight: true },
    ],
  },
  {
    start: 835,
    end: 1037,
    pill: "02 · EKSPERIMEN 1987",
    parts: [
      { text: "Peserta diminta tidak memikirkan satu hal selama " },
      { text: "lima menit... beruang putih.", highlight: true },
    ],
  },
  {
    start: 1040,
    end: 1229,
    pill: "02 · EKSPERIMEN 1987",
    parts: [
      { text: "Hasilnya? Semua peserta justru memikirkan " },
      { text: "beruang putih hampir tiap menit.", highlight: true },
    ],
  },
  {
    start: 1232,
    end: 1352,
    pill: "02 · EKSPERIMEN 1987",
    parts: [
      { text: "Karena semakin dilarang, pikiran itu " },
      { text: "malah makin berontak.", highlight: true },
    ],
  },

  // ACT 3: IRONIC PROCESS (1380 - 2186)
  {
    start: 1380,
    end: 1527,
    pill: "03 · IRONIC PROCESS",
    parts: [
      { text: "Dalam psikologi, ini disebut " },
      { text: "Ironic Process Theory.", highlight: true },
    ],
  },
  {
    start: 1530,
    end: 1703,
    pill: "03 · IRONIC PROCESS",
    parts: [
      { text: "Saat memaksa lupa, otak membagi " },
      { text: "tugasnya jadi dua.", highlight: true },
    ],
  },
  {
    start: 1706,
    end: 1897,
    pill: "03 · IRONIC PROCESS",
    parts: [
      { text: "Satu bagian mengalihkan perhatian... " },
      { text: "bagian lain mengawasi:", highlight: true },
    ],
  },
  {
    start: 1900,
    end: 1972,
    pill: "03 · IRONIC PROCESS",
    parts: [{ text: "“Gue masih mikirin dia gak ya?”", highlight: true }],
  },
  {
    start: 1975,
    end: 2186,
    pill: "03 · IRONIC PROCESS",
    parts: [
      { text: "Untuk mengecek apakah sudah lupa, otak justru " },
      { text: "memanggil kembali ingatannya.", highlight: true },
    ],
  },

  // ACT 4: TOMBOL ULANG (2214 - 2645)
  {
    start: 2214,
    end: 2423,
    pill: "04 · TOMBOL ULANG",
    parts: [
      { text: "Setiap bilang “gue harus lupa”, lu sedang " },
      { text: "menekan tombol ulang di kepala.", highlight: true },
    ],
  },
  {
    start: 2426,
    end: 2520,
    pill: "04 · TOMBOL ULANG",
    parts: [
      { text: "Bukan karena gagal move on " },
      { text: "atau terlalu lemah.", highlight: true },
    ],
  },
  {
    start: 2523,
    end: 2645,
    pill: "04 · TOMBOL ULANG",
    parts: [
      { text: "Tapi lu sedang bertarung melawan " },
      { text: "cara kerja otakmu sendiri.", highlight: true },
    ],
  },

  // ACT 5: BIARKAN LEWAT (2673 - 3099)
  {
    start: 2673,
    end: 2829,
    pill: "05 · BIARKAN LEWAT",
    parts: [
      { text: "Satu-satunya cara bikin ingatan mereda... " },
      { text: "bukan mengusirnya paksa.", highlight: true },
    ],
  },
  {
    start: 2832,
    end: 2924,
    pill: "05 · BIARKAN LEWAT",
    parts: [
      { text: "Biarkan saja dia lewat " },
      { text: "tanpa perlu dilawan.", highlight: true },
    ],
  },
  {
    start: 2927,
    end: 3099,
    pill: "05 · BIARKAN LEWAT",
    parts: [
      { text: "Yang tidak diberi perlawanan, lama-lama " },
      { text: "kehilangan suaranya sendiri.", highlight: true },
    ],
  },
];

export interface AOERVERSE037Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE037: React.FC<AOERVERSE037Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();

  // =========================================================================
  // ACT 1: TRYING TO BLOCK MEMORY — BOUNCES BACK STRONGER (0 - 585)
  // =========================================================================
  const act1Opacity = interpolate(
    frame,
    [0, 25, 555, 585],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const blockCount = frame >= 260 ? 1 : 0;
  const bouncePhase = (frame * 0.025) % 1;

  // =========================================================================
  // ACT 2: 1987 WHITE BEAR EXPERIMENT — MULTIPLYING FORBIDDEN BEARS (575 - 1370)
  // =========================================================================
  const act2Opacity = interpolate(
    frame,
    [575, 610, 1335, 1370],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const bearCloneReveal = interpolate(
    frame,
    [1040, 1280],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 3: IRONIC PROCESS THEORY — "ALIHKAN" VS "CEK ULANG" (1355 - 2200)
  // =========================================================================
  const act3Opacity = interpolate(
    frame,
    [1355, 1395, 2165, 2200],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const checkPingX = interpolate(
    (frame * 0.02) % 1,
    [0, 1],
    [790, 560]
  );
  const checkPingOpacity = Math.sin(((frame * 0.02) % 1) * Math.PI);

  // =========================================================================
  // ACT 4: REPLAY BUTTON TRAP (2185 - 2665)
  // =========================================================================
  const act4Opacity = interpolate(
    frame,
    [2185, 2225, 2630, 2665],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const replayWave = (frame * 0.03) % 1;

  // =========================================================================
  // ACT 5: LETTING THE MEMORY PASS WITHOUT RESISTANCE (2650 - 3115)
  // =========================================================================
  const act5Opacity = interpolate(
    frame,
    [2650, 2690, 3080, 3115],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const memoryPassX = interpolate(
    frame,
    [2740, 3085],
    [230, 880],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const memoryPassOpacity = interpolate(
    frame,
    [2740, 2810, 2970, 3085],
    [0, 0.85, 0.45, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 6: OFFICIAL LOCKUP OUTRO (3110 - 3285)
  // =========================================================================
  const outroSlateAmount = interpolate(
    frame,
    [3095, 3150],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const outroOpacity = interpolate(
    frame,
    [3110, 3160, 3285],
    [0, 1, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const outroProgress = interpolate(
    frame,
    [3115, 3210],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeHeader = HEADER_CUES.find(
    (c) => frame >= c.start && frame <= c.end
  );
  const headerOpacity = activeHeader
    ? interpolate(
        frame,
        [activeHeader.start, activeHeader.start + 5, activeHeader.end - 5, activeHeader.end],
        [0, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 0;

  const watermarkOpacity = interpolate(
    frame,
    [15, 45, 3075, 3115],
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
      {/* ACT 1: PUSHING AWAY MEMORY — BOUNCES BACK STRONGER (0 - 585)        */}
      {/* =================================================================== */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity }}>
          <DramaticSpotlight centerX={540} width={500} opacity={0.88} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Left muted memory being deleted/blocked */}
            <DramaticMemoryPortrait
              x={270}
              y={885}
              scale={0.95}
              opacity={blockCount ? 0.35 : 0.85}
              color="#7BC6D4"
            />
            {blockCount > 0 && (
              <DramaticGlowBadge
                x={270}
                y={885}
                variant="critique_x"
                color="red"
                scale={0.75}
              />
            )}

            {/* Right memory bouncing back stronger right beside head */}
            <DramaticMemoryPortrait
              x={785}
              y={855 + Math.sin(frame * 0.04) * 8}
              scale={1.14}
              opacity={interpolate(frame, [175, 220], [0.25, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
              color="#F08C5D"
              ripplePhase={bouncePhase}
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
      {/* ACT 2: 1987 WHITE BEAR EXPERIMENT (575 - 1370)                      */}
      {/* =================================================================== */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity }}>
          <DramaticSpotlight centerX={540} width={540} opacity={0.9} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Main Forbidden White Bear */}
            <DramaticWhiteBearBadge
              x={540}
              y={795}
              scale={1.12}
              forbidden={true}
              pulse={0.94 + 0.06 * Math.sin(frame * 0.16)}
            />

            {/* Multiplying White Bears when participants try NOT to think about it */}
            <DramaticWhiteBearBadge
              x={255}
              y={905 + Math.sin(frame * 0.04) * 6}
              scale={0.78 * bearCloneReveal}
              opacity={bearCloneReveal}
              forbidden={false}
            />
            <DramaticWhiteBearBadge
              x={825}
              y={905 + Math.cos(frame * 0.04) * 6}
              scale={0.78 * bearCloneReveal}
              opacity={bearCloneReveal}
              forbidden={false}
            />

            <PuppetFigure
              type="male"
              pose="standing"
              x={540}
              y={1350}
              scale={1.14}
              glow={true}
              customPalette={AOER_MALE_PALETTE}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 3: IRONIC PROCESS — "ALIHKAN" VS "CEK ULANG" (1355 - 2200)      */}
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
            {/* Left Process: ALIHKAN */}
            <DramaticGlowBadge
              x={235}
              y={910}
              variant="praise_star"
              color="blue"
              scale={1.0}
            />
            <text
              x={235}
              y={990}
              textAnchor="middle"
              fill="#7BC6D4"
              fontFamily={DRAMA_FONTS.sans}
              fontSize={20}
              fontWeight={800}
            >
              ALIHKAN
            </text>

            {/* Right Process: CEK ULANG (keeps checking!) */}
            <DramaticGlowBadge
              x={845}
              y={910}
              variant="alert"
              color="red"
              scale={1.04}
              pulse={0.94 + 0.06 * Math.sin(frame * 0.22)}
            />
            <text
              x={845}
              y={990}
              textAnchor="middle"
              fill="#F08C5D"
              fontFamily={DRAMA_FONTS.sans}
              fontSize={20}
              fontWeight={800}
            >
              CEK ULANG
            </text>

            {/* Ping traveling from CEK ULANG back into head */}
            <line
              x1={785}
              y1={910}
              x2={585}
              y2={910}
              stroke="#F08C5D"
              strokeWidth={2.5}
              strokeDasharray="8 8"
              opacity={0.45}
            />
            <circle
              cx={checkPingX}
              cy={910}
              r={7}
              fill="#F08C5D"
              opacity={checkPingOpacity}
            />

            {/* Memory portrait recalled above head */}
            <DramaticMemoryPortrait
              x={540}
              y={775}
              scale={0.88}
              color="#F08C5D"
              opacity={interpolate(frame, [1880, 1960], [0.25, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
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
      {/* ACT 4: PRESSING THE REPLAY BUTTON (2185 - 2665)                     */}
      {/* =================================================================== */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity }}>
          <DramaticSpotlight centerX={540} width={480} opacity={0.86} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <DramaticCritiqueBurst
              x={540}
              y={795}
              text="“Gue harus lupa!”"
              scale={1.0}
              ripplePhase={replayWave}
            />

            <DramaticGlowBadge
              x={270}
              y={940}
              variant="critique_x"
              color="red"
              scale={0.95}
              pulse={0.94 + 0.06 * Math.sin(frame * 0.22)}
            />

            <DramaticMemoryPortrait
              x={810}
              y={940}
              scale={0.95}
              color="#F08C5D"
              ripplePhase={replayWave}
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
      {/* ACT 5: LETTING MEMORY PASS WITHOUT RESISTANCE (2650 - 3115)         */}
      {/* =================================================================== */}
      {act5Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Opacity }}>
          <DramaticSpotlight centerX={540} width={560} opacity={0.95} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Calm memory orb drifting effortlessly across sky and fading */}
            <DramaticMemoryPortrait
              x={memoryPassX}
              y={815 + Math.sin(frame * 0.03) * 10}
              scale={0.92}
              color="#7BC6D4"
              opacity={memoryPassOpacity}
            />

            {/* Calm star above figure */}
            <DramaticGlowBadge
              x={540}
              y={745}
              variant="praise_star"
              color="gold"
              scale={0.85}
              opacity={interpolate(frame, [2880, 2970], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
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
      {/* ACT 6: SILENT OFFICIAL LOCKUP OUTRO (3110 - 3285)                   */}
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
            if (f > 3095) {
              return interpolate(
                f,
                [3095, 3145, 3250, 3285],
                [0.22, 0.42, 0.42, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
            }
            return 0.2;
          }}
        />
      )}

      <Sequence
        from={AOERVERSE_037_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_037_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse037/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_037_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_037_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse037/audio/vo-02-white-bear.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_037_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_037_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse037/audio/vo-03-ironic-process.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_037_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_037_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse037/audio/vo-04-replay-trap.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_037_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_037_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse037/audio/vo-05-let-pass.wav")} volume={1.0} />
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
