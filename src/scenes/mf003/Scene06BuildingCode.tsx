
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const SIZE = 15;

const matrix = Array.from({ length: SIZE * SIZE }, (_, i) => {
  const x = i % SIZE;
  const y = Math.floor(i / SIZE);

  const finder =
    (x < 5 && y < 5) ||
    (x >= 10 && y < 5) ||
    (x < 5 && y >= 10);

  if (finder) {
    const lx = x < 5 ? x : x - 10;
    const ly = y < 5 ? y : y - 10;

    return (
      lx === 0 ||
      lx === 4 ||
      ly === 0 ||
      ly === 4 ||
      (lx === 2 && ly === 2)
    );
  }

  return ((x * 7 + y * 11 + x * y) % 9) < 4;
});

const Scene06BuildingCode: React.FC = () => {
  const frame = useCurrentFrame();

  const intro = interpolate(frame, [0, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  const finderProgress = interpolate(frame, [45, 115], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const structureProgress = interpolate(frame, [125, 205], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dataProgress = interpolate(frame, [215, 315], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const finalProgress = interpolate(frame, [330, 395], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stage =
    frame < 125
      ? "01 / POSITION MARKERS"
      : frame < 215
      ? "02 / GRID STRUCTURE"
      : frame < 330
      ? "03 / DATA MODULES"
      : "04 / COMPLETE PATTERN";

  const description =
    frame < 125
      ? "Three key markers establish the foundation of the code."
      : frame < 215
      ? "A precise grid creates the framework for digital information."
      : frame < 330
      ? "Data modules fill the remaining available space."
      : "Every module now has a defined place.";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#101114",
        color: "#F2F2EF",
        fontFamily: "Arial, Helvetica, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, #292B2E 0%, #17181B 48%, #101114 100%)",
        }}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 105,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 18,
          letterSpacing: 4,
          color: "#85878B",
        }}
      >
        <span>AOERVERSE / EXPLAINED</span>
        <span>06 — ASSEMBLY</span>
      </div>

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 80,
          opacity: intro,
          transform: `translateY(${(1 - intro) * 20}px)`,
        }}
      >
        <div
          style={{
            fontSize: 19,
            letterSpacing: 6,
            color: "#A8AAAE",
            marginBottom: 22,
          }}
        >
          EVERY SQUARE HAS A PURPOSE
        </div>

        <div
          style={{
            fontSize: 76,
            lineHeight: 1.03,
            fontWeight: 700,
            letterSpacing: -3,
          }}
        >
          BUILDING
          <br />
          <span style={{ color: "#A5A7AB" }}>THE CODE.</span>
        </div>
      </div>

      {/* QR assembly */}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: "50%",
          width: 610,
          height: 610,
          transform: `translate(-50%, -50%) scale(${interpolate(
            frame,
            [0, 120, 395, 449],
            [0.85, 1, 1.04, 1],
            { extrapolateRight: "clamp" }
          )})`,
          padding: 24,
          boxSizing: "border-box",
          backgroundColor: "#DADBD8",
          borderRadius: 8,
          boxShadow: "0 25px 55px rgba(0,0,0,0.3)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${SIZE}, 1fr)`,
            gap: 4,
            width: "100%",
            height: "100%",
          }}
        >
          {matrix.map((dark, i) => {
            const x = i % SIZE;
            const y = Math.floor(i / SIZE);

            const isFinder =
              (x < 5 && y < 5) ||
              (x >= 10 && y < 5) ||
              (x < 5 && y >= 10);

            const isStructure =
              x === 7 || y === 7 || x === 6 || y === 6;

            const visible = isFinder
              ? finderProgress
              : isStructure
              ? structureProgress
              : dataProgress;

            return (
              <div
                key={i}
                style={{
                  backgroundColor:
                    dark && visible > 0 ? "#17181A" : "#C6C7C5",
                  opacity: visible,
                  borderRadius: 2,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Assembly progress */}
      <div
        style={{
          position: "absolute",
          top: 1190,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 16,
          letterSpacing: 3,
          color: "#A8AAAE",
        }}
      >
        <span>ASSEMBLY PROGRESS</span>
        <span>
          {Math.round(
            finderProgress * 25 +
            structureProgress * 30 +
            dataProgress * 45
          )}
          %
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1225,
          left: 80,
          right: 80,
          height: 3,
          backgroundColor: "#393B3F",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${
              finderProgress * 25 +
              structureProgress * 30 +
              dataProgress * 45
            }%`,
            backgroundColor: "#E0E1DE",
          }}
        />
      </div>

      {/* Explanation */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 190,
        }}
      >
        <div
          style={{
            fontSize: 18,
            letterSpacing: 5,
            color: "#A8AAAE",
            marginBottom: 18,
          }}
        >
          {stage}
        </div>

        <div
          style={{
            fontSize: 28,
            lineHeight: 1.45,
            color: "#E1E2E0",
            maxWidth: 850,
          }}
        >
          {description}
        </div>

        <div
          style={{
            marginTop: 20,
            fontSize: 16,
            letterSpacing: 4,
            color: "#A5A7AB",
            opacity: finalProgress,
          }}
        >
          PATTERN ASSEMBLY COMPLETE
        </div>
      </div>

      {/* Footer */}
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
        <span>06 / 10</span>
      </div>
    </AbsoluteFill>
  );
};

export default Scene06BuildingCode;
