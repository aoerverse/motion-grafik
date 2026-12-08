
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
const MUTED = "#A8A9A6";

const fragments = [
  { x: -290, y: -230, r: -13, delay: 0, w: 145, h: 100 },
  { x: -75, y: -280, r: 8, delay: 5, w: 170, h: 110 },
  { x: 180, y: -215, r: -7, delay: 10, w: 150, h: 115 },
  { x: 315, y: -55, r: 12, delay: 15, w: 135, h: 105 },
  { x: -310, y: 55, r: 7, delay: 8, w: 155, h: 105 },
  { x: -100, y: 65, r: -10, delay: 12, w: 175, h: 110 },
  { x: 130, y: 75, r: 11, delay: 18, w: 150, h: 105 },
  { x: 295, y: 235, r: -8, delay: 22, w: 145, h: 100 },
];

const routes = [
  "M 540 850 C 350 780 270 700 160 570",
  "M 540 850 C 430 680 430 560 400 430",
  "M 540 850 C 650 700 700 580 750 440",
  "M 540 850 C 800 800 850 680 930 570",
  "M 540 850 C 300 950 230 1050 130 1120",
  "M 540 850 C 460 1030 440 1110 420 1200",
  "M 540 850 C 670 1030 720 1110 760 1200",
  "M 540 850 C 850 950 900 1050 980 1120",
];

const formatNumber = (value: number) =>
  value < 10 ? `0${value}` : `${value}`;

