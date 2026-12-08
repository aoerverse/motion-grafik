
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const Scene10Finale: React.FC = () => {
  const frame = useCurrentFrame();

  const qrIn = interpolate(frame, [0, 45], [0, 1], {
    extrapolateRight: "clamp",
  });

  const reveal = interpolate(frame, [95, 155], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const brandIn = interpolate(frame, [190, 245], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineIn = interpolate(frame, [255, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const outroOpacity = interpolate(frame, [420, 449], [1, 0], {
    extrapolateRight: "clamp",
  });

  const qrScale = interpolate(frame, [0, 150, 210], [0.85, 1, 0.7], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#101114",
        color: "#F2F2EF",
        fontFamily: "Arial, Helvetica, sans-serif",
        overflow: "hidden",
        opacity: outroOpacity,
      }}
    >
      {/* Background */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, #242629 0%, #151619 52%, #101114 100%)",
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
          fontSize: 17,
          letterSpacing: 4,
          color: "#85878B",
        }}
      >
        <span>AOERVERSE ORIGINAL</span>
        <span>EPISODE 002</span>
      </div>

      {/* QR object */}
      <div
        style={{
          position: "absolute",
          top: 550,
          left: "50%",
          width: 300,
          height: 300,
          padding: 14,
          boxSizing: "border-box",
          backgroundColor: "#E0E1DE",
          borderRadius: 5,
          transform: `translateX(-50%) scale(${qrScale})`,
          opacity: qrIn * (1 - reveal * 0.65),
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(11, 1fr)",
            gridTemplateRows: "repeat(11, 1fr)",
            gap: 3,
            width: "100%",
            height: "100%",
          }}
        >
          {Array.from({ length: 121 }, (_, i) => {
            const x = i % 11;
            const y = Math.floor(i / 11);
            const dark = ((x * 7 + y * 5 + x * y) % 9) < 4;

            return (
              <div
                key={i}
                style={{
                  backgroundColor: dark ? "#17181A" : "#E0E1DE",
                  borderRadius: 1,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Revelation */}
      <div
        style={{
          position: "absolute",
          top: 950,
          left: 80,
          right: 80,
          textAlign: "center",
          opacity: reveal,
          transform: `translateY(${(1 - reveal) * 20}px)`,
        }}
      >
        <div
          style={{
            fontSize: 18,
            letterSpacing: 6,
            color: "#A5A7AB",
            marginBottom: 25,
          }}
        >
          MORE THAN BLACK AND WHITE
        </div>

        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: -1,
          }}
        >
          A WORLD OF
          <br />
          INFORMATION.
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          position: "absolute",
          top: 1160,
          left: 180,
          right: 180,
          height: 1,
          backgroundColor: "#55575B",
          transform: `scaleX(${brandIn})`,
          transformOrigin: "center",
        }}
      />

      {/* Brand identity */}
      <div
        style={{
          position: "absolute",
          top: 1240,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: brandIn,
        }}
      >
        <div
          style={{
            fontSize: 19,
            letterSpacing: 7,
            color: "#A5A7AB",
            marginBottom: 18,
          }}
        >
          AV
        </div>

        <div
          style={{
            fontSize: 57,
            fontWeight: 700,
            letterSpacing: 7,
          }}
        >
          AOERVERSE
        </div>

        <div
          style={{
            marginTop: 25,
            fontSize: 18,
            letterSpacing: 5,
            color: "#B8BABD",
            opacity: taglineIn,
          }}
        >
          BEYOND WHAT YOU SEE.
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 15,
          letterSpacing: 3,
          color: "#77797D",
          opacity: brandIn,
        }}
      >
        <span>UNDERSTAND HOW EVERYTHING WORKS.</span>
        <span>AOERVERSE ORIGINAL</span>
      </div>
    </AbsoluteFill>
  );
};

export default Scene10Finale;
