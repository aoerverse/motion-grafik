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
import { DRAMA_FONTS, DramaticTopHeader } from "../shared/DarkDrama2D";
import {
  DetourSkyBackdrop,
  getHindsightGroundY,
  getHindsightSlopeDeg,
  HindsightMemoryWorld,
  LanternTravelerFigure,
} from "../shared/SideScroll2D";

/**
 * =============================================================================
 * AOERVERSE EPISODE 040: KENAPA KITA SERING TERLAMBAT MENYADARI MOMEN BIASA
 *                        YANG TERNYATA ADALAH HARI-HARI TERBAIK?
 * =============================================================================
 * Topic: Hindsight Nostalgia & The Good Old Days Blindspot
 * Style: Text-Synced Narrative Acting + Matte-Paper Hindsight Golden Reveal
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 2960 frames (98.67s @ 30 FPS)
 */

export const AOERVERSE_040_CONFIG = {
  id: "AOERVERSE-040",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 2960,
  audio: {
    vo01: { from: 20, duration: 535 }, // 20 - 555 (17.76s)
    vo02: { from: 583, duration: 530 }, // 583 - 1113 (17.57s)
    vo03: { from: 1141, duration: 497 }, // 1141 - 1638 (16.48s)
    vo04: { from: 1666, duration: 490 }, // 1666 - 2156 (16.24s)
    vo05: { from: 2184, duration: 582 }, // 2184 - 2766 (19.32s)
  },
};

const AOER_HEADER_COLORS = {
  pillColor: "#F5BE7C", // Warm Amber
  textColor: "#F7F2E8", // Soft Ivory
  highlightColor: "#F5BE7C", // Terracotta-Amber Italic
};

interface HeaderCue {
  start: number;
  end: number;
  pill: string;
  parts: { text: string; highlight?: boolean }[];
}

