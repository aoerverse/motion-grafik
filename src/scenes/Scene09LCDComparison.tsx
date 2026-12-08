
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

export const Scene09LCDComparison: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const exit = interpolate(frame, [130, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const reveal = interpolate(frame, [20, 55], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const fade = entrance * exit;

  const panels = [
    {
      name: "LCD",
      subtitle: "BACKLIGHT TECHNOLOGY",
      color: "#DCEBFF",
      border: "#536477",
      description: "BACKLIGHT REMAINS ON",
      type: "lcd",
    },
    {
      name: "AMOLED",
      subtitle: "SELF-EMISSIVE TECHNOLOGY",
      color: "#00E5FF",
      border: "#00AFC7",
      description: "BLACK PIXELS TURN OFF",
      type: "amoled",
    },
  ];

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
      {/* Heading */}
      <div
        style={{
          position: "absolute",
          top: 180,
          width: "90%",
          textAlign: "center",
          color: "#FFFFFF",
          fontSize: 62,
          fontWeight: 900,
          letterSpacing: 4,
          opacity: fade,
        }}
      >
        LCD <span style={{ color: "#69788D" }}>VS</span> AMOLED
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          top: 275,
          color: "#7F8DA3",
          fontSize: 20,
          letterSpacing: 4,
          opacity: fade,
        }}
      >
        TWO DIFFERENT WAYS TO DISPLAY LIGHT
      </div>

      {/* Comparison panels */}
      {panels.map((panel, index) => {
        const top = index === 0 ? 360 : 900;

        return (
          <div
            key={panel.name}
            style={{
              position: "absolute",
              top,
              width: 760,
              height: 390,
              borderRadius: 26,
              backgroundColor: "#080C14",
              border: `2px solid ${panel.border}`,
              boxShadow:
                panel.type === "amoled"
                  ? "0 0 28px rgba(0,229,255,0.10)"
                  : "0 0 20px rgba(180,210,255,0.06)",
              overflow: "hidden",
              opacity: fade * reveal,
              transform: `translateY(${interpolate(
                reveal,
                [0, 1],
                [35, 0]
              )}px)`,
            }}
          >
            {/* Panel label */}
            <div
              style={{
                position: "absolute",
                top: 22,
                left: 28,
                color: panel.color,
                fontSize: 30,
                fontWeight: 900,
                letterSpacing: 3,
                zIndex: 5,
              }}
            >
              {panel.name}
            </div>

            <div
              style={{
                position: "absolute",
                top: 62,
                left: 30,
                color: "#8995A8",
                fontSize: 15,
                letterSpacing: 2,
                zIndex: 5,
              }}
            >
              {panel.subtitle}
            </div>

            {/* Display image */}
            <div
              style={{
                position: "absolute",
                left: 45,
                right: 45,
                top: 110,
                height: 190,
                borderRadius: 14,
                overflow: "hidden",
                backgroundColor: "#000000",
                border: "1px solid #293344",
              }}
            >
              {/* Bright content area */}
              <div
                style={{
                  position: "absolute",
                  left: "8%",
                  top: "15%",
                  width: "35%",
                  height: "70%",
                  borderRadius: 12,
                  background:
                    "radial-gradient(circle at 40% 40%, #FFFFFF, #00B8FF 30%, #174B83 70%, #07111F)",
                  boxShadow:
                    panel.type === "amoled"
                      ? "0 0 30px rgba(0,229,255,0.3)"
                      : "0 0 25px rgba(150,200,255,0.25)",
                }}
              />

              {/* Dark content area */}
              <div
                style={{
                  position: "absolute",
                  right: "8%",
                  top: "15%",
                  width: "35%",
                  height: "70%",
                  borderRadius: 12,
                  backgroundColor: "#000000",
                  boxShadow:
                    panel.type === "lcd"
                      ? `inset 0 0 ${18 * reveal}px rgba(170,195,230,0.20), 0 0 ${12 * reveal}px rgba(170,195,230,0.10)`
                      : "none",
                }}
              />

              {/* LCD backlight layer visualization */}
              {panel.type === "lcd" && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(90deg, rgba(150,190,255,0.06), transparent 50%, rgba(150,190,255,0.10))",
                    pointerEvents: "none",
                  }}
                />
              )}
            </div>

            {/* Explanation */}
            <div
              style={{
                position: "absolute",
                bottom: 24,
                width: "100%",
                textAlign: "center",
                color: panel.color,
                fontSize: 21,
                fontWeight: 800,
                letterSpacing: 2,
              }}
            >
              {panel.description}
            </div>
          </div>
        );
      })}

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          color: "#65738A",
          fontSize: 17,
          letterSpacing: 3,
          opacity: fade,
        }}
      >
        SIMPLIFIED DISPLAY TECHNOLOGY COMPARISON
      </div>
    </AbsoluteFill>
  );
};
