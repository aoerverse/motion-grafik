
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const brandIn = spring({
    frame: frame - 5,
    fps,
    config: { damping: 18 },
  });

  const phoneIn = spring({
    frame: frame - 15,
    fps,
    config: { damping: 15, stiffness: 75 },
  });

  const titleIn = spring({
    frame: frame - 105,
    fps,
    config: { damping: 16, stiffness: 85 },
  });

  const ripple = interpolate(frame, [65, 115], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [190, 209], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = Math.sin(frame * 0.045) * 0.5 + 0.5;

  const particles = Array.from({ length: 16 }, (_, i) => ({
    x: (i * 173) % 1080,
    y: (i * 257) % 1920,
    size: (i % 3) + 2,
    speed: (i % 3) + 0.5,
  }));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#17191C",
        color: "#E9E6DF",
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
        opacity: fadeOut,
      }}
    >
      {/* GRAPHITE BACKGROUND */}
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(
              ellipse at 50% 42%,
              #303033 0%,
              #222427 38%,
              #17191C 75%,
              #111315 100%
            )
          `,
        }}
      />

      {/* WARM ATMOSPHERIC LIGHT */}
      <div
        style={{
          position: "absolute",
          top: 430,
          left: 170,
          width: 740,
          height: 850,
          borderRadius: "50%",
          background: "rgba(201,149,85,0.075)",
          filter: "blur(150px)",
          transform: `scale(${1 + pulse * 0.06})`,
        }}
      />

      {/* SUBTLE SECONDARY LIGHT */}
      <div
        style={{
          position: "absolute",
          top: 650,
          left: 350,
          width: 400,
          height: 600,
          borderRadius: "50%",
          background: "rgba(100,134,168,0.055)",
          filter: "blur(130px)",
        }}
      />

      {/* SUBTLE BACKGROUND PARTICLES */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.x,
            top: (p.y - frame * p.speed + 1920) % 1920,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: i % 3 === 0 ? "#C99555" : "#A8A9A6",
            opacity: 0.12 + pulse * 0.08,
          }}
        />
      ))}

      {/* BRAND IDENTITY */}
      <div
        style={{
          position: "absolute",
          top: 145,
          width: "100%",
          textAlign: "center",
          opacity: brandIn,
          transform: `translateY(${interpolate(
            brandIn,
            [0, 1],
            [-20, 0]
          )}px)`,
        }}
      >
        <div
          style={{
            fontSize: 27,
            fontWeight: 900,
            letterSpacing: 9,
            color: "#E9E6DF",
          }}
        >
          AOER
          <span style={{ color: "#C99555" }}>VERSE</span>
        </div>

        <div
          style={{
            marginTop: 14,
            color: "#A8A9A6",
            fontSize: 14,
            letterSpacing: 5,
          }}
        >
          BEYOND WHAT YOU SEE
        </div>
      </div>

      {/* SUBTLE ORBITAL RINGS */}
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
        {[0, 1, 2].map((i) => {
          const scale = interpolate(
            frame - 45 - i * 18,
            [0, 100],
            [0.3, 1.8],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          const opacity = interpolate(
            frame - 45 - i * 18,
            [0, 20, 100],
            [0, 0.22, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          return (
            <circle
              key={i}
              cx="540"
              cy="870"
              r="190"
              fill="none"
              stroke="#C99555"
              strokeWidth="1.5"
              opacity={opacity}
              transform={`translate(540 870) scale(${scale}) translate(-540 -870)`}
            />
          );
        })}
      </svg>

      {/* SMARTPHONE BODY */}
      <div
        style={{
          position: "absolute",
          top: 535,
          left: "50%",
          marginLeft: -215,
          width: 430,
          height: 700,
          borderRadius: 48,
          padding: 12,
          boxSizing: "border-box",
          background:
            "linear-gradient(135deg, #A6A29A 0%, #53565A 25%, #292C30 65%, #77736B 100%)",
          border: "2px solid rgba(201,149,85,0.35)",
          boxShadow: `
            0 35px 90px rgba(0,0,0,0.55),
            0 0 35px rgba(201,149,85,0.08)
          `,
          opacity: phoneIn,
          transform: `
            translateY(${interpolate(phoneIn, [0, 1], [90, 0])}px)
            scale(${interpolate(phoneIn, [0, 1], [0.88, 1])})
            rotateX(${interpolate(phoneIn, [0, 1], [8, 0])}deg)
          `,
        }}
      >
        {/* PHONE SCREEN */}
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 36,
            background: "#E9E6DF",
            overflow: "hidden",
            position: "relative",
            color: "#202124",
          }}
        >
          {/* SCREEN TOP BAR */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 36,
              background: "#24272B",
            }}
          />

          {/* BROWSER INTERFACE */}
          <div
            style={{
              position: "absolute",
              top: 65,
              left: 25,
              right: 25,
              height: 48,
              borderRadius: 12,
              background: "#FFFFFF",
              border: "1px solid #D6D3CC",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#55585B",
              fontSize: 16,
              letterSpacing: 1.5,
            }}
          >
            example.com
          </div>

          {/* WEBSITE CONTENT */}
          <div
            style={{
              position: "absolute",
              top: 155,
              left: 35,
              right: 35,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: 3,
                color: "#A27643",
              }}
            >
              DIGITAL WORLD
            </div>

            <div
              style={{
                marginTop: 25,
                fontSize: 35,
                fontWeight: 800,
                lineHeight: 1.2,
                color: "#202124",
              }}
            >
              EXPLORE
              <br />
              WHAT'S
              <br />
              POSSIBLE.
            </div>

            {/* WEBSITE IMAGE AREA */}
            <div
              style={{
                marginTop: 25,
                height: 130,
                borderRadius: 14,
                background:
                  "linear-gradient(135deg, #34383C, #62615B 55%, #A17B50)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 20,
                  left: 20,
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  border: "1px solid rgba(233,230,223,0.3)",
                }}
              />
            </div>

            {/* WEBSITE TEXT */}
            <div
              style={{
                marginTop: 25,
                height: 8,
                width: "90%",
                borderRadius: 10,
                background: "#B7B3AA",
              }}
            />

            <div
              style={{
                marginTop: 12,
                height: 8,
                width: "65%",
                borderRadius: 10,
                background: "#C9C5BC",
              }}
            />

            <div
              style={{
                marginTop: 30,
                width: 125,
                height: 38,
                borderRadius: 8,
                background: "#24272B",
              }}
            />
          </div>
        </div>
      </div>

      {/* TOUCH RIPPLE */}
      <div
        style={{
          position: "absolute",
          top: 830,
          left: "50%",
          marginLeft: -55,
          width: 110,
          height: 110,
          borderRadius: "50%",
          border: "1.5px solid #C99555",
          opacity: interpolate(ripple, [0, 0.25, 1], [0, 0.5, 0]),
          transform: `scale(${interpolate(ripple, [0, 1], [0.3, 2.8])})`,
        }}
      />

      {/* MAIN HEADLINE */}
      <div
        style={{
          position: "absolute",
          top: 1350,
          width: "100%",
          padding: "0 45px",
          boxSizing: "border-box",
          textAlign: "center",
          opacity: titleIn,
          transform: `translateY(${interpolate(
            titleIn,
            [0, 1],
            [45, 0]
          )}px)`,
        }}
      >
        <div
          style={{
            fontSize: 60,
            lineHeight: 1.12,
            fontWeight: 900,
            letterSpacing: -2,
            color: "#E9E6DF",
          }}
        >
          SATU KETUKAN.
          <br />
          <span style={{ color: "#C99555" }}>
            DUNIA TERHUBUNG.
          </span>
        </div>

        <div
          style={{
            marginTop: 27,
            fontSize: 20,
            color: "#A8A9A6",
            letterSpacing: 4,
          }}
        >
          BAGAIMANA INTERNET BEKERJA?
        </div>
      </div>
    </AbsoluteFill>
  );
};
