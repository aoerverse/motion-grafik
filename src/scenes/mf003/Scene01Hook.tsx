
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";

const TOTAL_FRAMES = 450;
const GRID_SIZE = 25;

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const smooth = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

const finderCell = (x: number, y: number, ox: number, oy: number) => {
  const dx = x - ox;
  const dy = y - oy;

  if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return null;

  const edge = dx === 0 || dy === 0 || dx === 6 || dy === 6;
  const center = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;

  return edge || center;
};

const isDarkCell = (x: number, y: number) => {
  const finders = [
    finderCell(x, y, 0, 0),
    finderCell(x, y, 18, 0),
    finderCell(x, y, 0, 18),
  ];

  for (const value of finders) {
    if (value !== null) return value;
  }

  // Pola dekoratif QR-like, bukan data QR yang dapat dipindai.
  const value = (x * 17 + y * 31 + x * y * 7) % 13;
  return value < 6 || (x + y) % 7 === 0;
};

const cells = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
  const x = index % GRID_SIZE;
  const y = Math.floor(index / GRID_SIZE);

  return {
    id: index,
    x,
    y,
    dark: isDarkCell(x, y),
    distance: Math.sqrt(
      Math.pow(x - 12, 2) + Math.pow(y - 12, 2)
    ),
  };
});

const Particle = ({
  x,
  y,
  size,
  delay,
  frame,
}: {
  x: number;
  y: number;
  size: number;
  delay: number;
  frame: number;
}) => {
  const progress = smooth(frame, delay, delay + 35);
  const drift = interpolate(frame, [delay, delay + 80], [35, -30], clamp);
  const opacity = progress * (1 - smooth(frame, delay + 65, delay + 95));

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: "#DDE0E4",
        opacity: opacity * 0.7,
        transform: `translateY(${drift}px) rotate(${frame * 2}deg)`,
        boxShadow: "0 0 14px rgba(255,255,255,0.25)",
      }}
    />
  );
};

