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
  AOERVERSEOutroLockup,
  DustMotes,
  THEME_006,
  TimeAtmosphere,
} from "./theme";

export const Scene07CinematicOutro: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slow Ken Burns pull-out into twilight distance
  const scale = interpolate(frame, [0, 300], [1.08, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panY = interpolate(frame, [0, 300], [-8, 4]);

  // Overall scene fade-in and final fade-to-black
  const sceneOpacity = interpolate(frame, [0, 20, 275, 300], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Quote timing: frames 15 to 140
  const quoteSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 18, stiffness: 70 },
  });

  const quoteOpacity = interpolate(frame, [15, 35, 125, 145], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Outro lockup timing: frames 145 to 275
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
    <AbsoluteFill style={{ backgroundColor: THEME_006.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: figure walking into fading twilight */}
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
          src={staticFile("assets/aoerverse006/images/scene07_walking_distance.jpg")}
          alt="Walking into the fading horizon"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Gentle fading dust motes */}
      <DustMotes frame={frame} count={14} opacity={0.4} />

      {/* Atmospheric lighting and dark twilight vignetting */}
      <TimeAtmosphere vignetteOpacity={0.92} glowOpacity={0.25} />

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
            background: THEME_006.colors.amberBright,
            marginBottom: 28,
          }}
        />

        <div
          style={{
            fontFamily: THEME_006.typography.serifFont,
            fontSize: 34,
            fontWeight: 600,
            lineHeight: 1.5,
            letterSpacing: 1.5,
            color: THEME_006.colors.creamIvory,
            textShadow: "0 4px 16px rgba(0, 0, 0, 0.95)",
            maxWidth: 880,
            textTransform: "uppercase",
          }}
        >
          &ldquo;WE SPEND OUR LIVES WAITING FOR TIME TO PASS, UNTIL ONE DAY, WE WISH WE COULD TURN IT BACK.&rdquo;
        </div>

        <div
          style={{
            width: 44,
            height: 2,
            background: THEME_006.colors.amberBright,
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
        <AOERVERSEOutroLockup
          opacity={1}
          scale={interpolate(lockupSpring, [0, 1], [0.94, 1.0])}
        />
      </div>
    </AbsoluteFill>
  );
});

Scene07CinematicOutro.displayName = "Scene07CinematicOutro";
