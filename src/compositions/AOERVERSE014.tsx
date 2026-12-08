import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SafeZoneGuide } from "../shared/SafeZone";
import {
  AOERVERSEMinimalLockup,
  HumanSilhouette,
  MinimalSubtitle,
  SilhouetteArmPose,
  SubtitlePart,
  SURREAL_PALETTE,
  SurrealBlueCanvas,
} from "../shared/Surreal2D";

/**
 * AOERVERSE EP014 — THE COLLAPSE OF SHARED REALITY
 * "Kenapa Pas Putus Cinta, yang Hilang Bukan Cuma Dia, Tapi Seluruh Dunia Kita?"
 * Format: AOERVERSE V2.0 (Locked Standard) — Continuous 2D Motion Storytelling
 * Duration: 3080 frames (102.67 seconds @ 30 FPS) — Audio-First Synced to Sanitized VO
 * Resolution: 1080 x 1920 (Vertical 9:16)
 * Audio: Sanitized Charon VO + Soft Piano BGM + Pure-Harmonic Transition SFX (0% static/kresek)
 */
export const AOERVERSE_014_CONFIG = {
  id: "AOERVERSE-014",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3080,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 371 },   // 0:00.67 - 0:13.03
    vo02: { from: 425, duration: 478 },  // 0:14.17 - 0:30.10
    vo03: { from: 940, duration: 329 },  // 0:31.33 - 0:42.30
    vo04: { from: 1305, duration: 386 }, // 0:43.50 - 0:56.37
    vo05: { from: 1725, duration: 374 }, // 0:57.50 - 1:09.97
    vo06: { from: 2135, duration: 412 }, // 1:11.17 - 1:24.90
    vo07: { from: 2580, duration: 296 }, // 1:26.00 - 1:35.87
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: SubtitlePart[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Beat 1: vo-01-hook (20 - 391)
  {
    start: 20,
    end: 205,
    parts: [
      { text: "Pernah nggak, kamu merasa aneh... kenapa saat putus cinta, " },
      { text: "rasa hancurnya bisa sebesar itu", accent: true },
      { text: "?" },
    ],
  },
  {
    start: 210,
    end: 391,
    parts: [
      { text: "Padahal secara logika, yang pergi " },
      { text: "cuma satu orang", accent: true },
      { text: " dari delapan miliar manusia di bumi." },
    ],
  },
  // Beat 2: vo-02-world (425 - 903)
  {
    start: 425,
    end: 640,
    parts: [
      { text: "Karena kenyataannya, selama bersama, kamu tidak cuma menyukai sosoknya. Kalian membangun " },
      { text: "satu dunia kecil berdua", accent: true },
      { text: ":" },
    ],
  },
  {
    start: 645,
    end: 903,
    parts: [
      { text: "lelucon internal yang cuma kalian yang paham, kebiasaan kecil, dan " },
      { text: "peta masa depan", accent: true },
      { text: " di kepalamu." },
    ],
  },
  // Beat 3: vo-03-collapse (940 - 1269)
  {
    start: 940,
    end: 1100,
    parts: [
      { text: "Begitu hubungan itu selesai, " },
      { text: "yang hilang bukan cuma dia", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1105,
    end: 1269,
    parts: [
      { text: "Tapi seluruh rancangan hidup yang sudah kamu bangun bersamanya... mendadak " },
      { text: "runtuh tanpa pondasi", accent: true },
      { text: "." },
    ],
  },
  // Beat 4: vo-04-biology (1305 - 1691)
  {
    start: 1305,
    end: 1470,
    parts: [
      { text: "Secara biologis, otak kita mengalami " },
      { text: "sakaw mendadak", accent: true },
      { text: ". Refleks jemarimu masih ingin mengirim kabar sepele," },
    ],
  },
  {
    start: 1475,
    end: 1691,
    parts: [
      { text: "sebelum sedetik kemudian tersadar... orang itu " },
      { text: "sudah bukan tempatmu pulang", accent: true },
      { text: "." },
    ],
  },
  // Beat 5: vo-05-lost (1725 - 2099)
  {
    start: 1725,
    end: 1910,
    parts: [
      { text: "Sudut kota yang dulu hangat mendadak terasa asing. Kamu merasa " },
      { text: "tersesat", accent: true },
      { text: " bukan cuma karena merindukannya..." },
    ],
  },
  {
    start: 1915,
    end: 2099,
    parts: [
      { text: "tapi karena kamu sempat lupa, " },
      { text: "bagaimana cara menjadi dirimu sendiri", accent: true },
      { text: " sebelum ada dia." },
    ],
  },
  // Beat 6: vo-06-rebuild (2135 - 2547)
  {
    start: 2135,
    end: 2330,
    parts: [
      { text: "Tapi rasa kosong ini bukan tanda bahwa hidupmu tamat. Ini adalah " },
      { text: "jeda hening", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 2335,
    end: 2547,
    parts: [
      { text: "ketika panggung lama harus dibongkar, agar kamu punya ruang untuk " },
      { text: "membangun kembali duniamu", accent: true },
      { text: "." },
    ],
  },
  // Beat 7: vo-07-closing (2580 - 2876)
  {
    start: 2580,
    end: 2720,
    parts: [
      { text: "Orang yang pergi mungkin membawa kepingan cerita kemarin." },
    ],
  },
  {
    start: 2725,
    end: 2876,
    parts: [
      { text: "Tapi tanah tempatmu berpijak, dan pena untuk menulis cerita berikutnya... " },
      { text: "masih seutuhnya ada di tanganmu", accent: true },
      { text: "." },
    ],
  },
];

export interface AOERVERSE014Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const smoothInOut = (
  frame: number,
  inStart: number,
  inEnd: number,
  outStart: number,
  outEnd: number
): number => {
  if (frame < inStart || frame > outEnd) return 0;
  if (frame < inEnd) {
    return interpolate(frame, [inStart, inEnd], [0, 1], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    });
  }
  if (frame > outStart) {
    return interpolate(frame, [outStart, outEnd], [1, 0], {
      ...clamp,
      easing: Easing.in(Easing.cubic),
    });
  }
  return 1;
};

export const AOERVERSE014: React.FC<AOERVERSE014Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const stageY = AOERVERSE_014_CONFIG.stageY;
  const totalFrames = AOERVERSE_014_CONFIG.durationInFrames;

  // =========================================================================
  // 1. ATMOSPHERE & NIGHT / TWILIGHT DEPTH
  // =========================================================================

  // Heartbreak night: deep indigo twilight sets in from collapse (940) through void (2120)
  const collapseNight = smoothInOut(frame, 940, 1080, 2120, 2280) * 0.55;
  const nightAmount = collapseNight;

  // Camera scale: gentle breathing focus during the shared world, subtle pullback on collapse
  const cameraScale =
    frame < 420
      ? 1.0
      : frame < 580
        ? interpolate(frame, [420, 580], [1.0, 1.08], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          })
        : frame < 940
          ? 1.08
          : frame < 1060
            ? interpolate(frame, [940, 1060], [1.08, 0.94], {
                ...clamp,
                easing: Easing.inOut(Easing.cubic),
              })
            : frame < 2130
              ? 0.94
              : frame < 2320
                ? interpolate(frame, [2130, 2320], [0.94, 1.0], {
                    ...clamp,
                    easing: Easing.out(Easing.cubic),
                  })
                : 1.0;

  // Horizon width entrance
  const stageHalfWidth =
    frame < 40
      ? interpolate(frame, [0, 40], [0, 540], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })
      : 540;

  // =========================================================================
  // 2. HERO & PARTNER SILHOUETTE DYNAMICS
  // =========================================================================

  // Partner silhouette (present in Act 1 & 2, fades and walks away in Act 3)
  const partnerOpacity =
    frame < 920
      ? interpolate(frame, [40, 80], [0, 0.95], clamp)
      : interpolate(frame, [920, 1040], [0.95, 0], {
          ...clamp,
          easing: Easing.in(Easing.cubic),
        });

  const partnerX =
    frame < 920
      ? 620
      : interpolate(frame, [920, 1040], [620, 780], {
          ...clamp,
          easing: Easing.in(Easing.cubic),
        });

  // Hero kinematics
  let heroX = 460;
  let heroFacing: 1 | -1 = 1;
  let heroArmPose: SilhouetteArmPose = "relaxed";
  let heroHeadTilt = 0;
  let heroHunch = 0;
  let heroWalkAmount = 0;
  let heroWalkPhase = 0;

  if (frame < 425) {
    // Act 1: Contemplating the question
    heroX = 480;
    heroFacing = 1;
    heroArmPose = "relaxed";
    heroHeadTilt = -8;
  } else if (frame < 940) {
    // Act 2: In the shared world, standing close facing each other
    heroX = 460;
    heroFacing = 1; // Facing toward partner at 620
    heroArmPose = "relaxed";
    heroHeadTilt = -4;
  } else if (frame < 1300) {
    // Act 3: Shock of collapse, clutching chest
    heroX = 480;
    heroFacing = 1;
    heroArmPose = "cross_arms";
    heroHeadTilt = 18;
    heroHunch = 0.65;
  } else if (frame < 1720) {
    // Act 4: Biological shock / hand reaching out unconsciously
    heroX = 490;
    heroFacing = 1;
    heroArmPose = "look_up";
    heroHeadTilt = -10;
    heroHunch = 0.4;
  } else if (frame < 2135) {
    // Act 5: Looking down at shoes, wandering slowly
    const roamProg = interpolate(frame, [1725, 2100], [0, 1], clamp);
    heroX = interpolate(roamProg, [0, 1], [490, 420]);
    heroFacing = -1;
    heroArmPose = "look_shoes";
    heroHeadTilt = 20;
    heroHunch = 0.7;
    heroWalkAmount = 0.35;
    heroWalkPhase = frame * 0.12;
  } else if (frame < 2580) {
    // Act 6: Rebuilding, standing tall in center
    heroX = 520;
    heroFacing = 1;
    heroArmPose = "relaxed";
    heroHeadTilt = -6;
    heroHunch = 0;
  } else {
    // Act 7: Walking forward calmly into new personal horizon
    heroFacing = 1;
    const walkProg = interpolate(frame, [2580, 2870], [0, 1], clamp);
    heroX = interpolate(walkProg, [0, 1], [520, 640]);
    heroArmPose = "relaxed";
    heroHeadTilt = 0;
    heroWalkAmount = 0.48;
    heroWalkPhase = frame * 0.16;
  }

  // =========================================================================
  // 3. KUBAH REALITAS BERSAMA & SHATTERING METAPHOR (SURREAL CELESTIAL SPHERE)
  // =========================================================================

  // Floating Shared Reality Sphere between lovers in Act 1 & 2 (frame 80 - 940)
  // Shatters into crystal shards and breaking orbits at heartbreak (frame 940 - 1280)
  const sphereBaseY = 660;
  const sphereFloatY = sphereBaseY + Math.sin(frame * 0.07) * 7;

  // Gentle rhythmic breathing in Act 2
  const sphereScale =
    frame < 940
      ? 1.0 + Math.sin(frame * 0.08) * 0.03
      : 1.0;

  // Shatter / fracture progress (0 = pristine globe, 1 = shattered and dispersed)
  const shatterProg =
    frame < 940
      ? 0
      : frame < 1060
        ? interpolate(frame, [940, 1060], [0, 1], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          })
        : 1;

  const sphereOpacity =
    frame < 80
      ? 0
      : frame < 180
        ? interpolate(frame, [80, 180], [0, 1], clamp)
        : frame < 940
          ? 1
          : frame < 1340
            ? interpolate(frame, [1120, 1340], [1, 0], clamp)
            : 0;

  // Fracture shockwave expanding on break
  const fractureWaveRadius =
    frame >= 940 && frame < 1180
      ? interpolate(frame, [940, 1180], [0, 780], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const fractureWaveOpacity =
    frame >= 940 && frame < 1180
      ? interpolate(frame, [940, 980, 1180], [0, 0.45, 0], clamp)
      : 0;

  // Celestial shards data for shattering
  const sphereShards = React.useMemo(
    () => [
      { angle: -0.85, dist: 135, spin: 45, d: "M 0 0 L -25 -38 L 5 -44 Z" },
      { angle: 0.38, dist: 145, spin: -60, d: "M 0 0 L 38 -20 L 26 -46 Z" },
      { angle: 1.55, dist: 125, spin: 30, d: "M 0 0 L 46 12 L 24 38 Z" },
      { angle: 2.38, dist: 140, spin: -45, d: "M 0 0 L 12 44 L -22 36 Z" },
      { angle: 3.18, dist: 140, spin: 50, d: "M 0 0 L -36 24 L -46 -6 Z" },
      { angle: -2.25, dist: 130, spin: -40, d: "M 0 0 L -42 -14 L -22 -42 Z" },
    ],
    []
  );

  // Rekindling inner soul compass / star inside hero's chest (Act 6 & 7: 2160 - 2880)
  const innerStarGlow = smoothInOut(frame, 2160, 2260, 2850, 2920);

  // =========================================================================
  // 4. METAPHOR OBJECTS: SHARED CITY, RAIN, PHANTOM BIRD, GROUND WAVES
  // =========================================================================

  // Shared geometric skyline/city in the background (visible 380 - 1080)
  const cityOpacity =
    frame < 380
      ? 0
      : frame < 490
        ? interpolate(frame, [380, 490], [0, 0.85], clamp)
        : frame < 940
          ? 0.85
          : interpolate(frame, [940, 1080], [0.85, 0], {
              ...clamp,
              easing: Easing.in(Easing.cubic),
            });

  // Dissolving skyline dust motes in Act 3 (960 - 1280)
  const dissolveMotes = React.useMemo(() => {
    return [
      { bx: 460, by: 820, dx: -45, dy: -90, r: 2.2 },
      { bx: 520, by: 780, dx: 30, dy: -120, r: 1.8 },
      { bx: 580, by: 800, dx: -20, dy: -80, r: 2.5 },
      { bx: 640, by: 840, dx: 60, dy: -110, r: 1.6 },
      { bx: 500, by: 860, dx: -35, dy: -70, r: 2.0 },
      { bx: 610, by: 870, dx: 45, dy: -95, r: 2.3 },
    ];
  }, []);

  // Quiet geometry rain in Act 4 & 5 (1150 - 2080)
  const rainOpacity = smoothInOut(frame, 1150, 1260, 2020, 2120) * 0.55;

  // Phantom reflex message pulse / origami bird (Act 4: 1350 - 1650)
  const phantomBirdProg =
    frame >= 1350 && frame < 1650
      ? interpolate(frame, [1350, 1650], [0, 1], clamp)
      : 0;
  const phantomBirdX = 490 + phantomBirdProg * 120;
  const phantomBirdY =
    stageY - 140 - Math.sin(phantomBirdProg * Math.PI) * 110 - phantomBirdProg * 60;
  const phantomBirdOpacity =
    frame >= 1350 && frame < 1650
      ? interpolate(
          frame,
          [1350, 1420, 1550, 1650],
          [0, 0.9, 0.8, 0],
          clamp
        )
      : 0;

  // Ground reconstruction wave in Act 6 (2160 - 2450)
  const groundWaveCycle = ((frame - 2160) % 70) / 70;
  const groundWaveX = 520;
  const groundWaveW = groundWaveCycle * 460;
  const groundWaveOpacity =
    frame >= 2160 && frame < 2460 ? (1 - groundWaveCycle) * 0.75 : 0;

  // Outro logo opacity (2876 - 3080)
  const outroOpacity =
    frame < 2876
      ? 0
      : frame < 2925
        ? interpolate(frame, [2876, 2925], [0, 1], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          })
        : frame > 3040
          ? interpolate(frame, [3040, 3075], [1, 0], clamp)
          : 1;

  // Main scene fade out for outro
  const sceneOpacity =
    frame < 2865
      ? 1
      : interpolate(frame, [2865, 2910], [1, 0], {
          ...clamp,
          easing: Easing.in(Easing.cubic),
        });

  // Active Subtitle Cue
  const activeCue = SUBTITLE_CUES.find(
    (cue) => frame >= cue.start && frame <= cue.end
  );
  const subtitleOpacity = activeCue
    ? smoothInOut(
        frame,
        activeCue.start,
        activeCue.start + 12,
        activeCue.end - 12,
        activeCue.end
      )
    : 0;
  const subtitleTranslateY = activeCue
    ? interpolate(frame, [activeCue.start, activeCue.start + 12], [10, 0], {
        ...clamp,
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SURREAL_PALETTE.skyTop,
        overflow: "hidden",
      }}
    >
      {/* 2D Background Canvas: Signature Dusty Blue Sky & Grounded Slate Plane */}
      <SurrealBlueCanvas frame={frame} nightAmount={nightAmount} stageY={stageY} />

      {/* Main Continuous Motion World Container */}
      <AbsoluteFill
        style={{
          opacity: sceneOpacity,
          transform: `scale(${cameraScale})`,
          transformOrigin: "540px 1040px",
        }}
      >
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
        >
          <defs>
            <linearGradient id="ep014-sphere-amber" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(245, 190, 124, 0.45)" />
              <stop offset="100%" stopColor="rgba(217, 127, 62, 0.12)" />
            </linearGradient>

            <linearGradient id="ep014-city-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(247, 242, 232, 0.45)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>

          {/* ================================================================= */}
          {/* ACT 2: SHARED ARCHITECTURE / MINI SKYLINE (380 - 1080)            */}
          {/* ================================================================= */}
          {cityOpacity > 0.01 && (
            <g opacity={cityOpacity}>
              {/* Minimalist shared skyline buildings */}
              <rect x={440} y={820} width={45} height={stageY - 820} fill={SURREAL_PALETTE.charcoalSoft} opacity={0.35} />
              <rect x={495} y={760} width={60} height={stageY - 760} fill={SURREAL_PALETTE.charcoalSoft} opacity={0.45} />
              <rect x={565} y={800} width={40} height={stageY - 800} fill={SURREAL_PALETTE.charcoalSoft} opacity={0.35} />
              <rect x={615} y={840} width={50} height={stageY - 840} fill={SURREAL_PALETTE.charcoalSoft} opacity={0.3} />

              {/* Connecting bridge arc between lovers */}
              <path
                d="M 460 930 Q 540 880 620 930"
                fill="none"
                stroke={SURREAL_PALETTE.amberSoft}
                strokeWidth="2"
                strokeDasharray="4 6"
              />

              {/* Minimalist constellation stars above the shared world */}
              {[
                { x: 480, y: 640 },
                { x: 540, y: 580 },
                { x: 600, y: 650 },
              ].map((s, idx) => (
                <circle
                  key={idx}
                  cx={s.x}
                  cy={s.y}
                  r={2.2}
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={0.7}
                />
              ))}
            </g>
          )}

          {/* Dissolving skyline dust motes in Act 3 (940 - 1280) */}
          {frame >= 940 && frame < 1280 && (
            <g opacity={smoothInOut(frame, 940, 990, 1220, 1280)}>
              {dissolveMotes.map((m, idx) => {
                const prog = interpolate(frame, [940, 1280], [0, 1], clamp);
                return (
                  <circle
                    key={idx}
                    cx={m.bx + m.dx * prog}
                    cy={m.by + m.dy * prog}
                    r={m.r * (1 - prog * 0.4)}
                    fill={SURREAL_PALETTE.ivoryLine}
                    opacity={0.65 * (1 - prog)}
                  />
                );
              })}
            </g>
          )}

          {/* ================================================================= */}
          {/* KUBAH REALITAS BERSAMA & SHATTERING ORBITS (380 - 1340)           */}
          {/* ================================================================= */}
          {sphereOpacity > 0.01 && (
            <g
              opacity={sphereOpacity}
              transform={`translate(540, ${sphereFloatY}) scale(${sphereScale})`}
            >
              {/* Fracture shockwave ring expanding on shatter */}
              {fractureWaveRadius > 0 && (
                <circle
                  cx={0}
                  cy={0}
                  r={fractureWaveRadius}
                  fill="none"
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="2.4"
                  opacity={fractureWaveOpacity}
                />
              )}

              {/* INTACT SPHERE & LIVING ORBITS (When shatterProg === 0) */}
              {shatterProg === 0 && (
                <g>
                  {/* Subtle outer atmospheric aura */}
                  <circle
                    cx={0}
                    cy={0}
                    r={68 + Math.sin(frame * 0.1) * 3}
                    fill={SURREAL_PALETTE.amberSoft}
                    opacity={0.35}
                  />

                  {/* Glass globe background fill */}
                  <circle
                    cx={0}
                    cy={0}
                    r={56}
                    fill="url(#ep014-sphere-amber)"
                    stroke={SURREAL_PALETTE.ivoryLine}
                    strokeWidth="1.8"
                  />

                  {/* Delicate celestial dashed latitude ring */}
                  <ellipse
                    cx={0}
                    cy={0}
                    rx={56}
                    ry={20}
                    fill="none"
                    stroke={SURREAL_PALETTE.ivoryLine}
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                    opacity={0.65}
                    transform="rotate(-15)"
                  />

                  {/* Binary Harmonic Orbit Ring */}
                  <ellipse
                    cx={0}
                    cy={0}
                    rx={42}
                    ry={16}
                    fill="none"
                    stroke={SURREAL_PALETTE.amberBright}
                    strokeWidth="1.6"
                    transform="rotate(18)"
                  />

                  {/* Binary Stars: Hero's Star (Terracotta-Amber) & Partner's Star (Soft Ivory) */}
                  {(() => {
                    const ang = frame * 0.06;
                    const rX = 42;
                    const rY = 16;
                    const cosA = Math.cos(ang);
                    const sinA = Math.sin(ang);
                    const star1X = cosA * rX;
                    const star1Y = sinA * rY;
                    const star2X = -cosA * rX;
                    const star2Y = -sinA * rY;
                    return (
                      <g transform="rotate(18)">
                        {/* Star 1: Hero */}
                        <circle cx={star1X} cy={star1Y} r={5} fill={SURREAL_PALETTE.amberBright} />
                        <circle cx={star1X} cy={star1Y} r={10} fill={SURREAL_PALETTE.amberSoft} />
                        {/* Star 2: Partner */}
                        <circle cx={star2X} cy={star2Y} r={4.5} fill={SURREAL_PALETTE.ivory} />
                        <circle cx={star2X} cy={star2Y} r={9} fill="rgba(247, 242, 232, 0.3)" />
                      </g>
                    );
                  })()}

                  {/* Miniature shared tree/sprout at base of sphere */}
                  <line x1={0} y1={28} x2={0} y2={46} stroke={SURREAL_PALETTE.ivoryLine} strokeWidth="1.5" />
                  <circle cx={0} cy={26} r={4} fill={SURREAL_PALETTE.amberBright} />
                </g>
              )}

              {/* SHATTERED FRAGMENTS (When shatterProg > 0) */}
              {shatterProg > 0 && (
                <g>
                  {/* Exploding crystal shards flying outward */}
                  {sphereShards.map((s, idx) => {
                    const sx = Math.cos(s.angle) * s.dist * shatterProg;
                    const sy = Math.sin(s.angle) * s.dist * shatterProg;
                    const sRot = s.spin * shatterProg;
                    return (
                      <path
                        key={idx}
                        d={s.d}
                        fill="url(#ep014-sphere-amber)"
                        stroke={SURREAL_PALETTE.ivoryLine}
                        strokeWidth="1.5"
                        opacity={Math.max(0, 1 - shatterProg * 0.85)}
                        transform={`translate(${sx}, ${sy}) rotate(${sRot})`}
                      />
                    );
                  })}

                  {/* Broken snapping orbit arc */}
                  <path
                    d="M -30 -8 Q -10 -22 20 -12"
                    fill="none"
                    stroke={SURREAL_PALETTE.amberSoft}
                    strokeWidth="1.5"
                    strokeDasharray="5 7"
                    opacity={1 - shatterProg}
                  />

                  {/* Partner's star drifting away to the right */}
                  <g
                    transform={`translate(${shatterProg * 95}, ${-shatterProg * 35})`}
                    opacity={Math.max(0, 1 - shatterProg)}
                  >
                    <circle cx={20} cy={-5} r={4} fill={SURREAL_PALETTE.ivory} />
                  </g>

                  {/* Hero's star dropping downward, dimming */}
                  <g
                    transform={`translate(${-shatterProg * 25}, ${shatterProg * 50})`}
                    opacity={Math.max(0.3, 1 - shatterProg * 0.65)}
                  >
                    <circle cx={-15} cy={10} r={4} fill={SURREAL_PALETTE.amber} />
                  </g>

                  {/* Crack fissure line at the explosion center */}
                  {frame >= 940 && frame < 1040 && (
                    <polyline
                      points="-45,-15 -20,-28 0,-5 25,-32 48,-10"
                      fill="none"
                      stroke={SURREAL_PALETTE.ivory}
                      strokeWidth="2.2"
                      opacity={interpolate(frame, [940, 960, 1040], [0, 1, 0], clamp)}
                    />
                  )}
                </g>
              )}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 4 & 5: QUIET GEOMETRY RAIN (1150 - 2120)                     */}
          {/* ================================================================= */}
          {rainOpacity > 0.01 && (
            <g opacity={rainOpacity}>
              {[
                { x: 380, yOff: 40 },
                { x: 420, yOff: 120 },
                { x: 460, yOff: 0 },
                { x: 500, yOff: 80 },
                { x: 540, yOff: 160 },
                { x: 580, yOff: 30 },
                { x: 620, yOff: 110 },
                { x: 660, yOff: 70 },
              ].map((r, idx) => {
                const ry = ((frame * 11 + r.yOff * 8) % 520) + stageY - 380;
                return (
                  <line
                    key={idx}
                    x1={r.x}
                    y1={ry}
                    x2={r.x}
                    y2={ry + 22}
                    stroke={SURREAL_PALETTE.ivoryLine}
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                    opacity={0.4}
                  />
                );
              })}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 4: PHANTOM REFLEX BIRD / MESSAGE PULSE (1350 - 1650)         */}
          {/* ================================================================= */}
          {phantomBirdOpacity > 0.01 && (
            <g
              opacity={phantomBirdOpacity}
              transform={`translate(${phantomBirdX}, ${phantomBirdY})`}
            >
              {/* Luminous message halo */}
              <circle cx={0} cy={0} r={14} fill={SURREAL_PALETTE.amberSoft} />
              {/* Minimalist geometric paper bird shape */}
              <polygon
                points="-10,4 0,-10 10,4 0,0"
                fill={SURREAL_PALETTE.amberBright}
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth="1.2"
              />
              {/* Tiny fading sender line back to hand */}
              <line
                x1={-18}
                y1={14}
                x2={-32}
                y2={26}
                stroke={SURREAL_PALETTE.amberSoft}
                strokeWidth="1.4"
                strokeDasharray="2 3"
              />
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 6: GROUND RECONSTRUCTION WAVES (2160 - 2460)                  */}
          {/* ================================================================= */}
          {groundWaveOpacity > 0.01 && (
            <g opacity={groundWaveOpacity}>
              <line
                x1={groundWaveX - groundWaveW}
                y1={stageY}
                x2={groundWaveX + groundWaveW}
                y2={stageY}
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Rekindled inner soul star in hero's chest in Act 6 & 7 */}
          {innerStarGlow > 0.01 && (
            <g
              opacity={innerStarGlow}
              transform={`translate(${heroX}, ${stageY - 110})`}
            >
              {/* Chest core glow */}
              <circle
                cx={0}
                cy={0}
                r={16 + Math.sin(frame * 0.12) * 3}
                fill={SURREAL_PALETTE.amberSoft}
              />
              {/* Clean 4-point Diamond Star of restored self-worth */}
              <path
                d="M 0 -11 Q 1.2 -2 11 0 Q 1.2 2 0 11 Q -1.2 2 -11 0 Q -1.2 -2 0 -11 Z"
                fill={SURREAL_PALETTE.amberBright}
              />

              {/* Single guiding star appearing directly overhead in Act 7 */}
              {frame > 2550 && (
                <g transform="translate(0, -180)">
                  <circle cx={0} cy={0} r={5} fill={SURREAL_PALETTE.ivory} />
                  <path
                    d="M 0 -14 Q 1 -3 12 0 Q 1 3 0 14 Q -1 3 -12 0 Q -1 -3 0 -14 Z"
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={0.85}
                  />
                </g>
              )}
            </g>
          )}

          {/* ================================================================= */}
          {/* BASELINE STAGE HORIZON LINE                                       */}
          {/* ================================================================= */}
          <line
            x1={540 - stageHalfWidth}
            y1={stageY}
            x2={540 + stageHalfWidth}
            y2={stageY}
            stroke={SURREAL_PALETTE.ivoryLine}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Partner Silhouette (Act 1 & 2) */}
          {partnerOpacity > 0.01 && (
            <HumanSilhouette
              x={partnerX}
              y={stageY}
              scale={1.02}
              facing={-1}
              opacity={partnerOpacity}
              armPose="relaxed"
              walkAmount={frame >= 920 ? 0.7 : 0}
              walkPhase={frame * 0.18}
            />
          )}

          {/* Hero Character Silhouette */}
          <HumanSilhouette
            x={heroX}
            y={stageY}
            scale={1.05}
            facing={heroFacing}
            opacity={1}
            armPose={heroArmPose}
            headTilt={heroHeadTilt}
            hunch={heroHunch}
            walkAmount={heroWalkAmount}
            walkPhase={heroWalkPhase}
          />
        </svg>
      </AbsoluteFill>

      {/* ===================================================================== */}
      {/* 5. MINIMALIST EDITORIAL SUBTITLES                                     */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && (
        <MinimalSubtitle
          parts={activeCue.parts}
          opacity={subtitleOpacity}
          translateY={subtitleTranslateY}
        />
      )}

      {/* ===================================================================== */}
      {/* 6. OUTRO: OFFICIAL AOERVERSE MINIMAL LOCKUP (2876 - 3080)             */}
      {/* ===================================================================== */}
      {outroOpacity > 0.001 && (
        <AOERVERSEMinimalLockup frame={frame - 2876} opacity={outroOpacity} />
      )}

      {/* ===================================================================== */}
      {/* 7. AUDIO STACK: SANITIZED VO + PIANO BGM + PURE HARMONIC SFX         */}
      {/* ===================================================================== */}

      {/* Track 1: Sanitized Indonesian Voice-Over (Charon 24kHz, 0% pop/kresek) */}
      <Sequence from={20} durationInFrames={371}>
        <Audio src={staticFile("assets/aoerverse014/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={425} durationInFrames={478}>
        <Audio src={staticFile("assets/aoerverse014/audio/vo-02-world.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={940} durationInFrames={329}>
        <Audio src={staticFile("assets/aoerverse014/audio/vo-03-collapse.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={1305} durationInFrames={386}>
        <Audio src={staticFile("assets/aoerverse014/audio/vo-04-biology.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={1725} durationInFrames={374}>
        <Audio src={staticFile("assets/aoerverse014/audio/vo-05-lost.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={2135} durationInFrames={412}>
        <Audio src={staticFile("assets/aoerverse014/audio/vo-06-rebuild.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={2580} durationInFrames={296}>
        <Audio src={staticFile("assets/aoerverse014/audio/vo-07-closing.wav")} volume={1.0} />
      </Sequence>

      {/* Track 2: Soft Minimalist Piano BGM */}
      {enableMusic && (
        <Sequence durationInFrames={totalFrames}>
          <Audio
            src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
            loop
            volume={(f) =>
              interpolate(
                f,
                [0, 45, 2920, totalFrames],
                [0, 0.13, 0.15, 0],
                clamp
              )
            }
          />
        </Sequence>
      )}

      {/* Track 3: Pure-Harmonic Musical Transition SFX (0% static / zero kresek!) */}
      {/* Silky transition before Shared World */}
      <Sequence from={395} durationInFrames={24}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Gentle pluck right when heart breaks & partner walks away */}
      <Sequence from={938} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.28} />
      </Sequence>

      {/* Warm chime before Biological Shock beat */}
      <Sequence from={1275} durationInFrames={30}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.26} />
      </Sequence>

      {/* Silky transition before Lost/City Asing beat */}
      <Sequence from={1695} durationInFrames={24}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Gentle pluck before Rebuild/Jeda Hening */}
      <Sequence from={2105} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.25} />
      </Sequence>

      {/* Warm chime when ground reconstructs with amber wave */}
      <Sequence from={2170} durationInFrames={35}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      {/* Soft resolve before final reflection */}
      <Sequence from={2550} durationInFrames={38}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.30} />
      </Sequence>

      {/* Peaceful two-note resolve at closing logo */}
      <Sequence from={2890} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.34} />
      </Sequence>

      {/* Optional Platform-Aware Safe Zone Overlay for QA */}
      {showSafeZoneGuide && <SafeZoneGuide platform="universal" />}
    </AbsoluteFill>
  );
};
