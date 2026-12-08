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
  DramaticDoorScene,
  DramaticGlowBadge,
  DramaticMaskCard,
  DramaticPodiumScene,
  DramaticSpotlight,
  DramaticSteppingPath,
  DramaticTopHeader,
  PuppetCustomPalette,
  PuppetFigure,
} from "../shared/DarkDrama2D";

/**
 * =============================================================================
 * AOERVERSE EPISODE 036: KENAPA SETIAP BERHASIL KITA BILANG "CUMA HOKI",
 *                        TAPI SEKALI GAGAL LANGSUNG YAKIN "GAK MAMPU"?
 * =============================================================================
 * Topic: Impostor Phenomenon
 * Style: AOERVERSE Dark-Stage 2D Storytelling
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 2880 frames (96.00s @ 30 FPS)
 */

export const AOERVERSE_036_CONFIG = {
  id: "AOERVERSE-036",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 2880,
  audio: {
    vo01: { from: 20, duration: 573 }, // 20 - 593 (19.03s)
    vo02: { from: 620, duration: 485 }, // 620 - 1105 (16.08s)
    vo03: { from: 1132, duration: 509 }, // 1132 - 1641 (16.88s)
    vo04: { from: 1668, duration: 478 }, // 1668 - 2146 (15.84s)
    vo05: { from: 2173, duration: 519 }, // 2173 - 2692 (17.22s)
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

const AOER_CONFIDENT_OTHER_PALETTE: PuppetCustomPalette = {
  skin: "#EAD6C1",
  top: "#4F7E80", // Muted Sage-Teal outward appearance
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
  // ACT 1: CUMA HOKI (20 - 593, exact 50ms silence boundaries)
  {
    start: 20,
    end: 174,
    pill: "01 · CUMA HOKI",
    parts: [
      { text: "Aneh ya... setiap kali lu berhasil " },
      { text: "menyelesaikan sesuatu, proyek gol...", highlight: true },
    ],
  },
  {
    start: 177,
    end: 319,
    pill: "01 · CUMA HOKI",
    parts: [
      { text: "...hasil kerja memuaskan, " },
      { text: "atau dipuji orang...", highlight: true },
    ],
  },
  {
    start: 322,
    end: 412,
    pill: "01 · CUMA HOKI",
    parts: [
      { text: "Reaksi pertama di kepala bilang, " },
      { text: "“Ah, kebetulan aja. Lagi hoki.”", highlight: true },
    ],
  },
  {
    start: 415,
    end: 593,
    pill: "01 · CUMA HOKI",
    parts: [
      { text: "Tapi giliran gagal sekali saja, kepala langsung yakin " },
      { text: "lu memang gak mampu.", highlight: true },
    ],
  },

  // ACT 2: STANDAR GANDA (620 - 1105)
  {
    start: 620,
    end: 708,
    pill: "02 · STANDAR GANDA",
    parts: [
      { text: "Kita sering punya standar ganda " },
      { text: "terhadap diri sendiri.", highlight: true },
    ],
  },
  {
    start: 711,
    end: 947,
    pill: "02 · STANDAR GANDA",
    parts: [
      { text: "Keberhasilan dianggap faktor luar... pas, dibantu, " },
      { text: "atau cuma lagi beruntung.", highlight: true },
    ],
  },
  {
    start: 950,
    end: 1105,
    pill: "02 · STANDAR GANDA",
    parts: [
      { text: "Tapi setiap kegagalan dianggap bukti mutlak " },
      { text: "siapa kita sebenarnya.", highlight: true },
    ],
  },

  // ACT 3: IMPOSTOR PHENOMENON (1132 - 1641)
  {
    start: 1132,
    end: 1236,
    pill: "03 · IMPOSTOR PHENOMENON",
    parts: [
      { text: "Dalam psikologi, ini disebut " },
      { text: "Impostor Phenomenon.", highlight: true },
    ],
  },
  {
    start: 1239,
    end: 1446,
    pill: "03 · IMPOSTOR PHENOMENON",
    parts: [
      { text: "Otak merasa seperti penipu yang suatu hari " },
      { text: "bakal ketahuan gak sepintar itu.", highlight: true },
    ],
  },
  {
    start: 1449,
    end: 1641,
    pill: "03 · IMPOSTOR PHENOMENON",
    parts: [
      { text: "Padahal yang benar-benar gak mampu justru jarang " },
      { text: "mempertanyakan dirinya.", highlight: true },
    ],
  },

  // ACT 4: JEBAKAN BELAJAR (1668 - 2146)
  {
    start: 1668,
    end: 1872,
    pill: "04 · JEBAKAN BELAJAR",
    parts: [
      { text: "Semakin banyak belajar, semakin sadar luasnya " },
      { text: "hal yang belum diketahui.", highlight: true },
    ],
  },
  {
    start: 1875,
    end: 2060,
    pill: "04 · JEBAKAN BELAJAR",
    parts: [
      { text: "Membandingkan isi kepala penuh ragu dengan " },
      { text: "luar orang lain yang tampak yakin.", highlight: true },
    ],
  },
  {
    start: 2063,
    end: 2146,
    pill: "04 · JEBAKAN BELAJAR",
    parts: [
      { text: "Jadi wajar kalau lu selalu " },
      { text: "merasa kurang.", highlight: true },
    ],
  },

  // ACT 5: BUKTI NYATA (2173 - 2692)
  {
    start: 2173,
    end: 2266,
    pill: "05 · BUKTI NYATA",
    parts: [
      { text: "Keberuntungan mungkin bisa " },
      { text: "membukakan satu pintu.", highlight: true },
    ],
  },
  {
    start: 2269,
    end: 2448,
    pill: "05 · BUKTI NYATA",
    parts: [
      { text: "Tapi gak ada yang bertahan sejauh ini hanya " },
      { text: "karena kebetulan terus.", highlight: true },
    ],
  },
  {
    start: 2451,
    end: 2553,
    pill: "05 · BUKTI NYATA",
    parts: [
      { text: "Lain kali suara ragu datang, " },
      { text: "ingat satu hal...", highlight: true },
    ],
  },
  {
    start: 2556,
    end: 2692,
    pill: "05 · BUKTI NYATA",
    parts: [
      { text: "Kalau lu memang gak mampu, lu gak akan " },
      { text: "sampai di titik ini.", highlight: true },
    ],
  },
];

export interface AOERVERSE036Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE036: React.FC<AOERVERSE036Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();

  // =========================================================================
  // ACT 1: ACHIEVEMENT PODIUM VS 1 FAILURE X (0 - 610)
  // =========================================================================
  const act1Opacity = interpolate(
    frame,
    [0, 25, 580, 610],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const failedAtOne = frame >= 415;
  const failPulse = interpolate(
    frame,
    [415, 455],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 2: DOUBLE STANDARD — SUCCESS PUSHED OUT VS FAILURE PULLED IN (595 - 1125)
  // =========================================================================
  const act2Opacity = interpolate(
    frame,
    [595, 630, 1090, 1125],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const pushSuccessX = interpolate(
    frame,
    [710, 880],
    [350, 200],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const pullFailX = interpolate(
    frame,
    [930, 1040],
    [830, 690],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 3: IMPOSTOR MASK & DOUBT ECHO (1110 - 1660)
  // =========================================================================
  const act3Opacity = interpolate(
    frame,
    [1110, 1150, 1625, 1660],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const maskShiftY = Math.sin(frame * 0.05) * 8;

  // =========================================================================
  // ACT 4: LEARNING TRAP — INNER DOUBT ORBITS VS CALM OTHER (1645 - 2165)
  // =========================================================================
  const act4Opacity = interpolate(
    frame,
    [1645, 1685, 2130, 2165],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const orbitRot = (frame * 0.65) % 360;

  // =========================================================================
  // ACT 5: REAL STEPPING STONES + OPEN DOORWAY (2150 - 2710)
  // =========================================================================
  const act5Opacity = interpolate(
    frame,
    [2150, 2190, 2675, 2710],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const pathReveal = interpolate(
    frame,
    [2265, 2550],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const doorOpenAngle = interpolate(
    frame,
    [2190, 2320],
    [0.15, 0.75],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 6: OFFICIAL LOCKUP OUTRO (2705 - 2880)
  // =========================================================================
  const outroSlateAmount = interpolate(
    frame,
    [2690, 2745],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const outroOpacity = interpolate(
    frame,
    [2705, 2755, 2880],
    [0, 1, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const outroProgress = interpolate(
    frame,
    [2710, 2805],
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
    [15, 45, 2670, 2710],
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
      {/* ACT 1: PODIUM ACHIEVEMENT VS 1 FAILURE X (0 - 610)                  */}
      {/* =================================================================== */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity }}>
          <DramaticSpotlight
            centerX={failedAtOne ? 680 : 480}
            width={failedAtOne ? 420 : 600}
            opacity={0.85}
          />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <DramaticPodiumScene
              x={345}
              y={1330}
              scale={1.06}
              dimmed={failedAtOne}
            />

            <PuppetFigure
              type="male"
              pose={failedAtOne ? "standing" : "presenting"}
              x={680}
              y={1345}
              scale={1.12}
              glow={!failedAtOne}
              customPalette={AOER_MALE_PALETTE}
            />

            {/* "Cuma Hoki" subtle dismissive star on left */}
            <DramaticGlowBadge
              x={215}
              y={880}
              variant="praise_star"
              color="blue"
              scale={0.88}
              opacity={failedAtOne ? 0.25 : 0.9}
            />

            {/* Single sharp red X on failure */}
            <DramaticGlowBadge
              x={840}
              y={875}
              variant="critique_x"
              color="red"
              scale={0.9 + 0.15 * failPulse}
              opacity={failPulse}
              pulse={0.94 + 0.06 * Math.sin(frame * 0.22)}
            />
            <DramaticCritiqueBurst
              x={550}
              y={785}
              text={failedAtOne ? "“Gak mampu.”" : "“Cuma hoki.”"}
              scale={0.94}
              opacity={interpolate(frame, [322, 355], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
              ripplePhase={failedAtOne ? ((frame - 415) * 0.025) % 1 : 0}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 2: DOUBLE STANDARD — PUSH OUT SUCCESS VS PULL IN FAILURE        */}
      {/* =================================================================== */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity }}>
          <DramaticSpotlight centerX={540} width={450} opacity={0.9} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Left: Success pushed outside spotlight */}
            <g opacity={0.45}>
              <DramaticGlowBadge
                x={pushSuccessX}
                y={920}
                variant="praise_star"
                color="blue"
                scale={0.95}
              />
              <text
                x={pushSuccessX}
                y={996}
                textAnchor="middle"
                fill="#7BC6D4"
                fontFamily={DRAMA_FONTS.sans}
                fontSize={18}
                fontWeight={700}
              >
                FAKTOR LUAR
              </text>
            </g>

            {/* Right: Failure pulled into spotlight */}
            <g>
              <DramaticGlowBadge
                x={pullFailX}
                y={920}
                variant="critique_x"
                color="red"
                scale={1.08}
                pulse={0.94 + 0.06 * Math.sin(frame * 0.2)}
              />
              <text
                x={pullFailX}
                y={996}
                textAnchor="middle"
                fill="#F08C5D"
                fontFamily={DRAMA_FONTS.sans}
                fontSize={18}
                fontWeight={800}
              >
                BUKTI GAGAL
              </text>
            </g>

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
      {/* ACT 3: IMPOSTOR PHENOMENON — CONFIDENCE MASK & HESITATION ECHO      */}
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
            <PuppetFigure
              type="male"
              pose="standing"
              x={540}
              y={1350}
              scale={1.15}
              glow={true}
              customPalette={AOER_MALE_PALETTE}
            />

            {/* Floating "TERLIHAT MAMPU" mask card slightly offset from figure */}
            <DramaticMaskCard
              x={540}
              y={885 + maskShiftY}
              label="TERLIHAT MAMPU"
              tiltDeg={-4}
            />

            {/* Doubt / Question alert badge behind mask */}
            <DramaticGlowBadge
              x={795}
              y={940}
              variant="alert"
              color="red"
              scale={0.92}
              pulse={0.94 + 0.06 * Math.sin(frame * 0.2)}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 4: LEARNING TRAP — WIDE KNOWLEDGE ORBIT VS SOLID OTHER          */}
      {/* =================================================================== */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity }}>
          <DramaticSpotlight centerX={345} width={450} opacity={0.86} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Left: Main figure surrounded by expanding orbit of unanswered questions */}
            <g transform="translate(345, 960)">
              <circle
                cx={0}
                cy={0}
                r={175}
                fill="none"
                stroke="#7BC6D4"
                strokeWidth={2}
                strokeDasharray="10 12"
                opacity={0.42}
              />
              <g transform={`rotate(${orbitRot})`}>
                {[0, 60, 120, 180, 240, 300].map((deg, i) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={i}
                      cx={Math.cos(rad) * 175}
                      cy={Math.sin(rad) * 175}
                      r={6}
                      fill={i % 2 === 0 ? "#7BC6D4" : "#F08C5D"}
                    />
                  );
                })}
              </g>
            </g>

            <PuppetFigure
              type="male"
              pose="standing"
              x={345}
              y={1350}
              scale={1.1}
              glow={true}
              customPalette={AOER_MALE_PALETTE}
            />
            <text
              x={345}
              y={1408}
              textAnchor="middle"
              fill="#F08C5D"
              fontFamily={DRAMA_FONTS.sans}
              fontSize={18}
              fontWeight={700}
            >
              ISI KEPALAMU
            </text>

            {/* Right: Other person looking solid & confident from outside */}
            <PuppetFigure
              type="male"
              pose="standing"
              x={765}
              y={1350}
              scale={1.06}
              opacity={0.85}
              customPalette={AOER_CONFIDENT_OTHER_PALETTE}
            />
            <text
              x={765}
              y={1408}
              textAnchor="middle"
              fill="#7BC6D4"
              fontFamily={DRAMA_FONTS.sans}
              fontSize={18}
              fontWeight={700}
            >
              TAMPAK LUAR
            </text>
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 5: REAL STEPPING STONES & OPEN DOORWAY (2150 - 2710)            */}
      {/* =================================================================== */}
      {act5Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Opacity }}>
          <DramaticSpotlight centerX={580} width={600} opacity={0.95} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Glowing path of earned milestones behind figure */}
            <DramaticSteppingPath reveal={pathReveal} opacity={0.95} />

            {/* Open Doorway of Opportunity on Right */}
            <DramaticDoorScene x={820} y={1330} doorOpenAngle={doorOpenAngle} />

            {/* Star badge illuminating proof */}
            <DramaticGlowBadge
              x={575}
              y={815 + Math.sin(frame * 0.04) * 6}
              variant="praise_star"
              color="gold"
              scale={0.95}
              opacity={interpolate(frame, [2420, 2490], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />

            <PuppetFigure
              type="male"
              pose="standing"
              x={575}
              y={1345}
              scale={1.14}
              glow={true}
              customPalette={AOER_MALE_PALETTE}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 6: SILENT OFFICIAL LOCKUP OUTRO (2705 - 2880)                   */}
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
            if (f > 2690) {
              return interpolate(
                f,
                [2690, 2740, 2845, 2880],
                [0.22, 0.42, 0.42, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
            }
            return 0.2;
          }}
        />
      )}

      <Sequence
        from={AOERVERSE_036_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_036_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse036/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_036_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_036_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse036/audio/vo-02-double-standard.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_036_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_036_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse036/audio/vo-03-impostor.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_036_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_036_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse036/audio/vo-04-learning-trap.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_036_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_036_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse036/audio/vo-05-proof.wav")} volume={1.0} />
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
