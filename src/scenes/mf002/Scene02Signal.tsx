
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const Scene02Signal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneIn = spring({
    frame: frame - 10,
    fps,
    config: { damping: 18 },
  });

  const routerIn = spring({
    frame: frame - 30,
    fps,
    config: { damping: 18 },
  });

  const titleIn = spring({
    frame: frame - 5,
    fps,
    config: { damping: 18 },
  });

  const signalProgress = interpolate(
    frame,
    [55, 165],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const fadeOut = interpolate(frame, [250, 269], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const packetPositions = [0, 0.25, 0.5, 0.75].map((offset) =>
    interpolate(
      frame,
      [55 + offset * 110, 165 + offset * 110],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    )
  );

  const accent = "#C99555";
  const mutedBlue = "#6486A8";
  const ivory = "#E9E6DF";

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
      {/* GRAPHITE ENVIRONMENT */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, #303033 0%, #222427 42%, #17191C 78%, #111315 100%)",
        }}
      />

      {/* WARM LIGHT */}
      <div
        style={{
          position: "absolute",
          top: 550,
          left: 230,
          width: 650,
          height: 650,
          borderRadius: "50%",
          background: "rgba(201,149,85,0.07)",
          filter: "blur(150px)",
        }}
      />

      {/* SCENE LABEL */}
      <div
        style={{
          position: "absolute",
          top: 115,
          left: 70,
          opacity: titleIn,
        }}
      >
        <div
          style={{
            fontSize: 15,
            letterSpacing: 5,
            color: accent,
            fontWeight: 700,
          }}
        >
          02 / THE FIRST REQUEST
        </div>

        <div
          style={{
            marginTop: 25,
            fontSize: 47,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: -1.5,
          }}
        >
          IT STARTS
          <br />
          WITH A REQUEST.
        </div>

        <div
          style={{
            marginTop: 18,
            width: 75,
            height: 3,
            background: accent,
          }}
        />
      </div>

      {/* NETWORK CONNECTION LINE */}
      <svg
        viewBox="0 0 1080 1920"
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <path
          d="M 300 1000 C 430 830, 650 830, 780 1000"
          fill="none"
          stroke="#777A7D"
          strokeWidth="3"
          strokeDasharray="8 12"
          opacity="0.4"
        />

        <path
          d="M 300 1000 C 430 830, 650 830, 780 1000"
          fill="none"
          stroke={accent}
          strokeWidth="3"
          strokeDasharray="90 1000"
          strokeDashoffset={-signalProgress * 900}
          opacity={0.8}
        />

        {packetPositions.map((progress, index) => {
          const x = 300 + progress * 480;
          const y = 1000 - Math.sin(progress * Math.PI) * 170;

          return (
            <g key={index} opacity={progress > 0 && progress < 1 ? 1 : 0}>
              <circle
                cx={x}
                cy={y}
                r="8"
                fill={index % 2 === 0 ? accent : mutedBlue}
              />
              <circle
                cx={x}
                cy={y}
                r="17"
                fill="none"
                stroke={index % 2 === 0 ? accent : mutedBlue}
                strokeWidth="1.5"
                opacity="0.45"
              />
            </g>
          );
        })}
      </svg>

      {/* SMARTPHONE */}
      <div
        style={{
          position: "absolute",
          top: 800,
          left: 105,
          width: 235,
          height: 410,
          padding: 9,
          boxSizing: "border-box",
          borderRadius: 32,
          background: "linear-gradient(135deg, #85817A, #292C30 55%, #66625C)",
          border: "1px solid rgba(201,149,85,0.4)",
          boxShadow: "0 30px 70px rgba(0,0,0,0.5)",
          opacity: phoneIn,
          transform: `translateY(${interpolate(phoneIn, [0, 1], [60, 0])}px)`,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 24,
            background: "#E9E6DF",
            overflow: "hidden",
            color: "#24272B",
            padding: 20,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              height: 9,
              width: 65,
              background: "#777A7D",
              borderRadius: 10,
              margin: "0 auto 38px",
            }}
          />

          <div style={{ fontSize: 12, color: "#777A7D" }}>
            BROWSER
          </div>

          <div
            style={{
              marginTop: 15,
              padding: "13px 10px",
              borderRadius: 9,
              background: "#FFFFFF",
              fontSize: 13,
              color: "#44474A",
              border: "1px solid #D6D3CC",
            }}
          >
            example.com
          </div>

          <div
            style={{
              marginTop: 45,
              fontSize: 22,
              fontWeight: 800,
              lineHeight: 1.25,
            }}
          >
            OPENING
            <br />
            WEBSITE...
          </div>

          <div
            style={{
              marginTop: 22,
              height: 3,
              width: 75,
              background: accent,
            }}
          />

          <div
            style={{
              marginTop: 25,
              fontSize: 11,
              color: "#777A7D",
            }}
          >
            REQUEST PREPARED
          </div>
        </div>
      </div>

      {/* WIFI ROUTER */}
      <div
        style={{
          position: "absolute",
          top: 930,
          right: 95,
          width: 250,
          height: 170,
          opacity: routerIn,
          transform: `translateY(${interpolate(routerIn, [0, 1], [50, 0])}px)`,
        }}
      >
        {/* ROUTER BODY */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: 95,
            borderRadius: "18px 18px 30px 30px",
            background:
              "linear-gradient(145deg, #74716B, #34373A 45%, #202326)",
            border: "1px solid rgba(201,149,85,0.35)",
            boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
          }}
        />

        {/* ROUTER ANTENNAS */}
        {[35, 205].map((left) => (
          <div
            key={left}
            style={{
              position: "absolute",
              left,
              top: 0,
              width: 8,
              height: 100,
              borderRadius: 8,
              background: "linear-gradient(90deg, #777A7D, #24272B)",
              transform: `rotate(${left < 100 ? -10 : 10}deg)`,
              transformOrigin: "bottom",
            }}
          />
        ))}

        {/* STATUS LIGHT */}
        <div
          style={{
            position: "absolute",
            bottom: 25,
            left: 35,
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: accent,
            boxShadow: "0 0 12px rgba(201,149,85,0.4)",
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: 42,
            left: 35,
            color: "#E9E6DF",
            fontSize: 12,
            letterSpacing: 2,
          }}
        >
          ROUTER
        </div>
      </div>

      {/* CONNECTION LABELS */}
      <div
        style={{
          position: "absolute",
          top: 1245,
          left: 0,
          width: "100%",
          display: "flex",
          justifyContent: "space-around",
          fontSize: 14,
          letterSpacing: 3,
          color: "#A8A9A6",
        }}
      >
        <div>YOUR DEVICE</div>
        <div style={{ color: accent }}>NETWORK</div>
      </div>

      {/* BOTTOM EXPLANATION */}
      <div
        style={{
          position: "absolute",
          top: 1430,
          width: "100%",
          padding: "0 75px",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 25,
            fontWeight: 700,
            lineHeight: 1.35,
          }}
        >
          A REQUEST LEAVES
          <br />
          YOUR DEVICE.
        </div>

        <div
          style={{
            marginTop: 25,
            fontSize: 17,
            color: "#A8A9A6",
            letterSpacing: 1.5,
            lineHeight: 1.7,
          }}
        >
          THROUGH WI-FI OR
          <br />
          A MOBILE NETWORK.
        </div>
      </div>
    </AbsoluteFill>
  );
};
