import React from "react";
import { AbsoluteFill } from "remotion";

export const THEME_006 = {
  colors: {
    bgDark: "#0D0F12",
    bgCharcoal: "#14171C",
    bgWarmDark: "#191614",
    amberWarm: "#D49B55",
    amberBright: "#F2BF7A",
    amberGlow: "rgba(212, 155, 85, 0.22)",
    sunbeamGold: "rgba(242, 191, 122, 0.18)",
    creamIvory: "#F4EFE6",
    ivoryMuted: "#ABA59A",
    borderSubtle: "rgba(244, 239, 230, 0.12)",
    borderAmber: "rgba(212, 155, 85, 0.38)",
  },
  typography: {
    sansFont:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    serifFont:
      '"Iowan Old Style", "Apple Garamond", "Baskerville", "Times New Roman", "Droid Serif", Times, serif',
  },
};

/**
 * Nostalgic 35mm Cinematic Film Atmosphere.
 * High-performance composite with soft sunbeam ambient glow, vintage vignette, and contrast scrims.
 */
export const TimeAtmosphere: React.FC<{
  vignetteOpacity?: number;
  sunbeamGlow?: boolean;
  glowOpacity?: number;
}> = React.memo(({
  vignetteOpacity = 0.85,
  sunbeamGlow = true,
  glowOpacity = 0.28,
}) => {
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 900,
      }}
    >
      {/* Warm sunbeam volumetric gradient */}
      {sunbeamGlow && (
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "60%",
            width: 1100,
            height: 1100,
            transform: "translate3d(-50%, -50%, 0)",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${THEME_006.colors.sunbeamGold} 0%, transparent 65%)`,
            opacity: glowOpacity,
          }}
        />
      )}

      {/* 35mm Film Gate Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, transparent 40%, rgba(10, 11, 14, 0.82) 100%)",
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
            "linear-gradient(to bottom, rgba(8, 9, 12, 0.92) 0%, rgba(8, 9, 12, 0.45) 60%, transparent 100%)",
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
            "linear-gradient(to top, rgba(8, 9, 12, 0.95) 0%, rgba(8, 9, 12, 0.6) 60%, transparent 100%)",
        }}
      />
    </AbsoluteFill>
  );
});

TimeAtmosphere.displayName = "TimeAtmosphere";

/**
 * Ultra-high-performance SVG floating dust motes.
 * Simulates gentle golden dust floating in room sunlight.
 */
export const DustMotes: React.FC<{
  frame: number;
  count?: number;
  opacity?: number;
}> = React.memo(({ frame, count = 20, opacity = 0.55 }) => {
  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const baseX = ((i * 179.3) % 940) + 70;
      const baseY = ((i * 283.7) % 1500) + 200;
      const size = (i % 3) * 0.8 + 1.6;
      const speedY = -0.12 - (i % 3) * 0.06;
      const speedX = Math.sin(i * 1.5) * 0.08;
      const color = i % 2 === 0 ? THEME_006.colors.amberBright : THEME_006.colors.creamIvory;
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

DustMotes.displayName = "DustMotes";

/**
 * Editorial Chapter Badge at the top of the frame.
 */
export const TimeBadge: React.FC<{
  chapterNumber: string;
  chapterTitle: string;
  category?: string;
  opacity?: number;
}> = React.memo(({
  chapterNumber,
  chapterTitle,
  category = "AOERVERSE / 006",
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
          background: "rgba(13, 15, 18, 0.72)",
          border: `1px solid ${THEME_006.colors.borderAmber}`,
          backdropFilter: "blur(6px)",
        }}
      >
        <span
          style={{
            fontFamily: THEME_006.typography.sansFont,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 3,
            color: THEME_006.colors.amberWarm,
            textTransform: "uppercase",
          }}
        >
          {category}
        </span>
        <span style={{ color: THEME_006.colors.borderSubtle, fontSize: 13 }}>•</span>
        <span
          style={{
            fontFamily: THEME_006.typography.sansFont,
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: 2,
            color: THEME_006.colors.creamIvory,
            textTransform: "uppercase",
          }}
        >
          {chapterNumber} {chapterTitle}
        </span>
      </div>
    </div>
  );
});

TimeBadge.displayName = "TimeBadge";

/**
 * Cinematic Editorial Subtitle container.
 */
export const TimeSubtitle: React.FC<{
  children: React.ReactNode;
  opacity?: number;
  highlightWord?: string;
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
          fontFamily: THEME_006.typography.sansFont,
          fontSize: 34,
          fontWeight: 500,
          lineHeight: 1.52,
          letterSpacing: 0.2,
          color: THEME_006.colors.creamIvory,
          textShadow: "0 2px 10px rgba(0, 0, 0, 0.95)",
        }}
      >
        {children}
      </div>
    </div>
  );
});

TimeSubtitle.displayName = "TimeSubtitle";

/**
 * Official AOERVERSE Outro Lockup
 */
export const AOERVERSEOutroLockup: React.FC<{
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
          stroke={THEME_006.colors.amberWarm}
          strokeWidth="2"
          strokeDasharray="4 3"
          opacity="0.85"
        />
        <circle
          cx="50"
          cy="50"
          r="38"
          stroke={THEME_006.colors.borderSubtle}
          strokeWidth="1"
        />
        {/* Geometric wing icon */}
        <path
          d="M 28 62 L 50 28 L 72 62 L 50 50 Z"
          fill={THEME_006.colors.amberBright}
          opacity="0.9"
        />
        <circle cx="50" cy="50" r="4" fill="#FFFFFF" />
      </svg>

      {/* Wordmark */}
      <div
        style={{
          marginTop: 24,
          fontFamily: THEME_006.typography.sansFont,
          fontSize: 42,
          fontWeight: 800,
          letterSpacing: 8,
          color: THEME_006.colors.creamIvory,
        }}
      >
        AOER
        <span style={{ color: THEME_006.colors.amberBright }}>VERSE</span>
      </div>

      {/* Amber Divider */}
      <div
        style={{
          width: 80,
          height: 2,
          background: `linear-gradient(to right, transparent, ${THEME_006.colors.amberBright}, transparent)`,
          marginTop: 16,
          marginBottom: 16,
        }}
      />

      {/* Tagline */}
      <div
        style={{
          fontFamily: THEME_006.typography.sansFont,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 6,
          color: THEME_006.colors.amberWarm,
          textTransform: "uppercase",
        }}
      >
        BEYOND WHAT YOU SEE.
      </div>

      {/* Episode Label */}
      <div
        style={{
          marginTop: 18,
          fontFamily: THEME_006.typography.sansFont,
          fontSize: 14,
          fontWeight: 500,
          letterSpacing: 3,
          color: THEME_006.colors.ivoryMuted,
          textTransform: "uppercase",
        }}
      >
        EPISODE 006 • THE STRANGE THING ABOUT TIME
      </div>
    </div>
  );
});

AOERVERSEOutroLockup.displayName = "AOERVERSEOutroLockup";
