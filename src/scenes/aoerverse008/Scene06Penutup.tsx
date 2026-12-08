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

export const Scene06Penutup: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  // Gentle, contemplative slow pull-out camera
  const scale = interpolate(frame, [0, 660], [1.08, 1.01], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panX = Math.sin(frame * 0.008) * 5;
  const panY = Math.cos(frame * 0.006) * 3;

  const sceneOpacity = interpolate(frame, [0, 20, 635, 660], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_008.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: adult character in the open golden field */}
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
          src={staticFile("assets/aoerverse008/images/scene06_adult_field.jpg")}
          alt="Adult character standing peacefully in the golden sunset field where they played as a child"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating golden dust motes responding to gentle wind */}
      <AnimeDustMotesEP008 frame={frame} count={26} opacity={0.65} />

      {/* 35mm atmosphere with warm golden hour bloom */}
      <AnimeAtmosphereEP008 vignetteOpacity={0.84} bloomOpacity={0.35} />

      {/* Chapter Badge */}
      <AnimeBadgeEP008
        chapterNumber="06"
        chapterTitle="PENUTUP"
        opacity={interpolate(frame, [10, 30, 630, 655], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* On-screen Typography Part A */}
      {frame >= 30 && frame < 225 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [30, 50, 205, 225], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Mungkin, menjadi dewasa adalah tentang{" "}
          <span style={{ color: THEME_008.colors.amberBright, fontWeight: 700 }}>
            memahami...
          </span>
        </AnimeSubtitleEP008>
      )}

      {/* On-screen Typography Part B */}
      {frame >= 235 && frame < 440 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [235, 255, 420, 440], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Bahwa kita boleh{" "}
          <span style={{ color: THEME_008.colors.creamWhite, fontWeight: 700 }}>
            merindukan diri kita yang dulu
          </span>
          .
        </AnimeSubtitleEP008>
      )}

      {/* On-screen Typography Part C */}
      {frame >= 450 && frame < 635 && (
        <AnimeSubtitleEP008
          opacity={interpolate(frame, [450, 470, 615, 635], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Tanpa harus berhenti menjadi{" "}
          <span style={{ color: THEME_008.colors.amberSunset, fontWeight: 700 }}>
            diri kita yang sekarang
          </span>
          .
        </AnimeSubtitleEP008>
      )}
    </AbsoluteFill>
  );
});

Scene06Penutup.displayName = "Scene06Penutup";
