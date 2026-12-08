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
  DramaticBalanceScale,
  DramaticBenchScene,
  DramaticCritiqueBurst,
  DramaticEaselScene,
  DramaticGlowBadge,
  DramaticSpeechBubble,
  DramaticSpotlight,
  DramaticTopHeader,
  PuppetCustomPalette,
  PuppetFigure,
} from "../shared/DarkDrama2D";

/**
 * =============================================================================
 * AOERVERSE EPISODE 035: KENAPA SATU KRITIK KECIL BISA MENGHAPUS SERATUS PUJIAN?
 * =============================================================================
 * Style: AOERVERSE Dark-Stage 2D Storytelling
 * Palette: Deep Midnight Slate (#0D131D), Warm Terracotta (#C86D44) long-sleeve
 *          sweater, Slate-Indigo pants (#293447), Almond-Ivory skin (#EAD6C1)
 *          with charcoal hair cap, Alabaster Cream (#F3EDE2) & Terracotta-Coral
 *          (#F08C5D) headlines, Ice-Teal (#7BC6D4) section pills.
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 3630 frames (121.00s @ 30 FPS)
 */

export const AOERVERSE_035_CONFIG = {
  id: "AOERVERSE-035",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3630,
  audio: {
    vo01: { from: 20, duration: 802 }, // 20 - 822 (26.65s)
    vo02: { from: 850, duration: 446 }, // 850 - 1296 (14.79s)
    vo03: { from: 1326, duration: 817 }, // 1326 - 2143 (27.16s)
    vo04: { from: 2173, duration: 440 }, // 2173 - 2613 (14.59s)
    vo05: { from: 2643, duration: 786 }, // 2643 - 3429 (26.12s)
  },
};

const AOER_HEADER_COLORS = {
  pillColor: "#7BC6D4", // Ice-Teal (distinct from gold)
  textColor: "#F3EDE2", // Warm Alabaster Cream
  highlightColor: "#F08C5D", // Terracotta-Coral Italic
};

const AOER_PUPPET_PALETTE: PuppetCustomPalette = {
  skin: "#EAD6C1",
  top: "#C86D44", // Burnt Terracotta long-sleeve sweater
  pants: "#293447", // Slate-Indigo pants
  shoes: "#E0D5C3",
  hair: "#1B2029", // Minimalist dark hair cap
  longSleeves: true,
};

interface HeaderCue {
  start: number;
  end: number;
  pill: string;
  parts: { text: string; highlight?: boolean }[];
}

