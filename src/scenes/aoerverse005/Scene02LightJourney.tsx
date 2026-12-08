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

export const Scene02LightJourney: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Transitions
  const fadeIn = interpolate(frame, [0, 24], [0, 1], {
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

  // Slow orbital tracking shot across space toward Earth
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.1], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const driftX = interpolate(frame, [0, durationInFrames], [-8, 12], {
    extrapolateRight: "clamp",
  });
  const driftY = Math.sin(frame * 0.02) * 5;

  // Natural warm solar ray pulse traveling toward Earth
  const lightProgress = interpolate(frame, [60, 260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
      {/* 1. PHOTOGRAPHIC PLATE: Sun Illuminating Earth from Orbit (NASA) */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate3d(${driftX}px, ${driftY}px, 0)`,
          transformOrigin: "center center",
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse005/images/scene02_earth_sun.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />

        {/* Natural Solar Corona Beam extending across the space horizon (smooth radial gradient) */}
        <div
          style={{
            position: "absolute",
            top: "30%",
            left: "10%",
            width: 700,
            height: 700,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255, 230, 180, 0.45) 0%, rgba(229, 176, 110, 0.15) 45%, transparent 70%)",
            opacity: 0.5 + Math.sin(frame * 0.04) * 0.1,
          }}
        />

        {/* Natural light transit line across the orbital plane */}
        <svg
          viewBox="0 0 1080 1920"
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.55,
          }}
        >
          <line
            x1="220"
            y1="400"
            x2={220 + lightProgress * 520}
            y2={400 + lightProgress * 700}
            stroke={THEME_005.colors.amberStar}
            strokeWidth="2"
            strokeDasharray="8 6"
          />
          <circle
            cx={220 + lightProgress * 520}
            cy={400 + lightProgress * 700}
            r="4"
            fill={THEME_005.colors.starWhite}
          />
        </svg>
      </AbsoluteFill>

      {/* 2. CELESTIAL STARDUST */}
      <StarDust frame={frame} count={18} opacity={0.6} />

      {/* 3. ASTRONOMICAL ATMOSPHERE */}
      <AstroAtmosphere
        vignetteOpacity={0.9}
        glowColor={THEME_005.colors.amberGlow}
        glowOpacity={0.35}
      />

      {/* 4. CHAPTER BADGE */}
      <AstroBadge
        chapter="02 / KECEPATAN CAHAYA"
        opacity={interpolate(frame, [15, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* 5. SMALL ELEGANT EDITORIAL METRIC (Frames 180 - 380) */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 70,
          right: 70,
          zIndex: 960,
          opacity: interpolate(frame, [180, 210, 360, 390], [0, 1, 1, 0], {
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
          KECEPATAN KONSTAN (c &approx; 299.792 km/detik)
        </div>
        <div
          style={{
            fontSize: 32,
            fontFamily: THEME_005.typography.serifFont,
            color: THEME_005.colors.starWhite,
            textShadow: "0 2px 8px rgba(0,0,0,0.9)",
          }}
        >
          LIGHT TRAVEL TIME : 8 MINUTES 20 SECONDS
        </div>
        <div
          style={{
            marginTop: 6,
            fontSize: 13,
            color: THEME_005.colors.starMuted,
            letterSpacing: 2,
          }}
        >
          JARAK MATAHARI KE BUMI : ~149.600.000 KM
        </div>
      </div>

      {/* 6. EDITORIAL SUBTITLES */}
      {frame < 220 ? (
        <AstroSubtitle
          mainText="Alasannya sederhana, tetapi luar biasa..."
          subText="CAHAYA MEMILIKI KECEPATAN TERBATAS DI ALAM SEMESTA"
          accentWord="Cahaya tidak muncul begitu saja di depan mata kita."
          opacity={interpolate(frame, [25, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <AstroSubtitle
          mainText="Ia membutuhkan waktu tempuh..."
          accentWord="dari tempat asalnya hingga akhirnya mencapai Bumi."
          subText="SETIAP FOTON ADALAH PENJELAJAH RUANG DAN WAKTU"
          opacity={interpolate(frame, [225, 245], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
});

Scene02LightJourney.displayName = "Scene02LightJourney";
