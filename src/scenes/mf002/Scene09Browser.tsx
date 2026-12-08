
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

const codeLines = [
  { text: "<html>", color: AMBER, width: 65 },
  { text: "  <head>", color: BLUE, width: 100 },
  { text: "    <title>My Website</title>", color: IVORY, width: 220 },
  { text: "  </head>", color: BLUE, width: 95 },
  { text: "  <body>", color: BLUE, width: 95 },
  { text: "    <h1>Hello World</h1>", color: AMBER, width: 195 },
  { text: "    <p>Welcome to my page</p>", color: IVORY, width: 230 },
  { text: "  </body>", color: BLUE, width: 95 },
  { text: "</html>", color: AMBER, width: 75 },
];

export const Scene09Browser: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({
    frame: frame - 5,
    fps,
    config: { damping: 18 },
  });

  const codeIn = spring({
    frame: frame - 28,
    fps,
    config: { damping: 18, stiffness: 55 },
  });

  const transformProgress = interpolate(frame, [65, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const browserIn = spring({
    frame: frame - 135,
    fps,
    config: { damping: 17, stiffness: 60 },
  });

  const closingIn = interpolate(frame, [175, 205], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [190, 209], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraZoom = interpolate(frame, [0, 110, 185], [0.95, 1.03, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = Math.sin(frame * 0.07) * 0.5 + 0.5;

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
      {/* ATMOSPHERE */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, #343536 0%, #25272A 42%, #17191C 80%, #111315 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 180,
          top: 600,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "rgba(100,134,168,0.08)",
          filter: "blur(150px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          right: -150,
          top: 700,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "rgba(201,149,85,0.07)",
          filter: "blur(140px)",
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
          09 / THE BROWSER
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
          FROM CODE
          <br />
          TO EXPERIENCE.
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

      {/* MAIN TRANSFORMATION */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 470,
          width: 1080,
          height: 1000,
          transform: `scale(${cameraZoom})`,
          transformOrigin: "50% 45%",
        }}
      >
        {/* CODE PANEL */}
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 100,
            width: 440,
            height: 470,
            padding: 25,
            boxSizing: "border-box",
            border: "1px solid rgba(100,134,168,0.4)",
            borderRadius: 12,
            background:
              "linear-gradient(145deg, rgba(43,47,50,0.98), rgba(24,27,30,0.98))",
            boxShadow: "0 30px 75px rgba(0,0,0,0.4)",
            opacity: codeIn * (1 - transformProgress * 0.7),
            transform: `translateX(${-transformProgress * 100}px) scale(${1 - transformProgress * 0.12})`,
          }}
        >
          {/* EDITOR TOP BAR */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              borderBottom: "1px solid rgba(233,230,223,0.12)",
              paddingBottom: 17,
              marginBottom: 22,
            }}
          >
            {[AMBER, "#777A7D", "#9B9B94"].map((color, i) => (
              <div
                key={i}
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: color,
                  opacity: 0.85,
                }}
              />
            ))}

            <div
              style={{
                marginLeft: 12,
                color: MUTED,
                fontSize: 11,
                letterSpacing: 2,
              }}
            >
              INDEX.HTML
            </div>
          </div>

          {/* CODE LINES */}
          {codeLines.map((line, i) => {
            const lineIn = interpolate(
              frame,
              [35 + i * 5, 48 + i * 5],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            );

            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  height: 35,
                  opacity: lineIn,
                  transform: `translateX(${(1 - lineIn) * 15}px)`,
                }}
              >
                <div
                  style={{
                    width: 28,
                    fontSize: 11,
                    color: "#777A7D",
                  }}
                >
                  {i + 1}
                </div>

                <div
                  style={{
                    color: line.color,
                    fontSize: 13,
                    letterSpacing: 0.4,
                    whiteSpace: "pre",
                  }}
                >
                  {line.text}
                </div>
              </div>
            );
          })}

          <div
            style={{
              position: "absolute",
              bottom: 22,
              left: 25,
              color: BLUE,
              fontSize: 10,
              letterSpacing: 2,
            }}
          >
            HTML / DOCUMENT STRUCTURE
          </div>
        </div>

        {/* TRANSFORMATION LIGHT */}
        <div
          style={{
            position: "absolute",
            left: 485,
            top: 285,
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: `rgba(201,149,85,${0.04 + pulse * 0.07})`,
            filter: "blur(35px)",
            opacity: transformProgress,
          }}
        />

        {/* TRANSFORMATION PARTICLES */}
        {Array.from({ length: 14 }).map((_, i) => {
          const progress = interpolate(
            frame,
            [65 + i * 2, 150 + i * 2],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 490 + progress * 90 + Math.sin(i * 2) * 35,
                top: 260 + i * 17 - progress * 45,
                width: i % 3 === 0 ? 7 : 4,
                height: i % 3 === 0 ? 7 : 4,
                borderRadius: "50%",
                background: i % 2 === 0 ? AMBER : BLUE,
                boxShadow: `0 0 12px ${i % 2 === 0 ? AMBER : BLUE}`,
                opacity: progress * (1 - progress) * 3,
              }}
            />
          );
        })}

        {/* BROWSER WINDOW */}
        <div
          style={{
            position: "absolute",
            left: 555,
            top: 115,
            width: 445,
            height: 470,
            borderRadius: 12,
            overflow: "hidden",
            background: "#E9E6DF",
            boxShadow:
              "0 35px 90px rgba(0,0,0,0.5), 0 0 35px rgba(201,149,85,0.12)",
            opacity: browserIn,
            transform: `translateX(${(1 - browserIn) * 100}px) scale(${0.88 + browserIn * 0.12})`,
          }}
        >
          {/* BROWSER CHROME */}
          <div
            style={{
              height: 48,
              background: "#D4D0C6",
              display: "flex",
              alignItems: "center",
              padding: "0 15px",
              gap: 7,
            }}
          >
            {[AMBER, "#999991", "#8D9B8B"].map((color, i) => (
              <div
                key={i}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: color,
                }}
              />
            ))}

            <div
              style={{
                marginLeft: 12,
                flex: 1,
                height: 24,
                borderRadius: 5,
                background: "#E9E6DF",
                display: "flex",
                alignItems: "center",
                paddingLeft: 10,
                color: "#777A7D",
                fontSize: 10,
              }}
            >
              example.com
            </div>
          </div>

          {/* RENDERED WEBPAGE */}
          <div
            style={{
              padding: 25,
              color: "#24272B",
              opacity: interpolate(frame, [145, 180], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: 3,
                color: "#A27643",
              }}
            >
              DIGITAL STUDIO
            </div>

            <div
              style={{
                marginTop: 25,
                fontSize: 30,
                fontWeight: 900,
                lineHeight: 1.08,
              }}
            >
              HELLO,
              <br />
              WORLD.
            </div>

            <div
              style={{
                marginTop: 13,
                fontSize: 11,
                lineHeight: 1.6,
                color: "#777A7D",
              }}
            >
              A simple page, built from code
              <br />
              and rendered by your browser.
            </div>

            <div
              style={{
                marginTop: 23,
                width: 115,
                height: 30,
                borderRadius: 3,
                background: "#30383B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: IVORY,
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              EXPLORE MORE
            </div>

            <div
              style={{
                display: "flex",
                gap: 10,
                marginTop: 22,
              }}
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 65,
                    borderRadius: 3,
                    background:
                      i === 1
                        ? "linear-gradient(145deg, #B7A58D, #D7C9AD)"
                        : "linear-gradient(145deg, #B8C0C0, #D3D2C8)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* PROCESS LABEL */}
        <div
          style={{
            position: "absolute",
            left: 330,
            top: 660,
            width: 420,
            textAlign: "center",
            opacity: interpolate(frame, [150, 185], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 3,
              color: AMBER,
            }}
          >
            BROWSER RENDERING
          </div>

          <div
            style={{
              marginTop: 12,
              fontSize: 13,
              color: MUTED,
              letterSpacing: 1,
            }}
          >
            STRUCTURE · STYLE · INTERACTION
          </div>
        </div>
      </div>

      {/* BOTTOM COPY */}
      <div
        style={{
          position: "absolute",
          left: 65,
          right: 65,
          bottom: 130,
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
          CODE BECOMES
          <br />
          SOMETHING YOU CAN SEE.
        </div>

        <div
          style={{
            marginTop: 17,
            color: MUTED,
            fontSize: 14,
            letterSpacing: 1.2,
          }}
        >
          THE BROWSER TURNS WEB RESOURCES INTO A PAGE.
        </div>
      </div>
    </AbsoluteFill>
  );
};
