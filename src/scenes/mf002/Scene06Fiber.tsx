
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

export const Scene06Fiber: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({
    frame: frame - 5,
    fps,
    config: { damping: 18 },
  });

  const reveal = spring({
    frame: frame - 35,
    fps,
    config: { damping: 18, stiffness: 55 },
  });

  const lightProgress = interpolate(frame, [55, 290], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraZoom = interpolate(frame, [0, 150, 300], [0.92, 1.04, 1.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [310, 329], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = Math.sin(frame * 0.06) * 0.5 + 0.5;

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
      {/* DARK ATMOSPHERE */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, #343333 0%, #25272A 40%, #17191C 78%, #111315 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 300,
          top: 650,
          width: 650,
          height: 650,
          borderRadius: "50%",
          background: "rgba(201,149,85,0.09)",
          filter: "blur(150px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          right: -200,
          top: 350,
          width: 550,
          height: 750,
          borderRadius: "50%",
          background: "rgba(100,134,168,0.08)",
          filter: "blur(150px)",
        }}
      />

      {/* HEADER */}
      <div
        style={{
          position: "absolute",
          top: 115,
          left: 70,
          opacity: intro,
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 5,
            color: AMBER,
          }}
        >
          06 / FIBER OPTICS
        </div>

        <div
          style={{
            marginTop: 23,
            fontSize: 47,
            lineHeight: 1.08,
            fontWeight: 800,
            letterSpacing: -1.5,
          }}
        >
          LIGHT
          <br />
          CARRIES THE
          <br />
          WORLD.
        </div>

        <div
          style={{
            width: 65,
            height: 3,
            background: AMBER,
            marginTop: 20,
          }}
        />
      </div>

      {/* MAIN FIBER VISUAL */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 500,
          width: 1080,
          height: 900,
          transform: `scale(${cameraZoom})`,
          transformOrigin: "50% 50%",
        }}
      >
        {/* LIGHT ENVIRONMENT */}
        <div
          style={{
            position: "absolute",
            left: 100,
            top: 220,
            width: 900,
            height: 350,
            borderRadius: "50%",
            background: `rgba(201,149,85,${0.025 + pulse * 0.025})`,
            filter: "blur(100px)",
          }}
        />

        {/* FIBER OPTIC CROSS SECTION */}
        <svg
          viewBox="0 0 1080 900"
          width="100%"
          height="100%"
          style={{ position: "absolute" }}
        >
          <defs>
            <linearGradient id="fiberOuter" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C5C4BE" stopOpacity="0.3" />
              <stop offset="45%" stopColor="#F1EEE5" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#8A8C8D" stopOpacity="0.22" />
            </linearGradient>

            <linearGradient id="fiberCore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F1D8A9" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#D7C9AD" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#B6A88F" stopOpacity="0.3" />
            </linearGradient>

            <linearGradient id="lightBeam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={AMBER} stopOpacity="0" />
              <stop offset="50%" stopColor="#FFF0C8" stopOpacity="1" />
              <stop offset="100%" stopColor={AMBER} stopOpacity="0" />
            </linearGradient>

            <filter id="fiberGlow">
              <feGaussianBlur stdDeviation="12" />
            </filter>
          </defs>

          {/* OUTER GLASS BODY */}
          <path
            d="M -80 360 C 180 220 360 500 570 350 S 900 220 1160 370"
            fill="none"
            stroke="url(#fiberOuter)"
            strokeWidth="150"
            strokeLinecap="round"
          />

          {/* GLASS REFLECTION */}
          <path
            d="M -80 320 C 180 180 360 460 570 310 S 900 180 1160 330"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.2"
          />

          {/* INNER CORE */}
          <path
            d="M -80 360 C 180 220 360 500 570 350 S 900 220 1160 370"
            fill="none"
            stroke="url(#fiberCore)"
            strokeWidth="47"
            strokeLinecap="round"
          />

          {/* LIGHT GLOW */}
          <path
            d="M -80 360 C 180 220 360 500 570 350 S 900 220 1160 370"
            fill="none"
            stroke={AMBER}
            strokeWidth="22"
            strokeLinecap="round"
            opacity="0.45"
            filter="url(#fiberGlow)"
          />

          {/* MOVING LIGHT PULSE */}
          <path
            d="M -80 360 C 180 220 360 500 570 350 S 900 220 1160 370"
            fill="none"
            stroke="url(#lightBeam)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray="150 1800"
            strokeDashoffset={-lightProgress * 1800}
            opacity={0.9}
          />

          {/* INNER LIGHT REFLECTION */}
          <path
            d="M -80 360 C 180 220 360 500 570 350 S 900 220 1160 370"
            fill="none"
            stroke="#FFF2D9"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="35 190"
            strokeDashoffset={-frame * 5}
            opacity="0.7"
          />

          {/* SMALL LIGHT PARTICLES */}
          {Array.from({ length: 12 }).map((_, i) => {
            const x = ((frame * 4 + i * 105) % 1200) - 60;
            const y = 350 + Math.sin((x / 1080) * 5) * 75;

            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={i % 3 === 0 ? 4 : 2}
                fill={i % 2 === 0 ? "#FFF0C8" : AMBER}
                opacity={0.3 + pulse * 0.5}
              />
            );
          })}
        </svg>

        {/* SECONDARY FIBERS */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 70,
              top: 560 + i * 55,
              width: 940,
              height: 2,
              background:
                i % 2 === 0
                  ? "linear-gradient(90deg, transparent, rgba(100,134,168,0.45), transparent)"
                  : "linear-gradient(90deg, transparent, rgba(201,149,85,0.35), transparent)",
              transform: `rotate(${i * 1.5 - 2}deg)`,
              opacity: reveal * 0.7,
            }}
          />
        ))}

        {/* TECHNICAL CALLOUT */}
        <div
          style={{
            position: "absolute",
            top: 650,
            left: 90,
            opacity: reveal,
          }}
        >
          <div
            style={{
              width: 75,
              height: 1,
              background: AMBER,
            }}
          />

          <div
            style={{
              marginTop: 12,
              color: AMBER,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 3,
            }}
          >
            GLASS CORE
          </div>

          <div
            style={{
              marginTop: 7,
              color: MUTED,
              fontSize: 13,
              letterSpacing: 1,
            }}
          >
            WHERE LIGHT TRAVELS
          </div>
        </div>

        {/* LIGHT SIGNAL CALLOUT */}
        <div
          style={{
            position: "absolute",
            top: 120,
            right: 85,
            textAlign: "right",
            opacity: reveal,
          }}
        >
          <div
            style={{
              width: 75,
              height: 1,
              marginLeft: "auto",
              background: BLUE,
            }}
          />

          <div
            style={{
              marginTop: 12,
              color: BLUE,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 3,
            }}
          >
            LIGHT PULSES
          </div>

          <div
            style={{
              marginTop: 7,
              color: MUTED,
              fontSize: 13,
              letterSpacing: 1,
            }}
          >
            CARRYING INFORMATION
          </div>
        </div>
      </div>

      {/* UNDERSEA CABLE DETAIL */}
      <div
        style={{
          position: "absolute",
          left: 65,
          right: 65,
          bottom: 155,
          opacity: interpolate(frame, [190, 235], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `translateY(${interpolate(frame, [190, 235], [22, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px)`,
        }}
      >
        <div
          style={{
            width: 48,
            height: 3,
            background: AMBER,
            marginBottom: 23,
          }}
        />

        <div
          style={{
            fontSize: 29,
            fontWeight: 800,
            lineHeight: 1.25,
          }}
        >
          BENEATH THE OCEAN,
          <br />
          THE WORLD IS CONNECTED.
        </div>

        <div
          style={{
            marginTop: 17,
            color: MUTED,
            fontSize: 14,
            letterSpacing: 1.2,
          }}
        >
          UNDERSEA FIBER CABLES CONNECT CONTINENTS.
        </div>
      </div>
    </AbsoluteFill>
  );
};
