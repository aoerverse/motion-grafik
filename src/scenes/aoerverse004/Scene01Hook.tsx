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

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const info = AOERVERSE004_NARRATION.scene01;

  // Scene entrance & exit fades
  const fadeIn = interpolate(frame, [0, 24], [0, 1], {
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

  // Cinematic documentary camera push-in & subtle organic handheld breathing
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.09], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });
  const driftY = Math.sin(frame * 0.025) * 6;
  const driftX = Math.cos(frame * 0.02) * 4;

  // Déjà Vu Time-Freeze event at frame 130 (synced with the clock ticking stop)
  const freezeProgress = interpolate(frame, [120, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Chromatic split / optical lens warp when time freezes
  const opticalWarp = interpolate(
    frame,
    [125, 133, 150, 180],
    [0, 1.2, 0.4, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Time indicator in the corner that freezes at frame 130
  const timeSeconds = Math.min(frame, 130);
  const timeFormatted = `00:12:${String(Math.floor(timeSeconds / 3)).padStart(2, "0")}.${String(
    (timeSeconds * 33) % 100
  ).padStart(2, "0")}`;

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
      {/* 1. PHOTOGRAPHIC PLATE: Sunlit Arched European Café Interior */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate(${driftX}px, ${driftY}px)`,
          transformOrigin: "center center",
          filter: `contrast(106%) brightness(${1 - freezeProgress * 0.05})`,
        }}
      >
        <Img
          src={staticFile("assets/aoerverse004/images/scene01_cafe.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />

        {/* Cinematic Optical Warp Pulse during the Déjà Vu Freeze */}
        {opticalWarp > 0.05 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 45%, rgba(229,176,110,0.25) 0%, transparent 60%)",
              mixBlendMode: "screen",
              opacity: opticalWarp,
            }}
          />
        )}
      </AbsoluteFill>

      {/* 2. ATMOSPHERIC SUNBEAM & DUST MOTES (Particles slow down when time freezes) */}
      <DustMotes
        frame={frame < 130 ? frame : 130 + (frame - 130) * 0.15}
        count={16}
        opacity={0.65}
      />

      {/* 3. WICK & REEL CINEMATIC ATMOSPHERE OVERLAY */}
      <DocumentaryAtmosphere
        vignetteOpacity={0.88}
        glowColor={THEME.colors.amberGlow}
        glowOpacity={0.5}
        showLightLeak={true}
      />

      {/* 4. CHAPTER BADGE */}
      <SceneBadge
        category="AOERVERSE DOCUMENTARY"
        chapter={info.chapterBadge}
        opacity={interpolate(frame, [15, 35], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* 5. SUSPENDED TIME HUD ACCENT (Editorial documentary timestamp) */}
      <div
        style={{
          position: "absolute",
          top: 185,
          left: 70,
          display: "flex",
          alignItems: "center",
          gap: 12,
          opacity: interpolate(frame, [25, 45], [0, 0.85], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          fontSize: 13,
          letterSpacing: 2,
          color: freezeProgress > 0.5 ? THEME.colors.amberBright : THEME.colors.ivoryMuted,
          fontFamily: THEME.typography.fontFamily,
          zIndex: 960,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor:
              freezeProgress > 0.5 ? THEME.colors.amberBright : "rgba(234,229,219,0.4)",
            boxShadow:
              freezeProgress > 0.5 ? `0 0 10px ${THEME.colors.amberBright}` : "none",
          }}
        />
        <span>
          {freezeProgress > 0.5 ? "TEMPORAL SUSPENSION" : "OBSERVATION LOG"} : {timeFormatted}
        </span>
      </div>

      {/* 6. EDITORIAL CINEMATIC SUBTITLES (Synchronized with Charon's narration) */}
      {frame < 128 ? (
        <EditorialSubtitle
          mainText="Pernahkah kamu melangkah ke sebuah tempat asing..."
          subText="THE SUBJECTIVE ILLUSION OF PRIOR OCCURRENCE"
          opacity={interpolate(frame, [20, 40, 115, 128], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      ) : (
        <EditorialSubtitle
          mainText="...tapi detik itu juga, seluruh indramu berbisik:"
          accentWord="kamu pernah berada di sini sebelumnya."
          subText="KONDISI DÉJÀ VU DIAWALI DENGAN RASA AKRAB YANG MENGEJUTKAN"
          opacity={interpolate(frame, [130, 145], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}
    </AbsoluteFill>
  );
};
