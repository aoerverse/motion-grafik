
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

export const Scene05TFTMatrix: React.FC = () => {
  const frame = useCurrentFrame();

  const smooth = Easing.inOut(Easing.cubic);

  const entrance = interpolate(frame, [0, 28], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const exit = interpolate(frame, [185, 210], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateRight: "clamp",
  });

  const cameraZoom = interpolate(
    frame,
    [0, 65, 125, 180],
    [0.82, 1.05, 1.12, 0.96],
    { easing: smooth, extrapolateRight: "clamp" },
  );

  const chipRotate = interpolate(frame, [0, 70, 150], [-5, 0, 2], {
    easing: smooth,
    extrapolateRight: "clamp",
  });

  const chipOpacity = interpolate(frame, [0, 25, 185, 210], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  const currentProgress = interpolate(frame, [105, 150], [0, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const hudOpacity = interpolate(frame, [65, 90, 175, 195], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [12, 35, 175, 200], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  const fade = entrance * exit;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060912",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Cinematic ambient lighting */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,180,255,0.13), transparent 68%)",
          opacity: fade,
        }}
      />

      {/* Background technical lines */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", opacity: hudOpacity * 0.35 }}
      >
        {[400, 540, 680].map((x) => (
          <line
            key={x}
            x1={x}
            y1="500"
            x2={x}
            y2="1350"
            stroke="#00DFFF"
            strokeWidth="1"
            strokeDasharray="6 16"
          />
        ))}
        <line
          x1="100"
          y1="960"
          x2="980"
          y2="960"
          stroke="#00DFFF"
          strokeWidth="1"
          strokeDasharray="5 15"
        />
      </svg>

      {/* Heading */}
      <div
        style={{
          position: "absolute",
          top: 205,
          textAlign: "center",
          color: "#FFFFFF",
          fontSize: 51,
          fontWeight: 900,
          letterSpacing: 4,
          opacity: titleOpacity,
          transform: `translateY(${(1 - titleOpacity) * 20}px)`,
        }}
      >
        TFT ACTIVE MATRIX
      </div>

      <div
        style={{
          position: "absolute",
          top: 285,
          color: "#00DFFF",
          fontSize: 21,
          letterSpacing: 6,
          opacity: titleOpacity,
        }}
      >
        PIXEL CONTROL SYSTEM
      </div>

      {/* Main 3D-style transistor chip */}
      <div
        style={{
          position: "absolute",
          top: 620,
          width: 540,
          height: 470,
          transform: `perspective(1100px) rotateX(18deg) rotateZ(${chipRotate}deg) scale(${cameraZoom})`,
          opacity: chipOpacity,
        }}
      >
        {/* Chip shadow */}
        <div
          style={{
            position: "absolute",
            inset: 35,
            borderRadius: 35,
            background: "#000000",
            filter: "blur(35px)",
            transform: "translateY(30px)",
          }}
        />

        {/* Chip body */}
        <div
          style={{
            position: "absolute",
            inset: 25,
            borderRadius: 30,
            background:
              "linear-gradient(145deg, #354454 0%, #111B28 35%, #080D17 75%, #253849 100%)",
            border: "2px solid #506B7D",
            boxShadow:
              "inset 0 2px 12px rgba(255,255,255,0.12), 0 0 45px rgba(0,210,255,0.16)",
          }}
        />

        {/* Inner semiconductor surface */}
        <div
          style={{
            position: "absolute",
            top: 90,
            left: 90,
            right: 90,
            bottom: 90,
            borderRadius: 18,
            background:
              "linear-gradient(135deg, #152B3B, #09131F 60%, #174153)",
            border: "1px solid rgba(0,229,255,0.5)",
            boxShadow: "inset 0 0 35px rgba(0,229,255,0.1)",
          }}
        />

        {/* Transistor gate */}
        <div
          style={{
            position: "absolute",
            top: 190,
            left: 155,
            width: 230,
            height: 75,
            borderRadius: 12,
            background:
              "linear-gradient(180deg, #8FA7B8, #31485A 45%, #162635)",
            border: "2px solid #A2B7C4",
            boxShadow: "0 10px 25px #00000088",
          }}
        />

        {/* Channel beneath gate */}
        <div
          style={{
            position: "absolute",
            top: 275,
            left: 175,
            width: 190,
            height: 12,
            background: "#00DFFF",
            boxShadow: "0 0 22px #00DFFF",
            opacity: 0.45 + currentProgress * 0.55,
          }}
        />

        {/* Source contact */}
        <div
          style={{
            position: "absolute",
            top: 275,
            left: 95,
            width: 80,
            height: 30,
            borderRadius: 5,
            background: "#5C7488",
            border: "1px solid #91AFC2",
          }}
        />

        {/* Drain contact */}
        <div
          style={{
            position: "absolute",
            top: 275,
            right: 95,
            width: 80,
            height: 30,
            borderRadius: 5,
            background: "#5C7488",
            border: "1px solid #91AFC2",
          }}
        />

        {/* Current moving through channel */}
        <div
          style={{
            position: "absolute",
            top: 280,
            left: 175,
            width: 190 * currentProgress,
            height: 7,
            borderRadius: 10,
            background: "#FFFFFF",
            boxShadow: "0 0 18px #00E5FF",
          }}
        />

        {/* Chip pins */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i}>
            <div
              style={{
                position: "absolute",
                top: 115 + i * 58,
                left: 0,
                width: 30,
                height: 15,
                background: "#A5B6C4",
                borderRadius: 3,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 115 + i * 58,
                right: 0,
                width: 30,
                height: 15,
                background: "#A5B6C4",
                borderRadius: 3,
              }}
            />
          </div>
        ))}
      </div>

      {/* HUD label: transistor */}
      <div
        style={{
          position: "absolute",
          top: 1135,
          left: 115,
          width: 330,
          opacity: hudOpacity,
        }}
      >
        <div
          style={{
            height: 2,
            width: 180,
            background: "#00DFFF",
            boxShadow: "0 0 10px #00DFFF",
          }}
        />
        <div
          style={{
            marginTop: 15,
            color: "#00DFFF",
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: 3,
          }}
        >
          TRANSISTOR
        </div>
        <div
          style={{
            marginTop: 8,
            color: "#A9B9C9",
            fontSize: 17,
          }}
        >
          Controls pixel current
        </div>
      </div>

      {/* HUD current indicator */}
      <div
        style={{
          position: "absolute",
          top: 1135,
          right: 110,
          width: 270,
          textAlign: "right",
          opacity: hudOpacity,
        }}
      >
        <div
          style={{
            height: 2,
            width: 160,
            marginLeft: "auto",
            background: "#00DFFF",
            boxShadow: "0 0 10px #00DFFF",
          }}
        />
        <div
          style={{
            marginTop: 15,
            color: "#00DFFF",
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: 3,
          }}
        >
          CURRENT FLOW
        </div>
        <div
          style={{
            marginTop: 8,
            color: "#A9B9C9",
            fontSize: 17,
          }}
        >
          Controlled conduction
        </div>
      </div>

      {/* Bottom explanation */}
      <div
        style={{
          position: "absolute",
          bottom: 235,
          width: "86%",
          textAlign: "center",
          color: "#D0D9E3",
          fontSize: 25,
          lineHeight: 1.6,
          opacity: fade,
        }}
      >
        TFT circuits regulate the current
        <br />
        <span style={{ color: "#00DFFF", fontWeight: 800 }}>
          THAT DRIVES EACH SUBPIXEL
        </span>
      </div>
    </AbsoluteFill>
  );
};
