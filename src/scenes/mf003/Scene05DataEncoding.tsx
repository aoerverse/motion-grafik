
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const reveal = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

const FinderPattern = ({
  frame,
  delay,
  size = 150,
}: {
  frame: number;
  delay: number;
  size?: number;
}) => {
  const progress = reveal(frame, delay, delay + 35);
  const rotation = interpolate(
    frame,
    [delay, delay + 35, delay + 65],
    [-35, 0, 0],
    clamp
  );

  const pulse =
    1 + Math.sin(Math.max(0, frame - delay) * 0.12) * 0.025;

  return (
    <div
      style={{
        width: size,
        height: size,
        padding: size * 0.14,
        boxSizing: "border-box",
        background: "#17191D",
        opacity: progress,
        transform: `rotate(${rotation}deg) scale(${progress * pulse})`,
        boxShadow: "0 20px 45px rgba(0,0,0,0.45)",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#E9EBEE",
          padding: "19%",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "#17191D",
          }}
        />
      </div>
    </div>
  );
};

const CornerMarker = ({
  x,
  y,
  frame,
  delay,
}: {
  x: number;
  y: number;
  frame: number;
  delay: number;
}) => {
  const progress = reveal(frame, delay, delay + 25);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 55,
        height: 55,
        opacity: progress,
        borderLeft: "2px solid #F0F2F4",
        borderTop: "2px solid #F0F2F4",
      }}
    />
  );
};

const Scene04FinderPatterns = () => {
  const frame = useCurrentFrame();

  const first = reveal(frame, 25, 65);
  const second = reveal(frame, 80, 120);
  const third = reveal(frame, 135, 175);
  const detection = reveal(frame, 190, 245);
  const frameBox = reveal(frame, 245, 290);
  const finalText = reveal(frame, 325, 365);
  const fadeOut = reveal(frame, 420, 450);

  const zoom = interpolate(
    frame,
    [0, 50, 110, 175, 230, 300, 380, 450],
    [0.75, 1, 1.12, 1.0, 1.16, 0.92, 0.88, 0.9],
    clamp
  );

  const scanY = interpolate(frame, [190, 245], [0, 430], clamp);

  const scanOpacity =
    reveal(frame, 185, 200) * (1 - reveal(frame, 245, 260));

  const markers = [
    { x: 155, y: 0, delay: 250 },
    { x: 690, y: 0, delay: 270 },
    { x: 155, y: 535, delay: 290 },
  ];

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 42%, #292D33 0%, #17191D 52%, #0B0C0E 100%)",
        color: "#F2F3F4",
        overflow: "hidden",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      {/* Background grid */}
      <AbsoluteFill
        style={{
          opacity: 0.09,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
        durationInFrames={446}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 90,
          left: 70,
          right: 70,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 13,
          letterSpacing: 3,
          color: "#AEB4BC",
        }}
      >
        <span>AOERVERSE ORIGINAL</span>
        <span>EP 002 / 004</span>
      </div>

      {/* Heading */}
      <div
        style={{
          position: "absolute",
          top: 190,
          left: 75,
          opacity: reveal(frame, 0, 35) * (1 - fadeOut),
        }}
      >
        <div
          style={{
            color: "#929AA4",
            fontSize: 13,
            letterSpacing: 5,
            marginBottom: 16,
          }}
        >
          THE VISUAL ANCHORS
        </div>
        <div
          style={{
            fontSize: 39,
            fontWeight: 700,
            letterSpacing: -1.5,
          }}
        >
          THREE POINTS.
          <br />
          ONE REFERENCE.
        </div>
      </div>

      {/* Main finder pattern composition */}
      <div
        style={{
          position: "absolute",
          top: 450,
          left: "50%",
          width: 850,
          height: 590,
          transform: `translate(-50%, -50%) scale(${zoom})`,
        }}
      >
        {/* QR background plate */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(145deg, #DDE0E4, #AEB4BC)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
            opacity: reveal(frame, 10, 50) * (1 - fadeOut),
          }}
        />

        {/* Decorative data modules */}
        {Array.from({ length: 100 }, (_, i) => {
          const x = (i % 10) * 77 + 30;
          const y = Math.floor(i / 10) * 55 + 20;
          const visible = reveal(frame, 15 + (i % 20), 45 + (i % 20));

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 13 + (i % 3) * 4,
                height: 13 + (i % 3) * 4,
                background: "#252930",
                opacity: visible * 0.16,
              }}
            />
          );
        })}

        {/* Three finder patterns */}
        <div
          style={{
            position: "absolute",
            left: 45,
            top: 35,
          }}
        >
          <FinderPattern frame={frame} delay={25} size={150} />
        </div>

        <div
          style={{
            position: "absolute",
            right: 45,
            top: 35,
          }}
        >
          <FinderPattern frame={frame} delay={80} size={150} />
        </div>

        <div
          style={{
            position: "absolute",
            left: 45,
            bottom: 35,
          }}
        >
          <FinderPattern frame={frame} delay={135} size={150} />
        </div>

        {/* Scanner line */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: scanY,
            height: 3,
            background: "#FFFFFF",
            opacity: scanOpacity,
            boxShadow:
              "0 0 15px rgba(255,255,255,0.9), 0 0 45px rgba(255,255,255,0.45)",
          }}
        />

        {/* Detection frame */}
        <div
          style={{
            position: "absolute",
            left: 155,
            top: 0,
            width: 535,
            height: 535,
            border: "1px solid rgba(255,255,255,0.8)",
            opacity: detection,
            transform: `scale(${0.9 + detection * 0.1})`,
          }}
        />

        {/* Corner markers */}
        {markers.map((marker, index) => (
          <CornerMarker
            key={index}
            x={marker.x}
            y={marker.y}
            frame={frame}
            delay={marker.delay}
          />
        ))}
      </div>

      {/* Detection connection lines */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          opacity: frameBox * (1 - fadeOut),
        }}
      >
        <path
          d="M 230 610 L 850 610 L 230 1190 Z"
          fill="none"
          stroke="rgba(255,255,255,0.7)"
          strokeWidth="1.5"
          strokeDasharray="8 8"
          strokeDashoffset={interpolate(
            frame,
            [245, 300],
            [350, 0],
            clamp
          )}
        />
      </svg>

      {/* Explanation label */}
      <div
        style={{
          position: "absolute",
          bottom: 245,
          left: 80,
          right: 80,
          opacity: finalText * (1 - fadeOut),
          transform: `translateY(${interpolate(
            frame,
            [325, 365],
            [25, 0],
            clamp
          )}px)`,
        }}
      >
        <div
          style={{
            fontSize: 14,
            letterSpacing: 4,
            color: "#929AA4",
            marginBottom: 15,
          }}
        >
          FINDER PATTERNS
        </div>

        <div
          style={{
            fontSize: 32,
            lineHeight: 1.2,
            fontWeight: 700,
          }}
        >
          HELP THE SCANNER
          <br />
          FIND THE CODE.
        </div>

        <div
          style={{
            marginTop: 15,
            fontSize: 17,
            color: "#AEB4BC",
            lineHeight: 1.5,
          }}
        >
          Position · Orientation · Scale
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 82,
          left: 70,
          right: 70,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 12,
          letterSpacing: 2,
          color: "#777F89",
          opacity: 1 - fadeOut,
        }}
      >
        <span>BEYOND WHAT YOU SEE.</span>
        <span>04 — FINDER PATTERNS</span>
      </div>

      {/* Transition */}
      <AbsoluteFill
        style={{
          background: "#101114",
          opacity: fadeOut,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export default Scene04FinderPatterns;
