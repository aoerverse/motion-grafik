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

export const Scene04WhyDoWeStillRemember: React.FC = React.memo(() => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 930], [1.02, 1.13], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panY = interpolate(frame, [0, 930], [0, -12]);
  const panX = Math.sin(frame * 0.01) * 3;

  const sceneOpacity = interpolate(frame, [0, 20, 910, 930], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME_007.colors.bgDark, opacity: sceneOpacity }}>
      {/* Background photographic plate: rain against window & vintage photograph */}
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
          src={staticFile("assets/aoerverse007/images/scene04_rain_glass_photo.jpg")}
          alt="Rain falling against window, sensory memory"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Floating dust motes */}
      <MemoryDustMotes frame={frame} count={18} opacity={0.6} />

      {/* 35mm atmosphere */}
      <MemoryAtmosphere vignetteOpacity={0.88} glowOpacity={0.32} />

      {/* Chapter Badge */}
      <MemoryBadge
        chapterNumber="04"
        chapterTitle="SENSORY MEMORY"
        opacity={interpolate(frame, [10, 30, 900, 925], [0, 1, 1, 0], {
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
          Namun, kenapa kenangan itu terkadang masih muncul?{" "}
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700 }}>
            Sebuah lagu bisa membawa kita kembali
          </span>{" "}
          ke suatu masa.
        </MemorySubtitle>
      )}

      {frame >= 220 && frame < 450 && (
        <MemorySubtitle
          opacity={interpolate(frame, [220, 235, 435, 450], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Sebuah aroma bisa mengingatkan kita pada seseorang. Bahkan tempat yang sudah lama tidak kita kunjungi, mampu menghadirkan kembali perasaan itu.
        </MemorySubtitle>
      )}

      {frame >= 450 && frame < 680 && (
        <MemorySubtitle
          opacity={interpolate(frame, [450, 465, 665, 680], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Karena ingatan manusia{" "}
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700 }}>
            tidak hanya menyimpan kejadian
          </span>
          .
        </MemorySubtitle>
      )}

      {frame >= 680 && frame < 910 && (
        <MemorySubtitle
          opacity={interpolate(frame, [680, 695, 890, 910], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          Ia juga terhubung dengan{" "}
          <span style={{ color: THEME_007.colors.amberBright, fontWeight: 700 }}>
            emosi, pengalaman, dan berbagai hal kecil
          </span>{" "}
          yang pernah kita alami bersama.
        </MemorySubtitle>
      )}
    </AbsoluteFill>
  );
});

Scene04WhyDoWeStillRemember.displayName = "Scene04WhyDoWeStillRemember";
