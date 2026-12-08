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

export const Scene04BrainTime: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  // Slow macro push-in toward the pocket watch & memory details
  const scale = interpolate(frame, [0, 850], [1.02, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panY = interpolate(frame, [0, 850], [0, -15]);
  const panX = Math.sin(frame * 0.01) * 4;

  const sceneOpacity = interpolate(frame, [0, 20, 830, 850], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_006.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: vintage clock and memory photographs */}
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
          src={staticFile("assets/aoerverse006/images/scene04_memory_clock.jpg")}
          alt="Vintage clock and human memory"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating dust motes in warm amber lamplight */}
      <DustMotes frame={frame} count={20} opacity={0.65} />

      {/* Atmospheric lighting */}
      <TimeAtmosphere vignetteOpacity={0.88} glowOpacity={0.35} />

      {/* Chapter Badge */}
      <TimeBadge
        chapterNumber="04"
        chapterTitle="HOW MEMORY SHAPES TIME"
        opacity={interpolate(frame, [10, 30, 820, 845], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* Editorial Subtitles */}
      {frame >= 10 && frame < 220 && (
        <TimeSubtitle
          opacity={interpolate(frame, [10, 25, 205, 220], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Namun, waktu sebenarnya tidak berubah kecepatannya.{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            Jam tetap berdetak dengan ritme yang sama
          </span>
          .
        </TimeSubtitle>
      )}

      {frame >= 220 && frame < 420 && (
        <TimeSubtitle
          opacity={interpolate(frame, [220, 235, 405, 420], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Yang berubah adalah{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            cara otak kita mengalami
          </span>{" "}
          dan mengingat waktu.
        </TimeSubtitle>
      )}

      {frame >= 420 && frame < 650 && (
        <TimeSubtitle
          opacity={interpolate(frame, [420, 435, 635, 650], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Pengalaman baru biasanya meninggalkan{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            lebih banyak detail dalam ingatan
          </span>
          . Sementara rutinitas yang berulang menyatu menjadi kenangan serupa.
        </TimeSubtitle>
      )}

      {frame >= 650 && frame < 840 && (
        <TimeSubtitle
          opacity={interpolate(frame, [650, 665, 825, 840], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Itulah salah satu alasan mengapa masa kecil bisa{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            terasa begitu panjang
          </span>{" "}
          ketika kita mengenangnya.
        </TimeSubtitle>
      )}
    </AbsoluteFill>
  );
});

Scene04BrainTime.displayName = "Scene04BrainTime";
