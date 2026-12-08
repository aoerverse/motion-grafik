
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

const COLORS = [
  "#FF1744",
  "#00E676",
  "#2979FF",
];

export const Scene07MagicOfBlack: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 22], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const exit = interpolate(frame, [105, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [8, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [8, 30], [25, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [25, 45], [0, 1], {
    extrapolateRight: "clamp",
  });

  const gridScale = interpolate(frame, [0, 25, 100], [0.88, 1, 1.04], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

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
      {/* Ambient light */}
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,229,255,0.08), transparent 70%)",
          opacity: 1 - interpolate(frame, [55, 100], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* Pixel grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: 20,
          transform: `scale(${gridScale})`,
          opacity: entrance * exit,
        }}
      >
        {Array.from({ length: 25 }).map((_, index) => {
          const row = Math.floor(index / 5);
          const col = index % 5;

          const color = COLORS[(row + col) % COLORS.length];
          const delay = row * 5 + col * 2;

          const pixelLight = interpolate(
            frame,
            [48 + delay, 78 + delay],
            [1, 0],
            {
              easing: Easing.inOut(Easing.cubic),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          return (
            <div
              key={index}
              style={{
                width: 90,
                height: 90,
                borderRadius: 14,
                backgroundColor: color,
                opacity: pixelLight,
                boxShadow: `
                  0 0 ${35 * pixelLight}px ${color},
                  0 0 ${70 * pixelLight}px ${color}55
                `,
                border: `1px solid ${color}`,
                transform: `scale(${0.94 + pixelLight * 0.06})`,
              }}
            />
          );
        })}
      </div>

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 245,
          width: "90%",
          textAlign: "center",
          color: "#FFFFFF",
          fontSize: 68,
          fontWeight: 900,
          letterSpacing: 5,
          lineHeight: 1.2,
          opacity: titleOpacity * exit,
          transform: `translateY(${titleY}px)`,
          textShadow: "0 0 30px rgba(255,255,255,0.18)",
        }}
      >
        THE MAGIC
        <br />
        OF BLACK
      </div>

      {/* Explanation */}
      <div
        style={{
          position: "absolute",
          bottom: 260,
          textAlign: "center",
          opacity: subtitleOpacity * exit,
        }}
      >
        <div
          style={{
            color: "#00E5FF",
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: 4,
          }}
        >
          PIXELS TURN OFF
        </div>

        <div
          style={{
            color: "#8993A5",
            fontSize: 19,
            letterSpacing: 2,
            marginTop: 16,
          }}
        >
          NO LIGHT EMISSION
        </div>
      </div>
    </AbsoluteFill>
  );
};
