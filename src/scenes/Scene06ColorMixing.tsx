
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

const COLORS = [
  { name: "RED", color: "#FF354F", x: -220, delay: 0 },
  { name: "GREEN", color: "#00E676", x: 0, delay: 15 },
  { name: "BLUE", color: "#368CFF", x: 220, delay: 30 },
];

export const Scene06ColorMixing: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const exit = interpolate(frame, [155, 180], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const merge = interpolate(frame, [45, 115], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const yellowReveal = interpolate(frame, [75, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const whiteReveal = interpolate(frame, [120, 150], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fade = entrance * exit;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#05070D",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Ambient background */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.07), transparent 70%)",
          opacity: fade,
        }}
      />

      {/* Heading */}
      <div
        style={{
          position: "absolute",
          top: 220,
          color: "#FFFFFF",
          fontSize: 49,
          fontWeight: 900,
          letterSpacing: 4,
          opacity: fade,
          transform: `translateY(${(1 - entrance) * 25}px)`,
        }}
      >
        ADDITIVE COLOR MIXING
      </div>

      {/* RGB light sources */}
      <div
        style={{
          position: "absolute",
          top: 650,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          width: "100%",
          opacity: fade,
        }}
      >
        {COLORS.map((item) => {
          const localEntrance = interpolate(
            frame,
            [item.delay, item.delay + 22],
            [0, 1],
            {
              easing: Easing.out(Easing.cubic),
              extrapolateRight: "clamp",
            },
          );

          const position = interpolate(
            merge,
            [0, 1],
            [item.x, 0],
          );

          return (
            <div
              key={item.name}
              style={{
                width: 125,
                height: 210,
                borderRadius: 65,
                background: `linear-gradient(180deg, ${item.color}, ${item.color}55)`,
                border: `2px solid ${item.color}`,
                boxShadow: `0 0 35px ${item.color}66`,
                opacity: localEntrance * (1 - whiteReveal * 0.8),
                transform: `translateX(${position}px) scale(${0.85 + localEntrance * 0.15})`,
              }}
            />
          );
        })}
      </div>

      {/* Yellow result: red + green */}
      <div
        style={{
          position: "absolute",
          top: 780,
          width: 330,
          height: 330,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,240,120,0.95), rgba(255,190,40,0.4) 35%, transparent 70%)",
          filter: "blur(12px)",
          opacity: yellowReveal * (1 - whiteReveal),
          transform: `scale(${0.6 + yellowReveal * 0.4})`,
        }}
      />

      {/* White combined light */}
      <div
        style={{
          position: "absolute",
          top: 760,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, #FFFFFF 0%, rgba(220,245,255,0.65) 20%, transparent 70%)",
          filter: "blur(10px)",
          opacity: whiteReveal,
          boxShadow: "0 0 80px rgba(255,255,255,0.5)",
        }}
      />

      {/* Result text */}
      <div
        style={{
          position: "absolute",
          bottom: 350,
          textAlign: "center",
          opacity: fade,
        }}
      >
        <div
          style={{
            color: "#FFD740",
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: 4,
            opacity: yellowReveal * (1 - whiteReveal),
          }}
        >
          RED + GREEN = YELLOW
        </div>

        <div
          style={{
            color: "#FFFFFF",
            fontSize: 47,
            fontWeight: 900,
            letterSpacing: 4,
            marginTop: 25,
            opacity: whiteReveal,
            textShadow: "0 0 25px #FFFFFF",
          }}
        >
          RGB = WHITE
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 180,
          color: "#8290A3",
          fontSize: 18,
          letterSpacing: 3,
          opacity: fade,
        }}
      >
        LIGHT MIXES BY ADDITION
      </div>
    </AbsoluteFill>
  );
};
