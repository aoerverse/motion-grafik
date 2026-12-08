import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AOERVERSEOutroLockupEP007,
  MemoryAtmosphere,
  MemoryDustMotes,
  THEME_007,
} from "./theme";

export const Scene07CinematicOutro: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = interpolate(frame, [0, 300], [1.08, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panY = interpolate(frame, [0, 300], [-6, 4]);

  const sceneOpacity = interpolate(frame, [0, 20, 275, 300], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const quoteSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 18, stiffness: 70 },
  });

  const quoteOpacity = interpolate(frame, [15, 35, 125, 145], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lockupSpring = spring({
    frame: frame - 145,
    fps,
    config: { damping: 18, stiffness: 65 },
  });

  const lockupOpacity = interpolate(frame, [145, 165, 270, 290], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_007.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: walking away toward twilight horizon */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(0, ${panY}px, 0) scale(${scale})`,
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse007/images/scene07_walking_horizon.jpg")}
          alt="Walking away toward horizon, fading into darkness"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Gentle fading dust motes */}
      <MemoryDustMotes frame={frame} count={14} opacity={0.4} />

      {/* 35mm atmosphere */}
      <MemoryAtmosphere vignetteOpacity={0.92} glowOpacity={0.24} />

      {/* 1. On-Screen Philosophical Quote */}
      <div
        style={{
          position: "absolute",
          top: "38%",
          left: 60,
          right: 60,
          transform: `translate3d(0, ${interpolate(quoteSpring, [0, 1], [25, 0])}px, 0)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          zIndex: 960,
          opacity: quoteOpacity,
          pointerEvents: "none",
          willChange: "transform, opacity",
        }}
      >
        <div
          style={{
            width: 44,
            height: 2,
            background: THEME_007.colors.amberBright,
            marginBottom: 28,
          }}
        />

        <div
          style={{
            fontFamily: THEME_007.typography.serifFont,
            fontSize: 34,
            fontWeight: 600,
            lineHeight: 1.5,
            letterSpacing: 1.5,
            color: THEME_007.colors.creamIvory,
            textShadow: "0 4px 16px rgba(0, 0, 0, 0.95)",
            maxWidth: 880,
            textTransform: "uppercase",
          }}
        >
          &ldquo;DO YOU THINK ABOUT ME TOO, OR AM I THE ONLY ONE STILL LOOKING BACK?&rdquo;
        </div>

        <div
          style={{
            width: 44,
            height: 2,
            background: THEME_007.colors.amberBright,
            marginTop: 28,
          }}
        />
      </div>

      {/* 2. Official AOERVERSE Brand Lockup */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 970,
          opacity: lockupOpacity,
          transform: `translate3d(0, ${interpolate(lockupSpring, [0, 1], [25, 0])}px, 0)`,
          pointerEvents: "none",
          willChange: "transform, opacity",
        }}
      >
        <AOERVERSEOutroLockupEP007
          opacity={1}
          scale={interpolate(lockupSpring, [0, 1], [0.94, 1.0])}
        />
      </div>
    </AbsoluteFill>
  );
});

Scene07CinematicOutro.displayName = "Scene07CinematicOutro";
