import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  THEME,
  DocumentaryAtmosphere,
  DustMotes,
  SceneBadge,
  EditorialSubtitle,
} from "./theme";
import { AOERVERSE004_NARRATION } from "./narration";

export const Scene06Gestalt: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const info = AOERVERSE004_NARRATION.scene06;

  // Transitions
  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 24, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Cinematic dolly forward along the sunlight shaft
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.09], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [0, durationInFrames], [0, -28], {
    extrapolateRight: "clamp",
  });

  // Architectural hairline overlay showing geometric spatial mapping (frames 60 - 320)
  const lineProgress = interpolate(frame, [60, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.colors.bgDark,
        fontFamily: THEME.typography.fontFamily,
        color: THEME.colors.ivory,
        overflow: "hidden",
        opacity: fadeIn * fadeOut,
      }}
    >
      {/* 1. PHOTOGRAPHIC PLATE: Sunlit Room with Angular Light Rays */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translateY(${panY}px)`,
          transformOrigin: "50% 60%",
          filter: "contrast(106%) brightness(0.96)",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse004/images/scene06_room_sun.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />

        {/* Elegant subtle architectural grid projection on sunlight angles */}
        <svg
          viewBox="0 0 1080 1920"
          style={{
            position: "absolute",
            inset: 0,
            opacity: lineProgress * 0.45,
            mixBlendMode: "screen",
          }}
        >
          {/* Subtle geometric angle line tracing the diagonal sunbeam */}
          <line
            x1="220"
            y1="380"
            x2="880"
            y2="1480"
            stroke={THEME.colors.amberBright}
            strokeWidth="1.5"
            strokeDasharray="8 6"
          />
          <line
            x1="120"
            y1="560"
            x2="780"
            y2="1660"
            stroke={THEME.colors.amberBright}
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />

          {/* Coordinate crosshair on window angle */}
          <circle
            cx="480"
            cy="820"
            r="16"
            fill="none"
            stroke={THEME.colors.amber}
            strokeWidth="1.2"
          />
          <circle
            cx="480"
            cy="820"
            r="3"
            fill={THEME.colors.amberBright}
          />
        </svg>
      </AbsoluteFill>

      {/* 2. DUST MOTES DANCING IN DIAGONAL SUNBEAMS */}
      <DustMotes frame={frame} count={18} opacity={0.6} />

      {/* 3. DOCUMENTARY ATMOSPHERE */}
      <DocumentaryAtmosphere
        vignetteOpacity={0.88}
        glowColor={THEME.colors.amberGlow}
        glowOpacity={0.45}
        showLightLeak={true}
      />

      {/* 4. CHAPTER BADGE */}
      <SceneBadge
        category="GEOMETRI KOGNITIF"
        chapter={info.chapterBadge}
        opacity={interpolate(frame, [15, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* 5. EDITORIAL GESTALT EXPLANATION */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 70,
          right: 70,
          zIndex: 960,
        }}
      >
        <div
          style={{
            fontSize: 13,
            letterSpacing: 4,
            fontWeight: 700,
            color: THEME.colors.amber,
            textTransform: "uppercase",
            marginBottom: 10,
            opacity: interpolate(frame, [20, 40], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          HIPOTESIS KEMIRIPAN GESTALT
        </div>
        <div
          style={{
            fontSize: 44,
            fontFamily: THEME.typography.serifFont,
            color: THEME.colors.ivory,
            lineHeight: 1.15,
            textShadow: "0 2px 14px rgba(0,0,0,0.9)",
            opacity: interpolate(frame, [25, 45], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Kemiripan Tata Ruang
        </div>

        <div
          style={{
            marginTop: 14,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            opacity: interpolate(frame, [45, 70], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 14,
              color: THEME.colors.ivoryMuted,
              letterSpacing: 1.5,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                backgroundColor: THEME.colors.amberBright,
              }}
            />
            <span>Geometri sudut jendela dan pola pencahayaan identik</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 14,
              color: THEME.colors.ivoryMuted,
              letterSpacing: 1.5,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                backgroundColor: THEME.colors.amberBright,
              }}
            />
            <span>Pemicu rasa akrab aktif tanpa kesadaran tempat asalnya</span>
          </div>
        </div>
      </div>

      {/* 6. EDITORIAL SUBTITLES */}
      {frame < 170 ? (
        <EditorialSubtitle
          mainText="Teori lain menjelaskan kemiripan tata ruang..."
          accentWord="Gestalt spatial resemblance"
          subText="POLA LINGKUNGAN YANG MENGAKTIFKAN MEMORI TERSEMBUNYI"
          opacity={interpolate(frame, [25, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <EditorialSubtitle
          mainText="Jika geometri jendela atau pencahayaan mirip masa lalu..."
          accentWord="otak memicu rasa akrab spontan."
          subText="SUB-SADAR MERASA PERNAH DI SANA MESKI TEMPAT ASLINYA BERBEDA"
          opacity={interpolate(frame, [175, 195], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
};
