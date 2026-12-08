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

export const Scene02Definition: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const info = AOERVERSE004_NARRATION.scene02;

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

  // Macro camera push-in on the human eye
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.02, 1.15], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const cameraDriftX = Math.sin(frame * 0.018) * 8;
  const cameraDriftY = Math.cos(frame * 0.022) * 5;

  // Pupil micro-dilation when "otak muda yang aktif" is mentioned (frame 170-220)
  const pupilGlow = interpolate(
    frame,
    [160, 200, 260],
    [0.15, 0.45, 0.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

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
      {/* 1. MACRO PHOTOGRAPHIC PLATE: Human Eye & Iris Depth */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate(${cameraDriftX}px, ${cameraDriftY}px)`,
          transformOrigin: "52% 48%",
          filter: "contrast(108%) brightness(0.96)",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse004/images/scene02_eye.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />

        {/* Optical iris warm glow accent */}
        <div
          style={{
            position: "absolute",
            top: "46%",
            left: "52%",
            width: 320,
            height: 320,
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(229,176,110,0.5) 0%, rgba(201,149,85,0.2) 40%, transparent 70%)",
            mixBlendMode: "screen",
            opacity: pupilGlow,
          }}
        />

        {/* Anamorphic optical flare across the pupil axis */}
        <div
          style={{
            position: "absolute",
            top: "46%",
            left: "5%",
            right: "5%",
            height: 2,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(201,149,85,0.4) 40%, rgba(255,245,230,0.8) 50%, rgba(201,149,85,0.4) 60%, transparent 100%)",
            transform: "translateY(-50%)",
            opacity: interpolate(frame, [40, 90, 160], [0.2, 0.6, 0.3], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            mixBlendMode: "screen",
          }}
        />
      </AbsoluteFill>

      {/* 2. ATMOSPHERIC PARTICLES */}
      <DustMotes frame={frame} count={10} opacity={0.4} />

      {/* 3. DOCUMENTARY ATMOSPHERE */}
      <DocumentaryAtmosphere
        vignetteOpacity={0.92}
        glowColor={THEME.colors.amberGlow}
        glowOpacity={0.4}
        showLightLeak={false}
      />

      {/* 4. CHAPTER BADGE */}
      <SceneBadge
        category="ETIMOLOGI & SAINS KOGNITIF"
        chapter={info.chapterBadge}
        opacity={interpolate(frame, [15, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* 5. EDITORIAL TITLE CARD: "DÉJÀ VU" (Frames 20 - 150) */}
      {frame < 165 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 70,
            right: 70,
            zIndex: 960,
            opacity: interpolate(frame, [20, 45, 145, 165], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              fontSize: 14,
              letterSpacing: 6,
              fontWeight: 700,
              color: THEME.colors.amber,
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            TERMINOLOGI RESMI
          </div>
          <div
            style={{
              fontFamily: THEME.typography.serifFont,
              fontSize: 64,
              fontWeight: 400,
              letterSpacing: 4,
              color: THEME.colors.ivory,
              textShadow: "0 4px 20px rgba(0, 0, 0, 0.9)",
              lineHeight: 1.1,
            }}
          >
            DÉJÀ VU
          </div>
          <div
            style={{
              marginTop: 12,
              fontSize: 16,
              letterSpacing: 3,
              color: THEME.colors.ivoryMuted,
              fontWeight: 400,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span>[ dē-zhä-ˈvü ]</span>
            <span>•</span>
            <span style={{ color: THEME.colors.amberBright }}>
              &ldquo;Sudah Pernah Melihat&rdquo;
            </span>
          </div>
        </div>
      )}

      {/* 6. EDITORIAL DEMOGRAPHIC BAR (Frames 165 - 415) - Sleek documentary presentation */}
      {frame >= 165 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 70,
            right: 70,
            zIndex: 960,
            opacity: interpolate(frame, [165, 190], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              fontSize: 13,
              letterSpacing: 4,
              fontWeight: 700,
              color: THEME.colors.amber,
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            PREVALENSI GLOBAL
          </div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 300,
              fontFamily: THEME.typography.serifFont,
              color: THEME.colors.ivory,
              letterSpacing: 2,
              textShadow: "0 2px 14px rgba(0,0,0,0.9)",
            }}
          >
            60% &ndash; 70%
            <span
              style={{
                fontSize: 18,
                letterSpacing: 3,
                fontFamily: THEME.typography.fontFamily,
                color: THEME.colors.amberBright,
                marginLeft: 14,
                fontWeight: 600,
              }}
            >
              POPULASI MANUSIA
            </span>
          </div>

          {/* Thin elegant metric gauge */}
          <div
            style={{
              marginTop: 18,
              width: "100%",
              height: 3,
              backgroundColor: "rgba(234, 229, 219, 0.15)",
              borderRadius: 2,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <div
              style={{
                width: `${interpolate(frame, [180, 260], [0, 68], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}%`,
                height: "100%",
                backgroundColor: THEME.colors.amberBright,
                boxShadow: `0 0 10px ${THEME.colors.amberBright}`,
              }}
            />
          </div>

          <div
            style={{
              marginTop: 14,
              fontSize: 13,
              letterSpacing: 2,
              color: THEME.colors.ivoryMuted,
              lineHeight: 1.5,
            }}
          >
            FREKUENSI TERTINGGI: USIA 15&ndash;25 TAHUN (AKTIVITAS OTAK &amp; DOPAMIN MAKSIMAL)
          </div>
        </div>
      )}

      {/* 7. CINEMATIC SUBTITLES */}
      {frame < 165 ? (
        <EditorialSubtitle
          mainText="Sensasi misterius ini disebut Déjà Vu..."
          subText="BAHASA PRANCIS UNTUK 'SUDAH PERNAH MELIHAT'"
          opacity={interpolate(frame, [25, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <EditorialSubtitle
          mainText="Lebih dari enam puluh persen manusia pernah mengalaminya..."
          accentWord="terutama pada usia muda."
          subText="FENOMENA UNIVERSAL PADA OTAK YANG SEHAT DAN AKTIF"
          opacity={interpolate(frame, [170, 195], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
};
