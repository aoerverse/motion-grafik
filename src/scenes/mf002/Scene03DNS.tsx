
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const Scene03DNS: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18 },
  });

  const domainIn = spring({
    frame: frame - 35,
    fps,
    config: { damping: 16, stiffness: 75 },
  });

  const dnsIn = spring({
    frame: frame - 85,
    fps,
    config: { damping: 18 },
  });

  const resultIn = spring({
    frame: frame - 155,
    fps,
    config: { damping: 16, stiffness: 80 },
  });

  const fadeOut = interpolate(frame, [340, 359], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const searchProgress = interpolate(frame, [90, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = Math.sin(frame * 0.045) * 0.5 + 0.5;

  const accent = "#C99555";
  const blue = "#6486A8";
  const ivory = "#E9E6DF";
  const muted = "#A8A9A6";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#17191C",
        color: ivory,
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
        opacity: fadeOut,
      }}
    >
      {/* BACKGROUND */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, #303033 0%, #222427 42%, #17191C 80%, #111315 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 500,
          left: 180,
          width: 720,
          height: 850,
          borderRadius: "50%",
          background: "rgba(100,134,168,0.055)",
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
        }}
      >
        <div
          style={{
            color: accent,
            fontSize: 15,
            letterSpacing: 5,
            fontWeight: 700,
          }}
        >
          03 / DOMAIN NAME SYSTEM
        </div>

        <div
          style={{
            marginTop: 25,
            fontSize: 46,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: -1.5,
          }}
        >
          FINDING
          <br />
          THE ADDRESS.
        </div>
      </div>

      {/* DOMAIN INPUT */}
      <div
        style={{
          position: "absolute",
          top: 570,
          left: 110,
          width: 860,
          height: 155,
          borderRadius: 22,
          background: "linear-gradient(135deg, #34373A, #222528)",
          border: "1px solid rgba(201,149,85,0.35)",
          boxShadow: "0 30px 70px rgba(0,0,0,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: domainIn,
          transform: `translateY(${interpolate(domainIn, [0, 1], [35, 0])}px)`,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 15,
              color: muted,
              letterSpacing: 4,
              marginBottom: 18,
            }}
          >
            DOMAIN NAME
          </div>

          <div
            style={{
              fontSize: 59,
              fontWeight: 800,
              letterSpacing: -1,
            }}
          >
            google.com
          </div>
        </div>
      </div>

      {/* DOMAIN TO DNS CONNECTION */}
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", top: 0 }}
      >
        <path
          d="M540 725 V880"
          stroke="#777A7D"
          strokeWidth="3"
          strokeDasharray="7 10"
          opacity="0.5"
          fill="none"
        />

        <path
          d="M540 725 V880"
          stroke={accent}
          strokeWidth="3"
          strokeDasharray={`${searchProgress * 155} 300`}
          fill="none"
        />
      </svg>

      {/* DNS PROCESSING NODE */}
      <div
        style={{
          position: "absolute",
          top: 885,
          left: "50%",
          marginLeft: -145,
          width: 290,
          height: 290,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 35% 30%, #55504A, #292C30 65%, #1B1E21)",
          border: "2px solid rgba(201,149,85,0.45)",
          boxShadow: `0 0 ${20 + pulse * 15}px rgba(201,149,85,0.12)`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          opacity: dnsIn,
          transform: `scale(${interpolate(dnsIn, [0, 1], [0.8, 1])})`,
        }}
      >
        <div
          style={{
            fontSize: 62,
            fontWeight: 900,
            color: accent,
            letterSpacing: 3,
          }}
        >
          DNS
        </div>

        <div
          style={{
            marginTop: 12,
            fontSize: 13,
            letterSpacing: 3,
            color: muted,
          }}
        >
          LOOKUP SYSTEM
        </div>
      </div>

      {/* DNS SCANNING RING */}
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", top: 0 }}
      >
        <circle
          cx="540"
          cy="1030"
          r="190"
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeDasharray="120 1074"
          strokeDashoffset={-frame * 3}
          opacity={0.5}
        />

        <circle
          cx="540"
          cy="1030"
          r="210"
          fill="none"
          stroke={blue}
          strokeWidth="1"
          strokeDasharray="3 18"
          opacity={0.45}
        />
      </svg>

      {/* RESULT CONNECTION */}
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{ position: "absolute", top: 0 }}
      >
        <path
          d="M540 1175 V1330"
          fill="none"
          stroke="#777A7D"
          strokeWidth="3"
          strokeDasharray="7 10"
          opacity="0.5"
        />

        <path
          d="M540 1175 V1330"
          fill="none"
          stroke={accent}
          strokeWidth="3"
          strokeDasharray={interpolate(resultIn, [0, 1], [0, 155]) + " 300"}
        />
      </svg>

      {/* IP RESULT */}
      <div
        style={{
          position: "absolute",
          top: 1330,
          left: 110,
          width: 860,
          height: 175,
          borderRadius: 20,
          background: "linear-gradient(135deg, #30343A, #202327)",
          border: "1px solid rgba(100,134,168,0.45)",
          boxShadow: "0 25px 65px rgba(0,0,0,0.35)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          opacity: resultIn,
          transform: `translateY(${interpolate(resultIn, [0, 1], [35, 0])}px)`,
        }}
      >
        <div
          style={{
            fontSize: 15,
            color: muted,
            letterSpacing: 4,
            marginBottom: 15,
          }}
        >
          ILLUSTRATIVE IP ADDRESS
        </div>

        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            color: ivory,
            letterSpacing: 2,
          }}
        >
          203.0.113.10
        </div>
      </div>

      {/* EXPLANATION */}
      <div
        style={{
          position: "absolute",
          top: 1590,
          width: "100%",
          textAlign: "center",
          padding: "0 65px",
          boxSizing: "border-box",
          opacity: resultIn,
        }}
      >
        <div
          style={{
            fontSize: 23,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          DOMAIN NAME → IP ADDRESS
        </div>

        <div
          style={{
            marginTop: 17,
            fontSize: 16,
            color: muted,
            letterSpacing: 2,
          }}
        >
          TURNING A NAME INTO A DESTINATION
        </div>
      </div>
    </AbsoluteFill>
  );
};
