
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

export const Scene04OrganicLayer: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const exit = interpolate(frame, [215, 240], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const electronY = interpolate(frame, [65, 115], [-120, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const holeY = interpolate(frame, [65, 115], [120, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const emission = interpolate(frame, [110, 130, 170], [0, 1, 0.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const layerOpacity = (start: number) =>
    interpolate(frame, [start, start + 20], [0, 1], {
      extrapolateLeft: "clamp",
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
            "radial-gradient(circle, rgba(0,229,255,0.08), transparent 70%)",
          opacity: entrance * exit,
        }}
      />

      {/* Heading */}
      <div
        style={{
          position: "absolute",
          top: 210,
          color: "white",
          fontSize: 45,
          fontWeight: 800,
          letterSpacing: 3,
          opacity: entrance * exit,
        }}
      >
        HOW OLED EMITS LIGHT
      </div>

      {/* Layer structure */}
      <div
        style={{
          position: "absolute",
          top: "38%",
          width: 680,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          opacity: entrance * exit,
        }}
      >
        {/* Electron transport layer */}
        <div
          style={{
            height: 55,
            borderRadius: 8,
            background: "#174B9A",
            opacity: layerOpacity(15),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
            fontSize: 19,
            letterSpacing: 2,
          }}
        >
          ELECTRON TRANSPORT LAYER
        </div>

        {/* Emissive layer */}
        <div
          style={{
            height: 100,
            borderRadius: 8,
            background:
              "linear-gradient(90deg, #123D4A, #00AFC8, #123D4A)",
            boxShadow: `0 0 ${45 * emission}px rgba(0,229,255,${emission})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: 25,
            fontWeight: 800,
            letterSpacing: 3,
            opacity: layerOpacity(35),
          }}
        >
          EMISSIVE LAYER
        </div>

        {/* Hole transport layer */}
        <div
          style={{
            height: 55,
            borderRadius: 8,
            background: "#922C48",
            opacity: layerOpacity(55),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
            fontSize: 19,
            letterSpacing: 2,
          }}
        >
          HOLE TRANSPORT LAYER
        </div>
      </div>

      {/* Electron */}
      <div
        style={{
          position: "absolute",
          top: "32%",
          left: "35%",
          width: 25,
          height: 25,
          borderRadius: "50%",
          background: "#368CFF",
          boxShadow: "0 0 25px #368CFF",
          transform: `translateY(${electronY}px)`,
          opacity: entrance * exit,
        }}
      />

      {/* Hole */}
      <div
        style={{
          position: "absolute",
          top: "68%",
          right: "35%",
          width: 25,
          height: 25,
          borderRadius: "50%",
          background: "#FF354F",
          boxShadow: "0 0 25px #FF354F",
          transform: `translateY(${holeY}px)`,
          opacity: entrance * exit,
        }}
      />

      {/* Explanation */}
      <div
        style={{
          position: "absolute",
          bottom: 260,
          textAlign: "center",
          color: "#B8C3D5",
          fontSize: 25,
          lineHeight: 1.7,
          opacity: entrance * exit,
        }}
      >
        ELECTRONS + HOLES
        <br />
        <span style={{ color: "#00E5FF", fontWeight: 800 }}>
          RECOMBINATION = LIGHT
        </span>
      </div>

      {/* Scientific note */}
      <div
        style={{
          position: "absolute",
          bottom: 160,
          color: "#64748B",
          fontSize: 17,
          letterSpacing: 1,
          opacity: entrance * exit,
        }}
      >
        SIMPLIFIED OLED LAYER VISUALIZATION
      </div>
    </AbsoluteFill>
  );
};
