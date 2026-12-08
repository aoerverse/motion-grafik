
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

const COLORS = [
  { name: "RED", color: "#FF354F" },
  { name: "GREEN", color: "#00E676" },
  { name: "BLUE", color: "#368CFF" },
];

export const Scene03RGBSubpixels: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const exit = interpolate(frame, [155, 180], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [10, 35], [25, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const groupScale = interpolate(frame, [0, 35, 140], [0.8, 1, 1.04], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#080A12",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          width: 750,
          height: 750,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,229,255,0.09), transparent 70%)",
          opacity: entrance * exit,
        }}
      />

      {/* Heading */}
      <div
        style={{
          position: "absolute",
          top: 220,
          color: "white",
          fontSize: 48,
          fontWeight: 800,
          letterSpacing: 4,
          opacity: entrance * exit,
          transform: `translateY(${titleY}px)`,
        }}
      >
        ONE PIXEL, THREE COLORS
      </div>

      {/* RGB structure */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          transform: `scale(${groupScale})`,
          opacity: entrance * exit,
        }}
      >
        {COLORS.map((item, index) => {
          const reveal = interpolate(
            frame,
            [35 + index * 18, 60 + index * 18],
            [0.15, 1],
            {
              easing: Easing.out(Easing.cubic),
              extrapolateRight: "clamp",
            },
          );

          return (
            <div
              key={item.name}
              style={{
                width: 125,
                height: 390,
                borderRadius: 14,
                background: `linear-gradient(180deg, ${item.color}, ${item.color}99)`,
                opacity: reveal,
                boxShadow: `0 0 28px ${item.color}33`,
                border: `2px solid ${item.color}`,
              }}
            />
          );
        })}
      </div>

      {/* RGB labels */}
      <div
        style={{
          display: "flex",
          gap: 78,
          marginTop: 45,
          opacity: entrance * exit,
        }}
      >
        {COLORS.map((item) => (
          <div
            key={item.name}
            style={{
              width: 125,
              textAlign: "center",
              color: item.color,
              fontSize: 29,
              fontWeight: 800,
              letterSpacing: 3,
            }}
          >
            {item.name}
          </div>
        ))}
      </div>

      {/* Explanation */}
      <div
        style={{
          position: "absolute",
          bottom: 270,
          width: "85%",
          textAlign: "center",
          color: "#A0A7B5",
          fontSize: 25,
          lineHeight: 1.6,
          opacity: entrance * exit,
        }}
      >
        RED · GREEN · BLUE
        <br />
        Combined to create millions of colors.
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 150,
          color: "#536477",
          fontSize: 18,
          letterSpacing: 2,
          opacity: entrance * exit,
        }}
      >
        SIMPLIFIED RGB SUBPIXEL VISUALIZATION
      </div>
    </AbsoluteFill>
  );
};
