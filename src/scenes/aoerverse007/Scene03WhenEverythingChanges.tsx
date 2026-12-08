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

export const Scene03WhenEverythingChanges: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  // Slow pull back communicating distance
  const scale = interpolate(frame, [0, 740], [1.08, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panX = interpolate(frame, [0, 740], [-8, 8]);

  const sceneOpacity = interpolate(frame, [0, 20, 720, 740], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_007.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: opposite directions & growing distance */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${panX}px, 0, 0) scale(${scale})`,
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse007/images/scene03_opposite_directions.jpg")}
          alt="Walking in opposite directions, gradual distance"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Subtle dust motes */}
      <MemoryDustMotes frame={frame} count={14} opacity={0.45} />

      {/* 35mm atmosphere */}
      <MemoryAtmosphere vignetteOpacity={0.88} glowOpacity={0.22} />

      {/* Chapter Badge */}
      <MemoryBadge
        chapterNumber="03"
        chapterTitle="GROWING APART"
        opacity={interpolate(frame, [10, 30, 710, 735], [0, 1, 1, 0], {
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
          Tapi kehidupan tidak selalu berjalan seperti yang kita bayangkan.{" "}
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700 }}>
            Ada orang yang perlahan menjauh
          </span>
          .
        </MemorySubtitle>
      )}

      {frame >= 220 && frame < 450 && (
        <MemorySubtitle
          opacity={interpolate(frame, [220, 235, 435, 450], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Percakapan yang dulu begitu sering, mulai menjadi semakin jarang. Tempat yang dulu kita kunjungi bersama, kini hanya menjadi tempat biasa.
        </MemorySubtitle>
      )}

      {frame >= 450 && frame < 720 && (
        <MemorySubtitle
          opacity={interpolate(frame, [450, 465, 700, 720], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Dan suatu hari, kita menyadari...{" "}
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700 }}>
            Kita sudah tidak lagi menjadi bagian
          </span>{" "}
          dari kehidupan satu sama lain.
        </MemorySubtitle>
      )}
    </AbsoluteFill>
  );
});

Scene03WhenEverythingChanges.displayName = "Scene03WhenEverythingChanges";
