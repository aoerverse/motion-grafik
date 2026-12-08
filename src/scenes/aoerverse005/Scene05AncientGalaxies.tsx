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

export const Scene05AncientGalaxies: React.FC = React.memo(() => {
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

  // Slow majestic push-in toward the core of Andromeda Galaxy
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.12], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const panX = interpolate(frame, [0, durationInFrames], [10, -15], {
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [0, durationInFrames], [5, -12], {
    extrapolateRight: "clamp",
  });

  // Galactic core glow pulsation
  const coreGlow = interpolate(
    Math.sin(frame * 0.03),
    [-1, 1],
    [0.4, 0.7]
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
      {/* 1. PHOTOGRAPHIC PLATE: Andromeda Galaxy M31 (Spitzer / Hubble) */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate3d(${panX}px, ${panY}px, 0)`,
          transformOrigin: "center center",
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse005/images/scene05_andromeda.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />

        {/* Ambient glow around the galactic core (clean radial gradient) */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 700,
            height: 700,
            transform: "translate3d(-50%, -50%, 0)",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255, 230, 180, 0.4) 0%, rgba(124, 169, 200, 0.15) 50%, transparent 75%)",
            opacity: coreGlow,
          }}
        />
      </AbsoluteFill>

      {/* 2. COSMIC DUST */}
      <StarDust frame={frame} count={18} opacity={0.6} />

      {/* 3. ASTRONOMICAL ATMOSPHERE */}
      <AstroAtmosphere
        vignetteOpacity={0.9}
        glowColor={THEME_005.colors.cyanGlow}
        glowOpacity={0.35}
      />

      {/* 4. CHAPTER BADGE */}
      <AstroBadge
        chapter="05 / JELAJAH JUTAAN TAHUN"
        opacity={interpolate(frame, [15, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* 5. EDITORIAL METRIC CARD */}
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
          TETANGGA SPIRAL TERBESAR KITA
        </div>
        <div
          style={{
            fontSize: 42,
            fontFamily: THEME_005.typography.serifFont,
            color: THEME_005.colors.starWhite,
            textShadow: "0 2px 8px rgba(0,0,0,0.9)",
          }}
        >
          Galaksi Andromeda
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
          2.5 JUTA TAHUN CAHAYA (MASA AWAL SPESIES HOMO)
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
          Saat cahaya ini mulai berangkat dari Andromeda, manusia modern belum ada di muka Bumi.
        </div>
      </div>

      {/* 6. EDITORIAL SUBTITLES */}
      {frame < 290 ? (
        <AstroSubtitle
          mainText="Dan ketika kita melihat lebih jauh lagi..."
          accentWord="kita sedang melihat masa lalu yang jauh lebih tua."
          subText="SETIAP TINGKAT JARAK ADALAH PERJALANAN MUNDUR DALAM SEJARAH KOSMIK"
          opacity={interpolate(frame, [25, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <AstroSubtitle
          mainText="Galaksi Andromeda terlihat seperti 2,5 juta tahun lalu..."
          accentWord="Cahaya ini telah mengarungi jutaan tahun menuju mata kita."
          subText="MENGHUBUNGKAN KITA DENGAN ZAMAN PURBA ALAM SEMESTA"
          opacity={interpolate(frame, [295, 315], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
});

Scene05AncientGalaxies.displayName = "Scene05AncientGalaxies";
