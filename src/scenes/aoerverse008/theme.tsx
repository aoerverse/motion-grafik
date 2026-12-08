import React from "react";
import { AbsoluteFill } from "remotion";

export const THEME_008 = {
  colors: {
    bgDark: "#0A0D14",
    bgWarmNavy: "#121722",
    amberSunset: "#F59E0B",
    amberBright: "#FBBF24",
    amberGlow: "rgba(245, 158, 11, 0.25)",
    skyGold: "rgba(251, 191, 36, 0.18)",
    creamWhite: "#FDFBF7",
    ivoryMuted: "#ABA59B",
    borderSubtle: "rgba(253, 251, 247, 0.12)",
    borderAmber: "rgba(245, 158, 11, 0.4)",
  },
  typography: {
    sansFont:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    serifFont:
      '"Iowan Old Style", "Apple Garamond", "Baskerville", "Times New Roman", "Droid Serif", Times, serif',
  },
};

/**
 * 35mm Anime Film Atmosphere: Volumetric golden sunbeam bloom, film vignette, and safe scrims.
 */
export const AnimeAtmosphereEP008: React.FC<{
  vignetteOpacity?: number;
  bloomOpacity?: number;
}> = React.memo(({
  vignetteOpacity = 0.84,
  bloomOpacity = 0.3,
}) => {
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 900,
      }}
    >
      {/* Volumetric sunset bloom */}
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: "50%",
          width: 1100,
          height: 1100,
          transform: "translate3d(-50%, -50%, 0)",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${THEME_008.colors.amberGlow} 0%, transparent 68%)`,
          opacity: bloomOpacity,
        }}
      />

      {/* 35mm Film Gate Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, transparent 40%, rgba(8, 10, 15, 0.84) 100%)",
          opacity: vignetteOpacity,
        }}
      />

      {/* Top chapter scrim */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 240,
          background:
            "linear-gradient(to bottom, rgba(8, 10, 15, 0.92) 0%, rgba(8, 10, 15, 0.4) 60%, transparent 100%)",
        }}
      />

      {/* Bottom subtitle scrim */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 420,
          background:
            "linear-gradient(to top, rgba(8, 10, 15, 0.96) 0%, rgba(8, 10, 15, 0.6) 60%, transparent 100%)",
        }}
      />
    </AbsoluteFill>
  );
});

AnimeAtmosphereEP008.displayName = "AnimeAtmosphereEP008";

/**
 * Single SVG Floating Sun Dust Motes
 */
export const AnimeDustMotesEP008: React.FC<{
  frame: number;
  count?: number;
  opacity?: number;
}> = React.memo(({ frame, count = 20, opacity = 0.55 }) => {
  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const baseX = ((i * 187.3) % 940) + 70;
      const baseY = ((i * 291.7) % 1500) + 200;
      const size = (i % 3) * 0.8 + 1.8;
      const speedY = -0.14 - (i % 3) * 0.06;
      const speedX = Math.sin(i * 1.5) * 0.08;
      const color = i % 2 === 0 ? THEME_008.colors.amberBright : THEME_008.colors.creamWhite;
      return { baseX, baseY, size, speedY, speedX, color, seed: i };
    });
  }, [count]);

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 850,
        opacity,
      }}
    >
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {particles.map((p, idx) => {
          const currentY = ((p.baseY + frame * p.speedY) % 1800) + 60;
          const currentX = p.baseX + Math.sin(frame * 0.02 + p.seed) * 14;
          const twinkle =
            0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.04 + p.seed * 2.1));
          return (
            <circle
              key={idx}
              cx={currentX}
              cy={currentY}
              r={p.size}
              fill={p.color}
              opacity={twinkle}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
});

AnimeDustMotesEP008.displayName = "AnimeDustMotesEP008";

/**
 * Editorial Chapter Badge at the top.
 */
export const AnimeBadgeEP008: React.FC<{
  chapterNumber: string;
  chapterTitle: string;
  category?: string;
  opacity?: number;
}> = React.memo(({
  chapterNumber,
  chapterTitle,
  category = "AOERVERSE / 008",
  opacity = 1,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 100,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 950,
        opacity,
        pointerEvents: "none",
        willChange: "transform",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "6px 22px",
          borderRadius: 24,
          background: "rgba(10, 13, 20, 0.76)",
          border: `1px solid ${THEME_008.colors.borderAmber}`,
          backdropFilter: "blur(8px)",
        }}
      >
        <span
          style={{
            fontFamily: THEME_008.typography.sansFont,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 3,
            color: THEME_008.colors.amberSunset,
            textTransform: "uppercase",
          }}
        >
          {category}
        </span>
        <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 13 }}>•</span>
        <span
          style={{
            fontFamily: THEME_008.typography.sansFont,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: 2,
            color: THEME_008.colors.creamWhite,
            textTransform: "uppercase",
          }}
        >
          {chapterNumber} {chapterTitle}
        </span>
      </div>
    </div>
  );
});

AnimeBadgeEP008.displayName = "AnimeBadgeEP008";

/**
 * Editorial Subtitle placed strictly above the bottom safe-zone boundary (Y: 1480).
 */
export const AnimeSubtitleEP008: React.FC<{
  children: React.ReactNode;
  opacity?: number;
}> = React.memo(({ children, opacity = 1 }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 155, // Strictly in the safe area above 420px UI
        left: 80,
        right: 80,
        zIndex: 960,
        display: "flex",
        justifyContent: "center",
        textAlign: "center",
        opacity,
        pointerEvents: "none",
        willChange: "transform",
      }}
    >
      <div
        style={{
          maxWidth: 920,
          fontFamily: THEME_008.typography.sansFont,
          fontSize: 34,
          fontWeight: 600,
          lineHeight: 1.54,
          letterSpacing: 0.2,
          color: THEME_008.colors.creamWhite,
          textShadow:
            "0 2px 10px rgba(0, 0, 0, 0.95), 0 0 20px rgba(0, 0, 0, 0.8)",
        }}
      >
        {children}
      </div>
    </div>
  );
});

AnimeSubtitleEP008.displayName = "AnimeSubtitleEP008";

/**
 * Official AOERVERSE Anime Outro Lockup
 */
export const AOERVERSEOutroLockupEP008: React.FC<{
  opacity?: number;
  scale?: number;
}> = React.memo(({ opacity = 1, scale = 1 }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        transform: `scale(${scale})`,
        willChange: "transform, opacity",
      }}
    >
      {/* Monogram emblem */}
      <svg width="88" height="88" viewBox="0 0 100 100" fill="none">
        <circle
          cx="50"
          cy="50"
          r="46"
          stroke={THEME_008.colors.amberSunset}
          strokeWidth="2"
          strokeDasharray="4 3"
          opacity="0.85"
        />
        <circle
          cx="50"
          cy="50"
          r="38"
          stroke={THEME_008.colors.borderSubtle}
          strokeWidth="1"
        />
        <path
          d="M 28 62 L 50 28 L 72 62 L 50 50 Z"
          fill={THEME_008.colors.amberBright}
          opacity="0.95"
        />
        <circle cx="50" cy="50" r="4" fill="#FFFFFF" />
      </svg>

      {/* Wordmark */}
      <div
        style={{
          marginTop: 24,
          fontFamily: THEME_008.typography.sansFont,
          fontSize: 44,
          fontWeight: 900,
          letterSpacing: 8,
          color: THEME_008.colors.creamWhite,
        }}
      >
        AOER
        <span style={{ color: THEME_008.colors.amberBright }}>VERSE</span>
      </div>

      {/* Amber Divider */}
      <div
        style={{
          width: 80,
          height: 2,
          background: `linear-gradient(to right, transparent, ${THEME_008.colors.amberBright}, transparent)`,
          marginTop: 16,
          marginBottom: 16,
        }}
      />

      {/* Tagline */}
      <div
        style={{
          fontFamily: THEME_008.typography.sansFont,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 6,
          color: THEME_008.colors.amberSunset,
          textTransform: "uppercase",
        }}
      >
        BEYOND WHAT YOU SEE.
      </div>

      {/* Episode Label */}
      <div
        style={{
          marginTop: 18,
          fontFamily: THEME_008.typography.sansFont,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: 3,
          color: THEME_008.colors.ivoryMuted,
          textTransform: "uppercase",
        }}
      >
        EPISODE 008 • SOMEWHERE ALONG THE WAY
      </div>
    </div>
  );
});

AOERVERSEOutroLockupEP008.displayName = "AOERVERSEOutroLockupEP008";
