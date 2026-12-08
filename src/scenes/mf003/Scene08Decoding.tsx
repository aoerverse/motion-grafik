
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const bits = [
  "01001000",
  "01000101",
  "01001100",
  "01001100",
  "01001111",
  "00100000",
  "01010111",
  "01001111",
  "01010010",
  "01001100",
  "01000100",
];

const Scene08Decoding: React.FC = () => {
  const frame = useCurrentFrame();

  const intro = interpolate(frame, [0, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  const binaryProgress = interpolate(frame, [65, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const byteProgress = interpolate(frame, [180, 260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textProgress = interpolate(frame, [280, 355], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const finalProgress = interpolate(frame, [370, 425], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const visibleBits = Math.floor(binaryProgress * bits.length);

  const stage =
    frame < 180
      ? "01 / BINARY"
      : frame < 280
      ? "02 / BYTE GROUPS"
      : frame < 370
      ? "03 / CHARACTER MAPPING"
      : "04 / MESSAGE RESTORED";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#101114",
        color: "#F1F1EE",
        fontFamily: "Arial, Helvetica, sans-serif",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, #292B2E 0%, #17181B 50%, #101114 100%)",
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
          color: "#85878B",
          fontSize: 18,
          letterSpacing: 4,
        }}
      >
        <span>AOERVERSE / EXPLAINED</span>
        <span>08 — DECODING</span>
      </div>

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 80,
          opacity: intro,
          transform: `translateY(${(1 - intro) * 22}px)`,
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
          FROM PATTERNS TO MEANING
        </div>

        <div
          style={{
            fontSize: 78,
            lineHeight: 1.02,
            fontWeight: 700,
            letterSpacing: -3,
          }}
        >
          THE
          <br />
          <span style={{ color: "#A5A7AB" }}>REVEAL.</span>
        </div>
      </div>

      {/* Binary data */}
      <div
        style={{
          position: "absolute",
          top: 650,
          left: 80,
          right: 80,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 25,
            color: "#A8AAAE",
            fontSize: 17,
            letterSpacing: 4,
          }}
        >
          <span>RAW DATA STREAM</span>
          <span>0 / 1</span>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            minHeight: 190,
          }}
        >
          {bits.map((byte, index) => (
            <div
              key={index}
              style={{
                padding: "12px 14px",
                backgroundColor:
                  index < visibleBits ? "#DADBD8" : "#292B2E",
                color: index < visibleBits ? "#17181A" : "#77797D",
                fontSize: 19,
                fontWeight: 700,
                letterSpacing: 2,
                borderRadius: 3,
                opacity: interpolate(
                  frame,
                  [65 + index * 5, 80 + index * 5],
                  [0.25, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }
                ),
              }}
            >
              {byte}
            </div>
          ))}
        </div>
      </div>

      {/* Conversion line */}
      <div
        style={{
          position: "absolute",
          top: 920,
          left: 80,
          right: 80,
          height: 2,
          backgroundColor: "#414347",
        }}
      >
        <div
          style={{
            width: `${byteProgress * 100}%`,
            height: "100%",
            backgroundColor: "#E0E1DE",
          }}
        />
      </div>

      {/* Character mapping */}
      <div
        style={{
          position: "absolute",
          top: 975,
          left: 80,
          right: 80,
          opacity: byteProgress,
        }}
      >
        <div
          style={{
            fontSize: 17,
            letterSpacing: 4,
            color: "#A8AAAE",
            marginBottom: 25,
          }}
        >
          BYTE TO CHARACTER
        </div>

        <div
          style={{
            display: "flex",
            gap: 9,
            flexWrap: "wrap",
          }}
        >
          {"HELLO WORLD".split("").map((char, index) => (
            <div
              key={index}
              style={{
                width: 48,
                height: 55,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#292B2E",
                border: "1px solid #55575B",
                color: "#E4E5E2",
                fontSize: 25,
                fontWeight: 700,
                opacity: interpolate(
                  frame,
                  [200 + index * 7, 220 + index * 7],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }
                ),
              }}
            >
              {char === " " ? "·" : char}
            </div>
          ))}
        </div>
      </div>

      {/* Final message */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 260,
          opacity: finalProgress,
          transform: `translateY(${(1 - finalProgress) * 20}px)`,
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
          THE MESSAGE WAS THERE ALL ALONG
        </div>

        <div
          style={{
            fontSize: 66,
            fontWeight: 700,
            letterSpacing: -2,
          }}
        >
          HELLO WORLD<span style={{ color: "#A5A7AB" }}>.</span>
        </div>
      </div>

      {/* Stage indicator */}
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
        <span>{stage}</span>
        <span>08 / 10</span>
      </div>
    </AbsoluteFill>
  );
};

export default Scene08Decoding;
