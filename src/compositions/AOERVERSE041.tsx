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
  DramaticSpotlight,
  DramaticTopHeader,
} from "../shared/DarkDrama2D";
import {
  DinnerTableMemoryScene,
  LivingRoomSofaBreakup,
  MemoryFilterContrast,
  SunsetWindowPeaceScene,
} from "../shared/BreakupScenes2D";

/**
 * =============================================================================
 * AOERVERSE EPISODE 041: KENAPA SETELAH PUTUS, KITA BISA TIBA-TIBA KANGEN
 *                        BANGET, PADAHAL DULU SERING CAPEK?
 * =============================================================================
 * Topic: Post-Breakup Rosy Retrospection ("About You" - The 1975 Vibe)
 * Audio: Female Voiceover (Sulafat) + Clean Shared SFX (No Piano BGM)
 * Standard: Strictly <= 58 seconds including official <AOERVERSEMinimalLockup>
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 1730 frames (57.67s @ 30 FPS)
 */

export const AOERVERSE_041_CONFIG = {
  id: "AOERVERSE-041",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 1730,
  audio: {
    vo01: { from: 12, duration: 331 }, // 12 - 343 (10.99s)
    vo02: { from: 358, duration: 403 }, // 358 - 761 (13.40s)
    vo03: { from: 776, duration: 376 }, // 776 - 1152 (12.49s)
    vo04: { from: 1167, duration: 417 }, // 1167 - 1584 (13.86s)
  },
};

const AOER_HEADER_COLORS = {
  pillColor: "#F5BE7C", // Warm Amber
  textColor: "#F7F2E8", // Soft Ivory
  highlightColor: "#F08C5D", // Terracotta-Coral Italic
};

interface HeaderCue {
  start: number;
  end: number;
  pill: string;
  parts: { text: string; highlight?: boolean }[];
}

const HEADER_CUES: HeaderCue[] = [
  // VO 01: KANGEN YANG ANEH (12 - 342)
  {
    start: 12,
    end: 170,
    pill: "01 · KANGEN YANG ANEH",
    parts: [
      { text: "Pas dulu masih bareng, lu sering nahan capek " },
      { text: "sampai pengen udahan.", highlight: true },
    ],
  },
  {
    start: 173,
    end: 342,
    pill: "01 · KANGEN YANG ANEH",
    parts: [
      { text: "Tapi begitu beneran putus, kenapa yang datang " },
      { text: "malah rasa kangen yang gak ketahan?", highlight: true },
    ],
  },

  // VO 02: MEMORI YANG MENYARING (358 - 760)
  {
    start: 358,
    end: 469,
    pill: "02 · MEMORI YANG MENYARING",
    parts: [
      { text: "Dalam psikologi, ini disebut " },
      { text: "Rosy Retrospection.", highlight: true },
    ],
  },
  {
    start: 472,
    end: 640,
    pill: "02 · MEMORI YANG MENYARING",
    parts: [
      { text: "Setelah jarak tercipta, otak meredupkan " },
      { text: "rasa lelah dan pertengkaran dulu...", highlight: true },
    ],
  },
  {
    start: 643,
    end: 760,
    pill: "02 · MEMORI YANG MENYARING",
    parts: [
      { text: "...lalu cuma memutar ulang " },
      { text: "versi paling hangatnya.", highlight: true },
    ],
  },

  // VO 03: BUKAN INGIN MENGULANG LUKA (776 - 1151)
  {
    start: 776,
    end: 939,
    pill: "03 · BUKAN MENGULANG LUKA",
    parts: [
      { text: "Pas lagu lama terputar atau lagi makan sendiri, " },
      { text: "dada rasanya sesak.", highlight: true },
    ],
  },
  {
    start: 942,
    end: 1036,
    pill: "03 · BUKAN MENGULANG LUKA",
    parts: [
      { text: "Padahal yang lu rindukan bukan " },
      { text: "lelahnya hubungan itu...", highlight: true },
    ],
  },
  {
    start: 1039,
    end: 1151,
    pill: "03 · BUKAN MENGULANG LUKA",
    parts: [
      { text: "...melainkan momen manis saat kalian " },
      { text: "masih terasa paling dekat.", highlight: true },
    ],
  },

  // VO 04: RINDU BUKAN HARUS KEMBALI (1167 - 1583)
  {
    start: 1167,
    end: 1262,
    pill: "04 · RINDU BUKAN KEMBALI",
    parts: [
      { text: "Jadi wajar kalau sesekali " },
      { text: "masih kepikiran.", highlight: true },
    ],
  },
  {
    start: 1265,
    end: 1461,
    pill: "04 · RINDU BUKAN KEMBALI",
    parts: [
      { text: "Merindukan versi hangat seseorang gak selalu " },
      { text: "berarti lu harus balik lagi.", highlight: true },
    ],
  },
  {
    start: 1464,
    end: 1583,
    pill: "04 · RINDU BUKAN KEMBALI",
    parts: [
      { text: "Itu cuma tanda... pernah ada " },
      { text: "rasa yang tulus di sana.", highlight: true },
    ],
  },
];