const HEADER_CUES: HeaderCue[] = [
  // VO 01: TERLALU BIASA (20 - 553)
  {
    start: 20,
    end: 147,
    pill: "01 · TERLALU BIASA",
    parts: [
      { text: "Ada hari-hari yang waktu kita jalani, " },
      { text: "rasanya cuma numpang lewat.", highlight: true },
    ],
  },
  {
    start: 150,
    end: 376,
    pill: "01 · TERLALU BIASA",
    parts: [
      { text: "Duduk sederhana, ngobrol sampai larut, " },
      { text: "atau jalan pulang sore tanpa kejadian besar.", highlight: true },
    ],
  },
  {
    start: 379,
    end: 431,
    pill: "01 · TERLALU BIASA",
    parts: [{ text: "Saking tenangnya...", highlight: true }],
  },
  {
    start: 434,
    end: 553,
    pill: "01 · TERLALU BIASA",
    parts: [
      { text: "...kita gak kepikiran mencatat hari itu " },
      { text: "sebagai sesuatu yang istimewa.", highlight: true },
    ],
  },

  // VO 02: MATA KE DEPAN (583 - 1110)
  {
    start: 583,
    end: 723,
    pill: "02 · MATA KE DEPAN",
    parts: [
      { text: "Di kepala kita, hari terbaik selalu " },
      { text: "digambarkan ada di masa depan.", highlight: true },
    ],
  },
  {
    start: 726,
    end: 901,
    pill: "02 · MATA KE DEPAN",
    parts: [
      { text: "Nunggu target tembus, nunggu mapan, " },
      { text: "baru nanti kita boleh merasa cukup.", highlight: true },
    ],
  },
  {
    start: 904,
    end: 1110,
    pill: "02 · MATA KE DEPAN",
    parts: [
      { text: "Akibatnya, momen di depan mata cuma dianggap " },
      { text: "ruang tunggu yang cepat dilewati.", highlight: true },
    ],
  },

  // VO 03: SUARA YANG MENJAUH (1141 - 1636)
  {
    start: 1141,
    end: 1286,
    pill: "03 · SUARA YANG MENJAUH",
    parts: [
      { text: "Baru bertahun-tahun kemudian, pas " },
      { text: "semuanya pelan-pelan berubah...", highlight: true },
    ],
  },
  {
    start: 1289,
    end: 1464,
    pill: "03 · SUARA YANG MENJAUH",
    parts: [
      { text: "Meja itu gak seramai dulu, semua orang " },
      { text: "sibuk mengejar jalan masing-masing,", highlight: true },
    ],
  },
  {
    start: 1467,
    end: 1636,
    pill: "03 · SUARA YANG MENJAUH",
    parts: [
      { text: "kita mendadak kangen hal-hal sepele yang " },
      { text: "dulu gak pernah kita perhatikan.", highlight: true },
    ],
  },

  // VO 04: CAHAYA DARI BELAKANG (1666 - 2154)
  {
    start: 1666,
    end: 1832,
    pill: "04 · CAHAYA DARI BELAKANG",
    parts: [
      { text: "Otak jarang menandai kebahagiaan yang " },
      { text: "tenang saat sedang berlangsung.", highlight: true },
    ],
  },
  {
    start: 1835,
    end: 1988,
    pill: "04 · CAHAYA DARI BELAKANG",
    parts: [
      { text: "Karena gak ada drama dan bahaya, " },
      { text: "hari-hari itu lewat tanpa alarm.", highlight: true },
    ],
  },
  {
    start: 1991,
    end: 2060,
    pill: "04 · CAHAYA DARI BELAKANG",
    parts: [{ text: "Baru setelah waktu memberi jarak...", highlight: true }],
  },
  {
    start: 2063,
    end: 2154,
    pill: "04 · CAHAYA DARI BELAKANG",
    parts: [
      { text: "...ingatan kita menyalakan " },
      { text: "cahayanya dari belakang.", highlight: true },
    ],
  },

  // VO 05: SEBELUM JADI KENANGAN (2184 - 2764)
  {
    start: 2184,
    end: 2349,
    pill: "05 · SEBELUM JADI KENANGAN",
    parts: [
      { text: "Barangkali, hari-hari yang sekarang terasa " },
      { text: "datar dan biasa aja...", highlight: true },
    ],
  },
  {
    start: 2352,
    end: 2506,
    pill: "05 · SEBELUM JADI KENANGAN",
    parts: [
      { text: "...suatu saat nanti justru jadi masa yang " },
      { text: "paling pengen kita kunjungi lagi.", highlight: true },
    ],
  },
  {
    start: 2509,
    end: 2628,
    pill: "05 · SEBELUM JADI KENANGAN",
    parts: [{ text: "Jadi sebelum semuanya berubah jadi kenangan...", highlight: true }],
  },
  {
    start: 2631,
    end: 2764,
    pill: "05 · SEBELUM JADI KENANGAN",
    parts: [
      { text: "...pelankan sedikit langkahmu hari ini, " },
      { text: "dan rasakan hangatnya.", highlight: true },
    ],
  },
];

