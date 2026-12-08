
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const SIZE = 17;

const createMatrix = () => {
  return Array.from({ length: SIZE * SIZE }, (_, i) => {
    const x = i % SIZE;
    const y = Math.floor(i / SIZE);

    const inFinder =
      (x < 5 && y < 5) ||
      (x >= 12 && y < 5) ||
      (x < 5 && y >= 12);

    if (inFinder) {
      const localX = x < 5 ? x : x - 12;
      const localY = y < 5 ? y : y - 12;

      return (
        localX === 0 ||
        localX === 4 ||
        localY === 0 ||
        localY === 4 ||
        (localX === 2 && localY === 2)
      );
    }

    return ((x * 7 + y * 11 + x * y) % 9) < 4;
  });
};

const MATRIX = createMatrix();

const Scene07Scanning: React.FC = () => {
  const frame = useCurrentFrame();

  const intro = interpolate(frame, [0, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scanY = interpolate(frame, [55, 245], [-10, 110], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scanProgress = interpolate(frame, [55, 245], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const detect = interpolate(frame, [250, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const decode = interpolate(frame, [310, 365], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const finish = interpolate(frame, [390, 435], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stage =
    frame < 250
      ? "IMAGE CAPTURE"
      : frame < 310
      ? "PATTERN DETECTED"
      : frame < 390
      ? "MODULE SAMPLING"
      : "READY TO DECODE";

  const description =
    frame < 250
      ? "The scanner captures the pattern as a digital image."
      : frame < 310
      ? "Position markers help locate the code inside the frame."
      : frame < 390
      ? "Each square is sampled and interpreted as a binary value."
      : "The captured pattern is now ready for decoding.";

  const bracketStyle: React.CSSProperties = {
    position: "absolute",
    width: 42,
    height: 42,
    borderColor: "#F0F0ED",
    borderStyle: "solid",
    opacity: detect,
  };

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
        <span>07 — SCANNING</span>
      </div>

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 80,
          right: 80,
          opacity: intro,
          transform: `translateY(${(1 - intro) * 25}px)`,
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
          THE MOMENT OF RECOGNITION
        </div>

        <div
          style={{
            fontSize: 76,
            lineHeight: 1.02,
            fontWeight: 700,
            letterSpacing: -3,
          }}
        >
          THE
          <br />
          <span style={{ color: "#A5A7AB" }}>SCAN.</span>
        </div>
      </div>

      {/* Scanner frame */}
      <div
        style={{
          position: "absolute",
          top: 700,
          left: "50%",
          width: 690,
          height: 690,
          transform: "translateX(-50%)",
          border: "1px solid #55575B",
          backgroundColor: "#17181A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: intro,
        }}
      >
        {/* QR card */}
        <div
          style={{
            position: "relative",
            width: 470,
            height: 470,
            padding: 18,
            boxSizing: "border-box",
            backgroundColor: "#E0E1DE",
            borderRadius: 5,
            boxShadow: "0 18px 35px rgba(0,0,0,0.28)",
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
            {MATRIX.map((dark, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: dark ? "#17181A" : "#E0E1DE",
                }}
              />
            ))}
          </div>

          {/* Scan line */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: `${scanY}%`,
              height: 3,
              backgroundColor: "#55585D",
              boxShadow: "0 0 12px rgba(255,255,255,0.25)",
              opacity: frame >= 55 && frame <= 245 ? 1 : 0,
            }}
          />
        </div>

        {/* Detection corners */}
        <div
          style={{
            ...bracketStyle,
            top: 85,
            left: 85,
            borderWidth: "3px 0 0 3px",
          }}
        />
        <div
          style={{
            ...bracketStyle,
            top: 85,
            right: 85,
            borderWidth: "3px 3px 0 0",
          }}
        />
        <div
          style={{
            ...bracketStyle,
            bottom: 85,
            left: 85,
            borderWidth: "0 0 3px 3px",
          }}
        />
        <div
          style={{
            ...bracketStyle,
            bottom: 85,
            right: 85,
            borderWidth: "0 3px 3px 0",
          }}
        />

        {/* Detection status */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 30,
            fontSize: 14,
            letterSpacing: 3,
            color: "#B7B9BC",
          }}
        >
          {detect > 0.5 ? "TARGET LOCKED" : "SEARCHING"}
        </div>
      </div>

      {/* Sampling indicator */}
      <div
        style={{
          position: "absolute",
          top: 1435,
          left: 80,
          right: 80,
          opacity: decode,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 16,
            letterSpacing: 3,
            color: "#A8AAAE",
          }}
        >
          <span>MODULE SAMPLING</span>
          <span>{Math.round(decode * 100)}%</span>
        </div>

        <div
          style={{
            height: 3,
            marginTop: 18,
            backgroundColor: "#383A3E",
          }}
        >
          <div
            style={{
              width: `${decode * 100}%`,
              height: "100%",
              backgroundColor: "#E0E1DE",
            }}
          />
        </div>
      </div>

      {/* Bottom explanation */}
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
            fontSize: 19,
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
            marginTop: 25,
            fontSize: 16,
            letterSpacing: 4,
            color: "#929499",
            opacity: finish,
          }}
        >
          IMAGE → BINARY → INFORMATION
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
        <span>07 / 10</span>
      </div>
    </AbsoluteFill>
  );
};

export default Scene07Scanning;
