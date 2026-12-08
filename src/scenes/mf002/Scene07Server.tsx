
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

export const Scene07Server: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({
    frame: frame - 5,
    fps,
    config: { damping: 18 },
  });

  const rackIn = spring({
    frame: frame - 30,
    fps,
    config: { damping: 20, stiffness: 55 },
  });

  const focusIn = spring({
    frame: frame - 105,
    fps,
    config: { damping: 18, stiffness: 55 },
  });

  const processProgress = interpolate(frame, [100, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const closingIn = interpolate(frame, [245, 285], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [280, 299], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraZoom = interpolate(frame, [0, 120, 260], [0.9, 1.02, 1.13], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = Math.sin(frame * 0.075) * 0.5 + 0.5;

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
      {/* SERVER ROOM ATMOSPHERE */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, #37383A 0%, #25282B 38%, #17191C 78%, #101214 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 450,
          left: 250,
          width: 700,
          height: 850,
          borderRadius: "50%",
          background: "rgba(100,134,168,0.09)",
          filter: "blur(170px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 850,
          left: 650,
          width: 400,
          height: 450,
          borderRadius: "50%",
          background: "rgba(201,149,85,0.08)",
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
          zIndex: 20,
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
          07 / SERVER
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
          THE HEART
          <br />
          OF THE
          <br />
          NETWORK.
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

      {/* SERVER ROOM */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 430,
          width: 1080,
          height: 1050,
          transform: `scale(${cameraZoom})`,
          transformOrigin: "50% 45%",
        }}
      >
        {/* FLOOR PERSPECTIVE */}
        <svg
          viewBox="0 0 1080 1050"
          width="100%"
          height="100%"
          style={{ position: "absolute" }}
        >
          <path
            d="M 0 820 L 1080 820 L 1250 1100 L -170 1100 Z"
            fill="#1B1E20"
            opacity="0.65"
          />

          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1={540 + (i - 6) * 55}
              y1="820"
              x2={540 + (i - 6) * 180}
              y2="1100"
              stroke="#777A7D"
              strokeWidth="1"
              opacity="0.18"
            />
          ))}

          {[0, 1, 2, 3].map((i) => (
            <line
              key={`floor-${i}`}
              x1="0"
              y1={850 + i * 60}
              x2="1080"
              y2={850 + i * 60}
              stroke="#777A7D"
              strokeWidth="1"
              opacity="0.12"
            />
          ))}
        </svg>

        {/* BACKGROUND SERVER RACKS */}
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 45 + i * 215;
          const distanceScale = i === 2 ? 1.08 : 0.82;
          const opacity = i === 2 ? 0.85 : 0.42;

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: 125 + (i % 2) * 55,
                width: 155,
                height: 590,
                opacity: opacity * rackIn,
                transform: `scale(${distanceScale})`,
                transformOrigin: "top center",
                border: "1px solid rgba(180,180,175,0.28)",
                background:
                  "linear-gradient(90deg, #171A1C, #303336 48%, #171A1C)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
                padding: 12,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  color: MUTED,
                  letterSpacing: 2,
                  marginBottom: 12,
                }}
              >
                SERVER RACK
              </div>

              {Array.from({ length: 9 }).map((_, j) => (
                <div
                  key={j}
                  style={{
                    height: 43,
                    marginBottom: 8,
                    border: "1px solid rgba(200,200,190,0.16)",
                    background: "linear-gradient(90deg, #202326, #34383A)",
                    display: "flex",
                    alignItems: "center",
                    padding: "0 8px",
                    gap: 7,
                  }}
                >
                  <div
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background:
                        (j + i) % 3 === 0 ? AMBER : BLUE,
                      boxShadow: `0 0 8px ${
                        (j + i) % 3 === 0 ? AMBER : BLUE
                      }`,
                      opacity: 0.4 + pulse * 0.6,
                    }}
                  />

                  <div
                    style={{
                      height: 3,
                      flex: 1,
                      background: "#777A7D",
                      opacity: 0.35,
                    }}
                  />
                </div>
              ))}
            </div>
          );
        })}

        {/* SELECTED SERVER */}
        <div
          style={{
            position: "absolute",
            left: 350,
            top: 235,
            width: 380,
            height: 570,
            opacity: focusIn,
            transform: `translateY(${(1 - focusIn) * 50}px) scale(${0.92 + focusIn * 0.08})`,
            border: "1px solid rgba(201,149,85,0.55)",
            borderRadius: 8,
            background:
              "linear-gradient(145deg, rgba(49,51,51,0.98), rgba(21,24,26,0.99))",
            boxShadow:
              "0 40px 100px rgba(0,0,0,0.6), 0 0 45px rgba(201,149,85,0.12)",
            padding: 25,
            boxSizing: "border-box",
          }}
        >
          {/* SERVER TOP */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 25,
            }}
          >
            <div
              style={{
                color: AMBER,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: 3,
              }}
            >
              SERVER NODE
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                color: "#B7C5B2",
                fontSize: 10,
                letterSpacing: 1,
              }}
            >
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#9CB98D",
                  boxShadow: "0 0 10px #9CB98D",
                }}
              />
              ONLINE
            </div>
          </div>

          {/* SERVER MODULES */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              style={{
                height: 55,
                marginBottom: 12,
                padding: "0 14px",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                gap: 13,
                border: "1px solid rgba(233,230,223,0.12)",
                background: "linear-gradient(90deg, #202427, #303336)",
              }}
            >
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: i % 2 === 0 ? AMBER : BLUE,
                  boxShadow: `0 0 12px ${i % 2 === 0 ? AMBER : BLUE}`,
                  opacity: 0.5 + pulse * 0.5,
                }}
              />

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 10,
                    color: MUTED,
                    letterSpacing: 2,
                  }}
                >
                  COMPUTE MODULE {i + 1}
                </div>

                <div
                  style={{
                    marginTop: 7,
                    width: `${35 + ((i * 17) % 55)}%`,
                    height: 3,
                    background: i % 2 === 0 ? AMBER : BLUE,
                    opacity: 0.65,
                  }}
                />
              </div>

              <div
                style={{
                  fontSize: 9,
                  color: MUTED,
                  letterSpacing: 1,
                }}
              >
                ACTIVE
              </div>
            </div>
          ))}

          {/* PROCESSING STATUS */}
          <div
            style={{
              marginTop: 17,
              display: "flex",
              justifyContent: "space-between",
              color: MUTED,
              fontSize: 10,
              letterSpacing: 2,
            }}
          >
            <span>PROCESSING REQUEST</span>
            <span style={{ color: AMBER }}>
              {Math.round(processProgress * 100)}%
            </span>
          </div>

          <div
            style={{
              marginTop: 10,
              height: 4,
              background: "#45484A",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${processProgress * 100}%`,
                background: AMBER,
                boxShadow: `0 0 12px ${AMBER}`,
              }}
            />
          </div>
        </div>

        {/* REQUEST ENTERING THE SERVER */}
        <div
          style={{
            position: "absolute",
            left: 115,
            top: 490,
            width: 225,
            height: 2,
            background:
              "linear-gradient(90deg, transparent, rgba(100,134,168,0.8))",
            opacity: interpolate(frame, [60, 115], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 320 + processProgress * 20,
            top: 483,
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: BLUE,
            boxShadow: `0 0 20px ${BLUE}`,
            opacity: 1 - processProgress * 0.5,
          }}
        />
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
          zIndex: 20,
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
            fontSize: 30,
            fontWeight: 800,
            lineHeight: 1.25,
            letterSpacing: -0.5,
          }}
        >
          THE SERVER
          <br />
          PROCESSES YOUR REQUEST.
        </div>

        <div
          style={{
            marginTop: 18,
            color: MUTED,
            fontSize: 14,
            letterSpacing: 1.2,
          }}
        >
          IT FINDS THE DATA AND PREPARES A RESPONSE.
        </div>
      </div>
    </AbsoluteFill>
  );
};
