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
  THEME_005,
  AstroAtmosphere,
  StarDust,
  AstroBadge,
  AstroSubtitle,
} from "./theme";

export const Scene07FinalThought: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Transitions
  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Slow pull-back revealing the small human silhouette beneath the infinite night sky
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.06, 1.0], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [0, durationInFrames], [-10, 10], {
    extrapolateRight: "clamp",
  });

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
      {/* 1. PHOTOGRAPHIC PLATE: Return to Stargazer Silhouette under Cosmic Sky */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate3d(0, ${panY}px, 0)`,
          transformOrigin: "center 70%",
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse005/images/scene07_stargazer.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 80%",
          }}
        />
      </AbsoluteFill>

      {/* 2. CELESTIAL STARDUST */}
      <StarDust frame={frame} count={16} opacity={0.65} />

      {/* 3. ASTRONOMICAL ATMOSPHERE */}
      <AstroAtmosphere
        vignetteOpacity={0.88}
        glowColor={THEME_005.colors.amberGlow}
        glowOpacity={0.35}
      />

      {/* 4. CHAPTER BADGE */}
      <AstroBadge
        chapter="07 / REFLEKSI KOSMIK"
        opacity={interpolate(frame, [10, 25], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* 5. EDITORIAL SUBTITLES (Philosophical Closing) */}
      <AstroSubtitle
        mainText="Setiap kali kita menatap ke langit..."
        accentWord="kita sedang melihat waktu yang telah berlalu."
        subText="LANGIT MALAM ADALAH MUSEUM WAKTU TERBESAR DI ALAM SEMESTA"
        opacity={interpolate(frame, [20, 40], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />
    </AbsoluteFill>
  );
});

Scene07FinalThought.displayName = "Scene07FinalThought";
