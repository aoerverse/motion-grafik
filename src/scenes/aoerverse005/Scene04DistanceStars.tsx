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

export const Scene04DistanceStars: React.FC = React.memo(() => {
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

  // Slow interstellar camera glide past Proxima Centauri
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.02, 1.12], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const cameraDriftX = Math.sin(frame * 0.018) * 8;
  const cameraDriftY = Math.cos(frame * 0.02) * 5;

  // Starlight pulse from Proxima Centauri
  const starlightTwinkle = interpolate(
    Math.sin(frame * 0.06),
    [-1, 1],
    [0.4, 0.75]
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
      {/* 1. PHOTOGRAPHIC PLATE: Proxima Centauri (ESA / Hubble) */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate3d(${cameraDriftX}px, ${cameraDriftY}px, 0)`,
          transformOrigin: "center center",
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse005/images/scene04_proxima.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />

        {/* Subtle starlight halo (smooth radial gradient) */}
        <div
          style={{
            position: "absolute",
            top: "48%",
            left: "52%",
            width: 280,
            height: 280,
            transform: "translate3d(-50%, -50%, 0)",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255, 240, 210, 0.5) 0%, rgba(229, 176, 110, 0.18) 45%, transparent 70%)",
            opacity: starlightTwinkle,
          }}
        />

        {/* Anamorphic starlight diffraction line */}
        <div
          style={{
            position: "absolute",
            top: "48%",
            left: "15%",
            right: "15%",
            height: 1.5,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(229, 176, 110, 0.3) 35%, rgba(255, 255, 255, 0.8) 50%, rgba(229, 176, 110, 0.3) 65%, transparent 100%)",
            transform: "translate3d(0, -50%, 0)",
            opacity: 0.5,
          }}
        />
      </AbsoluteFill>

      {/* 2. INTERSTELLAR STARDUST */}
      <StarDust frame={frame} count={20} opacity={0.7} />

      {/* 3. ASTRONOMICAL ATMOSPHERE */}
      <AstroAtmosphere
        vignetteOpacity={0.92}
        glowColor={THEME_005.colors.amberGlow}
        glowOpacity={0.35}
      />

      {/* 4. CHAPTER BADGE */}
      <AstroBadge
        chapter="04 / RUANG ANTARBINTANG"
        opacity={interpolate(frame, [15, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* 5. EDITORIAL TARGET CALLOUT (Small, restrained, elegant) */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 70,
          right: 70,
          zIndex: 960,
          opacity: interpolate(frame, [25, 55], [0, 1], {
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
          TARGET OBSERVASI ANTARBINTANG
        </div>
        <div
          style={{
            fontSize: 42,
            fontFamily: THEME_005.typography.serifFont,
            color: THEME_005.colors.starWhite,
            textShadow: "0 2px 8px rgba(0,0,0,0.9)",
          }}
        >
          Proxima Centauri
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 14,
            color: THEME_005.colors.amberStar,
            letterSpacing: 3,
            fontWeight: 600,
          }}
        >
          4.24 LIGHT-YEARS AWAY (~40 TRILIUN KILOMETER)
        </div>
        <div
          style={{
            marginTop: 6,
            fontSize: 13,
            color: THEME_005.colors.starMuted,
            letterSpacing: 1.5,
            lineHeight: 1.5,
            maxWidth: 720,
          }}
        >
          Cahaya yang kita tangkap malam ini telah mengarungi kehampaan kosmik sejak empat tahun yang lalu.
        </div>
      </div>

      {/* 6. EDITORIAL SUBTITLES */}
      {frame < 260 ? (
        <AstroSubtitle
          mainText="Namun perjalanan itu menjadi jauh lebih menakjubkan..."
          accentWord="saat kita melihat bintang di luar tata surya."
          subText="JARAK KOSMIK MEMPERPANJANG WAKTU TEMPUH CAHAYA HINGGA TAHUNAN"
          opacity={interpolate(frame, [25, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <AstroSubtitle
          mainText="Cahaya dari Proxima Centauri membutuhkan 4 tahun lebih..."
          accentWord="kita melihat cahaya yang berangkat 4 tahun lalu."
          subText="SETIAP TATAPAN ADALAH JENDELA KE TAHUN-TAHUN SILAM"
          opacity={interpolate(frame, [265, 285], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
});

Scene04DistanceStars.displayName = "Scene04DistanceStars";
