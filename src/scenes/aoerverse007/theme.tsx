import React from "react";
import { AbsoluteFill } from "remotion";

export const THEME_007 = {
  colors: {
    bgDark: "#0B0D10",
    bgWarmCharcoal: "#14161A",
    amberWarm: "#D89F62",
    amberBright: "#F4C78F",
    amberGlow: "rgba(216, 159, 98, 0.22)",
    goldenHourGlow: "rgba(244, 199, 143, 0.16)",
    creamIvory: "#F6F1EA",
    ivoryMuted: "#ABA59B",
    borderSubtle: "rgba(246, 241, 234, 0.12)",
    borderAmber: "rgba(216, 159, 98, 0.38)",
  },
  typography: {
    sansFont:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    serifFont:
      '"Iowan Old Style", "Apple Garamond", "Baskerville", "Times New Roman", "Droid Serif", Times, serif',
  },
};

/**
 * 35mm Memory Vignette and Warm Film Atmosphere.
 */
export const MemoryAtmosphere: React.FC<{
  vignetteOpacity?: number;
  glowOpacity?: number;
}> = React.memo(({
  vignetteOpacity = 0.86,
  glowOpacity = 0.26,
}) => {
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 900,
      }}
    >
      {/* Central warm volumetric lens bloom */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          width: 1050,
          height: 1050,
          transform: "translate3d(-50%, -50%, 0)",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${THEME_007.colors.goldenHourGlow} 0%, transparent 66%)`,
          opacity: glowOpacity,
        }}
      />

      {/* 35mm Film Gate Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, transparent 40%, rgba(8, 10, 13, 0.84) 100%)",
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
            "linear-gradient(to bottom, rgba(8, 10, 13, 0.92) 0%, rgba(8, 10, 13, 0.45) 60%, transparent 100%)",
        }}
      />

      {/* Bottom subtitle scrim */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 380,
          background:
            "linear-gradient(to top, rgba(8, 10, 13, 0.95) 0%, rgba(8, 10, 13, 0.6) 60%, transparent 100%)",
        }}
      />
    </AbsoluteFill>
  );
});

MemoryAtmosphere.displayName = "MemoryAtmosphere";

/**
 * Floating golden dust motes in nostalgic afternoon light.
 */
export const MemoryDustMotes: React.FC<{
  frame: number;
  count?: number;
  opacity?: number;
}> = React.memo(({ frame, count = 18, opacity = 0.55 }) => {
  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const baseX = ((i * 187.3) % 940) + 70;
      const baseY = ((i * 291.7) % 1500) + 200;
      const size = (i % 3) * 0.7 + 1.6;
      const speedY = -0.12 - (i % 3) * 0.05;
      const speedX = Math.sin(i * 1.6) * 0.07;
      const color = i % 2 === 0 ? THEME_007.colors.amberBright : THEME_007.colors.creamIvory;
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
        style={{
          position: "absolute",
          inset: 0,
        }}
      >
        {particles.map((p, idx) => {
          const currentY = ((p.baseY + frame * p.speedY) % 1800) + 60;
          const currentX = p.baseX + Math.sin(frame * 0.02 + p.seed) * 12;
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

MemoryDustMotes.displayName = "MemoryDustMotes";

/**
 * Editorial Chapter Badge at the top.
 */
export const MemoryBadge: React.FC<{
  chapterNumber: string;
  chapterTitle: string;
  category?: string;
  opacity?: number;
}> = React.memo(({
  chapterNumber,
  chapterTitle,
  category = "AOERVERSE / 007",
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
        flexDirection: "column",
        alignItems: "center",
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
          padding: "6px 20px",
          borderRadius: 24,
          background: "rgba(11, 13, 16, 0.75)",
          border: `1px solid ${THEME_007.colors.borderAmber}`,
          backdropFilter: "blur(6px)",
        }}
      >
        <span
          style={{
            fontFamily: THEME_007.typography.sansFont,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 3,
            color: THEME_007.colors.amberWarm,
            textTransform: "uppercase",
          }}
        >
          {category}
        </span>
        <span style={{ color: THEME_007.colors.borderSubtle, fontSize: 13 }}>•</span>
        <span
          style={{
            fontFamily: THEME_007.typography.sansFont,
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: 2,
            color: THEME_007.colors.creamIvory,
            textTransform: "uppercase",
          }}
        >
          {chapterNumber} {chapterTitle}
        </span>
      </div>
    </div>
  );
});

MemoryBadge.displayName = "MemoryBadge";

/**
 * Editorial Subtitle container.
 */
export const MemorySubtitle: React.FC<{
  children: React.ReactNode;
  opacity?: number;
}> = React.memo(({ children, opacity = 1 }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 150,
        left: 70,
        right: 70,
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
          maxWidth: 940,
          fontFamily: THEME_007.typography.sansFont,
          fontSize: 34,
          fontWeight: 500,
          lineHeight: 1.54,
          letterSpacing: 0.2,
          color: THEME_007.colors.creamIvory,
          textShadow: "0 2px 10px rgba(0, 0, 0, 0.95)",
        }}
      >
        {children}
      </div>
    </div>
  );
});

MemorySubtitle.displayName = "MemorySubtitle";

/**
 * Official AOERVERSE Outro Lockup
 */
export const AOERVERSEOutroLockupEP007: React.FC<{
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
      <svg width="84" height="84" viewBox="0 0 100 100" fill="none">
        <circle
          cx="50"
          cy="50"
          r="46"
          stroke={THEME_007.colors.amberWarm}
          strokeWidth="2"
          strokeDasharray="4 3"
          opacity="0.85"
        />
        <circle
          cx="50"
          cy="50"
          r="38"
          stroke={THEME_007.colors.borderSubtle}
          strokeWidth="1"
        />
        <path
          d="M 28 62 L 50 28 L 72 62 L 50 50 Z"
          fill={THEME_007.colors.amberBright}
          opacity="0.9"
        />
        <circle cx="50" cy="50" r="4" fill="#FFFFFF" />
      </svg>

      {/* Wordmark */}
      <div
        style={{
          marginTop: 24,
          fontFamily: THEME_007.typography.sansFont,
          fontSize: 42,
          fontWeight: 800,
          letterSpacing: 8,
          color: THEME_007.colors.creamIvory,
        }}
      >
        AOER
        <span style={{ color: THEME_007.colors.amberBright }}>VERSE</span>
      </div>

      {/* Amber Divider */}
      <div
        style={{
          width: 80,
          height: 2,
          background: `linear-gradient(to right, transparent, ${THEME_007.colors.amberBright}, transparent)`,
          marginTop: 16,
          marginBottom: 16,
        }}
      />

      {/* Tagline */}
      <div
        style={{
          fontFamily: THEME_007.typography.sansFont,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 6,
          color: THEME_007.colors.amberWarm,
          textTransform: "uppercase",
        }}
      >
        BEYOND WHAT YOU SEE.
      </div>

      {/* Episode Label */}
      <div
        style={{
          marginTop: 18,
          fontFamily: THEME_007.typography.sansFont,
          fontSize: 14,
          fontWeight: 500,
          letterSpacing: 3,
          color: THEME_007.colors.ivoryMuted,
          textTransform: "uppercase",
        }}
      >
        EPISODE 007 • DO YOU THINK ABOUT ME TOO?
      </div>
    </div>
  );
});

AOERVERSEOutroLockupEP007.displayName = "AOERVERSEOutroLockupEP007";
