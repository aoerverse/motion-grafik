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

export const Scene05IllusionFastLife: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  // Subtle slow push-in beside the contemplative window
  const scale = interpolate(frame, [0, 500], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panX = interpolate(frame, [0, 500], [5, -5]);
  const panY = Math.sin(frame * 0.012) * 3;

  const sceneOpacity = interpolate(frame, [0, 20, 480, 500], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_006.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: reflective contemplative window */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${panX}px, ${panY}px, 0) scale(${scale})`,
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse006/images/scene05_window_reflection.jpg")}
          alt="Contemplating life beside the window"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating dust motes */}
      <DustMotes frame={frame} count={16} opacity={0.5} />

      {/* Atmospheric lighting */}
      <TimeAtmosphere vignetteOpacity={0.88} glowOpacity={0.28} />

      {/* Chapter Badge */}
      <TimeBadge
        chapterNumber="05"
        chapterTitle="THE ILLUSION OF SPEED"
        opacity={interpolate(frame, [10, 30, 470, 495], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* Editorial Subtitles */}
      {frame >= 10 && frame < 240 && (
        <TimeSubtitle
          opacity={interpolate(frame, [10, 25, 225, 240], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Mungkin bukan waktu yang semakin cepat. Mungkin kita hanya semakin jarang menyadari{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            setiap momen yang sedang kita jalani
          </span>
          .
        </TimeSubtitle>
      )}

      {frame >= 240 && frame < 490 && (
        <TimeSubtitle
          opacity={interpolate(frame, [240, 255, 475, 490], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Kita terlalu sibuk menunggu hari esok, sampai lupa bahwa{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            hari ini suatu saat juga akan menjadi kenangan
          </span>
          .
        </TimeSubtitle>
      )}
    </AbsoluteFill>
  );
});

Scene05IllusionFastLife.displayName = "Scene05IllusionFastLife";
