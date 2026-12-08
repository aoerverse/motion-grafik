
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const IVORY = "#E9E6DF";
const AMBER = "#C99555";
const BLUE = "#6486A8";
const MUTED = "#929596";

export const Scene10Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const atmosphereIn = spring({
    frame: frame - 3,
    fps,
    config: { damping: 22 },
  });

  const logoIn = spring({
    frame: frame - 35,
    fps,
    config: { damping: 20, stiffness: 45 },
  });

  const taglineIn = interpolate(frame, [65, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const finalIn = interpolate(frame, [105, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [138, 149], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lightPulse = Math.sin(frame * 0.045) * 0.5 + 0.5;

  const cameraScale = interpolate(frame, [0, 149], [1.03, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#17191C",
        color: IVORY,
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
        opacity: fadeOut,
      }}
    >
      {/* DEEP CINEMATIC BACKGROUND */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, #343434 0%, #252729 38%, #191B1E 72%, #111315 100%)",
          transform: `scale(${cameraScale})`,
        }}
      />

      {/* AMBER ATMOSPHERIC LIGHT */}
      <div
        style={{
          position: "absolute",
          top: 440,
          left: 200,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: `rgba(201,149,85,${0.045 + lightPulse * 0.025})`,
          filter: "blur(160px)",
          opacity: atmosphereIn,
        }}
      />

      {/* MUTED BLUE ATMOSPHERIC LIGHT */}
      <div
        style={{
          position: "absolute",
          top: 750,
          left: 650,
          width: 450,
          height: 450,
          borderRadius: "50%",
          background: "rgba(100,134,168,0.07)",
          filter: "blur(140px)",
          opacity: atmosphereIn,
        }}
      />

      {/* SUBTLE ORBITAL LINES */}
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          opacity: 0.2 * atmosphereIn,
        }}
      >
        <ellipse
          cx="540"
          cy="850"
          rx="390"
          ry="180"
          fill="none"
          stroke={BLUE}
          strokeWidth="1"
          transform="rotate(-24 540 850)"
        />

        <ellipse
          cx="540"
          cy="850"
          rx="340"
          ry="240"
          fill="none"
          stroke={AMBER}
          strokeWidth="1"
          transform="rotate(25 540 850)"
        />

        <ellipse
          cx="540"
          cy="850"
          rx="280"
          ry="300"
          fill="none"
          stroke={IVORY}
          strokeWidth="1"
          opacity="0.3"
          transform="rotate(65 540 850)"
        />
      </svg>

      {/* FINAL LIGHT SOURCE */}
      <div
        style={{
          position: "absolute",
          top: 660,
          left: 540,
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: IVORY,
          boxShadow: `
            0 0 ${20 + lightPulse * 20}px ${AMBER},
            0 0 ${80 + lightPulse * 40}px rgba(201,149,85,0.45)
          `,
          transform: `scale(${1 + lightPulse * 0.5})`,
          opacity: 0.7 * atmosphereIn,
        }}
      />

      {/* BRAND IDENTITY */}
      <div
        style={{
          position: "absolute",
          top: 710,
          left: 0,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: logoIn,
          transform: `translateY(${(1 - logoIn) * 25}px)`,
        }}
      >
        {/* BRAND SYMBOL */}
        <svg
          width="90"
          height="90"
          viewBox="0 0 90 90"
          style={{
            marginBottom: 34,
            overflow: "visible",
          }}
        >
          <circle
            cx="45"
            cy="45"
            r="36"
            fill="none"
            stroke={AMBER}
            strokeWidth="1.5"
            opacity="0.75"
          />

          <path
            d="M 25 57 L 25 31 L 45 52 L 65 31 L 65 57"
            fill="none"
            stroke={IVORY}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle cx="45" cy="45" r="3" fill={AMBER} />
        </svg>

        {/* AOERVERSE WORDMARK */}
        <div
          style={{
            fontSize: 58,
            fontWeight: 900,
            letterSpacing: 7,
            color: IVORY,
            textAlign: "center",
          }}
        >
          AOER
          <span style={{ color: AMBER }}>VERSE</span>
        </div>

        {/* BRAND DIVIDER */}
        <div
          style={{
            width: 90,
            height: 2,
            background: AMBER,
            marginTop: 28,
            opacity: 0.85,
            transform: `scaleX(${logoIn})`,
          }}
        />

        {/* TAGLINE */}
        <div
          style={{
            marginTop: 25,
            fontSize: 17,
            fontWeight: 600,
            letterSpacing: 6,
            color: IVORY,
            opacity: taglineIn,
          }}
        >
          BEYOND WHAT YOU SEE.
        </div>
      </div>

      {/* FINAL MESSAGE */}
      <div
        style={{
          position: "absolute",
          bottom: 355,
          left: 0,
          width: "100%",
          textAlign: "center",
          opacity: finalIn,
          transform: `translateY(${(1 - finalIn) * 18}px)`,
        }}
      >
        <div
          style={{
            fontSize: 14,
            color: MUTED,
            letterSpacing: 3,
            fontWeight: 600,
          }}
        >
          UNDERSTAND HOW EVERYTHING WORKS.
        </div>

        <div
          style={{
            marginTop: 25,
            fontSize: 13,
            color: AMBER,
            letterSpacing: 4,
            fontWeight: 700,
          }}
        >
          EPISODE 001
        </div>
      </div>

      {/* SMALL BRAND FOOTER */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 0,
          width: "100%",
          textAlign: "center",
          color: "#666A6D",
          fontSize: 10,
          letterSpacing: 4,
          opacity: finalIn * 0.8,
        }}
      >
        AOERVERSE ORIGINAL
      </div>
    </AbsoluteFill>
  );
};
