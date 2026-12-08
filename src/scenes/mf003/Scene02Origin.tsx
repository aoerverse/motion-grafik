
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

const bars = Array.from({ length: 43 }, (_, i) => ({
  id: i,
  width: [3, 5, 2, 7, 3, 4, 2][i % 7],
  height: 150 + ((i * 17) % 45),
}));

const modules = Array.from({ length: 17 * 17 }, (_, i) => {
  const x = i % 17;
  const y = Math.floor(i / 17);
  return {
    id: i,
    x,
    y,
    active: (x * 13 + y * 7 + x * y) % 5 < 2,
  };
});

const Scene02Origin = () => {
  const frame = useCurrentFrame();

  const barcodeIn = reveal(frame, 5, 45);
  const scan = interpolate(frame, [45, 115], [-180, 600], clamp);
  const transform = reveal(frame, 105, 190);
  const yearIn = reveal(frame, 185, 230);
  const qrIn = reveal(frame, 230, 300);
  const infoIn = reveal(frame, 310, 355);
  const fadeOut = reveal(frame, 420, 450);

  const barcodeOut = 1 - reveal(frame, 105, 155);

  const yearY = interpolate(frame, [185, 230], [70, 0], clamp);

  const qrRotation = interpolate(
    frame,
    [230, 280, 340, 420],
    [18, -8, 3, 0],
    clamp
  );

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
      {/* Background technical grid */}
      <AbsoluteFill
        style={{
          opacity: 0.1,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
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
        <span>EP 002 / 002</span>
      </div>

      {/* Industrial background lines */}
      <div
        style={{
          position: "absolute",
          top: 390,
          left: 80,
          width: 920,
          height: 1,
          background: "rgba(255,255,255,0.14)",
          transform: `scaleX(${reveal(frame, 20, 80)})`,
          transformOrigin: "left",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 760,
          left: 80,
          width: 920,
          height: 1,
          background: "rgba(255,255,255,0.14)",
          transform: `scaleX(${reveal(frame, 70, 130)})`,
          transformOrigin: "left",
        }}
      />

      {/* Barcode */}
      <div
        style={{
          position: "absolute",
          top: 400,
          left: "50%",
          width: 850,
          height: 220,
          transform: "translateX(-50%)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 5,
          opacity: barcodeIn * barcodeOut,
        }}
      >
        {bars.map((bar, index) => {
          const progress = reveal(frame, 5 + index * 1.7, 35 + index * 1.7);

          return (
            <div
              key={bar.id}
              style={{
                width: bar.width,
                height: bar.height,
                background: "#E5E7EA",
                transform: `scaleY(${progress})`,
                transformOrigin: "center",
                boxShadow: "0 0 12px rgba(255,255,255,0.08)",
              }}
            />
          );
        })}

        {/* Scanner */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: scan,
            width: 3,
            background: "#FFFFFF",
            opacity: reveal(frame, 40, 50) * (1 - reveal(frame, 110, 120)),
            boxShadow: "0 0 18px #FFFFFF, 0 0 45px rgba(255,255,255,0.4)",
          }}
        />
      </div>

      {/* Barcode to QR transformation */}
      <div
        style={{
          position: "absolute",
          top: 395,
          left: "50%",
          width: 470,
          height: 470,
          transform: `translateX(-50%) rotate(${transform * 45}deg) scale(${transform})`,
          opacity: transform * (1 - reveal(frame, 205, 225)),
          border: "1px solid rgba(255,255,255,0.3)",
        }}
      >
        {Array.from({ length: 9 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${i * 12}%`,
              top: 0,
              bottom: 0,
              width: 2,
              background: "#DDE0E4",
              opacity: 0.35,
              transform: `translateY(${Math.sin(i * 2) * 25}px)`,
            }}
          />
        ))}
      </div>

      {/* Year */}
      <div
        style={{
          position: "absolute",
          top: 290,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: yearIn * (1 - reveal(frame, 350, 390)),
          transform: `translateY(${yearY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 150,
            fontWeight: 700,
            letterSpacing: -8,
            color: "#F1F2F4",
          }}
        >
          1994
        </div>
        <div
          style={{
            fontSize: 15,
            letterSpacing: 6,
            color: "#AEB4BC",
            marginTop: 8,
          }}
        >
          JAPAN
        </div>
      </div>

      {/* QR matrix */}
      <div
        style={{
          position: "absolute",
          top: 390,
          left: "50%",
          width: 360,
          height: 360,
          padding: 12,
          display: "grid",
          gridTemplateColumns: "repeat(17, 1fr)",
          gap: 3,
          background: "#C7CBD1",
          boxShadow: "0 25px 80px rgba(0,0,0,0.5)",
          opacity: qrIn * (1 - reveal(frame, 390, 420)),
          transform: `translateX(-50%) rotate(${qrRotation}deg) scale(${qrIn})`,
        }}
      >
        {modules.map((module) => (
          <div
            key={module.id}
            style={{
              background: module.active ? "#17191D" : "#F1F2F4",
              transform: `scale(${reveal(
                frame,
                225 + module.id % 40,
                250 + module.id % 40
              )})`,
            }}
          />
        ))}
      </div>

      {/* Historical information */}
      <div
        style={{
          position: "absolute",
          bottom: 245,
          left: 85,
          right: 85,
          display: "flex",
          alignItems: "center",
          gap: 25,
          opacity: infoIn * (1 - fadeOut),
          transform: `translateY(${interpolate(frame, [310, 355], [25, 0], clamp)}px)`,
        }}
      >
        <div
          style={{
            width: 3,
            height: 85,
            background: "#DDE0E4",
          }}
        />

        <div>
          <div
            style={{
              fontSize: 15,
              letterSpacing: 4,
              color: "#AEB4BC",
              marginBottom: 12,
            }}
          >
            DEVELOPED BY
          </div>

          <div
            style={{
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            DENSO WAVE
          </div>

          <div
            style={{
              fontSize: 17,
              color: "#9DA4AD",
              marginTop: 8,
            }}
          >
            A new way to identify information
          </div>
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
        <span>02 — THE ORIGIN</span>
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

export default Scene02Origin;
