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
  DramaticTopHeader,
} from "../shared/DarkDrama2D";
import {
  DetourMountainWorld,
  DetourSkyBackdrop,
  getDetourGroundY,
  getDetourSlopeDeg,
  LanternTravelerFigure,
} from "../shared/SideScroll2D";

/**
 * =============================================================================
 * AOERVERSE EPISODE 039: KENAPA JALAN MEMUTAR YANG BIKIN KESAL TERKADANG
 *                        JUSTRU MENYELAMATKAN KITA DARI JURANG YANG TIDAK TERLIHAT?
 * =============================================================================
 * Topic: The Hidden Detour (Original AOERVERSE Matte-Paper Slate-Blue + Camera Reveal)
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 2450 frames (81.67s @ 30 FPS)
 */

export const AOERVERSE_039_CONFIG = {
  id: "AOERVERSE-039",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 2450,
  audio: {
    vo01: { from: 20, duration: 455 }, // 20 - 475 (15.07s)
    vo02: { from: 502, duration: 370 }, // 502 - 872 (12.24s)
    vo03: { from: 899, duration: 356 }, // 899 - 1255 (11.77s)
    vo04: { from: 1282, duration: 434 }, // 1282 - 1716 (14.38s)
    vo05: { from: 1743, duration: 517 }, // 1743 - 2260 (17.16s)
  },
};

const AOER_HEADER_COLORS = {
  pillColor: "#F5BE7C", // Warm Amber
  textColor: "#F7F2E8", // Soft Ivory
  highlightColor: "#F5BE7C", // Warm Terracotta-Amber Italic
};

interface HeaderCue {
  start: number;
  end: number;
  pill: string;
  parts: { text: string; highlight?: boolean }[];
}

const HEADER_CUES: HeaderCue[] = [
  // VO 01: JALUR TERCEPAT (20 - 472)
  {
    start: 20,
    end: 115,
    pill: "01 · JALUR TERCEPAT",
    parts: [
      { text: "Ada hari di mana semua rencana " },
      { text: "sudah lu susun rapi.", highlight: true },
    ],
  },
  {
    start: 118,
    end: 258,
    pill: "01 · JALUR TERCEPAT",
    parts: [
      { text: "Jalurnya kelihatan lurus, mulus, " },
      { text: "dan paling cepat buat sampai.", highlight: true },
    ],
  },
  {
    start: 261,
    end: 335,
    pill: "01 · JALUR TERCEPAT",
    parts: [{ text: "Tapi tepat sebelum melangkah jauh...", highlight: true }],
  },
  {
    start: 338,
    end: 472,
    pill: "01 · JALUR TERCEPAT",
    parts: [
      { text: "...ada penghalang yang memaksa lu " },
      { text: "mengambil jalan memutar.", highlight: true },
    ],
  },

  // VO 02: RASA KESAL (502 - 869)
  {
    start: 502,
    end: 589,
    pill: "02 · RASA KESAL",
    parts: [
      { text: "Wajar banget kalau " },
      { text: "rasanya kesal.", highlight: true },
    ],
  },
  {
    start: 592,
    end: 709,
    pill: "02 · RASA KESAL",
    parts: [
      { text: "Jalur memutar itu jauh lebih sepi " },
      { text: "dan lebih terjal,", highlight: true },
    ],
  },
  {
    start: 712,
    end: 869,
    pill: "02 · RASA KESAL",
    parts: [
      { text: "bikin lu merasa tertinggal sementara " },
      { text: "orang lain melesat duluan.", highlight: true },
    ],
  },

  // VO 03: SUDUT PANDANG RENDAH (899 - 1252)
  {
    start: 899,
    end: 1028,
    pill: "03 · SUDUT PANDANG RENDAH",
    parts: [
      { text: "Dari bawah sini, mata cuma bisa melihat " },
      { text: "beberapa meter ke depan.", highlight: true },
    ],
  },
  {
    start: 1031,
    end: 1114,
    pill: "03 · SUDUT PANDANG RENDAH",
    parts: [{ text: "Kita cuma melihat apa yang tertunda...", highlight: true }],
  },
  {
    start: 1117,
    end: 1252,
    pill: "03 · SUDUT PANDANG RENDAH",
    parts: [
      { text: "...tapi gak melihat bahaya di ujung " },
      { text: "jalan lurus itu.", highlight: true },
    ],
  },

  // VO 04: DARI KETINGGIAN (1282 - 1713)
  {
    start: 1282,
    end: 1462,
    pill: "04 · DARI KETINGGIAN",
    parts: [
      { text: "Baru setelah capek mendaki jalur memutar " },
      { text: "dan sampai di tempat tinggi,", highlight: true },
    ],
  },
  {
    start: 1465,
    end: 1536,
    pill: "04 · DARI KETINGGIAN",
    parts: [{ text: "kabutnya pelan-pelan terbuka.", highlight: true }],
  },
  {
    start: 1539,
    end: 1713,
    pill: "04 · DARI KETINGGIAN",
    parts: [
      { text: "Dari atas sadar... jembatan lurus tadi " },
      { text: "ternyata terputus di atas jurang.", highlight: true },
    ],
  },

  // VO 05: PENUNDAAN YANG MELINDUNGI (1743 - 2258)
  {
    start: 1743,
    end: 1951,
    pill: "05 · PENUNDAAN YANG MELINDUNGI",
    parts: [
      { text: "Jadi kalau jalanmu diputar jauh atau " },
      { text: "rencanamu tertahan sebentar,", highlight: true },
    ],
  },
  {
    start: 1954,
    end: 2043,
    pill: "05 · PENUNDAAN YANG MELINDUNGI",
    parts: [
      { text: "jangan buru-buru membenci " },
      { text: "keterlambatan itu.", highlight: true },
    ],
  },
  {
    start: 2046,
    end: 2140,
    pill: "05 · PENUNDAAN YANG MELINDUNGI",
    parts: [{ text: "Kadang semesta memperlambat langkahmu...", highlight: true }],
  },
  {
    start: 2143,
    end: 2258,
    pill: "05 · PENUNDAAN YANG MELINDUNGI",
    parts: [
      { text: "...bukan untuk menghukum, tapi " },
      { text: "buat menyelamatkan.", highlight: true },
    ],
  },
];

