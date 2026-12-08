import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  AnimeAtmosphereEP008,
  AnimeDustMotesEP008,
  AOERVERSEOutroLockupEP008,
  THEME_008,
} from "./theme";

export const Scene07OutroLockup: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 300], [1.02, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panY = interpolate(frame, [0, 300], [0, -6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bgOpacity = interpolate(frame, [0, 20, 260, 300], [0, 0.45, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lockupOpacity = interpolate(frame, [20, 50, 250, 290], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lockupScale = interpolate(frame, [20, 60], [0.94, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_008.colors.bgDark }}>
      {/* Background photographic plate: horizon sunset with high atmospheric mood */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(0, ${panY}px, 0) scale(${scale})`,
          opacity: bgOpacity,
          willChange: "transform, opacity",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse008/images/scene07_horizon_sunset.jpg")}
          alt="Glowing anime sunset horizon fading peacefully into dusk"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating subtle twilight dust motes */}
      <AnimeDustMotesEP008 frame={frame} count={14} opacity={0.35} />

      {/* 35mm atmosphere with deep cinematic vignette */}
      <AnimeAtmosphereEP008 vignetteOpacity={0.92} bloomOpacity={0.2} />

      {/* Centered AOERVERSE Anime Outro Lockup */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 960,
        }}
      >
        <AOERVERSEOutroLockupEP008
          opacity={lockupOpacity}
          scale={lockupScale}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
});

Scene07OutroLockup.displayName = "Scene07OutroLockup";
