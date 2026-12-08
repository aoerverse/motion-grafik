
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

export const Scene02MacroDive: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 22], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const zoom = interpolate(frame, [0, 120], [0.85, 1.35], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const exit = interpolate(frame, [100, 120], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const focusPulse = 1 + Math.sin(frame / 16) * 0.025;

  const pixelColors = ["#00E5FF", "#FF1744", "#00FF88"];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#05070D",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Soft ambient light */}
      <div
        style={{
          position: "absolute",
          width: 850,
          height: 850,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,229,255,0.15), transparent 68%)",
          opacity: entrance * exit,
        }}
      />

      {/* Macro pixel surface */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 76px)",
          gap: 12,
          transform: `scale(${zoom * focusPulse})`,
          opacity: entrance * exit,
        }}
      >
        {Array.from({ length: 49 }).map((_, i) => {
          const row = Math.floor(i / 7);
          const col = i % 7;

          const distance = Math.sqrt(
            Math.pow(row - 3, 2) + Math.pow(col - 3, 2),
          );

          const intensity = interpolate(
            distance,
            [0, 4.25],
            [1, 0.25],
            { extrapolateRight: "clamp" },
          );

          const color = pixelColors[i % 3];

          return (
            <div
              key={i}
              style={{
                width: 76,
                height: 76,
                borderRadius: 9,
                background: color,
                opacity: intensity * 0.8,
                boxShadow: `0 0 ${18 * intensity}px ${color}`,
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            />
          );
        })}
      </div>

      {/* Central focus */}
      <div
        style={{
          position: "absolute",
          width: 230,
          height: 230,
          border: "2px solid rgba(0,229,255,0.65)",
          borderRadius: 18,
          boxShadow: "0 0 35px rgba(0,229,255,0.18)",
          transform: `scale(${focusPulse})`,
          opacity: entrance * exit,
        }}
      />

      {/* Small technical label */}
      <div
        style={{
          position: "absolute",
          bottom: 230,
          color: "#00E5FF",
          fontSize: 23,
          letterSpacing: 6,
          opacity: entrance * exit,
          transform: `translateY(${(1 - entrance) * 20}px)`,
        }}
      >
        ENTERING THE PIXEL WORLD
      </div>
    </AbsoluteFill>
  );
};
