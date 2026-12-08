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
import { DustMotes, THEME_006, TimeAtmosphere, TimeBadge } from "./theme";

const fragments = [
  {
    id: "bedroom",
    src: staticFile("assets/aoerverse006/images/scene01_01_bedroom.jpg"),
    caption: "A CHILDHOOD MORNING",
    start: 0,
    end: 80,
  },
  {
    id: "bicycle",
    src: staticFile("assets/aoerverse006/images/scene01_02_bicycle.jpg"),
    caption: "OUTSIDE THE OLD HOUSE",
    start: 70,
    end: 150,
  },
  {
    id: "corridor",
    src: staticFile("assets/aoerverse006/images/scene01_03_corridor.jpg"),
    caption: "THE QUIET CORRIDOR",
    start: 140,
    end: 220,
  },
  {
    id: "photos",
    src: staticFile("assets/aoerverse006/images/scene01_04_photos.jpg"),
    caption: "FRAGMENTS OF MEMORY",
    start: 210,
    end: 290,
  },
  {
    id: "child_sunset",
    src: staticFile("assets/aoerverse006/images/scene01_05_child_sunset.jpg"),
    caption: "AN ENDLESS AFTERNOON",
    start: 280,
    end: 360,
  },
];

export const Scene01OpeningMemories: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title spring entrance around frame 120
  const titleSpring = spring({
    frame: frame - 100,
    fps,
    config: { damping: 18, stiffness: 60 },
  });

  const titleOpacity = interpolate(frame, [90, 120, 310, 350], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_006.colors.bgDark }}>
      {/* Sequence of 5 nostalgic memory fragments */}
      {fragments.map((frag, idx) => {
        if (frame < frag.start - 5 || frame > frag.end + 5) {
          return null;
        }

        const fragFrame = frame - frag.start;
        const fragDuration = frag.end - frag.start;

        // Smooth crossfade in & out
        const opacity = interpolate(
          fragFrame,
          [0, 15, fragDuration - 15, fragDuration],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        // Continuous subtle Ken Burns slow push-in
        const scale = interpolate(fragFrame, [0, fragDuration], [1.0, 1.07], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        // Delicate floating parallax
        const panX = Math.sin((frame + idx * 40) * 0.02) * 6;
        const panY = Math.cos((frame + idx * 30) * 0.015) * 4;

        return (
          <div
            key={frag.id}
            style={{
              position: "absolute",
              inset: 0,
              opacity,
              transform: `translate3d(${panX}px, ${panY}px, 0) scale(${scale})`,
              willChange: "transform, opacity",
              backfaceVisibility: "hidden",
            }}
          >
            <Img
              src={frag.src}
              alt={frag.caption}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        );
      })}

      {/* Atmospheric dust motes floating in sunlight */}
      <DustMotes frame={frame} count={22} opacity={0.65} />

      {/* Cinematic 35mm atmosphere and vignette */}
      <TimeAtmosphere vignetteOpacity={0.88} glowOpacity={0.32} />

      {/* Chapter header */}
      <TimeBadge
        chapterNumber="01"
        chapterTitle="MEMORIES OF TIME"
        opacity={interpolate(frame, [10, 30, 330, 355], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* Cinematic Episode Opening Card */}
      <div
        style={{
          position: "absolute",
          top: "42%",
          left: 60,
          right: 60,
          transform: `translate3d(0, ${interpolate(titleSpring, [0, 1], [30, 0])}px, 0)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          zIndex: 960,
          opacity: titleOpacity,
          pointerEvents: "none",
          willChange: "transform, opacity",
        }}
      >
        <div
          style={{
            fontFamily: THEME_006.typography.sansFont,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 6,
            color: THEME_006.colors.amberBright,
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          AOERVERSE ARCHIVES • EPISODE 006
        </div>

        <div
          style={{
            fontFamily: THEME_006.typography.serifFont,
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.25,
            letterSpacing: 1,
            color: THEME_006.colors.creamIvory,
            textShadow: "0 4px 16px rgba(0, 0, 0, 0.95)",
            maxWidth: 880,
          }}
        >
          THE STRANGE THING ABOUT TIME
        </div>

        <div
          style={{
            width: 70,
            height: 2,
            background: THEME_006.colors.amberWarm,
            marginTop: 20,
            marginBottom: 20,
          }}
        />

        <div
          style={{
            fontFamily: THEME_006.typography.sansFont,
            fontSize: 20,
            fontWeight: 400,
            letterSpacing: 2,
            color: THEME_006.colors.ivoryMuted,
            textTransform: "uppercase",
          }}
        >
          Why Does Time Feel Faster as We Grow Older?
        </div>
      </div>
    </AbsoluteFill>
  );
});

Scene01OpeningMemories.displayName = "Scene01OpeningMemories";
