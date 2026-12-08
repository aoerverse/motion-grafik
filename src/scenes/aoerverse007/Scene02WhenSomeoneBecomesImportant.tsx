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

export const Scene02WhenSomeoneBecomesImportant: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 900], [1.02, 1.11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panX = Math.sin(frame * 0.012) * 4;
  const panY = Math.cos(frame * 0.01) * 3;

  const sceneOpacity = interpolate(frame, [0, 20, 880, 900], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_007.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: warm ordinary connection */}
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
          src={staticFile("assets/aoerverse007/images/scene02_ordinary_connection.jpg")}
          alt="Two people building a connection through ordinary moments"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating dust motes in warm amber light */}
      <MemoryDustMotes frame={frame} count={18} opacity={0.6} />

      {/* 35mm atmosphere */}
      <MemoryAtmosphere vignetteOpacity={0.86} glowOpacity={0.3} />

      {/* Chapter Badge */}
      <MemoryBadge
        chapterNumber="02"
        chapterTitle="ORDINARY MOMENTS"
        opacity={interpolate(frame, [10, 30, 870, 895], [0, 1, 1, 0], {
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
          Ada masa ketika seseorang datang ke hidup kita... Awalnya mungkin hanya orang biasa.
        </MemorySubtitle>
      )}

      {frame >= 220 && frame < 450 && (
        <MemorySubtitle
          opacity={interpolate(frame, [220, 235, 435, 450], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Seseorang yang kita temui, ajak bicara, lalu perlahan{" "}
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700 }}>
            menjadi bagian dari hari-hari kita
          </span>
          .
        </MemorySubtitle>
      )}

      {frame >= 450 && frame < 670 && (
        <MemorySubtitle
          opacity={interpolate(frame, [450, 465, 655, 670], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Kita mulai terbiasa dengan kehadirannya.{" "}
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700 }}>
            Hal-hal sederhana terasa lebih berarti
          </span>{" "}
          ketika dilakukan bersama.
        </MemorySubtitle>
      )}

      {frame >= 670 && frame < 890 && (
        <MemorySubtitle
          opacity={interpolate(frame, [670, 685, 875, 890], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Dan tanpa sadar, seseorang yang awalnya asing... menjadi seseorang yang{" "}
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700 }}>
            sulit kita bayangkan akan kehilangan
          </span>
          .
        </MemorySubtitle>
      )}
    </AbsoluteFill>
  );
});

Scene02WhenSomeoneBecomesImportant.displayName = "Scene02WhenSomeoneBecomesImportant";
