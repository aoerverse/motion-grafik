import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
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

export const Scene08Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const info = AOERVERSE004_NARRATION.scene08;

  // Transitions
  const fadeIn = interpolate(frame, [0, 24], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 26, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Camera slow pull-back across the twilight horizon
  const cameraScale = interpolate(frame, [0, 200], [1.06, 1.0], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });

  // Dissolve from Twilight landscape into AOERVERSE Brand Lockup (frames 175 - 225)
  const brandTransition = interpolate(frame, [175, 225], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Logo spring animation
  const logoSpring = spring({
    frame: frame - 190,
    fps,
    config: { damping: 20, stiffness: 50 },
  });

  const lightPulse = Math.sin(frame * 0.05) * 0.5 + 0.5;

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
      {/* 1. CINEMATIC PHOTOGRAPHIC PLATE: Twilight Horizon & Contemplative Silhouette */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale})`,
          transformOrigin: "center center",
          opacity: 1 - brandTransition * 0.9,
          filter: "contrast(108%) brightness(0.96)",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse004/images/scene08_twilight.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />
      </AbsoluteFill>

      {/* 2. DUST MOTES IN TWILIGHT */}
      <DustMotes frame={frame} count={12} opacity={0.45 * (1 - brandTransition * 0.7)} />

      {/* 3. DOCUMENTARY CHAPTER BADGE (Phase 1) */}
      {frame < 185 && (
        <SceneBadge
          category="KESIMPULAN DOKUMENTER"
          chapter={info.chapterBadge}
          opacity={interpolate(frame, [15, 30, 165, 180], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}

      {/* 4. EDITORIAL PHILOSOPHICAL SUBTITLES (Phase 1: Frames 20 - 180) */}
      {frame < 185 && (
        <EditorialSubtitle
          mainText="Déjà vu bukanlah ramalan mistis..."
          accentWord="melainkan bukti ketelitian otakmu menjaga realitas."
          subText="SEBUAH BUKTI KEMAMPUAN LUAR BIASA DARI PIKIRAN MANUSIA"
          opacity={interpolate(frame, [25, 45, 165, 180], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}

      {/* 5. OFFICIAL AOERVERSE BRAND IDENTITY OUTRO (Phase 2: Frames 180 - 380) */}
      {frame >= 175 && (
        <AbsoluteFill
          style={{
            opacity: brandTransition,
            zIndex: 970,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          {/* Deep Charcoal Background Gradient */}
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(ellipse at 50% 45%, #1F2126 0%, #141518 55%, #0B0C0E 100%)",
            }}
          />

          {/* Warm Amber Radial Halo */}
          <div
            style={{
              position: "absolute",
              top: "40%",
              left: "50%",
              width: 700,
              height: 700,
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              background: `radial-gradient(circle, rgba(201,149,85,${
                0.16 + lightPulse * 0.05
              }) 0%, transparent 68%)`,
              filter: "blur(50px)",
              mixBlendMode: "screen",
            }}
          />

          {/* Logo & Lockup Container */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: `translateY(${(1 - logoSpring) * 28}px) scale(${
                0.95 + logoSpring * 0.05
              })`,
              opacity: logoSpring,
            }}
          >
            {/* Brand Symbol SVG */}
            <svg
              width="90"
              height="90"
              viewBox="0 0 90 90"
              style={{
                marginBottom: 32,
                overflow: "visible",
              }}
            >
              <circle
                cx="45"
                cy="45"
                r="38"
                fill="none"
                stroke={THEME.colors.amber}
                strokeWidth="1.5"
                opacity="0.8"
              />
              <path
                d="M 25 57 L 25 31 L 45 52 L 65 31 L 65 57"
                fill="none"
                stroke={THEME.colors.ivory}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="45"
                cy="45"
                r="3.5"
                fill={THEME.colors.amberBright}
                boxShadow={`0 0 10px ${THEME.colors.amberBright}`}
              />
            </svg>

            {/* AOERVERSE Wordmark */}
            <div
              style={{
                fontSize: 58,
                fontWeight: 900,
                letterSpacing: 8,
                color: THEME.colors.ivory,
                textAlign: "center",
              }}
            >
              AOER
              <span style={{ color: THEME.colors.amber }}>VERSE</span>
            </div>

            {/* Brand Divider */}
            <div
              style={{
                width: 90,
                height: 2,
                background: THEME.colors.amber,
                marginTop: 26,
                opacity: 0.85,
                transform: `scaleX(${logoSpring})`,
              }}
            />

            {/* Official Tagline */}
            <div
              style={{
                marginTop: 24,
                fontSize: 16,
                fontWeight: 600,
                letterSpacing: 6,
                color: THEME.colors.ivory,
                opacity: interpolate(frame, [220, 250], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              BEYOND WHAT YOU SEE.
            </div>

            {/* Narrative Subtitle */}
            <div
              style={{
                marginTop: 40,
                fontSize: 13,
                color: THEME.colors.ivoryMuted,
                letterSpacing: 3,
                fontWeight: 500,
                opacity: interpolate(frame, [240, 270], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              UNDERSTAND HOW EVERYTHING WORKS.
            </div>

            {/* Episode Marker */}
            <div
              style={{
                marginTop: 24,
                fontSize: 13,
                color: THEME.colors.amberBright,
                letterSpacing: 4,
                fontWeight: 700,
                opacity: interpolate(frame, [255, 285], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              EPISODE 004 &bull; WHY WE GET DÉJÀ VU
            </div>

            {/* Small Footer Brand Badge */}
            <div
              style={{
                marginTop: 65,
                fontSize: 11,
                letterSpacing: 4,
                color: "#666A6D",
                opacity: interpolate(frame, [270, 300], [0, 0.8], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              AOERVERSE ORIGINAL CINEMATIC
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* 6. DOCUMENTARY ATMOSPHERE */}
      <DocumentaryAtmosphere
        vignetteOpacity={0.9}
        glowColor={THEME.colors.amberGlow}
        glowOpacity={0.4}
        showLightLeak={false}
      />
    </AbsoluteFill>
  );
};