export const Scene04Packets: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({
    frame: frame - 5,
    fps,
    config: { damping: 18 },
  });

  const documentIn = spring({
    frame: frame - 28,
    fps,
    config: { damping: 16, stiffness: 65 },
  });

  const deconstruct = interpolate(frame, [75, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const travel = interpolate(frame, [155, 255], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [280, 299], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraPush = interpolate(
    frame,
    [0, 160, 270],
    [1, 1.08, 1.14],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const pulse = Math.sin(frame * 0.04) * 0.5 + 0.5;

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
      {/* CINEMATIC GRAPHITE ENVIRONMENT */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, #383632 0%, #27292B 30%, #1A1C1F 68%, #111315 100%)",
        }}
      />

      {/* WARM SIDE LIGHT */}
      <div
        style={{
          position: "absolute",
          top: 450,
          left: 100,
          width: 800,
          height: 850,
          borderRadius: "50%",
          background: "rgba(201,149,85,0.075)",
          filter: "blur(160px)",
        }}
      />

      {/* SECONDARY BLUE LIGHT */}
      <div
        style={{
          position: "absolute",
          top: 750,
          right: -150,
          width: 500,
          height: 600,
          borderRadius: "50%",
          background: "rgba(100,134,168,0.06)",
          filter: "blur(140px)",
        }}
      />

      {/* EDITORIAL HEADER */}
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
            color: AMBER,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 5,
          }}
        >
          04 / DATA PACKETS
        </div>

        <div
          style={{
            marginTop: 23,
            fontSize: 45,
            fontWeight: 800,
            lineHeight: 1.13,
            letterSpacing: -1.5,
          }}
        >
          INFORMATION
          <br />
          IN MOTION.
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

      {/* MAIN CINEMATIC VISUAL */}
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 0,
          width: 1080,
          height: 1200,
          transform: `scale(${cameraPush})`,
          transformOrigin: "50% 48%",
        }}
      >
        {/* BACKGROUND ORBITAL TRAILS */}
        <svg
          viewBox="0 0 1080 1200"
          width="100%"
          height="100%"
          style={{ position: "absolute" }}
        >
          {routes.map((path, i) => (
            <g key={i}>
              <path
                d={path}
                fill="none"
                stroke={i % 2 === 0 ? AMBER : BLUE}
                strokeWidth="1.5"
                opacity={0.13 + travel * 0.1}
                strokeDasharray="5 13"
              />

              <path
                d={path}
                fill="none"
                stroke={i % 2 === 0 ? AMBER : BLUE}
                strokeWidth="2"
                strokeDasharray="45 1000"
                strokeDashoffset={-travel * 1000}
                opacity={travel * 0.65}
              />
            </g>
          ))}
        </svg>

        {/* ORIGINAL DIGITAL DOCUMENT */}
        <div
          style={{
            position: "absolute",
            left: 365,
            top: 270,
            width: 350,
            height: 450,
            borderRadius: 12,
            padding: 28,
            boxSizing: "border-box",
            background:
              "linear-gradient(145deg, rgba(235,230,218,0.95), rgba(173,169,159,0.88))",
            boxShadow:
              "0 40px 110px rgba(0,0,0,0.5), 0 0 45px rgba(201,149,85,0.12)",
            opacity: 1 - deconstruct,
            transform: `
              translateY(${interpolate(documentIn, [0, 1], [60, 0])}px)
              scale(${1 - deconstruct * 0.18})
              rotateX(${deconstruct * 12}deg)
            `,
            color: "#24272B",
          }}
        >
          <div
            style={{
              fontSize: 12,
              letterSpacing: 3,
              fontWeight: 800,
              color: "#A27643",
            }}
          >
            DIGITAL CONTENT
          </div>

          <div
            style={{
              marginTop: 35,
              fontSize: 29,
              fontWeight: 900,
              lineHeight: 1.15,
            }}
          >
            A MESSAGE
            <br />
            TRAVELS
            <br />
            THROUGH
            <br />
            THE INTERNET.
          </div>

          <div
            style={{
              marginTop: 32,
              height: 7,
              width: "90%",
              borderRadius: 4,
              background: "#777A7D",
              opacity: 0.6,
            }}
          />

          <div
            style={{
              marginTop: 12,
              height: 7,
              width: "70%",
              borderRadius: 4,
              background: "#777A7D",
              opacity: 0.4,
            }}
          />

          <div
            style={{
              position: "absolute",
              bottom: 25,
              right: 25,
              fontSize: 11,
              letterSpacing: 2,
              color: "#777A7D",
            }}
          >
            INFORMATION / 001
          </div>
        </div>

        {/* DECONSTRUCTED GLASS FRAGMENTS */}
        {fragments.map((item, i) => {
          const progress = interpolate(
            frame,
            [75 + item.delay, 165 + item.delay],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          const material = i % 3 === 0 ? AMBER : BLUE;

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 540,
                top: 495,
                width: item.w,
                height: item.h,
                marginLeft: -item.w / 2,
                marginTop: -item.h / 2,
                opacity: progress,
                border: `1px solid ${material}`,
                borderRadius: 5,
                boxSizing: "border-box",
                background:
                  i % 2 === 0
                    ? "linear-gradient(135deg, rgba(201,149,85,0.28), rgba(40,42,44,0.72))"
                    : "linear-gradient(135deg, rgba(100,134,168,0.25), rgba(35,39,43,0.8))",
                backdropFilter: "blur(8px)",
                boxShadow: `
                  0 15px 45px rgba(0,0,0,0.35),
                  inset 0 0 25px rgba(233,230,223,0.035)
                `,
                transform: `
                  translate(${item.x * progress}px, ${item.y * progress}px)
                  rotate(${item.r * progress}deg)
                  scale(${0.65 + progress * 0.35})
                `,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  left: 13,
                  width: "55%",
                  height: 3,
                  background: material,
                  opacity: 0.8,
                }}
              />

              <div
                style={{
                  position: "absolute",
                  top: 23,
                  left: 13,
                  width: "75%",
                  height: 2,
                  background: IVORY,
                  opacity: 0.32,
                }}
              />

              <div
                style={{
                  position: "absolute",
                  bottom: 10,
                  right: 12,
                  fontSize: 10,
                  letterSpacing: 2,
                  color: IVORY,
                  opacity: 0.75,
                }}
              >
                {formatNumber(i + 1)}
              </div>
            </div>
          );
        })}

        {/* FLOATING DATA DETAILS */}
        {fragments.map((item, i) => {
          const progress = interpolate(
            frame,
            [150 + item.delay, 220 + item.delay],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          return (
            <div
              key={`detail-${i}`}
              style={{
                position: "absolute",
                left: 540 + item.x * 1.15,
                top: 495 + item.y * 1.15,
                fontSize: 11,
                letterSpacing: 2,
                color: i % 2 === 0 ? AMBER : BLUE,
                opacity: progress * 0.9,
                transform: `translateY(${(1 - progress) * 15}px)`,
              }}
            >
              DATA / {formatNumber(i + 1)}
            </div>
          );
        })}

        {/* LIGHT HIGHLIGHT */}
        <div
          style={{
            position: "absolute",
            left: 460,
            top: 420,
            width: 160,
            height: 160,
            borderRadius: "50%",
            background: `rgba(201,149,85,${0.035 + pulse * 0.025})`,
            filter: "blur(55px)",
            opacity: 1 - deconstruct,
          }}
        />
      </div>

      {/* EDITORIAL EXPLANATION */}
      <div
        style={{
          position: "absolute",
          top: 1580,
          left: 0,
          width: "100%",
          textAlign: "center",
          padding: "0 65px",
          boxSizing: "border-box",
          opacity: interpolate(frame, [165, 205], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            fontSize: 25,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          ONE MESSAGE.
          <br />
          MANY SMALL PACKETS.
        </div>

        <div
          style={{
            marginTop: 20,
            fontSize: 15,
            color: MUTED,
            letterSpacing: 2,
          }}
        >
          DATA IS DIVIDED BEFORE TRAVELING.
        </div>
      </div>
    </AbsoluteFill>
  );
};
