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

export const Scene01MasaKecil: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 360], [1.02, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panX = Math.sin(frame * 0.015) * 5;
  const panY = Math.cos(frame * 0.01) * 3;

  const sceneOpacity = interpolate(frame, [0, 20, 340, 360], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_008.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: child running across golden sunset field */}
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
          src={staticFile("assets/aoerverse008/images/scene01_child_field.jpg")}
          alt="A child running through a field at golden sunset"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating golden dust motes */}
      <AnimeDustMotesEP008 frame={frame} count={22} opacity={0.65} />

      {/* 35mm atmosphere and golden hour bloom */}
      <AnimeAtmosphereEP008 vignetteOpacity={0.85} bloomOpacity={0.32} />

      {/* Chapter Badge */}
      <AnimeBadgeEP008
        chapterNumber="01"
        chapterTitle="MASA KECIL"
        opacity={interpolate(frame, [10, 30, 330, 355], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* On-screen Typography (Universal Safe Zone) */}
      {frame >= 25 && frame < 335 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [25, 45, 315, 335], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Masih ingat saat semuanya{" "}
          <span style={{ color: THEME_008.colors.amberBright, fontWeight: 700 }}>
            terasa begitu sederhana
          </span>
          ?
        </AnimeSubtitleEP008>
      )}
    </AbsoluteFill>
  );
});

Scene01MasaKecil.displayName = "Scene01MasaKecil";
