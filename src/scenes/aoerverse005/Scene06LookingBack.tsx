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

export const Scene06LookingBack: React.FC = React.memo(() => {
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

  // Slow zoom-out revealing the incomprehensible depth of the JWST deep field
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.12, 1.0], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const driftY = interpolate(frame, [0, durationInFrames], [15, -15], {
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
      {/* 1. PHOTOGRAPHIC PLATE: James Webb Space Telescope First Deep Field (NASA/ESA/STScI) */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate3d(0, ${driftY}px, 0)`,
          transformOrigin: "center center",
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse005/images/scene06_jwst_deepfield.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />

        {/* Subtle infrared diffraction glow (smooth radial gradient) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 50%, rgba(229, 176, 110, 0.15) 0%, transparent 65%)",
          }}
        />
      </AbsoluteFill>

      {/* 2. COSMIC PARTICLES */}
      <StarDust frame={frame} count={20} opacity={0.65} />

      {/* 3. ASTRONOMICAL ATMOSPHERE */}
      <AstroAtmosphere
        vignetteOpacity={0.92}
        glowColor={THEME_005.colors.amberGlow}
        glowOpacity={0.35}
      />

      {/* 4. CHAPTER BADGE */}
      <AstroBadge
        chapter="06 / TELESKOP JAMES WEBB"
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
          OBSERVATORIUM DEEP FIELD (JWST)
        </div>
        <div
          style={{
            fontSize: 42,
            fontFamily: THEME_005.typography.serifFont,
            color: THEME_005.colors.starWhite,
            textShadow: "0 2px 8px rgba(0,0,0,0.9)",
          }}
        >
          &gt; 13 Miliar Tahun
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
          MENANGKAP CAHAYA DARI ERA AWAL ALAM SEMESTA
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
          Ribuan bintik cahaya di latar ini adalah galaksi purba yang mungkin banyak di antaranya sudah punah hari ini.
        </div>
      </div>

      {/* 6. EDITORIAL SUBTITLES */}
      {frame < 290 ? (
        <AstroSubtitle
          mainText="Bahkan teleskop luar angkasa seperti James Webb..."
          accentWord="mampu mengamati galaksi berumur miliaran tahun."
          subText="MENELUSURI STRUKTUR KOSMIK HINGGA MENDEKATI DETIK AWAL BIG BANG"
          opacity={interpolate(frame, [25, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <AstroSubtitle
          mainText="Kita tidak sedang melihat alam semesta saat ini..."
          accentWord="kita sedang menerima pesan dari masa lalu."
          subText="PESAN KOSMIK DARI ZAMAN KUNO YANG BARU TIBA HARI INI"
          opacity={interpolate(frame, [295, 315], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
});

Scene06LookingBack.displayName = "Scene06LookingBack";