export interface AOERVERSE041Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE041: React.FC<AOERVERSE041Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = false,
}) => {
  const frame = useCurrentFrame();

  // ACT 1: Living Room Sofa Breakup (0 - 365)
  const act1Opacity = interpolate(frame, [0, 20, 340, 365], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tenseSigh = interpolate(frame, [15, 130, 180], [0, 1, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leaveProgress = interpolate(frame, [165, 290], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lookAtEmptySeat = interpolate(frame, [245, 325], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ACT 2: Rosy Retrospection Filter (345 - 780)
  const act2Opacity = interpolate(frame, [345, 370, 755, 780], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shatterProgress = interpolate(frame, [465, 625], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const warmReveal = interpolate(frame, [595, 710], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ACT 3: Eating Dinner Alone + Music Notes + Amber Ex Ghost (760 - 1170)
  const act3Opacity = interpolate(frame, [760, 785, 1145, 1170], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dinnerZoom = interpolate(frame, [765, 920], [0.96, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const biteLift = interpolate(frame, [775, 860], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const musicNotesProgress = interpolate(frame, [780, 1135], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const amberGhostOpacity = interpolate(
    frame,
    [930, 1020, 1100, 1165],
    [0, 0.92, 0.85, 0.12],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // ACT 4: Walking to Sunset Window & Peaceful Exhale (1150 - 1605)
  const act4Opacity = interpolate(frame, [1150, 1180, 1575, 1605], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walkProgress = interpolate(frame, [1165, 1345], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const curtainOpen = interpolate(frame, [1295, 1470], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exhaleRelax = interpolate(frame, [1445, 1550], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const windowDuskWarmth = interpolate(frame, [1220, 1520], [0, 0.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ACT 5: Official AOERVERSE Lockup Outro (1595 - 1730) — strictly <= 58s
  const outroSlateAmount = interpolate(frame, [1580, 1625], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroOpacity = interpolate(frame, [1595, 1635, 1730], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroProgress = interpolate(frame, [1600, 1685], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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

  const watermarkOpacity = interpolate(frame, [12, 35, 1565, 1600], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1018", overflow: "hidden" }}>
      {/* Warm Midnight-Slate Backdrop + Subtle Amber Dusk Shift in Act 4 */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 44%, #1A2638 0%, #0D141F 68%, #070B12 100%)",
        }}
      />
      {windowDuskWarmth > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 68% 55%, rgba(217, 127, 62, 0.45) 0%, rgba(28, 40, 56, 0.2) 70%, transparent 100%)",
            opacity: windowDuskWarmth,
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          top: 1350,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(180deg, rgba(24, 34, 49, 0.78) 0%, #0A0E15 100%)",
          borderTop: "1px solid rgba(245, 190, 124, 0.14)",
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

      {/* Editorial Serif Top Header */}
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

      {/* ACT 1: Living Room Sofa Breakup */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity }}>
          <DramaticSpotlight centerX={540} width={540} opacity={0.86} />
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <LivingRoomSofaBreakup
              frame={frame}
              tenseSigh={tenseSigh}
              leaveProgress={leaveProgress}
              lookAtEmptySeat={lookAtEmptySeat}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* ACT 2: Rosy Retrospection Memory Filter */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity }}>
          <DramaticSpotlight centerX={540} width={560} opacity={0.88} />
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <MemoryFilterContrast
              frame={frame}
              shatterProgress={shatterProgress}
              warmReveal={warmReveal}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* ACT 3: Eating Dinner Alone + Old Song + Amber Ex Ghost */}
      {act3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Opacity }}>
          <DramaticSpotlight centerX={540} width={520} opacity={0.86} />
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <g transform={`translate(540, 1140) scale(${dinnerZoom}) translate(-540, -1140)`}>
              <DinnerTableMemoryScene
                frame={frame}
                biteLift={biteLift}
                musicNotesProgress={musicNotesProgress}
                amberGhostOpacity={amberGhostOpacity}
              />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ACT 4: Walking to Sunset Window + Curtain Sway + Golden Rays */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <SunsetWindowPeaceScene
              frame={frame}
              walkProgress={walkProgress}
              curtainOpen={curtainOpen}
              exhaleRelax={exhaleRelax}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* Official AOERVERSE Lockup Outro */}
      {outroOpacity > 0.001 && (
        <AbsoluteFill>
          <AOERVERSEMinimalLockup
            opacity={outroOpacity}
            progress={outroProgress}
            frame={frame}
          />
        </AbsoluteFill>
      )}

      {/* Optional Piano BGM (Off by default so TikTok/Reels song like "About You" shines) */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={0.2}
        />
      )}

      {/* Clean Shared SFX Cues */}
      <Sequence from={168} durationInFrames={16}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={348} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={620} durationInFrames={30}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={764} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={936} durationInFrames={16}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={1156} durationInFrames={30}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={1582} durationInFrames={36}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.36} />
      </Sequence>

      {/* Female Charon-Alternative (Sulafat) VO Segments */}
      <Sequence
        from={AOERVERSE_041_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_041_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse041/audio/vo-01-kangen.wav")} volume={1.0} />
      </Sequence>
      <Sequence
        from={AOERVERSE_041_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_041_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse041/audio/vo-02-filter.wav")} volume={1.0} />
      </Sequence>
      <Sequence
        from={AOERVERSE_041_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_041_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse041/audio/vo-03-makan.wav")} volume={1.0} />
      </Sequence>
      <Sequence
        from={AOERVERSE_041_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_041_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse041/audio/vo-04-damai.wav")} volume={1.0} />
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
            color: "rgba(247, 242, 232, 0.45)",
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
