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
  AnimeBadgeEP008,
  AnimeDustMotesEP008,
  AnimeSubtitleEP008,
  THEME_008,
} from "./theme";

export const Scene02KitaTumbuh: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 420], [1.02, 1.11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panX = Math.sin(frame * 0.012) * 6;
  const panY = Math.cos(frame * 0.009) * 4;

  const sceneOpacity = interpolate(frame, [0, 20, 400, 420], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_008.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: anime youth walking home from school */}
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
          src={staticFile("assets/aoerverse008/images/scene02_school_youth.jpg")}
          alt="Anime students walking home under warm golden afternoon sky"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating golden dust motes */}
      <AnimeDustMotesEP008 frame={frame} count={24} opacity={0.6} />

      {/* 35mm atmosphere and golden hour bloom */}
      <AnimeAtmosphereEP008 vignetteOpacity={0.84} bloomOpacity={0.34} />

      {/* Chapter Badge */}
      <AnimeBadgeEP008
        chapterNumber="02"
        chapterTitle="KITA TUMBUH"
        opacity={interpolate(frame, [10, 30, 390, 415], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* On-screen Typography Part A */}
      {frame >= 25 && frame < 205 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [25, 45, 185, 205], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Dulu, rasanya kita{" "}
          <span style={{ color: THEME_008.colors.amberBright, fontWeight: 700 }}>
            punya banyak waktu
          </span>
          .
        </AnimeSubtitleEP008>
      )}

      {/* On-screen Typography Part B */}
      {frame >= 215 && frame < 395 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [215, 235, 375, 395], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Kita punya{" "}
          <span style={{ color: THEME_008.colors.amberBright, fontWeight: 700 }}>
            begitu banyak mimpi
          </span>
          .
        </AnimeSubtitleEP008>
      )}
    </AbsoluteFill>
  );
});

Scene02KitaTumbuh.displayName = "Scene02KitaTumbuh";
