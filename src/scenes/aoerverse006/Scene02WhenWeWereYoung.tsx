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

export const Scene02WhenWeWereYoung: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  // Slow, nostalgic Ken Burns zoom
  const scale = interpolate(frame, [0, 910], [1.02, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle natural camera breathing
  const panX = Math.sin(frame * 0.012) * 5;
  const panY = Math.cos(frame * 0.01) * 3;

  // Fade transitions
  const sceneOpacity = interpolate(frame, [0, 20, 890, 910], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_006.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate */}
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
          src={staticFile("assets/aoerverse006/images/scene02_childhood_wonder.jpg")}
          alt="Childhood wonder and long days"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating golden dust in warm sunlight */}
      <DustMotes frame={frame} count={18} opacity={0.6} />

      {/* 35mm atmosphere, lens glow, and letterbox scrims */}
      <TimeAtmosphere vignetteOpacity={0.86} glowOpacity={0.3} />

      {/* Chapter Badge */}
      <TimeBadge
        chapterNumber="02"
        chapterTitle="WHEN WE WERE YOUNG"
        opacity={interpolate(frame, [10, 30, 880, 905], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* Editorial Subtitles synchronized with Charon narration */}
      {frame >= 10 && frame < 220 && (
        <TimeSubtitle
          opacity={interpolate(frame, [10, 25, 205, 220], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Pernahkah kamu merasa...{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            waktu berjalan semakin cepat
          </span>
          ?
        </TimeSubtitle>
      )}

      {frame >= 220 && frame < 440 && (
        <TimeSubtitle
          opacity={interpolate(frame, [220, 235, 425, 440], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Saat kita masih kecil,{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            satu tahun terasa begitu panjang
          </span>
          . Menunggu hari ulang tahun terasa seperti selamanya.
        </TimeSubtitle>
      )}

      {frame >= 440 && frame < 670 && (
        <TimeSubtitle
          opacity={interpolate(frame, [440, 455, 655, 670], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Liburan terasa begitu lama. Dan setiap hari seolah menyimpan{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            sesuatu yang baru
          </span>
          .
        </TimeSubtitle>
      )}

      {frame >= 670 && frame < 900 && (
        <TimeSubtitle
          opacity={interpolate(frame, [670, 685, 885, 900], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Namun sekarang, rasanya baru kemarin kita memulai tahun... dan tiba-tiba,{" "}
          <span style={{ color: THEME_006.colors.amberBright, fontWeight: 700 }}>
            tahun itu sudah hampir berakhir
          </span>
          .
        </TimeSubtitle>
      )}
    </AbsoluteFill>
  );
});

Scene02WhenWeWereYoung.displayName = "Scene02WhenWeWereYoung";
