import React from "react";
import { AbsoluteFill } from "remotion";

export const THEME = {
  colors: {
    bgDark: "#101114",
    bgElevated: "#181A1E",
    charcoal: "#141518",
    amber: "#C99555",
    amberBright: "#E5B06E",
    amberGlow: "rgba(201, 149, 85, 0.22)",
    amberSubtle: "rgba(201, 149, 85, 0.08)",
    ivory: "#EAE5DB",
    ivoryMuted: "#A3A09A",
    olive: "#5E6454",
    oliveMuted: "rgba(94, 100, 84, 0.45)",
    rust: "#7A4B3A",
    borderSubtle: "rgba(234, 229, 219, 0.14)",
    borderAmber: "rgba(201, 149, 85, 0.4)",
  },
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    serifFont:
      '"Iowan Old Style", "Apple Garamond", "Baskerville", "Times New Roman", "Droid Serif", Times, "Source Serif Pro", serif',
  },
};

/**
 * Archival grain, warm atmospheric grading and camera lens vignette
 */
export const DocumentaryAtmosphere: React.FC<{
  vignetteOpacity?: number;
  glowColor?: string;
  glowOpacity?: number;
  showLightLeak?: boolean;
}> = ({
  vignetteOpacity = 0.85,
  glowColor = THEME.colors.amberGlow,
  glowOpacity = 0.5,
  showLightLeak = false,
}) => {
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 990,
      }}
    >
      {/* Central warm volumetric atmosphere */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          width: 900,
          height: 900,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
          opacity: glowOpacity,
          mixBlendMode: "screen",
        }}
      />

      {/* Optional warm golden anamorphic light leak in top corner */}
      {showLightLeak && (
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -100,
            width: 700,
            height: 700,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(229, 176, 110, 0.28) 0%, rgba(201, 149, 85, 0.12) 40%, transparent 75%)",
            filter: "blur(60px)",
            mixBlendMode: "screen",
          }}
        />
      )}

      {/* Cinematic 35mm film vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, transparent 48%, rgba(8, 9, 11, 0.75) 100%)",
          opacity: vignetteOpacity,
          mixBlendMode: "multiply",
        }}
      />

      {/* Letterbox / edge darkening for portrait screen framing */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 220,
          background:
            "linear-gradient(to bottom, rgba(8, 9, 11, 0.85) 0%, rgba(8, 9, 11, 0.4) 60%, transparent 100%)",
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
            "linear-gradient(to top, rgba(8, 9, 11, 0.95) 0%, rgba(8, 9, 11, 0.6) 60%, transparent 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Procedural floating dust motes dancing in warm sunbeam light
 */
export const DustMotes: React.FC<{
  frame: number;
  count?: number;
  opacity?: number;
}> = ({ frame, count = 12, opacity = 0.55 }) => {
  // Deterministic particle positions and motion
  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const baseX = ((i * 137.5) % 900) + 90;
      const baseY = ((i * 223.7) % 1300) + 300;
      const size = (i % 3) + 2.5;
      const speedX = ((i % 5) - 2) * 0.15;
      const speedY = -0.35 - (i % 4) * 0.12;
      return { baseX, baseY, size, speedX, speedY, seed: i };
    });
  }, [count]);

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 800,
        opacity,
        mixBlendMode: "screen",
      }}
    >
      {particles.map((p, idx) => {
        const x = p.baseX + Math.sin(frame * 0.02 + p.seed) * 25 + frame * p.speedX;
        const y = ((p.baseY + frame * p.speedY) % 1500) + 150;
        const pulse = Math.sin(frame * 0.05 + p.seed) * 0.3 + 0.7;

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: THEME.colors.amberBright,
              boxShadow: `0 0 8px ${THEME.colors.amber}`,
              opacity: pulse,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Editorial header badge for documentary chapters
 */
export const SceneBadge: React.FC<{
  category: string;
  chapter: string;
  opacity?: number;
}> = ({ category, chapter, opacity = 1 }) => {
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
        borderBottom: `1px solid ${THEME.colors.borderSubtle}`,
        paddingBottom: 14,
        opacity,
        fontFamily: THEME.typography.fontFamily,
        zIndex: 950,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: THEME.colors.amber,
            boxShadow: `0 0 8px ${THEME.colors.amber}`,
          }}
        />
        <span
          style={{
            fontSize: 13,
            letterSpacing: 4,
            fontWeight: 700,
            color: THEME.colors.amber,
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
          color: THEME.colors.ivoryMuted,
          textTransform: "uppercase",
        }}
      >
        {chapter}
      </div>
    </div>
  );
};

/**
 * Cinematic documentary subtitle component (clean, unobtrusive, high contrast)
 */
export const EditorialSubtitle: React.FC<{
  mainText: string;
  subText?: string;
  accentWord?: string;
  opacity?: number;
  translateY?: number;
}> = ({
  mainText,
  subText,
  accentWord,
  opacity = 1,
  translateY = 0,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 180,
        left: 70,
        right: 70,
        zIndex: 960,
        opacity,
        transform: `translateY(${translateY}px)`,
        fontFamily: THEME.typography.fontFamily,
      }}
    >
      <div
        style={{
          display: "inline-block",
          fontSize: 28,
          lineHeight: 1.45,
          fontWeight: 400,
          color: THEME.colors.ivory,
          textShadow: "0 2px 14px rgba(0, 0, 0, 0.95)",
          maxWidth: 940,
        }}
      >
        {mainText}
        {accentWord && (
          <span
            style={{
              color: THEME.colors.amberBright,
              fontWeight: 600,
              marginLeft: 8,
              borderBottom: `2px solid ${THEME.colors.amber}`,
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
            fontSize: 14,
            letterSpacing: 3,
            fontWeight: 600,
            color: THEME.colors.ivoryMuted,
            textTransform: "uppercase",
            textShadow: "0 2px 10px rgba(0, 0, 0, 0.9)",
          }}
        >
          {subText}
        </div>
      )}
    </div>
  );
};