const HEADER_CUES: HeaderCue[] = [
  // ACT 1: KONTRAS (20 - 822)
  {
    start: 20,
    end: 132,
    pill: "01 · KONTRAS",
    parts: [
      { text: "Bayangin lu habis ngerjain " },
      { text: "sesuatu dengan sepenuh hati.", highlight: true },
    ],
  },
  {
    start: 135,
    end: 283,
    pill: "01 · KONTRAS",
    parts: [
      { text: "Terus seratus orang datang, " },
      { text: "bilang karya lu bagus banget.", highlight: true },
    ],
  },
  {
    start: 286,
    end: 378,
    pill: "01 · KONTRAS",
    parts: [
      { text: "Lu senyum, lega, " },
      { text: "terus lanjutin hari.", highlight: true },
    ],
  },
  {
    start: 381,
    end: 542,
    pill: "01 · KONTRAS",
    parts: [
      { text: "Tapi sorenya... muncul " },
      { text: "satu komentar yang gak suka.", highlight: true },
    ],
  },
  {
    start: 545,
    end: 822,
    pill: "01 · KONTRAS",
    parts: [
      { text: "Yang terus muter di kepala bukan seratus pujian... " },
      { text: "tapi satu kritik itu.", highlight: true },
    ],
  },

  // ACT 2: TIMBANGAN (850 - 1296)
  {
    start: 850,
    end: 1026,
    pill: "02 · TIMBANGAN",
    parts: [
      { text: "Satu kritik kecil ", highlight: true },
      { text: "bisa menghapus rasa bangga seratus orang." },
    ],
  },
  {
    start: 1029,
    end: 1108,
    pill: "02 · TIMBANGAN",
    parts: [
      { text: "Bukan karena " },
      { text: "seratus pujian itu bohong.", highlight: true },
    ],
  },
  {
    start: 1111,
    end: 1296,
    pill: "02 · TIMBANGAN",
    parts: [
      { text: "Tapi di kepala kita, timbangannya " },
      { text: "gak pernah seimbang.", highlight: true },
    ],
  },

  // ACT 3: NEGATIVITY BIAS (1326 - 2143)
  {
    start: 1326,
    end: 1422,
    pill: "03 · NEGATIVITY BIAS",
    parts: [
      { text: "Dalam psikologi, ini disebut " },
      { text: "Negativity Bias.", highlight: true },
    ],
  },
  {
    start: 1425,
    end: 1624,
    pill: "03 · NEGATIVITY BIAS",
    parts: [
      { text: "Otak manusia dibentuk bukan buat bahagia, tapi " },
      { text: "bikin kita selamat.", highlight: true },
    ],
  },
  {
    start: 1627,
    end: 1756,
    pill: "03 · NEGATIVITY BIAS",
    parts: [
      { text: "Melewatkan satu buah manis, " },
      { text: "mereka masih hidup besok.", highlight: true },
    ],
  },
  {
    start: 1759,
    end: 1924,
    pill: "03 · NEGATIVITY BIAS",
    parts: [
      { text: "Melewatkan satu ancaman di semak, " },
      { text: "hidupnya selesai hari itu.", highlight: true },
    ],
  },
  {
    start: 1927,
    end: 2143,
    pill: "03 · NEGATIVITY BIAS",
    parts: [
      { text: "Hal baik boleh dilupakan, tapi " },
      { text: "ancaman harus diingat terus.", highlight: true },
    ],
  },

  // ACT 4: ALARM PURBA (2173 - 2613)
  {
    start: 2173,
    end: 2304,
    pill: "04 · ALARM PURBA",
    parts: [
      { text: "Zaman sudah berubah, tapi " },
      { text: "alarm di kepala masih sama.", highlight: true },
    ],
  },
  {
    start: 2307,
    end: 2483,
    pill: "04 · ALARM PURBA",
    parts: [
      { text: "Otak masih mengira satu kritik komentar adalah " },
      { text: "bahaya nyata.", highlight: true },
    ],
  },
  {
    start: 2486,
    end: 2613,
    pill: "04 · ALARM PURBA",
    parts: [
      { text: "Makanya kalimat itu diputar ulang... " },
      { text: "supaya lu tetap waspada.", highlight: true },
    ],
  },

  // ACT 5: PERSPEKTIF (2643 - 3430 — exact audio envelope pauses)
  {
    start: 2643,
    end: 2902,
    pill: "05 · PERSPEKTIF",
    parts: [
      { text: "Kalau satu kalimat terasa lebih berisik " },
      { text: "dari seratus hal baik...", highlight: true },
    ],
  },
  {
    start: 2905,
    end: 3003,
    pill: "05 · PERSPEKTIF",
    parts: [
      { text: "...itu bukan berarti lu " },
      { text: "lemah atau gagal.", highlight: true },
    ],
  },
  {
    start: 3006,
    end: 3138,
    pill: "05 · PERSPEKTIF",
    parts: [
      { text: "Itu cuma otak purba lu yang " },
      { text: "terlalu rajin jagain lu.", highlight: true },
    ],
  },
  {
    start: 3141,
    end: 3209,
    pill: "05 · PERSPEKTIF",
    parts: [
      { text: "Lu gak harus langsung " },
      { text: "melupakannya.", highlight: true },
    ],
  },
  {
    start: 3212,
    end: 3260,
    pill: "05 · PERSPEKTIF",
    parts: [
      { text: "Cukup ingat " },
      { text: "satu hal...", highlight: true },
    ],
  },
  {
    start: 3262,
    end: 3430,
    pill: "05 · PERSPEKTIF",
    parts: [
      { text: "Suara paling berisik di kepala, " },
      { text: "gak selalu paling benar.", highlight: true },
    ],
  },
];

