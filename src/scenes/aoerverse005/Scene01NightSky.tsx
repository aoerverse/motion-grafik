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
import { THEME_005, AstroAtmosphere, StarDust, AstroSubtitle } from "./theme";

export const Scene01NightSky: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // 1-second opening black screen (frame 0-30), then gradual cinematic fade in
  const fadeIn = interpolate(frame, [25, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Slow majestic push-in & tilt up into the starry celestial dome
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.1], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const tiltUpY = interpolate(frame, [40, durationInFrames], [30, -50], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cameraDriftX = Math.sin(frame * 0.015) * 5;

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
      {/* 1. PHOTOGRAPHIC PLATE: Stargazer beneath the Milky Way (ESO / VLT) */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate3d(${cameraDriftX}px, ${tiltUpY}px, 0)`,
          transformOrigin: "50% 70%",
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse005/images/scene01_milkyway.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 75%",
          }}
        />
      </AbsoluteFill>

      {/* 2. DUST & CELESTIAL PARTICLES */}
      <StarDust frame={frame} count={16} opacity={0.65} />

      {/* 3. ASTRONOMICAL ATMOSPHERE & VIGNETTE */}
      <AstroAtmosphere
        vignetteOpacity={0.88}
        glowColor={THEME_005.colors.amberGlow}
        glowOpacity={0.3}
      />

      {/* 4. EDITORIAL CINEMATIC SUBTITLES (Synchronized with Charon narration) */}
      {frame < 260 ? (
        <AstroSubtitle
          mainText="Pernahkah lu berpikir, ketika melihat langit malam..."
          subText="THE ILLUSION OF CELESTIAL SIMULTANEITY"
          accentWord="apakah yang lu lihat benar-benar terjadi saat ini?"
          opacity={interpolate(frame, [45, 75, 240, 260], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <AstroSubtitle
          mainText="Bintang-bintang itu terlihat bersinar di hadapan kita..."
          accentWord="tapi ada rahasia di balik cahaya mereka."
          subText="SETIAP CAHAYA MEMBAWA KISAH DARI WAKTU YANG BERBEDA"
          opacity={interpolate(frame, [270, 295], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
});

Scene01NightSky.displayName = "Scene01NightSky";
