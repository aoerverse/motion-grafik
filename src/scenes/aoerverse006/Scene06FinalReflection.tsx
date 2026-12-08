import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  DustMotes,
  THEME_006,
  TimeAtmosphere,
  TimeBadge,
  TimeSubtitle,
} from "./theme";

export const Scene06FinalReflection: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  // Magnificent slow push toward the golden horizon
  const scale = interpolate(frame, [0, 300], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panY = interpolate(frame, [0, 300], [0, -8]);

  const sceneOpacity = interpolate(frame, [0, 20, 285, 300], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_006.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: majestic sunset horizon */}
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
          src={staticFile("assets/aoerverse006/images/scene06_horizon_sunset.jpg")}
          alt="Standing at sunset looking toward horizon"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating golden dust motes */}
      <DustMotes frame={frame} count={18} opacity={0.6} />

      {/* Atmospheric lighting */}
      <TimeAtmosphere vignetteOpacity={0.85} glowOpacity={0.35} />

      {/* Chapter Badge */}
      <TimeBadge
        chapterNumber="06"
        chapterTitle="FINAL REFLECTION"
        opacity={interpolate(frame, [10, 30, 275, 295], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* Editorial Subtitles */}
      {frame >= 10 && frame < 245 && (
        <TimeSubtitle
          opacity={interpolate(frame, [10, 25, 230, 245], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Kita memang tidak bisa menghentikan waktu. Tapi kita masih punya kesempatan untuk{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            membuat setiap momen berarti
          </span>
          .
        </TimeSubtitle>
      )}
    </AbsoluteFill>
  );
});

Scene06FinalReflection.displayName = "Scene06FinalReflection";
