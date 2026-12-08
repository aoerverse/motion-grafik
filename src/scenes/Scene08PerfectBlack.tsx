
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

export const Scene08PerfectBlack: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 28], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const exit = interpolate(frame, [160, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const imageReveal = interpolate(frame, [25, 75], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glow = interpolate(frame, [65, 100, 145], [0, 1, 0.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [8, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  const messageOpacity = interpolate(frame, [85, 110], [0, 1], {
    extrapolateRight: "clamp",
  });

  const fade = entrance * exit;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#020307",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Subtle ambient glow */}
      <div
        style={{
          position: "absolute",
          width: 850,
          height: 850,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,229,255,0.09), transparent 70%)",
          opacity: glow * 0.5,
        }}
      />

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 210,
          width: "90%",
          textAlign: "center",
          color: "#FFFFFF",
          fontSize: 62,
          fontWeight: 900,
          letterSpacing: 4,
          opacity: titleOpacity * fade,
          transform: `translateY(${interpolate(
            frame,
            [8, 35],
            [25, 0],
            { extrapolateRight: "clamp" }
          )}px)`,
        }}
      >
        THE PERFECT BLACK
      </div>

      {/* AMOLED display */}
      <div
        style={{
          position: "relative",
          width: 760,
          height: 650,
          borderRadius: 30,
          border: "2px solid #202733",
          backgroundColor: "#000000",
          boxShadow: `0 0 ${35 * glow}px rgba(0,229,255,0.12)`,
          overflow: "hidden",
          opacity: fade,
          transform: `scale(${interpolate(
            frame,
            [0, 40, 150],
            [0.92, 1, 1.02],
            { extrapolateRight: "clamp" }
          )})`,
        }}
      >
        {/* Lit image area */}
        <div
          style={{
            position: "absolute",
            left: "15%",
            top: "20%",
            width: "70%",
            height: "60%",
            borderRadius: 24,
            background:
              "radial-gradient(ellipse at 50% 40%, #00E5FF 0%, #2455A4 28%, #10182C 60%, #000000 100%)",
            boxShadow: `0 0 ${65 * glow}px rgba(0,229,255,0.3)`,
            opacity: imageReveal,
          }}
        />

        {/* Bright central light */}
        <div
          style={{
            position: "absolute",
            left: "37%",
            top: "37%",
            width: "26%",
            height: "26%",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, #FFFFFF 0%, #00E5FF 25%, rgba(0,229,255,0.15) 60%, transparent 75%)",
            filter: "blur(12px)",
            opacity: imageReveal * glow,
          }}
        />

        {/* Black regions remain unlit */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            border: "24px solid #000000",
            borderRadius: 30,
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Main explanation */}
      <div
        style={{
          position: "absolute",
          top: "66%",
          width: "90%",
          textAlign: "center",
          opacity: messageOpacity * fade,
        }}
      >
        <div
          style={{
            color: "#00E5FF",
            fontSize: 36,
            fontWeight: 900,
            letterSpacing: 3,
          }}
        >
          BLACK PIXELS
        </div>

        <div
          style={{
            color: "#FFFFFF",
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: 2,
            marginTop: 15,
          }}
        >
          EMIT NO LIGHT
        </div>

        <div
          style={{
            color: "#778394",
            fontSize: 20,
            marginTop: 18,
            letterSpacing: 1,
          }}
        >
          Dark pixels can reduce display power consumption.
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 150,
          color: "#526174",
          fontSize: 17,
          letterSpacing: 4,
          opacity: messageOpacity * fade,
        }}
      >
        EVERY PIXEL CONTROLS ITS OWN LIGHT
      </div>
    </AbsoluteFill>
  );
};
