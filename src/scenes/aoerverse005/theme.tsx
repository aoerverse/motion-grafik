import React from "react";
import { AbsoluteFill } from "remotion";

export const THEME_005 = {
  colors: {
    spaceDark: "#060709",
    spaceCharcoal: "#0A0C10",
    spaceNavy: "#0E1219",
    amberStar: "#E5B06E",
    amberGlow: "rgba(229, 176, 110, 0.25)",
    amberSubtle: "rgba(201, 149, 85, 0.12)",
    cyanStar: "#7CA9C8",
    cyanGlow: "rgba(124, 169, 200, 0.2)",
    starWhite: "#F8F9FA",
    starMuted: "#A8ADB5",
    borderSubtle: "rgba(248, 249, 250, 0.12)",
    borderAmber: "rgba(229, 176, 110, 0.38)",
  },
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    serifFont:
      '"Iowan Old Style", "Apple Garamond", "Baskerville", "Times New Roman", "Droid Serif", Times, serif',
  },
};

/**
 * Astronomical Documentary Atmosphere: Hardware-accelerated 35mm film vignette & lens grading.
 * Fully memoized to prevent redundant per-frame re-renders.
 */
export const AstroAtmosphere: React.FC<{
  vignetteOpacity?: number;
  glowColor?: string;
  glowOpacity?: number;
}> = React.memo(({
  vignetteOpacity = 0.88,
  glowColor = THEME_005.colors.amberGlow,
  glowOpacity = 0.35,
}) => {
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 990,
      }}
    >
      {/* Central cosmic ambient glow (clean radial gradient, zero blur filter needed) */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          width: 960,
          height: 960,
          transform: "translate3d(-50%, -50%, 0)",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 68%)`,
          opacity: glowOpacity,
        }}
      />

      {/* 35mm Film Gate Vignette (High performance alpha composite) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, transparent 45%, rgba(4, 5, 7, 0.82) 100%)",
          opacity: vignetteOpacity,
        }}
      />

      {/* Vertical portrait letterbox scrims */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 240,
          background:
            "linear-gradient(to bottom, rgba(4, 5, 7, 0.9) 0%, rgba(4, 5, 7, 0.4) 60%, transparent 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 380,
          background:
            "linear-gradient(to top, rgba(4, 5, 7, 0.95) 0%, rgba(4, 5, 7, 0.6) 60%, transparent 100%)",
        }}
      />
    </AbsoluteFill>
  );
});

AstroAtmosphere.displayName = "AstroAtmosphere";

/**
 * Ultra-high-performance SVG-based celestial star particles.
 * Renders in a single GPU draw call without layout reflows or heavy CSS box-shadows.
 */
export const StarDust: React.FC<{
  frame: number;
  count?: number;
  opacity?: number;
}> = React.memo(({ frame, count = 18, opacity = 0.65 }) => {
  // Pre-cached static seed parameters
  const stars = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const baseX = ((i * 197.3) % 960) + 60;
      const baseY = ((i * 313.7) % 1500) + 200;
      const size = (i % 3) * 0.7 + 1.8;
      const speedY = -0.15 - (i % 3) * 0.08;
      const color = i % 2 === 0 ? THEME_005.colors.amberStar : THEME_005.colors.starWhite;
      return { baseX, baseY, size, speedY, color, seed: i };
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
        {stars.map((s, idx) => {
          const x = s.baseX + Math.sin(frame * 0.015 + s.seed) * 12;
          const y = ((s.baseY + frame * s.speedY) % 1600) + 150;
          const twinkle = Math.sin(frame * 0.08 + s.seed * 1.5) * 0.35 + 0.65;

          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={s.size}
              fill={s.color}
              opacity={twinkle}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
});

StarDust.displayName = "StarDust";

/**
 * Editorial documentary top header badge
 */
export const AstroBadge: React.FC<{
  chapter: string;
  category?: string;
  opacity?: number;
}> = React.memo(({ chapter, category = "AOERVERSE DOCUMENTARY", opacity = 1 }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 130,
        left: 70,
        right: 70,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: `1px solid ${THEME_005.colors.borderSubtle}`,
        paddingBottom: 14,
        opacity,
        fontFamily: THEME_005.typography.fontFamily,
        zIndex: 950,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            display: "inline-block",
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: THEME_005.colors.amberStar,
            boxShadow: `0 0 6px ${THEME_005.colors.amberStar}`,
          }}
        />
        <span
          style={{
            fontSize: 13,
            letterSpacing: 4,
            fontWeight: 700,
            color: THEME_005.colors.amberStar,
            textTransform: "uppercase",
          }}
        >
          {category}
        </span>
      </div>
      <div
        style={{
          fontSize: 12,
          letterSpacing: 3,
          fontWeight: 500,
          color: THEME_005.colors.starMuted,
          textTransform: "uppercase",
        }}
      >
        {chapter}
      </div>
    </div>
  );
});

AstroBadge.displayName = "AstroBadge";

/**
 * Clean editorial documentary subtitle with GPU-optimized text rendering
 */
export const AstroSubtitle: React.FC<{
  mainText: string;
  accentWord?: string;
  subText?: string;
  opacity?: number;
  translateY?: number;
}> = React.memo(({ mainText, accentWord, subText, opacity = 1, translateY = 0 }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 180,
        left: 70,
        right: 70,
        zIndex: 960,
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
        fontFamily: THEME_005.typography.fontFamily,
        willChange: "transform, opacity",
      }}
    >
      <div
        style={{
          display: "inline-block",
          fontSize: 27,
          lineHeight: 1.45,
          fontWeight: 400,
          color: THEME_005.colors.starWhite,
          textShadow: "0 2px 8px rgba(0, 0, 0, 0.9)",
          maxWidth: 940,
        }}
      >
        {mainText}
        {accentWord && (
          <span
            style={{
              color: THEME_005.colors.amberStar,
              fontWeight: 600,
              marginLeft: 8,
              borderBottom: `2px solid ${THEME_005.colors.amberStar}`,
              paddingBottom: 2,
            }}
          >
            {accentWord}
          </span>
        )}
      </div>

      {subText && (
        <div
          style={{
            marginTop: 14,
            fontSize: 13,
            letterSpacing: 3,
            fontWeight: 600,
            color: THEME_005.colors.starMuted,
            textTransform: "uppercase",
            textShadow: "0 2px 6px rgba(0, 0, 0, 0.85)",
          }}
        >
          {subText}
        </div>
      )}
    </div>
  );
});

AstroSubtitle.displayName = "AstroSubtitle";