export interface AOERVERSE035Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE035: React.FC<AOERVERSE035Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();

  // =========================================================================
  // ACT 1: GALLERY EASEL + ARTWORK + PRAISES VS 1 CRITIQUE (0 - 855)
  // =========================================================================
  const act1Opacity = interpolate(
    frame,
    [0, 25, 815, 855],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const praiseOpacity = interpolate(
    frame,
    [130, 175, 385, 440],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const critiqueBurstOpacity = interpolate(
    frame,
    [395, 435],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const critiqueDropScale = interpolate(
    frame,
    [395, 440],
    [0.72, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const artworkMarred = frame >= 410;

  // =========================================================================
  // ACT 2: TIMBANGAN — BALANCE SCALE ON LEFT + PUPPET ON RIGHT (835 - 1335)
  // =========================================================================
  const act2Opacity = interpolate(
    frame,
    [835, 875, 1295, 1335],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scaleTilt = interpolate(
    frame,
    [890, 990, 1140, 1245],
    [0, 14, 14, 22],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 3: NEGATIVITY BIAS — DUAL GLOW BADGES (1305 - 2178)
  // =========================================================================
  const act3Opacity = interpolate(
    frame,
    [1305, 1350, 2135, 2178],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const fruitFade = interpolate(
    frame,
    [1620, 1760],
    [1, 0.18],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const bushAppear = interpolate(
    frame,
    [1760, 1830],
    [0.2, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const bushPulse = 0.92 + 0.08 * Math.sin(frame * 0.22);

  // =========================================================================
  // ACT 4: NIGHT PARK BENCH + STREETLAMP + ALARM BURST (2150 - 2648)
  // =========================================================================
  const act4Opacity = interpolate(
    frame,
    [2150, 2195, 2605, 2648],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const alarmCycle = (frame * 0.028) % 1;

  // =========================================================================
  // ACT 5: PERSPECTIVE — CALM GLOWING PRAISE ORBS RETURNING (2620 - 3455)
  // =========================================================================
  const act5Opacity = interpolate(
    frame,
    [2620, 2665, 3410, 3455],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const arcReveal = interpolate(
    frame,
    [2905, 3360],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 6: OFFICIAL AOERVERSE LOCKUP OUTRO (3445 - 3630)
  // =========================================================================
  const outroSlateAmount = interpolate(
    frame,
    [3430, 3490],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const outroOpacity = interpolate(
    frame,
    [3445, 3495, 3630],
    [0, 1, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const outroProgress = interpolate(
    frame,
    [3450, 3550],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Active top header cue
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
    [15, 45, 3410, 3450],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1018" }}>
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
      {/* TOP EDITORIAL HEADER: ICE-TEAL PILL + ALABASTER & CORAL SERIF       */}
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
      {/* ACT 1: GALLERY EASEL & ARTWORK — 100 PRAISES VS 1 CRITIQUE          */}
      {/* =================================================================== */}
      {act1Opacity > 0.005 && (
        <AbsoluteFill style={{ opacity: act1Opacity }}>
          <DramaticSpotlight centerX={450} width={580} opacity={artworkMarred ? 0.55 : 0.9} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Original Artwork Easel on Left */}
            <DramaticEaselScene
              x={380}
              y={1320}
              scale={1.04}
              marred={artworkMarred}
            />

            {/* Character Standing Beside Artwork (Presenting, NOT behind laptop!) */}
            <PuppetFigure
              type="male"
              pose={artworkMarred ? "standing" : "presenting"}
              x={690}
              y={1325}
              scale={1.1}
              glow={!artworkMarred}
              customPalette={AOER_PUPPET_PALETTE}
            />

            {/* Praise star badges floating above artwork */}
            <DramaticGlowBadge
              x={220}
              y={815 + Math.sin(frame * 0.04) * 8}
              variant="praise_star"
              color="blue"
              scale={0.85}
              opacity={praiseOpacity}
            />
            <DramaticGlowBadge
              x={625}
              y={795 + Math.cos(frame * 0.04) * 8}
              variant="praise_star"
              color="blue"
              scale={0.85}
              opacity={praiseOpacity}
            />

            {/* Sharp crimson critique stamp landing onto artwork */}
            <DramaticGlowBadge
              x={210}
              y={880}
              variant="critique_x"
              color="red"
              scale={critiqueDropScale}
              opacity={critiqueBurstOpacity}
              pulse={0.94 + 0.06 * Math.sin(frame * 0.2)}
            />
            <DramaticCritiqueBurst
              x={445}
              y={780}
              text="“Kurang bagus.”"
              scale={critiqueDropScale}
              opacity={critiqueBurstOpacity}
              ripplePhase={frame >= 500 ? ((frame - 500) * 0.025) % 1 : 0}
            />
          </svg>

          <DramaticSpeechBubble
            text="Karya lu bagus banget!"
            x={330}
            y={775}
            opacity={praiseOpacity}
          />
          <DramaticSpeechBubble
            text="100+ Pujian ★"
            x={725}
            y={825}
            opacity={praiseOpacity}
          />
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 2: TIMBANGAN — BALANCE SCALE ON LEFT, PUPPET WATCHING ON RIGHT  */}
      {/* =================================================================== */}
      {act2Opacity > 0.005 && (
        <AbsoluteFill style={{ opacity: act2Opacity }}>
          <DramaticSpotlight centerX={470} width={600} opacity={0.88} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <DramaticBalanceScale
              x={455}
              y={890}
              tiltDeg={scaleTilt}
              scale={1.04}
            />
            <PuppetFigure
              type="male"
              pose="standing"
              x={840}
              y={1335}
              scale={0.88}
              customPalette={AOER_PUPPET_PALETTE}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 3: NEGATIVITY BIAS — DUAL CIRCULAR GLOW BADGES                  */}
      {/* =================================================================== */}
      {act3Opacity > 0.005 && (
        <AbsoluteFill style={{ opacity: act3Opacity }}>
          <DramaticSpotlight centerX={540} width={480} opacity={0.95} />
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
              customPalette={AOER_PUPPET_PALETTE}
            />

            {/* Left Badge: Sweet Fruit (Fades out quickly) */}
            <g opacity={fruitFade}>
              <DramaticGlowBadge
                x={275}
                y={960 + Math.sin(frame * 0.04) * 6}
                variant="fruit"
                color="blue"
                scale={1.25}
              />
              <text
                x={275}
                y={1048}
                textAnchor="middle"
                fill="#7BC6D4"
                fontFamily={DRAMA_FONTS.sans}
                fontSize={20}
                fontWeight={700}
              >
                HAL BAIK
              </text>
            </g>

            {/* Right Badge: Threat Behind Bush (Pulses fiercely) */}
            <g opacity={bushAppear}>
              <DramaticGlowBadge
                x={805}
                y={960}
                variant="bush_threat"
                color="red"
                scale={1.3}
                pulse={bushPulse}
              />
              <text
                x={805}
                y={1048}
                textAnchor="middle"
                fill="#F08C5D"
                fontFamily={DRAMA_FONTS.sans}
                fontSize={20}
                fontWeight={800}
              >
                ANCAMAN
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 4: ALARM PURBA — NIGHT BENCH UNDER STREETLAMP (NO BED/WA UI)    */}
      {/* =================================================================== */}
      {act4Opacity > 0.005 && (
        <AbsoluteFill style={{ opacity: act4Opacity }}>
          <DramaticSpotlight centerX={540} width={540} opacity={0.62} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <DramaticBenchScene x={540} y={1330} scale={1.02} />
            <PuppetFigure
              type="male"
              pose="bench"
              x={555}
              y={1242}
              scale={1.08}
              glow={true}
              customPalette={AOER_PUPPET_PALETTE}
            />

            <DramaticGlowBadge
              x={315}
              y={885}
              variant="alert"
              color="red"
              scale={1.0}
              pulse={0.94 + 0.08 * Math.sin(frame * 0.25)}
            />
            <DramaticCritiqueBurst
              x={590}
              y={815}
              text="“Kurang bagus.”"
              scale={0.96}
              ripplePhase={alarmCycle}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 5: PERSPEKTIF — CALM SPOTLIGHT + PRAISE ORBS RETURNING          */}
      {/* =================================================================== */}
      {act5Opacity > 0.005 && (
        <AbsoluteFill style={{ opacity: act5Opacity }}>
          <DramaticSpotlight centerX={540} width={540} opacity={0.95} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {[
              { x: 240, y: 920 },
              { x: 355, y: 785 },
              { x: 540, y: 730 },
              { x: 725, y: 785 },
              { x: 840, y: 920 },
            ].map((orb, idx) => {
              const appear = interpolate(
                arcReveal,
                [idx * 0.14, idx * 0.14 + 0.28],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              return (
                <DramaticGlowBadge
                  key={idx}
                  x={orb.x}
                  y={orb.y + Math.sin(frame * 0.04 + idx) * 7}
                  variant="praise_star"
                  color="blue"
                  scale={0.85 * appear}
                  opacity={appear}
                />
              );
            })}

            <circle
              cx={770}
              cy={1130}
              r={10}
              fill="#EF4444"
              opacity={0.75}
            />

            <PuppetFigure
              type="male"
              pose="standing"
              x={540}
              y={1350}
              scale={1.15}
              glow={true}
              customPalette={AOER_PUPPET_PALETTE}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 6: SILENT OFFICIAL LOCKUP OUTRO (3445 - 3630)                   */}
      {/* =================================================================== */}
      {outroOpacity > 0.005 && (
        <AbsoluteFill>
          <AOERVERSEMinimalLockup
            opacity={outroOpacity}
            progress={outroProgress}
            frame={frame}
          />
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* AUDIO: Scott Buckley Piano + Clean Charon Voiceover                 */}
      {/* =================================================================== */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            if (f < 45) return interpolate(f, [0, 45], [0, 0.2]);
            if (f > 3430) {
              return interpolate(
                f,
                [3430, 3480, 3590, 3630],
                [0.2, 0.4, 0.4, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
            }
            return 0.18;
          }}
        />
      )}

      <Sequence
        from={AOERVERSE_035_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_035_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse035/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_035_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_035_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse035/audio/vo-02-imbalance.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_035_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_035_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse035/audio/vo-03-negativity-bias.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_035_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_035_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse035/audio/vo-04-modern-alarm.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_035_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_035_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse035/audio/vo-05-payoff.wav")} volume={1.0} />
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
