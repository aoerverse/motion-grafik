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

export const Scene05ReffClimax: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  // Dynamic tracking camera with emotional momentum
  const scale = interpolate(frame, [0, 390, 780], [1.02, 1.13, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panX = interpolate(frame, [0, 780], [-15, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panY = Math.sin(frame * 0.02) * 5;

  const sceneOpacity = interpolate(frame, [0, 20, 760, 780], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Emotional pulse glow at chorus peak
  const chorusGlow = 0.28 + 0.12 * Math.sin(frame * 0.05);

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_008.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: running through the vibrant twilight city */}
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
          src={staticFile("assets/aoerverse008/images/scene05_running_city.jpg")}
          alt="Character running through glowing anime twilight city streets"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating golden/sunset dust motes with increased density and speed for chorus */}
      <AnimeDustMotesEP008 frame={frame} count={32} opacity={0.7} />

      {/* Dynamic volumetric lighting pulse */}
      <AnimeAtmosphereEP008 vignetteOpacity={0.82} bloomOpacity={chorusGlow} />

      {/* Chapter Badge */}
      <AnimeBadgeEP008
        chapterNumber="05"
        chapterTitle="REFF — PERUBAHAN"
        opacity={interpolate(frame, [10, 30, 750, 775], [0, 1, 1, 0], {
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
          <span style={{ fontStyle: "italic", color: THEME_008.colors.ivoryMuted }}>
            Entah sejak kapan...
          </span>
        </AnimeSubtitleEP008>
      )}

      {/* On-screen Typography Part B */}
      {frame >= 175 && frame < 305 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [175, 195, 285, 305], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Kita bukan lagi{" "}
          <span style={{ color: THEME_008.colors.amberBright, fontWeight: 700 }}>
            anak-anak yang dulu
          </span>
          .
        </AnimeSubtitleEP008>
      )}

      {/* On-screen Typography Part C */}
      {frame >= 315 && frame < 445 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [315, 335, 425, 445], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <span style={{ fontSize: 40, fontWeight: 800, color: THEME_008.colors.amberSunset }}>
            Kita berubah.
          </span>
        </AnimeSubtitleEP008>
      )}

      {/* On-screen Typography Part D */}
      {frame >= 455 && frame < 610 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [455, 475, 590, 610], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Kita kehilangan banyak hal.
          <br />
          <span style={{ color: THEME_008.colors.amberBright, fontWeight: 700 }}>
            Kita menemukan hal-hal baru.
          </span>
        </AnimeSubtitleEP008>
      )}

      {/* On-screen Typography Part E */}
      {frame >= 620 && frame < 760 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [620, 640, 740, 760], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Dan{" "}
          <span style={{ color: THEME_008.colors.creamWhite, fontWeight: 700 }}>
            hidup terus berjalan
          </span>
          .
        </AnimeSubtitleEP008>
      )}
    </AbsoluteFill>
  );
});

Scene05ReffClimax.displayName = "Scene05ReffClimax";
