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

export const Scene03DualProcess: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const info = AOERVERSE004_NARRATION.scene03;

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

  // Cinematic slow pan across archival memory desk
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.08], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [0, durationInFrames], [10, -25], {
    extrapolateRight: "clamp",
  });
  const panX = interpolate(frame, [0, durationInFrames], [-5, 10], {
    extrapolateRight: "clamp",
  });

  // SFX Shutter Flash at frame 130
  const shutterFlash = interpolate(
    frame,
    [128, 131, 142],
    [0, 0.75, 0],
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
      {/* 1. PHOTOGRAPHIC PLATE: Archival Memory Desk (Vintage Polaroids & SX-70 Camera) */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate(${panX}px, ${panY}px)`,
          transformOrigin: "center center",
          filter: "contrast(106%) brightness(0.95)",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse004/images/scene03_polaroids.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />

        {/* Optical flash on shutter click at frame 130 */}
        {shutterFlash > 0.05 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(255, 248, 235, 0.85)",
              mixBlendMode: "screen",
              opacity: shutterFlash,
            }}
          />
        )}
      </AbsoluteFill>

      {/* 2. DUST MOTES FLOATING IN ARCHIVAL LIGHT */}
      <DustMotes frame={frame} count={14} opacity={0.5} />

      {/* 3. DOCUMENTARY ATMOSPHERE */}
      <DocumentaryAtmosphere
        vignetteOpacity={0.9}
        glowColor={THEME.colors.amberGlow}
        glowOpacity={0.45}
        showLightLeak={true}
      />

      {/* 4. CHAPTER BADGE */}
      <SceneBadge
        category="ARSITEKTUR MEMORI"
        chapter={info.chapterBadge}
        opacity={interpolate(frame, [15, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* 5. ARCHIVAL EVIDENCE LABELS (Replacing abstract flowchart cards) */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 70,
          right: 70,
          zIndex: 960,
        }}
      >
        {/* Phase 1: Familiaritas (Frames 20 - 130) */}
        {frame < 135 && (
          <div
            style={{
              opacity: interpolate(frame, [20, 45, 125, 135], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "6px 14px",
                backgroundColor: "rgba(201, 149, 85, 0.18)",
                border: `1px solid ${THEME.colors.borderAmber}`,
                borderRadius: 4,
                fontSize: 12,
                letterSpacing: 3,
                fontWeight: 700,
                color: THEME.colors.amberBright,
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              SISTEM 01 • PROSES CEPAT
            </div>
            <div
              style={{
                fontSize: 48,
                fontFamily: THEME.typography.serifFont,
                fontWeight: 400,
                color: THEME.colors.ivory,
                lineHeight: 1.15,
                textShadow: "0 2px 14px rgba(0,0,0,0.9)",
              }}
            >
              FAMILIARITAS
            </div>
            <div
              style={{
                marginTop: 10,
                fontSize: 15,
                color: THEME.colors.ivoryMuted,
                letterSpacing: 1.5,
                lineHeight: 1.5,
                maxWidth: 700,
              }}
            >
              Sinyal intuitif instan: perasaan kenal yang kuat, tanpa detail kapan atau di mana kita pernah mengalaminya.
            </div>
          </div>
        )}

        {/* Phase 2: Rekoleksi (Frames 135 - 495) */}
        {frame >= 135 && (
          <div
            style={{
              opacity: interpolate(frame, [135, 155], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "6px 14px",
                backgroundColor: "rgba(234, 229, 219, 0.12)",
                border: `1px solid ${THEME.colors.borderSubtle}`,
                borderRadius: 4,
                fontSize: 12,
                letterSpacing: 3,
                fontWeight: 700,
                color: THEME.colors.ivory,
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              SISTEM 02 • PROSES EPISODIK
            </div>
            <div
              style={{
                fontSize: 48,
                fontFamily: THEME.typography.serifFont,
                fontWeight: 400,
                color: THEME.colors.ivory,
                lineHeight: 1.15,
                textShadow: "0 2px 14px rgba(0,0,0,0.9)",
              }}
            >
              REKOLEKSI
            </div>
            <div
              style={{
                marginTop: 10,
                fontSize: 15,
                color: THEME.colors.ivoryMuted,
                letterSpacing: 1.5,
                lineHeight: 1.5,
                maxWidth: 700,
              }}
            >
              Ingatan terstruktur: detail lengkap meliputi waktu, tempat, nama, dan konteks peristiwa masa lalu.
            </div>
          </div>
        )}
      </div>

      {/* 6. EDITORIAL SUBTITLES */}
      {frame < 135 ? (
        <EditorialSubtitle
          mainText="Memori bekerja lewat dua sistem berbeda..."
          accentWord="Familiaritas"
          subText="RASA KENAL INSTAN TANPA KONTEKS TERSIMPAN"
          opacity={interpolate(frame, [25, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <EditorialSubtitle
          mainText="...dan Rekoleksi:"
          accentWord="ingatan utuh"
          subText="DETAIL KONTEKS, WAKTU, DAN LOKASI PERISTIWA LENGKAP"
          opacity={interpolate(frame, [140, 160], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
};
