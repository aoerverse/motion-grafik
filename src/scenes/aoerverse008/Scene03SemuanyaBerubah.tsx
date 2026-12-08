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

export const Scene03SemuanyaBerubah: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 480], [1.08, 1.01], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panX = Math.cos(frame * 0.01) * 5;
  const panY = Math.sin(frame * 0.008) * 3;

  const sceneOpacity = interpolate(frame, [0, 20, 460, 480], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_008.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: an empty quiet street corner at dusk */}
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
          src={staticFile("assets/aoerverse008/images/scene03_empty_corner.jpg")}
          alt="An empty quiet dusk street corner where people once gathered"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating subtle twilight dust motes */}
      <AnimeDustMotesEP008 frame={frame} count={18} opacity={0.45} />

      {/* 35mm atmosphere with moodier twilight grading */}
      <AnimeAtmosphereEP008 vignetteOpacity={0.88} bloomOpacity={0.22} />

      {/* Chapter Badge */}
      <AnimeBadgeEP008
        chapterNumber="03"
        chapterTitle="SEMUANYA BERUBAH"
        opacity={interpolate(frame, [10, 30, 450, 475], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* On-screen Typography Part A */}
      {frame >= 25 && frame < 165 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [25, 45, 145, 165], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Tapi perlahan,{" "}
          <span style={{ color: THEME_008.colors.amberBright, fontWeight: 700 }}>
            semuanya mulai berubah
          </span>
          .
        </AnimeSubtitleEP008>
      )}

      {/* On-screen Typography Part B */}
      {frame >= 175 && frame < 315 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [175, 195, 295, 315], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Orang-orang{" "}
          <span style={{ color: THEME_008.colors.creamWhite, fontWeight: 700 }}>
            datang dan pergi
          </span>
          .
        </AnimeSubtitleEP008>
      )}

      {/* On-screen Typography Part C */}
      {frame >= 325 && frame < 455 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [325, 345, 435, 455], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Dan tanpa sadar, kita{" "}
          <span style={{ color: THEME_008.colors.amberSunset, fontWeight: 700 }}>
            semakin jauh dari masa itu
          </span>
          .
        </AnimeSubtitleEP008>
      )}
    </AbsoluteFill>
  );
});

Scene03SemuanyaBerubah.displayName = "Scene03SemuanyaBerubah";
