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

export const Scene07FactCheck: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const info = AOERVERSE004_NARRATION.scene07;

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

  // Cinematic slow camera pull-out
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.05, 1.0], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });

  // Frontal lobe fMRI activation pulse (frames 40+)
  const frontalPulse = interpolate(
    Math.sin(frame * 0.07),
    [-1, 1],
    [0.45, 0.9]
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
      {/* 1. CINEMATIC DARKROOM & NEUROLOGICAL LIGHTBOX */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale})`,
          transformOrigin: "center center",
        }}
      >
        {/* Soft dark medical film backing */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 50%, #17191E 0%, #0E0F12 70%, #08090B 100%)",
          }}
        />

        {/* Illuminated fMRI Film Plate */}
        <div
          style={{
            position: "absolute",
            top: "44%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 880,
            height: 650,
            borderRadius: 8,
            overflow: "hidden",
            boxShadow: "0 12px 40px rgba(0, 0, 0, 0.8)",
            border: `1px solid ${THEME.colors.borderSubtle}`,
          }}
        >
          <Img
            src={staticFile("assets/aoerverse004/images/scene07_fmri.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "contrast(115%) brightness(0.95)",
            }}
          />

          {/* Bioluminescent Frontal Lobe Activation Highlight */}
          <div
            style={{
              position: "absolute",
              top: "28%",
              left: "38%",
              width: 180,
              height: 180,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(229,176,110,0.85) 0%, rgba(201,149,85,0.3) 50%, transparent 80%)",
              filter: "blur(22px)",
              mixBlendMode: "screen",
              opacity: frontalPulse,
            }}
          />

          {/* Subtle medical scan grid lines */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(234, 229, 219, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(234, 229, 219, 0.04) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              pointerEvents: "none",
            }}
          />
        </div>
      </AbsoluteFill>

      {/* 2. DUST MOTES */}
      <DustMotes frame={frame} count={10} opacity={0.35} />

      {/* 3. DOCUMENTARY ATMOSPHERE */}
      <DocumentaryAtmosphere
        vignetteOpacity={0.92}
        glowColor={THEME.colors.amberGlow}
        glowOpacity={0.35}
        showLightLeak={false}
      />

      {/* 4. CHAPTER BADGE */}
      <SceneBadge
        category="RISET NEUROSAINS MODERN"
        chapter={info.chapterBadge}
        opacity={interpolate(frame, [15, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* 5. EDITORIAL SCIENTIFIC CALLOUT */}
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
          PEMERIKSAAN FAKTA SARAF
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
          Aktivasi Lobus Frontal
        </div>

        <div
          style={{
            marginTop: 14,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 16px",
            backgroundColor: "rgba(201, 149, 85, 0.16)",
            border: `1px solid ${THEME.colors.borderAmber}`,
            borderRadius: 4,
            opacity: interpolate(frame, [45, 70], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: THEME.colors.amberBright,
              boxShadow: `0 0 10px ${THEME.colors.amberBright}`,
            }}
          />
          <span
            style={{
              fontSize: 13,
              letterSpacing: 2,
              fontWeight: 600,
              color: THEME.colors.amberBright,
              textTransform: "uppercase",
            }}
          >
            REALITY VALIDATION ACTIVE &bull; BUKAN HALUSINASI
          </span>
        </div>
      </div>

      {/* 6. EDITORIAL SUBTITLES */}
      {frame < 170 ? (
        <EditorialSubtitle
          mainText="Saat déjà vu terjadi, lobus frontal langsung aktif..."
          subText="HASIL PENELITIAN fMRI OLEH DR. AKIRA O'CONNOR"
          opacity={interpolate(frame, [25, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <EditorialSubtitle
          mainText="Bukan menciptakan halusinasi, melainkan..."
          accentWord="memeriksa fakta untuk memvalidasi realitasmu."
          subText="SISTEM AUDIT OTAK MEMASTIKAN KONSISTENSI MEMORI"
          opacity={interpolate(frame, [175, 195], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
};
