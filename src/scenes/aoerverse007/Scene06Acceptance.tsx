import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  MemoryAtmosphere,
  MemoryBadge,
  MemoryDustMotes,
  MemorySubtitle,
  THEME_007,
} from "./theme";

export const Scene06Acceptance: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  // Slow, hopeful push forward into the morning light
  const scale = interpolate(frame, [0, 480], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panY = interpolate(frame, [0, 480], [0, -8]);

  const sceneOpacity = interpolate(frame, [0, 20, 460, 480], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_007.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: gentle morning light and acceptance */}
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
          src={staticFile("assets/aoerverse007/images/scene06_morning_acceptance.jpg")}
          alt="Walking forward into morning light, moving toward acceptance"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating golden sun motes */}
      <MemoryDustMotes frame={frame} count={18} opacity={0.6} />

      {/* 35mm atmosphere */}
      <MemoryAtmosphere vignetteOpacity={0.85} glowOpacity={0.34} />

      {/* Chapter Badge */}
      <MemoryBadge
        chapterNumber="06"
        chapterTitle="ACCEPTANCE"
        opacity={interpolate(frame, [10, 30, 455, 475], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* Editorial Subtitles */}
      {frame >= 10 && frame < 220 && (
        <MemorySubtitle
          opacity={interpolate(frame, [10, 25, 205, 220], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Mungkin kita tidak akan pernah tahu. Dan mungkin, tidak semua orang yang pernah berarti bagi kita{" "}
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700 }}>
            ditakdirkan untuk tetap tinggal
          </span>
          .
        </MemorySubtitle>
      )}

      {frame >= 220 && frame < 425 && (
        <MemorySubtitle
          opacity={interpolate(frame, [220, 235, 410, 425], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Tapi bukan berarti apa yang pernah ada...{" "}
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700 }}>
            tidak pernah berarti
          </span>
          .
        </MemorySubtitle>
      )}
    </AbsoluteFill>
  );
});

Scene06Acceptance.displayName = "Scene06Acceptance";
