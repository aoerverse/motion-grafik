
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";

const particles = [
  { x: -240, y: -280, color: "#00E5FF", delay: 5 },
  { x: 250, y: -220, color: "#FF1744", delay: 12 },
  { x: -280, y: 150, color: "#2979FF", delay: 18 },
  { x: 280, y: 200, color: "#00FF88", delay: 25 },
  { x: 0, y: -350, color: "#FFD740", delay: 30 },
  { x: 180, y: 320, color: "#FF4081", delay: 35 },
];

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Animasi masuk scene
  const entrance = interpolate(frame, [0, 25], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  // Animasi keluar scene
  const exit = interpolate(frame, [125, 150], [1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Smartphone zoom
  const phoneScale = interpolate(frame, [0, 35, 120, 150], [
    0.72, 1.04, 1.05, 0.94,
  ], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const phoneRotate = interpolate(frame, [0, 35, 150], [
    -8, 0, 2,
  ], {
    extrapolateRight: "clamp",
  });

  const phoneOpacity = interpolate(frame, [0, 18, 135, 150], [
    0, 1, 1, 0,
  ], {
    extrapolateRight: "clamp",
  });

  // Judul masuk dari bawah
  const titleProgress = interpolate(frame, [12, 42], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const titleExit = interpolate(frame, [125, 148], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(titleProgress, [0, 1], [55, 0]);

  // Partikel keluar menjelang akhir
  const particleExit = interpolate(frame, [130, 150], [1, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0A0A0F",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          width: 850,
          height: 850,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,229,255,0.13), transparent 70%)",
          opacity: entrance * exit,
          transform: `scale(${0.8 + entrance * 0.2})`,
        }}
      />

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 180,
          width: "90%",
          textAlign: "center",
          color: "white",
          fontSize: 58,
          fontWeight: 800,
          letterSpacing: 3,
          opacity: titleProgress * titleExit,
          transform: `translateY(${titleY}px)`,
          lineHeight: 1.3,
        }}
      >
        JUTAAN WARNA.
        <br />
        TANPA LAMPU LATAR?
      </div>

      {/* Smartphone */}
      <div
        style={{
          position: "relative",
          width: 390,
          height: 780,
          borderRadius: 65,
          padding: 12,
          background: "linear-gradient(135deg, #777, #171717, #555)",
          border: "3px solid #888",
          boxShadow: "0 0 80px rgba(0,229,255,0.22)",
          opacity: phoneOpacity * exit,
          transform: `scale(${phoneScale}) rotate(${phoneRotate}deg)`,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 52,
            background:
              "radial-gradient(circle at 50% 45%, #162B47, #080B16 65%, #000)",
            border: "2px solid #222",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: 180,
              height: 180,
              borderRadius: "50%",
              background:
                "conic-gradient(#ff1744, #ffd740, #00ff88, #00e5ff, #2979ff, #ff1744)",
              filter: "blur(25px)",
              opacity: 0.85,
              transform: `scale(${1 + Math.sin(frame / 12) * 0.08})`,
            }}
          />
        </div>
      </div>

      {/* Floating RGB particles */}
      {particles.map((particle, index) => {
        const progress = interpolate(
          frame,
          [particle.delay, particle.delay + 90],
          [0, 1],
          {
            extrapolateRight: "clamp",
          },
        );

        const drift = Math.sin((frame + index * 15) / 18) * 12;

        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 18,
              height: 18,
              borderRadius: "50%",
              backgroundColor: particle.color,
              boxShadow: `0 0 30px ${particle.color}`,
              opacity: progress * particleExit,
              transform: `translate(${particle.x * progress}px, ${
                particle.y * progress + drift
              }px)`,
            }}
          />
        );
      })}

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 130,
          color: "#00E5FF",
          fontSize: 24,
          letterSpacing: 6,
          opacity: entrance * exit,
          transform: `translateY(${(1 - entrance) * 25}px)`,
        }}
      >
        MOTION FACTORY
      </div>
    </AbsoluteFill>
  );
};
