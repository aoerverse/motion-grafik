import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * AOERVERSE Cinematic Anime Color Palettes
 * Inspired by Makoto Shinkai twilight atmospheres, Studio Ghibli natural warmth, and Kyoto Animation emotional lighting.
 */
export const ANIME_PALETTES = {
  // 1. Shinkai Twilight (Golden Hour fading into Deep Indigo Night)
  twilight: {
    bgDark: "#0B0E17",
    bgNavy: "#121826",
    skyGradientTop: "#1A2338",
    skyGradientBottom: "#D97736",
    sunAmber: "#F59E0B",
    sunGlow: "rgba(245, 158, 11, 0.28)",
    horizonMagenta: "#A855F7",
    creamWhite: "#FDFBF7",
    mutedSilver: "#9CA3AF",
    borderGold: "rgba(245, 158, 11, 0.4)",
  },
  // 2. Ghibli Summer Meadow (Nostalgic, Green, Sunbeams breaking through Clouds)
  summerMeadow: {
    bgDark: "#0A140F",
    bgForest: "#13231B",
    sunbeamGold: "#FBBF24",
    leafEmerald: "#10B981",
    cloudWhite: "#F0FDF4",
    creamWhite: "#FDFBF7",
    mutedSage: "#86EFAC",
    borderEmerald: "rgba(16, 185, 129, 0.35)",
  },
  // 3. Ethereal Sakura (Spring Memories, Soft Bloom, Intimate Reflection)
  sakuraMemory: {
    bgDark: "#100D14",
    bgPlum: "#1D1625",
    petalPink: "#F472B6",
    sakuraGlow: "rgba(244, 114, 182, 0.24)",
    dawnLavender: "#C084FC",
    creamWhite: "#FFF5F7",
    mutedMauve: "#D1D5DB",
    borderPink: "rgba(244, 114, 182, 0.38)",
  },
  // 4. Rainy City (Melancholic Rain, Reflection on Pavement, Bokeh)
  rainyCity: {
    bgDark: "#090B10",
    bgSlate: "#141923",
    bokehCyan: "#38BDF8",
    neonAmber: "#F59E0B",
    rainSilver: "#E2E8F0",
    creamWhite: "#F8FAFC",
    mutedSlate: "#94A3B8",
    borderCyan: "rgba(56, 189, 248, 0.35)",
  },
  // 5. Donghua Urban Realism (Inspired by Link Click / Shiguang Dailiren - Time, Memory, Dramatic Photo Flash)
  donghuaUrban: {
    bgDark: "#0A0D12",
    bgSlate: "#111620",
    amberGlow: "#F59E0B",
    cyanPulse: "#06B6D4",
    polaroidSepia: "#D4A373",
    creamWhite: "#FDFBF7",
    mutedSteel: "#94A3B8",
    borderGold: "rgba(245, 158, 11, 0.4)",
  },
};

export const ANIME_TYPOGRAPHY = {
  sansFont:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Hiragino Sans", "Hiragino Kaku Gothic ProN", Arial, sans-serif',
  serifFont:
    '"Iowan Old Style", "Apple Garamond", "Baskerville", "Times New Roman", "Yu Mincho", "Hiragino Mincho ProN", serif',
  monoFont:
    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
};

/**
 * Cinematic Anime Atmospheric Lighting and Shaders.
 * Features soft volumetric sky bloom, anamorphic light streak, 35mm lens vignette, and letterbox contrast scrims.
 */
