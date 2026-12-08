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
  DramaticAnchorEmblem,
  DramaticBenchScene,
  DramaticCaretakerShield,
  DramaticChatPingBubble,
  DramaticCritiqueBurst,
  DramaticGlowBadge,
  DramaticMemoryPortrait,
  DramaticSpotlight,
  DramaticTopHeader,
  PuppetCustomPalette,
  PuppetFigure,
} from "../shared/DarkDrama2D";

/**
 * =============================================================================
 * AOERVERSE EPISODE 038: KENAPA ORANG YANG SELALU JADI TEMPAT CURHAT SEMUA ORANG,
 *                        JUSTRU BINGUNG HARUS BERCERITA KE SIAPA?
 * =============================================================================
 * Topic: The Listener's Loneliness & Emotional Caretaker Role
 * Style: AOERVERSE Dark-Stage 2D Storytelling
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 3045 frames (101.50s @ 30 FPS)
 */

export const AOERVERSE_038_CONFIG = {
  id: "AOERVERSE-038",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3045,
  audio: {
    vo01: { from: 20, duration: 578 }, // 20 - 598 (19.19s)
    vo02: { from: 626, duration: 599 }, // 626 - 1225 (19.88s)
    vo03: { from: 1253, duration: 560 }, // 1253 - 1813 (18.58s)
    vo04: { from: 1841, duration: 465 }, // 1841 - 2306 (15.43s)
    vo05: { from: 2334, duration: 518 }, // 2334 - 2852 (17.20s)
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

const AOER_OTHER_PALETTE: PuppetCustomPalette = {
  skin: "#D6C5B3",
  top: "#3A4E66", // Muted Slate-Blue jacket
  pants: "#1D2430",
  shoes: "#9AA5B4",
  hair: "#161B22",
  longSleeves: true,
};

interface HeaderCue {
  start: number;
  end: number;
  pill: string;
  parts: { text: string; highlight?: boolean }[];
}

const HEADER_CUES: HeaderCue[] = [
  // ACT 1: PELABUHAN ORANG LAIN (20 - 596)
  {
    start: 20,
    end: 128,
    pill: "01 · PELABUHAN ORANG LAIN",
    parts: [
      { text: "Lu selalu jadi orang pertama yang " },
      { text: "mereka hubungi pas lagi hancur.", highlight: true },
    ],
  },
  {
    start: 131,
    end: 323,
    pill: "01 · PELABUHAN ORANG LAIN",
    parts: [
      { text: "Notifikasi tengah malam, telepon panjang... " },
      { text: "dan lu selalu siap dengerin.", highlight: true },
    ],
  },
  {
    start: 326,
    end: 461,
    pill: "01 · PELABUHAN ORANG LAIN",
    parts: [
      { text: "Tapi anehnya, pas giliran dada lu sendiri " },
      { text: "yang sesak...", highlight: true },
    ],
  },
  {
    start: 464,
    end: 596,
    pill: "01 · PELABUHAN ORANG LAIN",
    parts: [
      { text: "Jari lu berhenti di daftar kontak. " },
      { text: "Bingung mau chat siapa.", highlight: true },
    ],
  },

  // ACT 2: PENJAGA TENANG (626 - 1223)
  {
    start: 626,
    end: 737,
    pill: "02 · PENJAGA TENANG",
    parts: [
      { text: "Dalam psikologi, ini sering disebut " },
      { text: "peran Emotional Caretaker.", highlight: true },
    ],
  },
  {
    start: 740,
    end: 989,
    pill: "02 · PENJAGA TENANG",
    parts: [
      { text: "Lu belajar bahwa cara aman diterima adalah " },
      { text: "selalu tampak stabil dan bisa diandalkan.", highlight: true },
    ],
  },
  {
    start: 992,
    end: 1087,
    pill: "02 · PENJAGA TENANG",
    parts: [
      { text: "Pelan-pelan, ketenangan itu " },
      { text: "bukan lagi sifatmu...", highlight: true },
    ],
  },
  {
    start: 1090,
    end: 1223,
    pill: "02 · PENJAGA TENANG",
    parts: [
      { text: "...tapi berubah jadi seragam yang " },
      { text: "gak berani lu lepas.", highlight: true },
    ],
  },

  // ACT 3: TOPENG YANG KUAT (1253 - 1811)
  {
    start: 1253,
    end: 1415,
    pill: "03 · TOPENG YANG KUAT",
    parts: [
      { text: "Lingkunganmu terbiasa melihat lu sebagai " },
      { text: "jangkar yang gak pernah goyah.", highlight: true },
    ],
  },
  {
    start: 1418,
    end: 1598,
    pill: "03 · TOPENG YANG KUAT",
    parts: [
      { text: "Begitu lu sekali bilang capek, reaksi mereka " },
      { text: "kadang bikin lu makin mundur.", highlight: true },
    ],
  },
  {
    start: 1601,
    end: 1652,
    pill: "03 · TOPENG YANG KUAT",
    parts: [{ text: "Bukan karena mereka jahat...", highlight: true }],
  },
  {
    start: 1655,
    end: 1811,
    pill: "03 · TOPENG YANG KUAT",
    parts: [
      { text: "...tapi mereka gak tahu cara menolong " },
      { text: "orang yang selalu menolong.", highlight: true },
    ],
  },

  // ACT 4: TAKUT MERUSAK PERAN (1841 - 2304)
  {
    start: 1841,
    end: 1954,
    pill: "04 · TAKUT MERUSAK PERAN",
    parts: [
      { text: "Akhirnya, lu mulai menyaring " },
      { text: "luka sendiri di dalam kepala.", highlight: true },
    ],
  },
  {
    start: 1957,
    end: 2145,
    pill: "04 · TAKUT MERUSAK PERAN",
    parts: [
      { text: "Takut dianggap lemah, bikin canggung, " },
      { text: "atau terlalu berat buat orang lain.", highlight: true },
    ],
  },
  {
    start: 2148,
    end: 2232,
    pill: "04 · TAKUT MERUSAK PERAN",
    parts: [
      { text: "Jadi lu telan lagi ", },
      { text: "ceritanya...", highlight: true },
    ],
  },
  {
    start: 2235,
    end: 2304,
    pill: "04 · TAKUT MERUSAK PERAN",
    parts: [
      { text: "...dan balik lagi jadi " },
      { text: "pendengar yang baik.", highlight: true },
    ],
  },

  // ACT 5: BOLEH BERSANDAR (2334 - 2850)
  {
    start: 2334,
    end: 2541,
    pill: "05 · BOLEH BERSANDAR",
    parts: [
      { text: "Menjadi tempat pulang banyak orang tidak " },
      { text: "menghapus hakmu untuk bersandar.", highlight: true },
    ],
  },
  {
    start: 2544,
    end: 2694,
    pill: "05 · BOLEH BERSANDAR",
    parts: [
      { text: "Mengakui sedang rapuh tidak akan " },
      { text: "meruntuhkan siapa dirimu.", highlight: true },
    ],
  },
  {
    start: 2697,
    end: 2850,
    pill: "05 · BOLEH BERSANDAR",
    parts: [
      { text: "Itu cuma tanda bahwa hari ini... " },
      { text: "giliran lu yang perlu didengar.", highlight: true },
    ],
  },
];

export interface AOERVERSE038Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE038: React.FC<AOERVERSE038Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();

  // =========================================================================
  // ACT 1: PELABUHAN ORANG LAIN — BANYAK CURHAT MASUK, KONTAK SENDIRI SUNYI
  // =========================================================================
  const act1Opacity = interpolate(
    frame,
    [0, 25, 580, 615],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const incomingFadeOut = interpolate(
    frame,
    [325, 425],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const emptyContactsOpacity = interpolate(
    frame,
    [430, 485],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 2: EMOTIONAL CARETAKER — SERAGAM PERISAI YANG TAK BERANI DILEPAS
  // =========================================================================
  const act2Opacity = interpolate(
    frame,
    [605, 640, 1205, 1245],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const shieldProgress = interpolate(
    frame,
    [970, 1140],
    [0.25, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 3: JANGKAR YANG RETAK & ORANG LAIN MUNDUR RAGU
  // =========================================================================
  const act3Opacity = interpolate(
    frame,
    [1230, 1265, 1795, 1830],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const anchorCracked = frame >= 1418;
  const peerStepBack = interpolate(
    frame,
    [1430, 1590],
    [0, 95],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const wavePhase = (frame * 0.024) % 1;

  // =========================================================================
  // ACT 4: MENYARING & MENELAN LUKA SENDIRI DI BANGKU MALAM
  // =========================================================================
  const act4Opacity = interpolate(
    frame,
    [1818, 1852, 2285, 2320],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  // Own story tries to rise (1860-2100), then gets swallowed back down (2120-2260)
  const ownStoryY = interpolate(
    frame,
    [1860, 2060, 2145, 2260],
    [930, 770, 770, 945],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const ownStoryOpacity = interpolate(
    frame,
    [1860, 1920, 2145, 2245],
    [0, 0.95, 0.9, 0.08],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const listenerMaskOpacity = interpolate(
    frame,
    [2210, 2275],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 5: BOLEH BERSANDAR — SATU SOSOK DUDUK SEJAJAR MENDENGARKAN
  // =========================================================================
  const act5Opacity = interpolate(
    frame,
    [2310, 2350, 2835, 2870],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const companionApproachX = interpolate(
    frame,
    [2440, 2670],
    [885, 650],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const companionOpacity = interpolate(
    frame,
    [2430, 2530],
    [0, 0.95],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const shieldMeltOpacity = interpolate(
    frame,
    [2360, 2650],
    [0.65, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // ACT 6: OFFICIAL LOCKUP OUTRO (2865 - 3045)
  // =========================================================================
  const outroSlateAmount = interpolate(
    frame,
    [2850, 2905],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const outroOpacity = interpolate(
    frame,
    [2865, 2915, 3045],
    [0, 1, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const outroProgress = interpolate(
    frame,
    [2870, 2970],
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
    [15, 45, 2830, 2870],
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
      {/* ACT 1: PELABUHAN ORANG LAIN (0 - 615)                               */}
      {/* =================================================================== */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity }}>
          <DramaticSpotlight centerX={540} width={520} opacity={0.88} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Incoming cries / chats from others */}
            <DramaticChatPingBubble
              x={275}
              y={790 + Math.sin(frame * 0.04) * 7}
              text="Boleh telpon bentar?"
              color="#7BC6D4"
              opacity={incomingFadeOut}
            />
            <DramaticChatPingBubble
              x={795}
              y={845 + Math.cos(frame * 0.035) * 7}
              text="Gue lagi hancur banget..."
              color="#F08C5D"
              opacity={incomingFadeOut}
            />
            <DramaticChatPingBubble
              x={290}
              y={945 + Math.sin(frame * 0.03 + 1.4) * 6}
              text="Cuma lu yang ngerti"
              color="#7BC6D4"
              opacity={incomingFadeOut}
            />

            {/* Faded empty contact dots when it's protagonist's turn to talk */}
            {emptyContactsOpacity > 0.005 && (
              <g opacity={emptyContactsOpacity}>
                <DramaticMemoryPortrait
                  x={260}
                  y={845}
                  scale={0.78}
                  color="#4B5E73"
                  opacity={0.45}
                />
                <DramaticMemoryPortrait
                  x={820}
                  y={845}
                  scale={0.78}
                  color="#4B5E73"
                  opacity={0.45}
                />
                <DramaticCritiqueBurst
                  x={540}
                  y={770}
                  text="Chat siapa ya...?"
                  scale={0.94}
                />
              </g>
            )}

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
      {/* ACT 2: EMOTIONAL CARETAKER & UNIFORM SHIELD (605 - 1245)            */}
      {/* =================================================================== */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity }}>
          <DramaticSpotlight centerX={540} width={560} opacity={0.9} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Secondary figures leaning toward protagonist for support */}
            <PuppetFigure
              type="male"
              pose="standing"
              x={255}
              y={1350}
              scale={1.02}
              opacity={0.72}
              customPalette={AOER_OTHER_PALETTE}
            />
            <PuppetFigure
              type="male"
              pose="standing"
              x={825}
              y={1350}
              scale={1.02}
              opacity={0.72}
              customPalette={AOER_OTHER_PALETTE}
            />

            {/* Dotted support lines from center figure outward */}
            <line
              x1={450}
              y1={1080}
              x2={315}
              y2={1080}
              stroke="#7BC6D4"
              strokeWidth={2.5}
              strokeDasharray="8 8"
              opacity={0.5}
            />
            <line
              x1={630}
              y1={1080}
              x2={765}
              y2={1080}
              stroke="#7BC6D4"
              strokeWidth={2.5}
              strokeDasharray="8 8"
              opacity={0.5}
            />

            {/* Main Caretaker Figure + Shield Armor */}
            <PuppetFigure
              type="male"
              pose="standing"
              x={540}
              y={1350}
              scale={1.15}
              glow={true}
              customPalette={AOER_MALE_PALETTE}
            />
            <DramaticCaretakerShield
              x={540}
              y={1115}
              scale={1.12}
              opacity={shieldProgress}
              color="#7BC6D4"
            />
            <DramaticChatPingBubble
              x={540}
              y={805}
              text="SERAGAM: SELALU KUAT"
              color="#7BC6D4"
              unreadDot={false}
              opacity={interpolate(frame, [995, 1085], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 3: JANGKAR YANG RETAK & ORANG LAIN MUNDUR (1230 - 1830)         */}
      {/* =================================================================== */}
      {act3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Opacity }}>
          <DramaticSpotlight centerX={540} width={540} opacity={0.9} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            {/* Anchor emblem above protagonist */}
            <DramaticAnchorEmblem
              x={540}
              y={745}
              scale={1.08}
              cracked={anchorCracked}
              wavePhase={anchorCracked ? wavePhase : 0}
            />

            {/* Peers stepping back unsure how to help the helper */}
            <PuppetFigure
              type="male"
              pose="standing"
              x={270 - peerStepBack}
              y={1350}
              scale={1.0}
              opacity={0.68}
              customPalette={AOER_OTHER_PALETTE}
            />
            <PuppetFigure
              type="male"
              pose="standing"
              x={810 + peerStepBack}
              y={1350}
              scale={1.0}
              opacity={0.68}
              customPalette={AOER_OTHER_PALETTE}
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
            <DramaticCaretakerShield
              x={540}
              y={1115}
              scale={1.12}
              crackAmount={anchorCracked ? 0.92 : 0}
              color={anchorCracked ? "#F08C5D" : "#7BC6D4"}
              opacity={0.9}
            />

            {anchorCracked && (
              <DramaticChatPingBubble
                x={540}
                y={870}
                text="“Gue juga lagi capek...”"
                color="#F08C5D"
                opacity={interpolate(frame, [1425, 1485, 1650], [0, 1, 0.72], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}
              />
            )}
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 4: MENYARING & MENELAN LUKA SENDIRI (1818 - 2320)               */}
      {/* =================================================================== */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity }}>
          <DramaticSpotlight centerX={540} width={500} opacity={0.86} />
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0 }}
          >
            <DramaticBenchScene x={540} y={1320} scale={1} />

            {/* Own heavy story rising, then getting swallowed back down */}
            <DramaticCritiqueBurst
              x={540}
              y={ownStoryY}
              text="“Takut nyusahin...”"
              scale={0.96}
              opacity={ownStoryOpacity}
            />

            {/* Returning to "Good Listener" role */}
            {listenerMaskOpacity > 0.01 && (
              <g opacity={listenerMaskOpacity}>
                <DramaticGlowBadge
                  x={315}
                  y={875}
                  variant="praise_star"
                  color="blue"
                  scale={0.88}
                />
                <DramaticChatPingBubble
                  x={725}
                  y={875}
                  text="“Gak apa-apa, cerita aja”"
                  color="#7BC6D4"
                  unreadDot={false}
                />
              </g>
            )}

            <PuppetFigure
              type="male"
              pose="bench"
              x={540}
              y={1210}
              scale={1.12}
              glow={true}
              customPalette={AOER_MALE_PALETTE}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 5: BOLEH BERSANDAR — GILIRANMU DIDENGAR (2310 - 2870)           */}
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
            <DramaticBenchScene x={540} y={1320} scale={1} />

            {/* Warm golden-peach star above bench */}
            <DramaticGlowBadge
              x={540}
              y={765}
              variant="praise_star"
              color="gold"
              scale={0.92}
              opacity={interpolate(frame, [2540, 2670], [0.25, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />

            {/* Protagonist seated left-center */}
            <PuppetFigure
              type="male"
              pose="bench"
              x={445}
              y={1210}
              scale={1.12}
              glow={true}
              customPalette={AOER_MALE_PALETTE}
            />

            {/* Shield armor gently dissolving */}
            <DramaticCaretakerShield
              x={445}
              y={1125}
              scale={0.95}
              opacity={shieldMeltOpacity}
              color="#F08C5D"
            />

            {/* Companion approaching to sit beside and simply listen */}
            <PuppetFigure
              type="female"
              pose="sofa"
              x={companionApproachX}
              y={1252}
              scale={1.12}
              opacity={companionOpacity}
              customPalette={{
                skin: "#E6D2BE",
                top: "#7BC6D4",
                pants: "#293447",
                shoes: "#D6CEC2",
                hair: "#1B2029",
                longSleeves: true,
              }}
            />

            <DramaticChatPingBubble
              x={540}
              y={895}
              text="Sekarang giliran lu cerita."
              color="#F2B880"
              unreadDot={false}
              opacity={interpolate(frame, [2680, 2750], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* ACT 6: SILENT OFFICIAL LOCKUP OUTRO (2865 - 3045)                   */}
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
            if (f > 2850) {
              return interpolate(
                f,
                [2850, 2905, 3010, 3045],
                [0.22, 0.42, 0.42, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
            }
            return 0.2;
          }}
        />
      )}

      <Sequence
        from={AOERVERSE_038_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_038_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse038/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_038_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_038_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse038/audio/vo-02-caretaker.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_038_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_038_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse038/audio/vo-03-anchor-trap.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_038_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_038_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse038/audio/vo-04-filter-pain.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_038_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_038_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse038/audio/vo-05-lean-on.wav")} volume={1.0} />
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