const QRGraphic = ({ frame }: { frame: number }) => {
  const assembly = smooth(frame, 12, 115);
  const separation = smooth(frame, 175, 205);
  const reassembly = smooth(frame, 235, 285);

  const rotationY = interpolate(
    frame,
    [0, 90, 165, 230, 315, 390, 450],
    [-22, 8, -12, 14, -5, 0, 0],
    clamp
  );

  const rotationX = interpolate(
    frame,
    [0, 90, 165, 230, 315, 390, 450],
    [24, 5, 16, -10, 6, 0, 0],
    clamp
  );

  const scale = interpolate(
    frame,
    [0, 70, 130, 190, 270, 350, 450],
    [0.72, 0.9, 1.05, 0.92, 1.04, 1.0, 0.94],
    clamp
  );

  const scanProgress = smooth(frame, 125, 175);
  const scanOpacity =
    smooth(frame, 115, 125) * (1 - smooth(frame, 175, 190));

  return (
    <div
      style={{
        width: 410,
        height: 410,
        position: "relative",
        perspective: 1100,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -24,
          border: "1px solid rgba(220,225,232,0.18)",
          transform: `rotate(${frame * 0.12}deg)`,
          opacity: 0.5,
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: 18,
          background:
            "linear-gradient(145deg, #F4F5F6 0%, #B9BEC5 45%, #777E88 100%)",
          boxShadow:
            "0 35px 90px rgba(0,0,0,0.6), inset 0 2px 3px rgba(255,255,255,0.8)",
          transformStyle: "preserve-3d",
          transform: `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`,
          borderRadius: 8,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 18,
            display: "grid",
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
            gap: 2,
            background: "#E7E9EC",
            padding: 4,
            transform: `translateZ(${separation * 12}px)`,
          }}
        >
          {cells.map((cell) => {
            const delay = cell.distance * 1.4;
            const progress = smooth(frame, delay, delay + 55);
            const reassembleProgress = smooth(frame, 235, 285);

            const spreadX =
              (cell.x - 12) * 1.5 * (1 - reassembleProgress);
            const spreadY =
              (cell.y - 12) * 1.5 * (1 - reassembleProgress);

            const initialX = (cell.x - 12) * 2.2;
            const initialY = (cell.y - 12) * 2.2;

            const translateX =
              initialX * (1 - progress) + spreadX * separation;
            const translateY =
              initialY * (1 - progress) + spreadY * separation;

            return (
              <div
                key={cell.id}
                style={{
                  background: cell.dark ? "#17191D" : "#F5F6F7",
                  opacity: progress,
                  transform: `translate(${translateX}px, ${translateY}px)`,
                  boxShadow: cell.dark
                    ? "inset 0 1px 1px rgba(255,255,255,0.08)"
                    : "inset 0 1px 1px rgba(255,255,255,0.8)",
                }}
              />
            );
          })}
        </div>

        <div
          style={{
            position: "absolute",
            left: 18,
            right: 18,
            top: 18 + scanProgress * 374,
            height: 3,
            background: "#FFFFFF",
            opacity: scanOpacity,
            boxShadow:
              "0 0 12px rgba(255,255,255,0.9), 0 0 35px rgba(255,255,255,0.55)",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            border: "1px solid rgba(255,255,255,0.35)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
};

export const Scene01Hook = () => {
  const frame = useCurrentFrame();

  const intro = smooth(frame, 0, 35);
  const titleProgress = smooth(frame, 300, 340);
  const subtitleProgress = smooth(frame, 330, 365);

  const titleY = interpolate(
    frame,
    [300, 340],
    [35, 0],
    clamp
  );

  const cameraX = interpolate(
    frame,
    [0, 100, 180, 260, 350, 450],
    [25, -15, 20, -12, 0, -10],
    clamp
  );

  const cameraY = interpolate(
    frame,
    [0, 100, 180, 260, 350, 450],
    [30, -12, 15, -10, 0, -8],
    clamp
  );

  const fadeOut = smooth(frame, 420, 450);

  const particles = [
    { x: 13, y: 25, size: 5, delay: 15 },
    { x: 80, y: 19, size: 7, delay: 35 },
    { x: 20, y: 72, size: 4, delay: 55 },
    { x: 87, y: 69, size: 6, delay: 25 },
    { x: 73, y: 85, size: 4, delay: 65 },
    { x: 11, y: 52, size: 5, delay: 45 },
    { x: 91, y: 43, size: 4, delay: 75 },
    { x: 35, y: 13, size: 5, delay: 85 },
  ];

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 42%, #292D33 0%, #17191D 48%, #0B0C0E 100%)",
        color: "#F2F3F4",
        overflow: "hidden",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      {/* Background grid */}
      <AbsoluteFill
        style={{
          opacity: 0.12,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          transform: `translate(${cameraX}px, ${cameraY}px) scale(1.08)`,
        }}
      />

      {/* Ambient light */}
      <div
        style={{
          position: "absolute",
          width: 650,
          height: 650,
          left: "50%",
          top: "42%",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(210,216,224,0.13), transparent 68%)",
          opacity: intro,
        }}
      />

      {/* Floating fragments */}
      {particles.map((particle, index) => (
        <Particle
          key={index}
          x={particle.x}
          y={particle.y}
          size={particle.size}
          delay={particle.delay}
          frame={frame}
        />
      ))}

      {/* Top editorial label */}
      <div
        style={{
          position: "absolute",
          top: 90,
          left: 70,
          right: 70,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: intro,
          letterSpacing: 3,
          fontSize: 13,
          color: "#AEB4BC",
        }}
      >
        <span>AOERVERSE ORIGINAL</span>
        <span>EP 002 / 001</span>
      </div>

      {/* Main QR object */}
      <div
        style={{
          position: "absolute",
          top: "43%",
          left: "50%",
          transform: `translate(-50%, -50%) translate(${cameraX}px, ${cameraY}px)`,
          opacity: intro,
        }}
      >
        <QRGraphic frame={frame} />
      </div>

      {/* Object measurement lines */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: "72%",
          height: 1,
          background: "rgba(255,255,255,0.22)",
          transform: `scaleX(${smooth(frame, 75, 125)})`,
          transformOrigin: "center",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 72,
          top: "72%",
          fontSize: 11,
          letterSpacing: 2,
          color: "#858C96",
          opacity: smooth(frame, 80, 120) * (1 - titleProgress),
        }}
      >
        DIGITAL INFORMATION / 2D MATRIX
      </div>

      {/* Title */}
      <div
        style={{
          position: "absolute",
          left: 65,
          right: 65,
          bottom: 205,
          textAlign: "center",
          opacity: titleProgress * (1 - fadeOut),
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 15,
            fontWeight: 500,
            letterSpacing: 6,
            color: "#AEB4BC",
            marginBottom: 22,
          }}
        >
          A PATTERN THAT HOLDS INFORMATION
        </div>

        <div
          style={{
            fontSize: 64,
            lineHeight: 0.98,
            fontWeight: 700,
            letterSpacing: -2.5,
            color: "#F4F5F6",
          }}
        >
          HOW QR CODES
          <br />
          STORE INFORMATION
        </div>

        <div
          style={{
            width: 70,
            height: 2,
            margin: "28px auto 0",
            background: "#D9DDE2",
            transform: `scaleX(${subtitleProgress})`,
          }}
        />
      </div>

      {/* Bottom label */}
      <div
        style={{
          position: "absolute",
          bottom: 82,
          left: 70,
          right: 70,
          display: "flex",
          justifyContent: "space-between",
          color: "#777F89",
          fontSize: 12,
          letterSpacing: 2,
          opacity: intro * (1 - fadeOut),
        }}
      >
        <span>BEYOND WHAT YOU SEE.</span>
        <span>01 — THE MYSTERY</span>
      </div>

      {/* Transition to next scene */}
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
