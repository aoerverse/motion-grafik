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
import { MemoryAtmosphere, MemoryBadge, MemoryDustMotes, THEME_007 } from "./theme";

const fragments = [
  {
    id: "street",
    src: staticFile("assets/aoerverse007/images/scene01_01_street_golden.jpg"),
    caption: "A QUIET STREET AT GOLDEN HOUR",
    start: 0,
    end: 70,
  },
  {
    id: "hands",
    src: staticFile("assets/aoerverse007/images/scene01_02_hands_touching.jpg"),
    caption: "A BRIEF TOUCH",
    start: 60,
    end: 130,
  },
  {
    id: "window",
    src: staticFile("assets/aoerverse007/images/scene01_03_window_couple.jpg"),
    caption: "BESIDE THE WINDOW",
    start: 120,
    end: 190,
  },
  {
    id: "smile",
    src: staticFile("assets/aoerverse007/images/scene01_04_quiet_smile.jpg"),
    caption: "A NATURAL SMILE",
    start: 180,
    end: 250,
  },
  {
    id: "seat",
    src: staticFile("assets/aoerverse007/images/scene01_05_empty_seat.jpg"),
    caption: "AN EMPTY SEAT",
    start: 240,
    end: 310,
  },
  {
    id: "alone",
    src: staticFile("assets/aoerverse007/images/scene01_06_alone_familiar.jpg"),
    caption: "IN A FAMILIAR PLACE",
    start: 300,
    end: 360,
  },
];

export const Scene01OpeningMemories: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
    <AbsoluteFill style={{ backgroundColor: THEME_007.colors.bgDark }}>
      {/* 6 memory fragments */}
      {fragments.map((frag, idx) => {
        if (frame < frag.start - 5 || frame > frag.end + 5) {
          return null;
        }

        const fragFrame = frame - frag.start;
        const fragDuration = frag.end - frag.start;

        const opacity = interpolate(
          fragFrame,
          [0, 15, fragDuration - 15, fragDuration],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        const scale = interpolate(fragFrame, [0, fragDuration], [1.0, 1.08], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const panX = Math.sin((frame + idx * 45) * 0.02) * 5;
        const panY = Math.cos((frame + idx * 35) * 0.015) * 4;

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

      {/* Floating golden sun motes */}
      <MemoryDustMotes frame={frame} count={22} opacity={0.65} />

      {/* Atmosphere, lens grading, vignette */}
      <MemoryAtmosphere vignetteOpacity={0.88} glowOpacity={0.32} />

      {/* Chapter header */}
      <MemoryBadge
        chapterNumber="01"
        chapterTitle="FRAGMENTS OF THE PAST"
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
            fontFamily: THEME_007.typography.sansFont,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 6,
            color: THEME_007.colors.amberBright,
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          AOERVERSE ARCHIVES • EPISODE 007
        </div>

        <div
          style={{
            fontFamily: THEME_007.typography.serifFont,
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.25,
            letterSpacing: 1,
            color: THEME_007.colors.creamIvory,
            textShadow: "0 4px 16px rgba(0, 0, 0, 0.95)",
            maxWidth: 880,
          }}
        >
          DO YOU THINK ABOUT ME TOO?
        </div>

        <div
          style={{
            width: 70,
            height: 2,
            background: THEME_007.colors.amberWarm,
            marginTop: 20,
            marginBottom: 20,
          }}
        />

        <div
          style={{
            fontFamily: THEME_007.typography.sansFont,
            fontSize: 20,
            fontWeight: 400,
            letterSpacing: 2,
            color: THEME_007.colors.ivoryMuted,
            textTransform: "uppercase",
          }}
        >
          The Memories of Someone We Couldn&apos;t Forget
        </div>
      </div>
    </AbsoluteFill>
  );
});

Scene01OpeningMemories.displayName = "Scene01OpeningMemories";
