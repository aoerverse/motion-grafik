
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

const packetData = [
  { delay: 0, y: -90, x: -75 },
  { delay: 12, y: -35, x: -30 },
  { delay: 24, y: 25, x: 25 },
  { delay: 36, y: 85, x: 75 },
  { delay: 48, y: 140, x: 120 },
  { delay: 60, y: -145, x: -120 },
];

export const Scene08Response: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({
    frame: frame - 5,
    fps,
    config: { damping: 18 },
  });

  const serverIn = spring({
    frame: frame - 25,
    fps,
    config: { damping: 18, stiffness: 60 },
  });


  const assembly = interpolate(frame, [185, 245], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const closingIn = interpolate(frame, [210, 255], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [220, 239], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraZoom = interpolate(frame, [0, 130, 215], [0.94, 1.04, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = Math.sin(frame * 0.065) * 0.5 + 0.5;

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
            "radial-gradient(ellipse at 48% 48%, #353638 0%, #25272A 42%, #17191C 80%, #111315 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 550,
          left: 450,
          width: 500,
          height: 650,
          borderRadius: "50%",
          background: "rgba(201,149,85,0.08)",
          filter: "blur(150px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 650,
          left: -180,
          width: 550,
          height: 650,
          borderRadius: "50%",
          background: "rgba(100,134,168,0.09)",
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
          08 / RESPONSE
        </div>

        <div
          style={{
            marginTop: 23,
            fontSize: 48,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: -1.5,
          }}
        >
          THE JOURNEY
          <br />
          BACK.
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

      {/* MAIN VISUAL */}
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 0,
          width: 1080,
          height: 1150,
          transform: `scale(${cameraZoom})`,
          transformOrigin: "50% 45%",
        }}
      >
        {/* RETURN PATHS */}
        <svg
          viewBox="0 0 1080 1150"
          width="100%"
          height="100%"
          style={{ position: "absolute" }}
        >
          <defs>
            <linearGradient id="returnLine" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={AMBER} stopOpacity="0.1" />
              <stop offset="100%" stopColor={BLUE} stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {[
            "M 850 300 C 650 380 680 550 520 650 S 300 820 200 950",
            "M 850 300 C 720 430 760 650 540 750 S 350 870 200 950",
            "M 850 300 C 580 450 570 650 500 760 S 310 850 200 950",
          ].map((path, i) => (
            <g key={i}>
              <path
                d={path}
                fill="none"
                stroke="#777A7D"
                strokeWidth="2"
                opacity="0.3"
              />
              <path
                d={path}
                fill="none"
                stroke="url(#returnLine)"
                strokeWidth="3"
                strokeDasharray="8 14"
                strokeDashoffset={-frame * 1.5}
                opacity={0.65}
              />
            </g>
          ))}
        </svg>

        {/* SERVER ORIGIN */}
        <div
          style={{
            position: "absolute",
            left: 850,
            top: 300,
            width: 150,
            height: 150,
            marginLeft: -75,
            marginTop: -75,
            opacity: serverIn,
            transform: `scale(${serverIn})`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -18,
              borderRadius: 25,
              border: `1px solid rgba(201,149,85,${0.25 + pulse * 0.25})`,
            }}
          />

          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 20,
              border: `1.5px solid ${AMBER}`,
              background: "linear-gradient(145deg, #454039, #202326)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 20px 55px rgba(0,0,0,0.45)",
            }}
          >
            <svg width="58" height="65" viewBox="0 0 58 65">
              {[0, 1, 2].map((i) => (
                <g key={i}>
                  <rect
                    x="4"
                    y={4 + i * 19}
                    width="50"
                    height="15"
                    rx="2"
                    fill="none"
                    stroke={AMBER}
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="13"
                    cy={11.5 + i * 19}
                    r="2.5"
                    fill={AMBER}
                  />
                  <line
                    x1="22"
                    y1={11.5 + i * 19}
                    x2="45"
                    y2={11.5 + i * 19}
                    stroke={IVORY}
                    opacity="0.5"
                  />
                </g>
              ))}
            </svg>
          </div>

          <div
            style={{
              position: "absolute",
              top: 168,
              width: "100%",
              textAlign: "center",
              color: AMBER,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 3,
            }}
          >
            SERVER
          </div>
        </div>

        {/* PACKETS RETURNING */}
        {packetData.map((packet, i) => {
          const progress = interpolate(
            frame - packet.delay,
            [55, 210],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          const x = interpolate(progress, [0, 1], [850, 200]) + packet.x * Math.sin(progress * Math.PI);
          const y = interpolate(progress, [0, 1], [300, 950]) + packet.y * Math.sin(progress * Math.PI);

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 18,
                height: 18,
                marginLeft: -9,
                marginTop: -9,
                borderRadius: 4,
                background: i % 2 === 0 ? AMBER : BLUE,
                boxShadow: `0 0 20px ${i % 2 === 0 ? AMBER : BLUE}`,
                opacity: progress > 0 && progress < 1 ? 1 : 0,
                transform: `rotate(${frame * 2 + i * 30}deg)`,
              }}
            />
          );
        })}

        {/* RECEIVING DEVICE */}
        <div
          style={{
            position: "absolute",
            left: 200,
            top: 950,
            width: 100,
            height: 150,
            marginLeft: -50,
            marginTop: -75,
            opacity: serverIn,
            transform: `scale(${serverIn})`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -17,
              borderRadius: 30,
              border: `1px solid rgba(100,134,168,${0.25 + pulse * 0.25})`,
              transform: `scale(${0.95 + pulse * 0.1})`,
            }}
          />

          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 18,
              border: `2px solid ${BLUE}`,
              background: "linear-gradient(145deg, #393C40, #171A1D)",
              padding: 7,
              boxSizing: "border-box",
              boxShadow: "0 20px 55px rgba(0,0,0,0.45)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 10,
                background:
                  "linear-gradient(145deg, #D5CDBD, #A7A398)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#24272B",
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 1,
              }}
            >
              DATA
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 165,
              left: -30,
              width: 160,
              textAlign: "center",
              color: BLUE,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 3,
            }}
          >
            YOUR DEVICE
          </div>
        </div>

        {/* REASSEMBLY RINGS */}
        <div
          style={{
            position: "absolute",
            left: 200,
            top: 950,
            width: 190 + assembly * 100,
            height: 190 + assembly * 100,
            marginLeft: -(190 + assembly * 100) / 2,
            marginTop: -(190 + assembly * 100) / 2,
            borderRadius: "50%",
            border: `1px solid rgba(100,134,168,${assembly * 0.4})`,
            opacity: assembly,
          }}
        />

        {/* DATA RECEIVED STATUS */}
        <div
          style={{
            position: "absolute",
            left: 200,
            top: 1120,
            width: 260,
            marginLeft: -130,
            textAlign: "center",
            opacity: assembly,
            color: BLUE,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          DATA RECEIVED
        </div>
      </div>

      {/* BOTTOM COPY */}
      <div
        style={{
          position: "absolute",
          left: 65,
          right: 65,
          bottom: 140,
          opacity: closingIn,
          transform: `translateY(${(1 - closingIn) * 20}px)`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: 48,
            height: 3,
            background: AMBER,
            marginBottom: 24,
          }}
        />

        <div
          style={{
            fontSize: 29,
            fontWeight: 800,
            lineHeight: 1.25,
          }}
        >
          THE RESPONSE
          <br />
          REACHES YOUR DEVICE.
        </div>

        <div
          style={{
            marginTop: 17,
            color: MUTED,
            fontSize: 14,
            letterSpacing: 1.2,
          }}
        >
          PACKETS ARE HANDLED AND REASSEMBLED AS NEEDED.
        </div>
      </div>
    </AbsoluteFill>
  );
};
