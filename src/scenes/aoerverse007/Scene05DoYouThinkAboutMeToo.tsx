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

export const Scene05DoYouThinkAboutMeToo: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 830], [1.01, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panX = interpolate(frame, [0, 830], [-6, 6]);

  const sceneOpacity = interpolate(frame, [0, 20, 810, 830], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_007.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: reflective window at night */}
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
          src={staticFile("assets/aoerverse007/images/scene05_night_window_reflection.jpg")}
          alt="Reflections of city lights at night, asking if they remember too"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating subtle dust motes */}
      <MemoryDustMotes frame={frame} count={16} opacity={0.5} />

      {/* 35mm atmosphere */}
      <MemoryAtmosphere vignetteOpacity={0.9} glowOpacity={0.24} />

      {/* Chapter Badge */}
      <MemoryBadge
        chapterNumber="05"
        chapterTitle="THE UNSPOKEN QUESTION"
        opacity={interpolate(frame, [10, 30, 800, 825], [0, 1, 1, 0], {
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
          Dan terkadang, muncul sebuah pertanyaan yang mungkin{" "}
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700 }}>
            tidak akan pernah kita tanyakan langsung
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
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700, fontSize: 38 }}>
            Apakah mereka juga masih mengingat kita?
          </span>
        </MemorySubtitle>
      )}

      {frame >= 450 && frame < 650 && (
        <MemorySubtitle
          opacity={interpolate(frame, [450, 465, 635, 650], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Apakah pernah ada satu malam ketika mereka mendengar sesuatu... lalu tiba-tiba teringat pada masa yang pernah kita lalui bersama?
        </MemorySubtitle>
      )}

      {frame >= 650 && frame < 810 && (
        <MemorySubtitle
          opacity={interpolate(frame, [650, 665, 795, 810], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Atau mungkin, bagi mereka, semua itu{" "}
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700 }}>
            sudah lama menjadi bagian dari masa lalu
          </span>
          .
        </MemorySubtitle>
      )}
    </AbsoluteFill>
  );
});

Scene05DoYouThinkAboutMeToo.displayName = "Scene05DoYouThinkAboutMeToo";
