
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

const nodes = [
  { x: 150, y: 700, label: "DEVICE", type: "device" },
  { x: 390, y: 510, label: "ROUTER 01", type: "router" },
  { x: 650, y: 760, label: "ROUTER 02", type: "router" },
  { x: 420, y: 1050, label: "ROUTER 03", type: "router" },
  { x: 900, y: 470, label: "SERVER", type: "server" },
];

const paths = [
  "M 150 700 C 240 650 290 550 390 510",
  "M 390 510 C 500 470 560 610 650 760",
  "M 390 510 C 550 350 740 340 900 470",
  "M 650 760 C 780 650 810 530 900 470",
  "M 650 760 C 580 900 500 980 420 1050",
  "M 420 1050 C 600 1110 780 850 900 470",
];

const packetPositions = [
  { path: 0, start: 0.05, delay: 0, color: AMBER },
  { path: 1, start: 0.1, delay: 25, color: BLUE },
  { path: 2, start: 0.15, delay: 65, color: AMBER },
  { path: 3, start: 0.1, delay: 100, color: BLUE },
  { path: 4, start: 0.1, delay: 135, color: AMBER },
  { path: 5, start: 0.05, delay: 170, color: BLUE },
];

export const Scene05Routing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({
    frame: frame - 5,
    fps,
    config: { damping: 18 },
  });

  const networkIn = spring({
    frame: frame - 30,
    fps,
    config: { damping: 20, stiffness: 55 },
  });

  const routeProgress = interpolate(frame, [55, 245], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const closingIn = interpolate(frame, [225, 265], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [310, 329], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraScale = interpolate(frame, [0, 160, 290], [0.96, 1.04, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = Math.sin(frame * 0.055) * 0.5 + 0.5;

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
      {/* ATMOSPHERIC BACKGROUND */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 55% 48%, #303236 0%, #222528 42%, #17191C 78%, #111315 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 550,
          left: 300,
          width: 600,
          height: 700,
          borderRadius: "50%",
          background: "rgba(100,134,168,0.09)",
          filter: "blur(150px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 850,
          left: -100,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "rgba(201,149,85,0.06)",
          filter: "blur(130px)",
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
          05 / ROUTING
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
          THE JOURNEY
          <br />
          OF DATA.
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

      {/* NETWORK ENVIRONMENT */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 0,
          width: 1080,
          height: 1250,
          transform: `scale(${cameraScale})`,
          transformOrigin: "50% 48%",
        }}
      >
        {/* DISTANT NETWORK GRID */}
        <svg
          viewBox="0 0 1080 1250"
          width="100%"
          height="100%"
          style={{
            position: "absolute",
            opacity: 0.16,
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={i * 100}
              y1="0"
              x2={i * 100}
              y2="1250"
              stroke={BLUE}
              strokeWidth="1"
            />
          ))}

          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={i * 100}
              x2="1080"
              y2={i * 100}
              stroke={BLUE}
              strokeWidth="1"
            />
          ))}
        </svg>

        {/* NETWORK CONNECTIONS */}
        <svg
          viewBox="0 0 1080 1250"
          width="100%"
          height="100%"
          style={{
            position: "absolute",
            overflow: "visible",
          }}
        >
          {paths.map((path, i) => (
            <g key={i}>
              <path
                d={path}
                fill="none"
                stroke="#777A7D"
                strokeWidth="3"
                opacity={0.3}
              />

              <path
                d={path}
                fill="none"
                stroke={i % 2 === 0 ? AMBER : BLUE}
                strokeWidth="3"
                strokeDasharray="7 15"
                strokeDashoffset={-frame * 1.4}
                opacity={0.55 * networkIn}
              />

              <path
                d={path}
                fill="none"
                stroke={IVORY}
                strokeWidth="1"
                strokeDasharray="35 1200"
                strokeDashoffset={-routeProgress * 1200}
                opacity={0.35 * routeProgress}
              />
            </g>
          ))}
        </svg>

        {/* NETWORK NODES */}
        {nodes.map((node, i) => {
          const isDevice = node.type === "device";
          const isServer = node.type === "server";
          const nodeSize = isDevice || isServer ? 100 : 82;
          const nodeDelay = i * 12;

          const nodeIn = spring({
            frame: frame - 35 - nodeDelay,
            fps,
            config: { damping: 15, stiffness: 70 },
          });

          return (
            <div
              key={node.label}
              style={{
                position: "absolute",
                left: node.x,
                top: node.y,
                width: nodeSize,
                height: nodeSize,
                marginLeft: -nodeSize / 2,
                marginTop: -nodeSize / 2,
                opacity: nodeIn,
                transform: `scale(${nodeIn})`,
              }}
            >
              {/* OUTER RING */}
              <div
                style={{
                  position: "absolute",
                  inset: -13,
                  border: `1px solid ${isServer ? AMBER : BLUE}`,
                  borderRadius: "50%",
                  opacity: 0.3 + pulse * 0.2,
                }}
              />

              {/* NODE BODY */}
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: isDevice || isServer ? 23 : "50%",
                  border: `1.5px solid ${isServer ? AMBER : isDevice ? IVORY : BLUE}`,
                  background: isServer
                    ? "linear-gradient(145deg, #454039, #25282B)"
                    : "linear-gradient(145deg, #383B3F, #202326)",
                  boxShadow: `
                    0 15px 45px rgba(0,0,0,0.4),
                    0 0 ${isServer ? 28 : 15}px ${
                      isServer ? "rgba(201,149,85,0.18)" : "rgba(100,134,168,0.12)"
                    }
                  `,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxSizing: "border-box",
                }}
              >
                {isDevice ? (
                  <svg width="35" height="55" viewBox="0 0 35 55">
                    <rect
                      x="3"
                      y="2"
                      width="29"
                      height="51"
                      rx="5"
                      fill="none"
                      stroke={IVORY}
                      strokeWidth="2"
                    />
                    <line
                      x1="12"
                      y1="8"
                      x2="23"
                      y2="8"
                      stroke={IVORY}
                      strokeWidth="1.5"
                    />
                    <circle cx="17.5" cy="46" r="2" fill={AMBER} />
                  </svg>
                ) : isServer ? (
                  <svg width="42" height="48" viewBox="0 0 42 48">
                    {[0, 1, 2].map((v) => (
                      <g key={v}>
                        <rect
                          x="3"
                          y={3 + v * 15}
                          width="36"
                          height="11"
                          rx="2"
                          fill="none"
                          stroke={AMBER}
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="10"
                          cy={8.5 + v * 15}
                          r="2"
                          fill={AMBER}
                        />
                        <line
                          x1="17"
                          y1={8.5 + v * 15}
                          x2="32"
                          y2={8.5 + v * 15}
                          stroke={IVORY}
                          strokeWidth="1.5"
                          opacity="0.6"
                        />
                      </g>
                    ))}
                  </svg>
                ) : (
                  <svg width="38" height="38" viewBox="0 0 38 38">
                    <circle
                      cx="19"
                      cy="19"
                      r="12"
                      fill="none"
                      stroke={BLUE}
                      strokeWidth="2"
                    />
                    <circle cx="19" cy="19" r="4" fill={BLUE} />
                    <path
                      d="M19 2 V8 M19 30 V36 M2 19 H8 M30 19 H36"
                      stroke={BLUE}
                      strokeWidth="1.5"
                    />
                  </svg>
                )}
              </div>

              {/* NODE LABEL */}
              <div
                style={{
                  position: "absolute",
                  top: nodeSize + 22,
                  left: "50%",
                  transform: "translateX(-50%)",
                  whiteSpace: "nowrap",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: isServer ? AMBER : MUTED,
                }}
              >
                {node.label}
              </div>
            </div>
          );
        })}

        {/* MOVING DATA PACKETS */}
        {packetPositions.map((packet, i) => {
          const movement = interpolate(
            frame - packet.delay,
            [45, 240],
            [packet.start, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          const positions = [
            { x: 150 + movement * 240, y: 700 - movement * 190 },
            { x: 390 + movement * 260, y: 510 + movement * 250 },
            { x: 390 + movement * 510, y: 510 - movement * 40 },
            { x: 650 + movement * 250, y: 760 - movement * 290 },
            { x: 650 - movement * 230, y: 760 + movement * 290 },
            { x: 420 + movement * 480, y: 1050 - movement * 580 },
          ];

          const position = positions[packet.path];

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: position.x,
                top: position.y,
                width: 16,
                height: 16,
                marginLeft: -8,
                marginTop: -8,
                borderRadius: 4,
                background: packet.color,
                boxShadow: `0 0 18px ${packet.color}`,
                opacity: frame < packet.delay + 45 ? 0 : 1,
                transform: `rotate(${frame * 2 + i * 35}deg)`,
              }}
            />
          );
        })}

        {/* ROUTE SELECTION SIGNAL */}
        <div
          style={{
            position: "absolute",
            left: 390,
            top: 510,
            width: 150,
            height: 150,
            marginLeft: -75,
            marginTop: -75,
            borderRadius: "50%",
            border: `1px solid rgba(201,149,85,${0.15 + pulse * 0.25})`,
            transform: `scale(${0.8 + pulse * 0.3})`,
            opacity: interpolate(frame, [80, 120, 220], [0, 1, 0.2], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
      </div>

      {/* BOTTOM EDITORIAL COPY */}
      <div
        style={{
          position: "absolute",
          left: 65,
          right: 65,
          bottom: 145,
          opacity: closingIn,
          transform: `translateY(${(1 - closingIn) * 20}px)`,
        }}
      >
        <div
          style={{
            width: 48,
            height: 3,
            background: AMBER,
            marginBottom: 25,
          }}
        />

        <div
          style={{
            fontSize: 30,
            fontWeight: 800,
            lineHeight: 1.25,
            letterSpacing: -0.5,
          }}
        >
          EVERY ROUTER
          <br />
          HELPS DATA FIND ITS WAY.
        </div>

        <div
          style={{
            marginTop: 18,
            fontSize: 15,
            color: MUTED,
            letterSpacing: 1.5,
          }}
        >
          PACKETS ARE FORWARDED TOWARD THEIR DESTINATION.
        </div>
      </div>
    </AbsoluteFill>
  );
};
