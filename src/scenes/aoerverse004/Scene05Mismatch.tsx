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

export const Scene05Mismatch: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const info = AOERVERSE004_NARRATION.scene05;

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

  // Cinematic slow push-in on the silhouette
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.09], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const driftY = Math.sin(frame * 0.02) * 4;

  // Temporal Desynchronization: Double-exposure displacement (frames 135 - 230)
  const desyncProgress = interpolate(
    frame,
    [135, 175, 185, 230],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Shutter Flash at frame 180 (false memory stamp)
  const shutterFlash = interpolate(
    frame,
    [178, 181, 192],
    [0, 0.7, 0],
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
      {/* 1. PHOTOGRAPHIC PLATE: Architectural Silhouette by the Window */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translateY(${driftY}px)`,
          transformOrigin: "center center",
          filter: "contrast(112%) brightness(0.92)",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse004/images/scene05_silhouette.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />

        {/* 2. TEMPORAL DOUBLE EXPOSURE (Ghost silhouette drifting out of phase) */}
        {desyncProgress > 0.02 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateX(${desyncProgress * 16}px) scale(1.008)`,
              opacity: desyncProgress * 0.42,
              mixBlendMode: "screen",
              filter: "hue-rotate(25deg) brightness(1.2)",
            }}
          >
            <Img
              src={staticFile("assets/aoerverse004/images/scene05_silhouette.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center center",
              }}
            />
          </div>
        )}

        {/* Optical Shutter Flash at frame 180 */}
        {shutterFlash > 0.05 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(255, 248, 235, 0.8)",
              mixBlendMode: "screen",
              opacity: shutterFlash,
            }}
          />
        )}
      </AbsoluteFill>

      {/* 3. DUST MOTES FLOATING IN WINDOW LIGHT */}
      <DustMotes frame={frame} count={15} opacity={0.5} />

      {/* 4. DOCUMENTARY ATMOSPHERE */}
      <DocumentaryAtmosphere
        vignetteOpacity={0.92}
        glowColor={THEME.colors.amberGlow}
        glowOpacity={0.4}
        showLightLeak={true}
      />

      {/* 5. CHAPTER BADGE */}
      <SceneBadge
        category="DESINKRONISASI TEMPORAL"
        chapter={info.chapterBadge}
        opacity={interpolate(frame, [15, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* 6. EDITORIAL MISFIRE METRIC CARD (Appears around the misfire event) */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 70,
          right: 70,
          zIndex: 960,
        }}
      >
        {frame < 145 ? (
          <div
            style={{
              opacity: interpolate(frame, [20, 40, 135, 145], [0, 1, 1, 0], {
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
                marginBottom: 10,
              }}
            >
              ANOMALI WAKTU PERSEPSI
            </div>
            <div
              style={{
                fontSize: 44,
                fontFamily: THEME.typography.serifFont,
                color: THEME.colors.ivory,
                textShadow: "0 2px 14px rgba(0,0,0,0.9)",
              }}
            >
              Desinkronisasi Sinyal
            </div>
            <div
              style={{
                marginTop: 10,
                fontSize: 15,
                color: THEME.colors.ivoryMuted,
                letterSpacing: 1.5,
                maxWidth: 700,
              }}
            >
              Keterlambatan transmisi saraf dalam fraksi milidetik mengubah interpretasi masa kini menjadi ilusi masa lalu.
            </div>
          </div>
        ) : (
          <div
            style={{
              opacity: interpolate(frame, [145, 165], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "6px 14px",
                backgroundColor:
                  frame >= 180
                    ? "rgba(201, 149, 85, 0.25)"
                    : "rgba(234, 229, 219, 0.12)",
                border: `1px solid ${
                  frame >= 180 ? THEME.colors.borderAmber : THEME.colors.borderSubtle
                }`,
                borderRadius: 4,
                fontSize: 12,
                letterSpacing: 3,
                fontWeight: 700,
                color: frame >= 180 ? THEME.colors.amberBright : THEME.colors.ivory,
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              {frame >= 180 ? "LABEL MEMORI TERKUNCI" : "LATENSI TERDETEKSI: ~50ms"}
            </div>
            <div
              style={{
                fontSize: 44,
                fontFamily: THEME.typography.serifFont,
                color: THEME.colors.ivory,
                lineHeight: 1.15,
                textShadow: "0 2px 14px rgba(0,0,0,0.9)",
              }}
            >
              Ilusi Masa Lalu
            </div>
            <div
              style={{
                marginTop: 10,
                fontSize: 15,
                color: THEME.colors.ivoryMuted,
                letterSpacing: 1.5,
                lineHeight: 1.5,
                maxWidth: 750,
              }}
            >
              Informasi visual yang baru saja terjadi diberi label &ldquo;pernah dialami sebelumnya&rdquo; sebelum sempat disadari secara sadar.
            </div>
          </div>
        )}
      </div>

      {/* 7. EDITORIAL SUBTITLES */}
      {frame < 145 ? (
        <EditorialSubtitle
          mainText="Namun terkadang, terjadi desinkronisasi..."
          subText="LATENSI MIKRO-DETIK PADA JALUR TRANSMISI SARAF"
          opacity={interpolate(frame, [25, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <EditorialSubtitle
          mainText="Korteks Rinal salah memicu sinyal: memberi label 'memori masa lalu'..."
          accentWord="pada visual yang baru saja terjadi."
          subText="SEPERSEKIAN MILIDETIK YANG LALU DIANGGAP SEBAGAI INGATAN LAMA"
          opacity={interpolate(frame, [150, 175], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
};
