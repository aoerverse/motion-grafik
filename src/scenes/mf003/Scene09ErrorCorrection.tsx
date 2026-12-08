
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

const SIZE = 25;

const finder = (x: number, y: number, ox: number, oy: number) => {
  const dx = x - ox;
  const dy = y - oy;

  if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return null;

  return (
    dx === 0 ||
    dx === 6 ||
    dy === 0 ||
    dy === 6 ||
    (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4)
  );
};

const isDark = (x: number, y: number) => {
  const a = finder(x, y, 0, 0);
  const b = finder(x, y, 18, 0);
  const c = finder(x, y, 0, 18);

  if (a !== null) return a;
  if (b !== null) return b;
  if (c !== null) return c;

  return (x * 17 + y * 31 + x * y * 7) % 13 < 6;
};

const damagedRegion = (x: number, y: number) =>
  x >= 13 && x <= 19 && y >= 10 && y <= 17;

const modules = Array.from({ length: SIZE * SIZE }, (_, i) => {
  const x = i % SIZE;
  const y = Math.floor(i / SIZE);

  return {
    id: i,
    x,
    y,
    dark: isDark(x, y),
    damaged: damagedRegion(x, y),
    delay: ((x * 7 + y * 11 + x * y) % 35) * 1.2,
  };
});

const Scene09ErrorCorrection = () => {
  const frame = useCurrentFrame();

  const qrIn = reveal(frame, 5, 40);
  const damage = reveal(frame, 95, 145);
  const conceal = reveal(frame, 145, 180);
  const redundancy = reveal(frame, 190, 245);
  const recovery = reveal(frame, 270, 340);
  const finalText = reveal(frame, 355, 395);
  const fadeOut = reveal(frame, 420, 450);

  const scale = interpolate(
    frame,
    [0, 50, 120, 190, 250, 330, 390, 450],
    [0.75, 0.95, 1.08, 1.0, 1.12, 1.0, 0.92, 0.9],
    clamp
  );

  const pulse = 1 + Math.sin(frame * 0.16) * 0.025;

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
            "linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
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
        <span>EP 002 / 009</span>
      </div>

      {/* Heading */}
      <div
        style={{
          position: "absolute",
          top: 185,
          left: 75,
          opacity: reveal(frame, 0, 30) * (1 - fadeOut),
        }}
      >
        <div
          style={{
            fontSize: 13,
            letterSpacing: 5,
            color: "#929AA4",
            marginBottom: 15,
          }}
        >
          BUILT-IN RESILIENCE
        </div>

        <div
          style={{
            fontSize: 39,
            fontWeight: 700,
            letterSpacing: -1.5,
          }}
        >
          EVEN WHEN PARTS ARE LOST.
        </div>
      </div>

      {/* Main QR */}
      <div
        style={{
          position: "absolute",
          top: 440,
          left: "50%",
          width: 400,
          height: 400,
          padding: 13,
          display: "grid",
          gridTemplateColumns: `repeat(${SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${SIZE}, 1fr)`,
          gap: 2,
          background: "#DDE0E4",
          boxShadow: "0 30px 90px rgba(0,0,0,0.55)",
          transform: `translate(-50%, -50%) scale(${scale * pulse})`,
          opacity: qrIn * (1 - fadeOut),
        }}
      >
        {modules.map((module) => {
          const isDamaged = module.damaged;

          const damageProgress = reveal(
            frame,
            95 + module.delay,
            120 + module.delay
          );

          const recoverProgress = reveal(
            frame,
            270 + module.delay,
            310 + module.delay
          );

          let opacity = 1;

          if (isDamaged) {
            opacity = 1 - damageProgress + recoverProgress;
            opacity = Math.min(1, opacity);
          }

          return (
            <div
              key={module.id}
              style={{
                background: module.dark ? "#17191D" : "#F4F5F6",
                opacity: Math.max(0, opacity),
                transform: isDamaged
                  ? `scale(${1 - damageProgress * 0.35 + recoverProgress * 0.35})`
                  : "scale(1)",
                boxShadow:
                  isDamaged && recovery > 0
                    ? "0 0 8px rgba(255,255,255,0.25)"
                    : "none",
              }}
            />
          );
        })}
      </div>

      {/* Damage overlay */}
      <div
        style={{
          position: "absolute",
          top: 310,
          left: "50%",
          width: 125,
          height: 125,
          background:
            "linear-gradient(145deg, #0B0C0E, #30343B)",
          transform: `translate(8px, 30px) rotate(-12deg) scale(${conceal})`,
          opacity: conceal * (1 - recovery),
          boxShadow: "0 20px 45px rgba(0,0,0,0.55)",
          border: "1px solid rgba(255,255,255,0.15)",
        }}
      />

      {/* Damage indicators */}
      <div
        style={{
          position: "absolute",
          top: 610,
          left: 680,
          width: 160,
          height: 1,
          background: "#E3E6EA",
          transform: `scaleX(${damage})`,
          transformOrigin: "left",
          opacity: damage * (1 - recovery),
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 620,
          left: 690,
          color: "#C5CAD1",
          fontSize: 12,
          letterSpacing: 2,
          opacity: damage * (1 - recovery),
        }}
      >
        DAMAGED DATA
      </div>

      {/* Redundancy data blocks */}
      <div
        style={{
          position: "absolute",
          top: 880,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "center",
          gap: 10,
          opacity: redundancy * (1 - recovery),
        }}
      >
        {Array.from({ length: 8 }, (_, i) => {
          const progress = reveal(frame, 190 + i * 5, 220 + i * 5);

          return (
            <div
              key={i}
              style={{
                width: 65,
                height: 38,
                background: i % 2 === 0 ? "#E3E6EA" : "#777F89",
                opacity: progress,
                transform: `translateY(${(1 - progress) * 25}px)`,
              }}
            />
          );
        })}
      </div>

      {/* Recovery visualization */}
      <div
        style={{
          position: "absolute",
          top: 940,
          left: 80,
          right: 80,
          textAlign: "center",
          opacity: recovery * (1 - finalText),
        }}
      >
        <div
          style={{
            color: "#929AA4",
            fontSize: 13,
            letterSpacing: 4,
          }}
        >
          ERROR CORRECTION
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            marginTop: 12,
          }}
        >
          MISSING INFORMATION RECONSTRUCTED
        </div>
      </div>

      {/* Final statement */}
      <div
        style={{
          position: "absolute",
          bottom: 235,
          left: 80,
          right: 80,
          textAlign: "center",
          opacity: finalText * (1 - fadeOut),
          transform: `translateY(${interpolate(frame, [355, 395], [25, 0], clamp)}px)`,
        }}
      >
        <div
          style={{
            fontSize: 13,
            letterSpacing: 5,
            color: "#929AA4",
            marginBottom: 16,
          }}
        >
          DATA RECOVERED
        </div>

        <div
          style={{
            fontSize: 43,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          STILL READABLE.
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
        <span>09 — ERROR CORRECTION</span>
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

export default Scene09ErrorCorrection;
