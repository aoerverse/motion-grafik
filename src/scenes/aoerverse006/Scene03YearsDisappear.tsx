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

export const Scene03YearsDisappear: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  // Slow tracking dolly move
  const scale = interpolate(frame, [0, 610], [1.08, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panX = interpolate(frame, [0, 610], [-10, 10]);
  const panY = Math.sin(frame * 0.015) * 4;

  const sceneOpacity = interpolate(frame, [0, 20, 590, 610], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_006.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: moody commuter twilight */}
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
          src={staticFile("assets/aoerverse006/images/scene03_commute_routine.jpg")}
          alt="Commuter routine and passing days"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Subtle dust motes */}
      <DustMotes frame={frame} count={14} opacity={0.45} />

      {/* Cinematic 35mm atmosphere */}
      <TimeAtmosphere vignetteOpacity={0.88} glowOpacity={0.22} />

      {/* Chapter Badge */}
      <TimeBadge
        chapterNumber="03"
        chapterTitle="THE CYCLE OF ROUTINE"
        opacity={interpolate(frame, [10, 30, 580, 605], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* Editorial Subtitles */}
      {frame >= 10 && frame < 180 && (
        <TimeSubtitle
          opacity={interpolate(frame, [10, 25, 165, 180], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Semakin dewasa, kehidupan mulai{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            dipenuhi rutinitas
          </span>
          .
        </TimeSubtitle>
      )}

      {frame >= 180 && frame < 390 && (
        <TimeSubtitle
          opacity={interpolate(frame, [180, 195, 375, 390], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Bangun pagi. Bekerja. Pulang. Tidur. Lalu mengulanginya lagi.
        </TimeSubtitle>
      )}

      {frame >= 390 && frame < 600 && (
        <TimeSubtitle
          opacity={interpolate(frame, [390, 405, 585, 600], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Hari-hari mulai terasa serupa. Dan ketika kita melihat ke belakang, terkadang berbulan-bulan{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            terasa seperti hanya beberapa hari
          </span>
          .
        </TimeSubtitle>
      )}
    </AbsoluteFill>
  );
});

Scene03YearsDisappear.displayName = "Scene03YearsDisappear";