export const AnimeAtmosphere: React.FC<{
  vignetteOpacity?: number;
  bloomColor?: string;
  bloomOpacity?: number;
  bloomPosition?: "top" | "center" | "bottom" | "horizon";
}> = React.memo(({
  vignetteOpacity = 0.82,
  bloomColor = "rgba(245, 158, 11, 0.24)",
  bloomOpacity = 0.32,
  bloomPosition = "horizon",
}) => {
  let topCoord = "45%";
  if (bloomPosition === "top") topCoord = "20%";
  if (bloomPosition === "bottom") topCoord = "75%";
  if (bloomPosition === "horizon") topCoord = "55%";

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 900,
      }}
    >
      {/* 1. Volumetric Sky / Horizon Light Bloom */}
      <div
        style={{
          position: "absolute",
          top: topCoord,
          left: "50%",
          width: 1200,
          height: 900,
          transform: "translate3d(-50%, -50%, 0)",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${bloomColor} 0%, transparent 68%)`,
          opacity: bloomOpacity,
        }}
      />

      {/* 2. Film Gate Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, transparent 42%, rgba(6, 8, 12, 0.82) 100%)",
          opacity: vignetteOpacity,
        }}
      />

      {/* 3. Top Header Protection Scrim */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 240,
          background:
            "linear-gradient(to bottom, rgba(6, 8, 12, 0.92) 0%, rgba(6, 8, 12, 0.4) 60%, transparent 100%)",
        }}
      />

      {/* 4. Bottom Caption / Subtitle Protection Scrim */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 440,
          background:
            "linear-gradient(to top, rgba(6, 8, 12, 0.96) 0%, rgba(6, 8, 12, 0.6) 60%, transparent 100%)",
        }}
      />
    </AbsoluteFill>
  );
});

AnimeAtmosphere.displayName = "AnimeAtmosphere";

/**
 * Floating Anime Particle System (Single SVG draw call).
 * Can simulate golden sun motes, floating sakura petals, or starry bokeh.
 */
export const AnimeDustOrPetals: React.FC<{
  frame: number;
  count?: number;
  type?: "motes" | "petals";
  primaryColor?: string;
  opacity?: number;
}> = React.memo(({
  frame,
  count = 20,
  type = "motes",
  primaryColor = "#F59E0B",
  opacity = 0.6,
}) => {
  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const baseX = ((i * 187.3) % 940) + 70;
      const baseY = ((i * 291.7) % 1500) + 200;
      const size = type === "petals" ? (i % 3) * 2 + 5 : (i % 3) * 0.8 + 1.8;
      const speedY = type === "petals" ? 0.35 + (i % 3) * 0.15 : -0.15 - (i % 3) * 0.06;
      const speedX = Math.sin(i * 1.5) * 0.12;
      const rotation = i * 45;
      return { baseX, baseY, size, speedY, speedX, rotation, seed: i };
    });
  }, [count, type]);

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
          const currentX = p.baseX + Math.sin(frame * 0.02 + p.seed) * 20;
          const twinkle =
            0.4 + 0.6 * (0.5 + 0.5 * Math.sin(frame * 0.04 + p.seed * 2.1));

          if (type === "petals") {
            const rot = (p.rotation + frame * 0.8) % 360;
            return (
              <ellipse
                key={idx}
                cx={currentX}
                cy={currentY}
                rx={p.size * 1.6}
                ry={p.size * 0.9}
                fill={primaryColor}
                opacity={twinkle * 0.75}
                transform={`rotate(${rot} ${currentX} ${currentY})`}
              />
            );
          }

          return (
            <circle
              key={idx}
              cx={currentX}
              cy={currentY}
              r={p.size}
              fill={idx % 2 === 0 ? primaryColor : "#FFF"}
              opacity={twinkle}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
});

AnimeDustOrPetals.displayName = "AnimeDustOrPetals";

/**
 * Editorial Anime Chapter Badge at top of safe zone.
 */
export const AnimeChapterBadge: React.FC<{
  actNumber: string;
  actTitle: string;
  seriesTag?: string;
  accentColor?: string;
  opacity?: number;
}> = React.memo(({
  actNumber,
  actTitle,
  seriesTag = "AOERVERSE",
  accentColor = "#F59E0B",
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
          background: "rgba(11, 14, 23, 0.75)",
          border: `1px solid ${accentColor}66`,
          backdropFilter: "blur(8px)",
        }}
      >
        <span
          style={{
            fontFamily: ANIME_TYPOGRAPHY.sansFont,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 3,
            color: accentColor,
            textTransform: "uppercase",
          }}
        >
          {seriesTag}
        </span>
        <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 13 }}>•</span>
        <span
          style={{
            fontFamily: ANIME_TYPOGRAPHY.sansFont,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: 2,
            color: "#FDFBF7",
            textTransform: "uppercase",
          }}
        >
          {actNumber} {actTitle}
        </span>
      </div>
    </div>
  );
});

AnimeChapterBadge.displayName = "AnimeChapterBadge";

/**
 * Editorial Subtitle placed strictly above the bottom safe-zone boundary.
 */
export const AnimeSubtitle: React.FC<{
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
          fontFamily: ANIME_TYPOGRAPHY.sansFont,
          fontSize: 34,
          fontWeight: 600,
          lineHeight: 1.54,
          letterSpacing: 0.2,
          color: "#FDFBF7",
          textShadow:
            "0 2px 10px rgba(0, 0, 0, 0.95), 0 0 20px rgba(0, 0, 0, 0.8)",
        }}
      >
        {children}
      </div>
    </div>
  );
});

AnimeSubtitle.displayName = "AnimeSubtitle";

/**
 * Official Anime AOERVERSE Brand Outro Lockup
 */
export const AnimeAOERVERSEOutroLockup: React.FC<{
  episodeCode?: string;
  episodeTitle?: string;
  accentColor?: string;
  opacity?: number;
  scale?: number;
}> = React.memo(({
  episodeCode = "EPISODE 008",
  episodeTitle = "CINEMATIC ANIME STORY",
  accentColor = "#F59E0B",
  opacity = 1,
  scale = 1,
}) => {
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
          stroke={accentColor}
          strokeWidth="2"
          strokeDasharray="4 3"
          opacity="0.85"
        />
        <circle
          cx="50"
          cy="50"
          r="38"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1"
        />
        <path
          d="M 28 62 L 50 28 L 72 62 L 50 50 Z"
          fill={accentColor}
          opacity="0.95"
        />
        <circle cx="50" cy="50" r="4" fill="#FFFFFF" />
      </svg>

      {/* Wordmark */}
      <div
        style={{
          marginTop: 24,
          fontFamily: ANIME_TYPOGRAPHY.sansFont,
          fontSize: 44,
          fontWeight: 900,
          letterSpacing: 8,
          color: "#FDFBF7",
        }}
      >
        AOER
        <span style={{ color: accentColor }}>VERSE</span>
      </div>

      {/* Accent Divider */}
      <div
        style={{
          width: 80,
          height: 2,
          background: `linear-gradient(to right, transparent, ${accentColor}, transparent)`,
          marginTop: 16,
          marginBottom: 16,
        }}
      />

      {/* Tagline */}
      <div
        style={{
          fontFamily: ANIME_TYPOGRAPHY.sansFont,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 6,
          color: accentColor,
          textTransform: "uppercase",
        }}
      >
        BEYOND WHAT YOU SEE.
      </div>

      {/* Episode Label */}
      <div
        style={{
          marginTop: 18,
          fontFamily: ANIME_TYPOGRAPHY.sansFont,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: 3,
          color: "rgba(253, 251, 247, 0.65)",
          textTransform: "uppercase",
        }}
      >
        {episodeCode} • {episodeTitle}
      </div>
    </div>
  );
});

AnimeAOERVERSEOutroLockup.displayName = "AnimeAOERVERSEOutroLockup";
