import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  THEME,
  DocumentaryAtmosphere,
  DustMotes,
  SceneBadge,
  EditorialSubtitle,
} from "./theme";
import { AOERVERSE004_NARRATION } from "./narration";

export const Scene04NeuralMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const info = AOERVERSE004_NARRATION.scene04;

  // Transitions
  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 24, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Cinematic slow dolly push-in on neural profile
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.08], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const driftY = Math.sin(frame * 0.02) * 6;

  // Bioluminescent synaptic pulse for Rhinal Cortex (frames 40+)
  const rhinalPulse = interpolate(
    Math.sin(frame * 0.08),
    [-1, 1],
    [0.4, 0.85]
  );

  // Bioluminescent pulse for Hippocampus (frames 90+)
  const hippoPulse = interpolate(
    Math.cos(frame * 0.08),
    [-1, 1],
    [0.35, 0.8]
  );

  // Harmonic neural synchronization pulse (frames 210+)
  const harmonyWave = interpolate(
    frame,
    [210, 260, 360],
    [0, 1, 0.7],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.colors.bgDark,
        fontFamily: THEME.typography.fontFamily,
        color: THEME.colors.ivory,
        overflow: "hidden",
        opacity: fadeIn * fadeOut,
      }}
    >
      {/* 1. PHOTOGRAPHIC PLATE: Neural Brain Silhouette & Synaptic Network */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translateY(${driftY}px)`,
          transformOrigin: "center center",
          filter: "contrast(110%) brightness(0.95)",
        }}
      >
        <Img
          src={staticFile("assets/aoerverse004/images/scene04_neural.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />

        {/* Bioluminescent Rhinal Cortex Accent (Temporal Lobe - lower brain center) */}
        <div
          style={{
            position: "absolute",
            top: "48%",
            left: "46%",
            width: 140,
            height: 140,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(229,176,110,0.85) 0%, rgba(201,149,85,0.3) 50%, transparent 80%)",
            filter: "blur(20px)",
            mixBlendMode: "screen",
            opacity: rhinalPulse,
          }}
        />

        {/* Bioluminescent Hippocampus Accent (Deep medial temporal) */}
        <div
          style={{
            position: "absolute",
            top: "43%",
            left: "54%",
            width: 130,
            height: 130,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,245,230,0.8) 0%, rgba(201,149,85,0.25) 50%, transparent 80%)",
            filter: "blur(18px)",
            mixBlendMode: "screen",
            opacity: hippoPulse,
          }}
        />

        {/* Harmonic Synaptic Wave (Synchrony between both regions) */}
        {harmonyWave > 0.05 && (
          <div
            style={{
              position: "absolute",
              top: "45%",
              left: "50%",
              width: 380,
              height: 260,
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              border: `2px solid rgba(229,176,110,${0.4 * harmonyWave})`,
              boxShadow: `0 0 30px rgba(201,149,85,${0.35 * harmonyWave})`,
              mixBlendMode: "screen",
              opacity: harmonyWave,
            }}
          />
        )}
      </AbsoluteFill>

      {/* 2. DUST MOTES */}
      <DustMotes frame={frame} count={12} opacity={0.45} />

      {/* 3. DOCUMENTARY ATMOSPHERE */}
      <DocumentaryAtmosphere
        vignetteOpacity={0.9}
        glowColor={THEME.colors.amberGlow}
        glowOpacity={0.4}
        showLightLeak={false}
      />

      {/* 4. CHAPTER BADGE */}
      <SceneBadge
        category="ANATOMI NEUROSAINS"
        chapter={info.chapterBadge}
        opacity={interpolate(frame, [15, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* 5. ANATOMICAL CALLOUT LABELS (Editorial documentary precision) */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 70,
          right: 70,
          zIndex: 960,
        }}
      >
        <div
          style={{
            fontSize: 13,
            letterSpacing: 4,
            fontWeight: 700,
            color: THEME.colors.amber,
            textTransform: "uppercase",
            marginBottom: 10,
            opacity: interpolate(frame, [20, 40], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          DUAL-SYSTEM NEURAL CIRCUIT
        </div>

        {/* Rhinal Cortex Label */}
        <div
          style={{
            marginTop: 8,
            display: "flex",
            alignItems: "flex-start",
            gap: 14,
            opacity: interpolate(frame, [35, 60], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: THEME.colors.amberBright,
              marginTop: 6,
              boxShadow: `0 0 10px ${THEME.colors.amberBright}`,
            }}
          />
          <div>
            <div
              style={{
                fontSize: 22,
                fontFamily: THEME.typography.serifFont,
                color: THEME.colors.ivory,
              }}
            >
              Korteks Rinal (Lobus Temporal)
            </div>
            <div
              style={{
                fontSize: 13,
                color: THEME.colors.ivoryMuted,
                letterSpacing: 1.5,
              }}
            >
              Pemicu sinyal rasa akrab dan familiaritas instan
            </div>
          </div>
        </div>

        {/* Hippocampus Label */}
        <div
          style={{
            marginTop: 18,
            display: "flex",
            alignItems: "flex-start",
            gap: 14,
            opacity: interpolate(frame, [85, 110], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: THEME.colors.ivory,
              marginTop: 6,
              boxShadow: "0 0 10px rgba(255,255,255,0.7)",
            }}
          />
          <div>
            <div
              style={{
                fontSize: 22,
                fontFamily: THEME.typography.serifFont,
                color: THEME.colors.ivory,
              }}
            >
              Hipokampus
            </div>
            <div
              style={{
                fontSize: 13,
                color: THEME.colors.ivoryMuted,
                letterSpacing: 1.5,
              }}
            >
              Pusat rekoleksi episodik dan pengarsipan memori utuh
            </div>
          </div>
        </div>
      </div>

      {/* 6. EDITORIAL SUBTITLES */}
      {frame < 200 ? (
        <EditorialSubtitle
          mainText="Familiaritas diatur oleh Korteks Rinal..."
          accentWord="sementara Rekoleksi dipimpin oleh Hipokampus."
          subText="DUA WILAYAH NEURAL DENGAN TUGAS SPESIFIK"
          opacity={interpolate(frame, [25, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <EditorialSubtitle
          mainText="Biasanya, kedua sirkuit ini bekerja..."
          accentWord="dalam harmoni yang sempurna."
          subText="SINKRONISASI NEURAL MENJAGA KEPASTIAN PERSEPSI KITA"
          opacity={interpolate(frame, [205, 225], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
};
