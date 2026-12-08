
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";

const SIZE = 21;

const createMatrix = () => {
  const matrix = Array.from({ length: SIZE }, () =>
    Array(SIZE).fill(false)
  );

  // Decorative data pattern
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const value = (x * 13 + y * 7 + x * y * 3) % 11;
      matrix[y][x] = value < 5;
    }
  }

  // Finder patterns
  const finder = (startX: number, startY: number) => {
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        const outer =
          x === 0 || x === 6 || y === 0 || y === 6;
        const inner =
          x >= 2 && x <= 4 && y >= 2 && y <= 4;

        matrix[startY + y][startX + x] = outer || inner;
      }
    }
  };

  finder(0, 0);
  finder(14, 0);
  finder(0, 14);

  // Timing patterns
  for (let i = 8; i < 13; i++) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
  }

  // Alignment-like pattern
  for (let y = 16; y <= 18; y++) {
    for (let x = 16; x <= 18; x++) {
      matrix[y][x] =
        x === 16 || x === 18 || y === 16 || y === 18 ||
        (x === 17 && y === 17);
    }
  }

  return matrix;
};

const MATRIX = createMatrix();

const Scene03Structure: React.FC = () => {
  const frame = useCurrentFrame();

  const boardIn = interpolate(frame, [0, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gridReveal = interpolate(frame, [65, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const finderReveal = interpolate(frame, [155, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dataReveal = interpolate(frame, [225, 290], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraScale = interpolate(frame, [0, 100, 250, 449], [0.82, 1, 1.04, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const boardOpacity = interpolate(frame, [0, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeLabel =
    frame < 155
      ? "A GRID OF MODULES"
      : frame < 225
      ? "POSITION DETECTION"
      : "ENCODED INFORMATION";

  const activeDescription =
    frame < 155
      ? "A QR code is built from a precise arrangement of small squares."
      : frame < 225
      ? "Special patterns help a scanner locate and orient the code."
      : "The remaining modules carry the encoded data.";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#101114",
        color: "#F4F4F2",
        fontFamily: "Arial, Helvetica, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 43%, #292B2F 0%, #17181B 42%, #101114 78%)",
        }}
      />

      {/* Editorial header */}
      <div
        style={{
          position: "absolute",
          top: 105,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          color: "#85878B",
          fontSize: 19,
          letterSpacing: 4,
        }}
      >
        <span>AOERVERSE / EXPLAINED</span>
        <span>03 — STRUCTURE</span>
      </div>

      {/* Main title */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 80,
          right: 80,
          opacity: interpolate(frame, [10, 45], [0, 1], {
            extrapolateRight: "clamp",
          }),
          transform: `translateY(${interpolate(frame, [10, 45], [25, 0], {
            extrapolateRight: "clamp",
          })}px)`,
        }}
      >
        <div
          style={{
            fontSize: 19,
            color: "#A8AAAE",
            letterSpacing: 6,
            marginBottom: 22,
          }}
        >
          NOT RANDOM PIXELS
        </div>

        <div
          style={{
            fontSize: 72,
            lineHeight: 1.05,
            fontWeight: 700,
            letterSpacing: -3,
          }}
        >
          THE HIDDEN
          <br />
          <span style={{ color: "#9FA2A7" }}>GRID.</span>
        </div>
      </div>

      {/* QR board */}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: "50%",
          width: 650,
          height: 650,
          transform: `translate(-50%, -50%) scale(${cameraScale}) perspective(1200px) rotateX(8deg) rotateZ(-3deg)`,
          opacity: boardOpacity,
        }}
      >
        {/* Board shadow and surface */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#D8D9D7",
            borderRadius: 14,
            padding: 22,
            boxShadow: "0 35px 80px rgba(0,0,0,0.4)",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${SIZE}, 1fr)`,
              gridTemplateRows: `repeat(${SIZE}, 1fr)`,
              gap: 3,
              width: "100%",
              height: "100%",
            }}
          >
            {MATRIX.flatMap((row, y) =>
              row.map((dark, x) => {
                const isFinder =
                  (x < 7 && y < 7) ||
                  (x >= 14 && y < 7) ||
                  (x < 7 && y >= 14);

                const isTiming =
                  (y === 6 && x >= 8 && x <= 12) ||
                  (x === 6 && y >= 8 && y <= 12);

                const show =
                  isFinder
                    ? finderReveal > 0
                    : isTiming
                    ? gridReveal > 0
                    : dataReveal > 0;

                return (
                  <div
                    key={`${x}-${y}`}
                    style={{
                      backgroundColor: dark && show ? "#151619" : "#C7C8C6",
                      borderRadius: 2,
                      opacity: isFinder
                        ? finderReveal
                        : isTiming
                        ? gridReveal
                        : dataReveal,
                    }}
                  />
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Highlight labels */}
      <div
        style={{
          position: "absolute",
          top: 1190,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          opacity: interpolate(frame, [140, 180], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div>
          <div
            style={{
              fontSize: 18,
              letterSpacing: 4,
              color: "#A6A8AC",
            }}
          >
            FINDER PATTERNS
          </div>
          <div
            style={{
              width: 130,
              height: 2,
              marginTop: 14,
              background: "#E5E5E3",
            }}
          />
        </div>

        <div style={{ textAlign: "right" }}>
          <div
            style={{
              fontSize: 18,
              letterSpacing: 4,
              color: "#A6A8AC",
            }}
          >
            DATA MODULES
          </div>
          <div
            style={{
              width: 130,
              height: 2,
              marginTop: 14,
              marginLeft: "auto",
              background: "#E5E5E3",
            }}
          />
        </div>
      </div>

      {/* Bottom information */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 185,
        }}
      >
        <div
          style={{
            fontSize: 20,
            color: "#A6A8AC",
            letterSpacing: 5,
            marginBottom: 18,
          }}
        >
          {activeLabel}
        </div>

        <div
          style={{
            fontSize: 29,
            lineHeight: 1.45,
            color: "#E1E2E0",
            maxWidth: 850,
          }}
        >
          {activeDescription}
        </div>

        <div
          style={{
            marginTop: 35,
            width: "100%",
            height: 2,
            background: "#37393D",
          }}
        >
          <div
            style={{
              width: `${gridReveal * 35 + finderReveal * 25 + dataReveal * 40}%`,
              height: "100%",
              background: "#D8D9D7",
            }}
          />
        </div>
      </div>

      {/* Scene number */}
      <div
        style={{
          position: "absolute",
          bottom: 90,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 17,
          letterSpacing: 4,
          color: "#77797D",
        }}
      >
        <span>HOW QR CODES STORE INFORMATION</span>
        <span>03 / 10</span>
      </div>
    </AbsoluteFill>
  );
};

export default Scene03Structure;
