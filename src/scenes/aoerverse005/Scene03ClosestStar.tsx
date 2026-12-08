import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  THEME_005,
  AstroAtmosphere,
  StarDust,
  AstroBadge,
  AstroSubtitle,
} from "./theme";

export const Scene03ClosestStar: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Transitions
  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 24, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Cinematic slow push-in through Earth's atmospheric sunrise horizon
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.09], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [0, durationInFrames], [10, -18], {
    extrapolateRight: "clamp",
  });

  // Warm atmospheric sunlight flare swell
  const sunFlare = interpolate(
    Math.sin(frame * 0.035),
    [-1, 1],
    [0.35, 0.6]
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME_005.colors.spaceDark,
        fontFamily: THEME_005.typography.fontFamily,
        color: THEME_005.colors.starWhite,
        overflow: "hidden",
        opacity: fadeIn * fadeOut,
      }}
    >
      {/* 1. PHOTOGRAPHIC PLATE: Sun Rising Over Earth Horizon (NASA ISS) */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate3d(0, ${panY}px, 0)`,
          transformOrigin: "center center",
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse005/images/scene03_morning_sun.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />

        {/* Volumetric solar burst over the atmospheric limb (clean radial gradient) */}
        <div
          style={{
            position: "absolute",
            top: "35%",
            left: "50%",
            transform: "translate3d(-50%, -50%, 0)",
            width: 850,
            height: 850,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255, 235, 195, 0.55) 0%, rgba(229, 176, 110, 0.22) 45%, transparent 70%)",
            opacity: sunFlare,
          }}
        />
      </AbsoluteFill>

      {/* 2. SOLAR DUST MOTES FLOATING IN MORNING SUNLIGHT */}
      <StarDust frame={frame} count={16} opacity={0.65} />

      {/* 3. ASTRONOMICAL ATMOSPHERE */}
      <AstroAtmosphere
        vignetteOpacity={0.88}
        glowColor={THEME_005.colors.amberGlow}
        glowOpacity={0.4}
      />

      {/* 4. CHAPTER BADGE */}
      <AstroBadge
        chapter="03 / MATAHARI & BUMI"
        opacity={interpolate(frame, [15, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* 5. EDITORIAL METRIC CARD (Frames 20 - 180) */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 70,
          right: 70,
          zIndex: 960,
          opacity: interpolate(frame, [20, 45, 200, 220], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            fontSize: 12,
            letterSpacing: 4,
            fontWeight: 700,
            color: THEME_005.colors.amberStar,
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          BINTANG TERDEKAT KITA
        </div>
        <div
          style={{
            fontSize: 42,
            fontFamily: THEME_005.typography.serifFont,
            color: THEME_005.colors.starWhite,
            textShadow: "0 2px 8px rgba(0,0,0,0.9)",
          }}
        >
          8 Menit 20 Detik
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 14,
            color: THEME_005.colors.starMuted,
            letterSpacing: 2,
            maxWidth: 700,
          }}
        >
          Cahaya hangat yang menyentuh kulit kita saat ini adalah rekaman masa lalu dari delapan menit yang lalu.
        </div>
      </div>

      {/* 6. EDITORIAL SUBTITLES */}
      {frame < 220 ? (
        <AstroSubtitle
          mainText="Contohnya Matahari..."
          accentWord="Cahaya yang sekarang menyentuh wajah kita,"
          subText="TELAH MENINGGALKAN MATAHARI SEKITAR 8 MENIT 20 DETIK LALU"
          opacity={interpolate(frame, [25, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <AstroSubtitle
          mainText="Artinya, bahkan saat kita memandang Matahari..."
          accentWord="kita sedang melihat keadaannya dari masa lalu."
          subText="KITA TIDAK PERNAH MELIHAT ALAM SEMESTA SECARA INSTAN"
          opacity={interpolate(frame, [225, 245], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
});

Scene03ClosestStar.displayName = "Scene03ClosestStar";
