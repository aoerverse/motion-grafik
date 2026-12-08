
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

const ease = Easing.out(Easing.cubic);

export const Scene10Closing: React.FC = () => {
  const frame = useCurrentFrame();

  // Main animation
  const entrance = interpolate(frame, [0, 28], [0, 1], {
    easing: ease,
    extrapolateRight: "clamp",
  });

  const exit = interpolate(frame, [103, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fade = entrance * exit;

  // Central light
  const coreReveal = interpolate(frame, [5, 38], [0, 1], {
    easing: ease,
    extrapolateRight: "clamp",
  });

  const corePulse = 0.85 + Math.sin(frame / 9) * 0.15;

  // Phone silhouette
  const phoneReveal = interpolate(frame, [8, 42], [0, 1], {
    easing: ease,
    extrapolateRight: "clamp",
  });

  const phoneScale = interpolate(frame, [8, 45, 110], [0.85, 1, 1.04], {
    easing: ease,
    extrapolateRight: "clamp",
  });

  // Logo animation
  const logoReveal = interpolate(frame, [35, 62], [0, 1], {
    easing: Easing.out(Easing.back(1.15)),
    extrapolateRight: "clamp",
  });

  const logoY = interpolate(frame, [35, 62], [35, 0], {
    easing: ease,
    extrapolateRight: "clamp",
  });

  // Light sweep
  const lightSweep = interpolate(frame, [47, 77], [-500, 1500], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tagline
  const taglineReveal = interpolate(frame, [66, 85], [0, 1], {
    easing: ease,
    extrapolateRight: "clamp",
  });

  // Episode label
  const episodeReveal = interpolate(frame, [82, 100], [0, 1], {
    easing: ease,
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#03050A",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Background atmosphere */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 43%, #101C2C 0%, #080D17 35%, #03050A 75%)",
          opacity: fade,
        }}
      />

      {/* Ambient cyan light */}
      <div
        style={{
          position: "absolute",
          width: 950,
          height: 950,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,229,255,0.13), rgba(0,229,255,0.035) 35%, transparent 70%)",
          transform: `scale(${0.75 + coreReveal * 0.3})`,
          opacity: coreReveal * corePulse * fade,
        }}
      />

      {/* Vertical light beam */}
      <div
        style={{
          position: "absolute",
          width: 2,
          height: 950,
          top: 380,
          background:
            "linear-gradient(180deg, transparent, rgba(0,229,255,0.65), transparent)",
          boxShadow: "0 0 35px rgba(0,229,255,0.45)",
          opacity: coreReveal * 0.45 * fade,
          transform: `scaleY(${coreReveal})`,
        }}
      />

      {/* Floating pixel particles */}
      {Array.from({ length: 18 }).map((_, index) => {
        const angle = (index / 18) * Math.PI * 2;
        const distance = 250 + (index % 4) * 75;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        const particleOpacity = interpolate(
          frame,
          [12 + (index % 5) * 3, 40 + (index % 5) * 3, 105],
          [0, 0.75, 0.15],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );

        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: "50%",
              top: "43%",
              width: index % 3 === 0 ? 7 : 4,
              height: index % 3 === 0 ? 7 : 4,
              borderRadius: 2,
              backgroundColor: "#00E5FF",
              boxShadow: "0 0 12px #00E5FF",
              transform: `translate(${x}px, ${y + Math.sin(frame / 12 + index) * 12}px)`,
              opacity: particleOpacity * fade,
            }}
          />
        );
      })}

      {/* Smartphone silhouette */}
      <div
        style={{
          position: "absolute",
          top: 275,
          width: 280,
          height: 500,
          borderRadius: 45,
          border: "2px solid rgba(120,190,220,0.55)",
          background:
            "linear-gradient(145deg, rgba(40,65,85,0.4), rgba(5,10,18,0.9))",
          boxShadow:
            "0 0 35px rgba(0,229,255,0.12), inset 0 0 30px rgba(0,229,255,0.06)",
          opacity: phoneReveal * 0.48 * fade,
          transform: `scale(${phoneScale}) rotate(-5deg)`,
        }}
      >
        {/* Phone screen */}
        <div
          style={{
            position: "absolute",
            inset: 12,
            borderRadius: 34,
            overflow: "hidden",
            backgroundColor: "#030810",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 45%, rgba(0,229,255,0.35), transparent 48%)",
            }}
          />

          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "45%",
              width: 90,
              height: 90,
              borderRadius: "50%",
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle, #FFFFFF 0%, #00E5FF 25%, rgba(0,229,255,0.05) 75%)",
              filter: "blur(5px)",
            }}
          />
        </div>

        {/* Phone speaker */}
        <div
          style={{
            position: "absolute",
            top: 17,
            left: "50%",
            width: 65,
            height: 7,
            borderRadius: 10,
            backgroundColor: "#253646",
            transform: "translateX(-50%)",
          }}
        />
      </div>

      {/* Main brand logo */}
      <div
        style={{
          position: "absolute",
          top: 880,
          width: "100%",
          textAlign: "center",
          opacity: logoReveal * fade,
          transform: `translateY(${logoY}px) scale(${0.94 + logoReveal * 0.06})`,
        }}
      >
        <div
          style={{
            fontSize: 76,
            fontWeight: 900,
            letterSpacing: 5,
            whiteSpace: "nowrap",
            color: "#FFFFFF",
            textShadow: "0 0 30px rgba(0,229,255,0.22)",
          }}
        >
          MOTION
          <span style={{ color: "#00E5FF" }}> FACTORY</span>
        </div>

        {/* Animated light sweep */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: lightSweep,
            width: 110,
            height: "100%",
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent)",
            transform: "skewX(-20deg)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Tagline */}
      <div
        style={{
          position: "absolute",
          top: 1000,
          width: "90%",
          textAlign: "center",
          color: "#AAB8CA",
          fontSize: 23,
          letterSpacing: 5,
          opacity: taglineReveal * fade,
        }}
      >
        THE SCIENCE BEHIND EVERY FRAME
      </div>

      {/* Decorative separator */}
      <div
        style={{
          position: "absolute",
          top: 1080,
          width: 150,
          height: 2,
          background: "linear-gradient(90deg, transparent, #00E5FF, transparent)",
          boxShadow: "0 0 15px rgba(0,229,255,0.65)",
          transform: `scaleX(${episodeReveal})`,
          opacity: fade,
        }}
      />

      {/* Episode identity */}
      <div
        style={{
          position: "absolute",
          bottom: 260,
          width: "100%",
          textAlign: "center",
          opacity: episodeReveal * fade,
        }}
      >
        <div
          style={{
            color: "#00E5FF",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 5,
          }}
        >
          MF-P001
        </div>

        <div
          style={{
            color: "#69788D",
            fontSize: 17,
            letterSpacing: 4,
            marginTop: 15,
          }}
        >
          HOW AMOLED CREATES IMAGES
        </div>
      </div>

      {/* Bottom signature */}
      <div
        style={{
          position: "absolute",
          bottom: 115,
          color: "#46546A",
          fontSize: 15,
          letterSpacing: 5,
          opacity: episodeReveal * fade,
        }}
      >
        UNDERSTAND TECHNOLOGY DIFFERENTLY
      </div>
    </AbsoluteFill>
  );
};