export interface AOERVERSE039Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE039: React.FC<AOERVERSE039Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();

  // Traveler progresses to detour gate (0..260), stops frustrated (260..480),
  // climbs steep winding detour up to overlook summit at worldX=3040 (480..1360),
  // then rests on summit looking back as wide camera reveals broken lower bridge!
  const travelerWorldX = interpolate(
    frame,
    [0, 260, 485, 1370, 2275],
    [320, 1085, 1085, 3040, 3040],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Camera tracks traveler horizontally until summit, then pans slightly back to frame both summit & broken bridge
  const cameraWorldX = interpolate(
    frame,
    [0, 260, 485, 1370, 1520, 1740, 2275],
    [320, 1085, 1085, 3040, 2560, 2120, 2120],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const isWalking =
    (frame >= 0 && frame < 260) || (frame >= 485 && frame < 1370);
  const walkPhase = frame * 0.21;

  // Vertical follow as traveler climbs from y=1340 up to y=690, then settles for wide reveal
  const travelerGroundY = getDetourGroundY(travelerWorldX);
  const travelerSlope = getDetourSlopeDeg(travelerWorldX);
  const cameraYOffset = interpolate(
    frame,
    [485, 1370, 1520, 1740],
    [0, 540, 380, 240],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Camera zoom: gentle intro focus -> climbing -> dramatic wide cliff reveal (1440..1740)
  const cameraScale = interpolate(
    frame,
    [0, 90, 1380, 1740],
    [1.14, 1.0, 1.0, 0.54],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Atmospheric progression: thick valley fog clears during the reveal + dawn warms up
  const mistClearProgress = interpolate(frame, [1390, 1730], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dawnProgress = interpolate(frame, [1260, 1980], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Traveler emotion & posture
  const tiredLean = interpolate(frame, [520, 740, 1320, 1460], [0, 0.8, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lookBack = frame >= 1490;
  const showFrustration = frame >= 275 && frame <= 465;

  // Traveler screen X relative to cameraWorldX
  const travelerScreenX = 420 + (travelerWorldX - cameraWorldX);

  // Outro crossfade (2275 - 2450)
  const outroSlateAmount = interpolate(frame, [2260, 2315], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroOpacity = interpolate(frame, [2275, 2325, 2450], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroProgress = interpolate(frame, [2280, 2380], [0, 1], {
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

  const watermarkOpacity = interpolate(frame, [15, 45, 2245, 2280], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#4F6980", overflow: "hidden" }}>
      {/* Main Matte-Paper Parallax World & Wide Camera Rig */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <DetourSkyBackdrop frame={frame} dawnProgress={dawnProgress} />

        <g transform={`translate(540, 1140) scale(${cameraScale}) translate(-540, -1140)`}>
          <DetourMountainWorld
            worldX={cameraWorldX}
            cameraYOffset={cameraYOffset}
            frame={frame}
            mistClearProgress={mistClearProgress}
          />

          <g
            transform={`translate(0, ${cameraYOffset}) rotate(${travelerSlope * 0.28}, ${travelerScreenX}, ${travelerGroundY})`}
          >
            <LanternTravelerFigure
              x={travelerScreenX}
              y={travelerGroundY}
              scale={1.08}
              walkPhase={walkPhase}
              walking={isWalking}
              tiredLean={tiredLean}
              holdingLantern={true}
              lookBack={lookBack}
              showFrustration={showFrustration}
            />
          </g>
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
            if (f > 2260) {
              return interpolate(
                f,
                [2260, 2315, 2415, 2450],
                [0.22, 0.42, 0.42, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
            }
            return 0.2;
          }}
        />
      )}

      <Sequence
        from={AOERVERSE_039_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_039_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse039/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_039_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_039_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse039/audio/vo-02-frustration.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_039_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_039_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse039/audio/vo-03-low-view.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_039_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_039_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse039/audio/vo-04-high-reveal.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_039_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_039_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse039/audio/vo-05-protection.wav")} volume={1.0} />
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
