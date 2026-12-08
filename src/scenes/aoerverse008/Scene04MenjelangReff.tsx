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

export const Scene04MenjelangReff: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  // Slow, intimate push-in camera moving toward the character looking at the photo
  const scale = interpolate(frame, [0, 420], [1.02, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panY = interpolate(frame, [0, 420], [0, -12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sceneOpacity = interpolate(frame, [0, 20, 400, 420], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_008.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: looking at old childhood photograph */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(0, ${panY}px, 0) scale(${scale})`,
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse008/images/scene04_looking_photo.jpg")}
          alt="Character in room holding and looking closely at an old childhood photo"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating subtle dust particles in indoor beam of light */}
      <AnimeDustMotesEP008 frame={frame} count={16} opacity={0.4} />

      {/* 35mm atmosphere with intimate focal vignette */}
      <AnimeAtmosphereEP008 vignetteOpacity={0.86} bloomOpacity={0.28} />

      {/* Chapter Badge */}
      <AnimeBadgeEP008
        chapterNumber="04"
        chapterTitle="MENJELANG REFF"
        opacity={interpolate(frame, [10, 30, 390, 415], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* On-screen Typography Part A */}
      {frame >= 25 && frame < 195 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [25, 45, 175, 195], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <span style={{ letterSpacing: 2, fontStyle: "italic", color: THEME_008.colors.ivoryMuted }}>
            Sampai suatu hari...
          </span>
        </AnimeSubtitleEP008>
      )}

      {/* On-screen Typography Part B */}
      {frame >= 205 && frame < 395 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [205, 225, 375, 395], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Kita bahkan hampir{" "}
          <span style={{ color: THEME_008.colors.amberBright, fontWeight: 700 }}>
            tidak mengenali diri kita yang dulu
          </span>
          .
        </AnimeSubtitleEP008>
      )}
    </AbsoluteFill>
  );
});

Scene04MenjelangReff.displayName = "Scene04MenjelangReff";
