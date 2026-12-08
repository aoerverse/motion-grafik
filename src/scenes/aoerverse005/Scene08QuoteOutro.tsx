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
import { THEME_005, AstroAtmosphere, StarDust } from "./theme";

export const Scene08QuoteOutro: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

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

  // Slow drift across the cosmic deep field
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.08], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const driftX = interpolate(frame, [0, durationInFrames], [0, 15], {
    extrapolateRight: "clamp",
  });

  // Quote fade in & out (frames 10 to 140)
  const quoteOpacity = interpolate(
    frame,
    [10, 35, 125, 145],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Outro brand lockup transition (frames 140 to 300)
  const brandTransition = interpolate(frame, [140, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Spring animation for logo lockup
  const logoSpring = spring({
    frame: frame - 160,
    fps,
    config: { damping: 20, stiffness: 50 },
  });

  const lightPulse = Math.sin(frame * 0.05) * 0.5 + 0.5;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME_005.colors.spaceDark,
        fontFamily: THEME_005.typography.fontFamily,
        color: THEME_005.colors.starWhite,
        overflow: "hidden",
        opacity: fadeIn * fadeOut,
      }}
    >
      {/* 1. PHOTOGRAPHIC PLATE: Hubble Ultra Deep Field Galaxies */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate3d(${driftX}px, 0, 0)`,
          transformOrigin: "center center",
          opacity: 1 - brandTransition * 0.85,
          willChange: "transform, opacity",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse005/images/scene08_cosmic_expanse.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />
      </AbsoluteFill>

      {/* 2. COSMIC PARTICLES */}
      <StarDust frame={frame} count={16} opacity={0.65 * (1 - brandTransition * 0.7)} />

      {/* 3. ASTRONOMICAL ATMOSPHERE */}
      <AstroAtmosphere
        vignetteOpacity={0.9}
        glowColor={THEME_005.colors.amberGlow}
        glowOpacity={0.35}
      />

      {/* 4. CINEMATIC QUOTE (Phase 1: Frames 10 - 140) */}
      {frame < 155 && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            padding: "0 80px",
            zIndex: 960,
            opacity: quoteOpacity,
            transform: `translate3d(0, ${(1 - quoteOpacity) * 15}px, 0)`,
            willChange: "transform, opacity",
          }}
        >
          <div
            style={{
              width: 50,
              height: 2,
              backgroundColor: THEME_005.colors.amberStar,
              marginBottom: 35,
              opacity: 0.85,
            }}
          />

          <div
            style={{
              fontFamily: THEME_005.typography.serifFont,
              fontSize: 38,
              lineHeight: 1.5,
              fontWeight: 400,
              letterSpacing: 3,
              textAlign: "center",
              color: THEME_005.colors.starWhite,
              textShadow: "0 2px 10px rgba(0, 0, 0, 0.95)",
              maxWidth: 880,
            }}
          >
            &ldquo;WE DON&rsquo;T JUST LOOK AT THE STARS.
            <br />
            <span style={{ color: THEME_005.colors.amberStar, fontWeight: 500 }}>
              WE LOOK INTO THE PAST.&rdquo;
            </span>
          </div>

          <div
            style={{
              marginTop: 35,
              fontSize: 13,
              letterSpacing: 5,
              fontWeight: 600,
              color: THEME_005.colors.starMuted,
              textTransform: "uppercase",
            }}
          >
            AOERVERSE KOSMOLOGI
          </div>
        </AbsoluteFill>
      )}

      {/* 5. OFFICIAL AOERVERSE BRAND IDENTITY (Phase 2: Frames 145 - 300) */}
      {frame >= 140 && (
        <AbsoluteFill
          style={{
            opacity: brandTransition,
            zIndex: 970,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            willChange: "opacity",
          }}
        >
          {/* Deep Charcoal Background Gradient */}
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(ellipse at 50% 45%, #161A22 0%, #0C0F14 55%, #050608 100%)",
            }}
          />

          {/* Warm Amber Radial Halo (smooth radial gradient without blur filter) */}
          <div
            style={{
              position: "absolute",
              top: "40%",
              left: "50%",
              width: 720,
              height: 720,
              transform: "translate3d(-50%, -50%, 0)",
              borderRadius: "50%",
              background: `radial-gradient(circle, rgba(229,176,110,${
                0.18 + lightPulse * 0.05
              }) 0%, transparent 68%)`,
            }}
          />

          {/* Logo & Lockup Container */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: `translate3d(0, ${(1 - logoSpring) * 28}px, 0) scale(${
                0.95 + logoSpring * 0.05
              })`,
              opacity: logoSpring,
              willChange: "transform, opacity",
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
                stroke={THEME_005.colors.amberStar}
                strokeWidth="1.5"
                opacity="0.8"
              />
              <path
                d="M 25 57 L 25 31 L 45 52 L 65 31 L 65 57"
                fill="none"
                stroke={THEME_005.colors.starWhite}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="45"
                cy="45"
                r="3.5"
                fill={THEME_005.colors.amberStar}
              />
            </svg>

            {/* AOERVERSE Wordmark */}
            <div
              style={{
                fontSize: 58,
                fontWeight: 900,
                letterSpacing: 8,
                color: THEME_005.colors.starWhite,
                textAlign: "center",
              }}
            >
              AOER
              <span style={{ color: THEME_005.colors.amberStar }}>VERSE</span>
            </div>

            {/* Brand Divider */}
            <div
              style={{
                width: 90,
                height: 2,
                background: THEME_005.colors.amberStar,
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
                color: THEME_005.colors.starWhite,
                opacity: interpolate(frame, [180, 210], [0, 1], {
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
                color: THEME_005.colors.starMuted,
                letterSpacing: 3,
                fontWeight: 500,
                opacity: interpolate(frame, [200, 230], [0, 1], {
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
                color: THEME_005.colors.amberStar,
                letterSpacing: 4,
                fontWeight: 700,
                opacity: interpolate(frame, [215, 245], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              EPISODE 005 &bull; WE ARE LOOKING AT THE PAST
            </div>

            {/* Small Footer Brand Badge */}
            <div
              style={{
                marginTop: 65,
                fontSize: 11,
                letterSpacing: 4,
                color: "#666A6D",
                opacity: interpolate(frame, [230, 260], [0, 0.8], {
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
    </AbsoluteFill>
  );
});

Scene08QuoteOutro.displayName = "Scene08QuoteOutro";