export interface AOERVERSE040Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE040: React.FC<AOERVERSE040Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();

  // TEXT-SYNCED ACTING TIMELINE:
  // 0 - 145: Walk gently toward friends' table (worldX: 460 -> 672)
  // 145 - 305: SIT AT TABLE CHATTING ("Duduk sederhana, ngobrol sampai larut")
  // 305 - 565: Stand up & walk calmly past home cottage ("atau jalan pulang sore...")
  // 565 - 1125: Stride forward chasing "MASA DEPAN" target gate ("Mata ke depan")
  // 1125 - 1480: Pass lonely empty table as friends diverge in opposite directions ("meja gak seramai dulu")
  // 1480 - 1975: Slow down & pause alone at peaceful distance (2360)
  // 1975 - 2320: Turn around (facingLeft=true), wide pull-back, all memories light up golden!
  // 2320 - 2780: Mindful quiet presence ("pelankan langkahmu hari ini, rasakan hangatnya")
  const travelerWorldX = interpolate(
    frame,
    [0, 145, 305, 565, 1125, 1520, 2780],
    [460, 672, 672, 1210, 1840, 2360, 2360],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Camera centers on table (740) while sitting, then follows traveler, then wide pull-back to 1560
  const cameraWorldX = interpolate(
    frame,
    [0, 145, 305, 565, 1125, 1520, 1965, 2280, 2780],
    [460, 750, 750, 1210, 1840, 2360, 2360, 1560, 1560],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const showSeatedTraveler = frame >= 145 && frame < 305;
  const chatActivity = interpolate(frame, [130, 165, 285, 320], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isWalking =
    (frame >= 0 && frame < 145) || (frame >= 305 && frame < 1520);
  // Walks noticeably faster during Beat 2 ("MATA KE DEPAN / cepat dilewati")
  const walkSpeed = frame >= 565 && frame < 1125 ? 0.28 : 0.2;
  const walkPhase = frame * walkSpeed;

  // Friends diverge from empty table right when VO-03 describes "meja gak seramai dulu, semua sibuk"
  const friendsDivergeProgress = interpolate(frame, [1180, 1540], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Camera scale: cozy zoom-in during seated hangout -> normal walk -> wide hindsight reveal
  const cameraScale = interpolate(
    frame,
    [0, 145, 305, 420, 1965, 2280],
    [1.06, 1.15, 1.15, 1.0, 1.0, 0.49],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Hindsight illumination ("menyalakan cahayanya dari belakang") + present warmth
  const hindsightGlow = interpolate(frame, [1990, 2260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const presentWarmth = interpolate(frame, [2420, 2710], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dawnProgress = interpolate(frame, [1880, 2420], [0, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const travelerGroundY = getHindsightGroundY(travelerWorldX);
  const travelerSlope = getHindsightSlopeDeg(travelerWorldX);
  const travelerScreenX = 540 + (travelerWorldX - cameraWorldX);

  const facingLeft = frame >= 1950;
  const tiredLean = interpolate(frame, [580, 920, 1480, 1920], [0, 0.65, 0.65, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Outro crossfade (2780 - 2960)
  const outroSlateAmount = interpolate(frame, [2765, 2820], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroOpacity = interpolate(frame, [2780, 2830, 2960], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroProgress = interpolate(frame, [2785, 2885], [0, 1], {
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

  const watermarkOpacity = interpolate(frame, [15, 45, 2750, 2785], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#4F6980", overflow: "hidden" }}>
      {/* Main Matte-Paper Memory Lane & Wide Hindsight Camera */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <DetourSkyBackdrop frame={frame} dawnProgress={dawnProgress} />

        <g transform={`translate(540, 1260) scale(${cameraScale}) translate(-540, -1260)`}>
          <HindsightMemoryWorld
            worldX={cameraWorldX}
            frame={frame}
            hindsightGlow={hindsightGlow}
            showSeatedTraveler={showSeatedTraveler}
            chatActivity={chatActivity}
            friendsDivergeProgress={friendsDivergeProgress}
            presentWarmth={presentWarmth}
            travelerX={travelerWorldX}
          />

          {!showSeatedTraveler && (
            <g
              transform={`rotate(${facingLeft ? -travelerSlope * 0.25 : travelerSlope * 0.25}, ${travelerScreenX}, ${travelerGroundY})`}
            >
              <LanternTravelerFigure
                x={travelerScreenX}
                y={travelerGroundY}
                scale={1.08}
                walkPhase={walkPhase}
                walking={isWalking}
                tiredLean={tiredLean}
                holdingLantern={true}
                facingLeft={facingLeft}
              />
            </g>
          )}
        </g>
      </svg>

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

      {/* Editorial Serif Top Header & Amber Pill */}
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

      {/* Audio: Scott Buckley Piano + Clean Charon VO */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            if (f < 45) return interpolate(f, [0, 45], [0, 0.22]);
            if (f > 2765) {
              return interpolate(
                f,
                [2765, 2820, 2925, 2960],
                [0.22, 0.42, 0.42, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
            }
            return 0.2;
          }}
        />
      )}

      <Sequence
        from={AOERVERSE_040_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_040_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse040/audio/vo-01-ordinary.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_040_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_040_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse040/audio/vo-02-forward.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_040_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_040_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse040/audio/vo-03-distance.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_040_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_040_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse040/audio/vo-04-hindsight.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_040_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_040_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse040/audio/vo-05-present.wav")} volume={1.0} />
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
            color: "rgba(247, 242, 232, 0.55)",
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
