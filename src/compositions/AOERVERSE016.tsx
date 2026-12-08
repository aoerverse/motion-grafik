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
  SURREAL_FONTS,
  SURREAL_PALETTE,
  SurrealBlueCanvas,
} from "../shared/Surreal2D";

/**
 * AOERVERSE EP016 — REVENGE BEDTIME PROCRASTINATION & THE SACRED 2 AM SILENCE
 * "Kenapa Kita Menolak Tidur di Malam Hari, Padahal Mata Sudah Lelah Setengah Mati?"
 * Format: AOERVERSE V2.0 (Locked Standard) — Continuous 2D Motion Storytelling
 * Duration: 3405 frames (113.50 seconds @ 30 FPS) — Audio-First Synced to Sanitized VO
 * Resolution: 1080 x 1920 (Vertical 9:16)
 * Audio: Sanitized Charon VO + Soft Elementary Piano BGM + Pure-Harmonic Transition SFX
 */
export const AOERVERSE_016_CONFIG = {
  id: "AOERVERSE-016",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3405,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 466 },   // 0:00.67 - 0:16.20 (Pernah nggak Hook / Stillness)
    vo02: { from: 521, duration: 446 },  // 0:17.37 - 0:32.23 (No Demands / Freedom)
    vo03: { from: 1002, duration: 388 }, // 0:33.40 - 0:46.33 (Safe Silence / Breath)
    vo04: { from: 1425, duration: 552 }, // 0:47.50 - 1:05.90 (Fast-Forward Button / Sun)
    vo05: { from: 2012, duration: 350 }, // 1:07.07 - 1:18.73 (The True Self In The Dark)
    vo06: { from: 2397, duration: 330 }, // 1:19.90 - 1:30.90 (Gentle Night Veil)
    vo07: { from: 2762, duration: 439 }, // 1:32.07 - 1:46.70 (Permission To Rest)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: SubtitlePart[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Beat 1: vo-01-stillness (20 - 486) — Signature Hook "Pernah nggak..."
  {
    start: 20,
    end: 245,
    parts: [
      { text: "Pernah nggak, saat " },
      { text: "tubuhmu lelah", accent: true },
      { text: " dan kelopak matamu sudah berat... kamu justru " },
      { text: "menolak untuk memejamkan mata", accent: true },
      { text: "?" },
    ],
  },
  {
    start: 250,
    end: 486,
    parts: [
      { text: "Bukan karena belum mengantuk. Tapi " },
      { text: "jam dua pagi", accent: true },
      { text: " punya keheningan yang... terasa " },
      { text: "terlalu berharga untuk dilewatkan", accent: true },
      { text: "." },
    ],
  },

  // Beat 2: vo-02-freedom (521 - 967)
  {
    start: 521,
    end: 741,
    parts: [
      { text: "Karena di jam-jam inilah, untuk pertama kalinya... " },
      { text: "tidak ada siapa pun yang menuntut", accent: true },
      { text: " apa pun darimu." },
    ],
  },
  {
    start: 746,
    end: 967,
    parts: [
      { text: "Tidak ada " },
      { text: "notifikasi mendesak", accent: true },
      { text: ", tatapan orang lain, dan " },
      { text: "tidak ada peran yang harus kamu mainkan", accent: true },
      { text: "." },
    ],
  },

  // Beat 3: vo-03-safe-silence (1002 - 1390)
  {
    start: 1002,
    end: 1191,
    parts: [
      { text: "Dunia di luar sana " },
      { text: "akhirnya berhenti berbicara", accent: true },
      { text: ". Dan di dalam kamar yang temaram..." },
    ],
  },
  {
    start: 1196,
    end: 1390,
    parts: [
      { text: "...kamu akhirnya bisa " },
      { text: "mendengar suara napasmu sendiri", accent: true },
      { text: ". Ada " },
      { text: "rasa aman yang ganjil", accent: true },
      { text: " di tengah kesepian itu." },
    ],
  },

  // Beat 4: vo-04-fast-forward (1425 - 1977)
  {
    start: 1425,
    end: 1601,
    parts: [
      { text: "Menutup mata rasanya seperti " },
      { text: "menyerahkan kendali", accent: true },
      { text: ". Karena di alam bawah sadar, kita tahu..." },
    ],
  },
  {
    start: 1606,
    end: 1781,
    parts: [
      { text: "...tidur adalah " },
      { text: "tombol percepatan", accent: true },
      { text: ". Begitu mata terpejam..." },
    ],
  },
  {
    start: 1786,
    end: 1977,
    parts: [
      { text: "...keheningan ini akan " },
      { text: "langsung direnggut", accent: true },
      { text: " oleh matahari dan " },
      { text: "keriuhan yang menuntut", accent: true },
      { text: "." },
    ],
  },

  // Beat 5: vo-05-real-self (2012 - 2362)
  {
    start: 2012,
    end: 2181,
    parts: [
      { text: "Kita sebenarnya tidak sedang kecanduan begadang. Kita hanya sedang " },
      { text: "jatuh cinta", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 2186,
    end: 2362,
    parts: [
      { text: "...pada " },
      { text: "versi diri kita", accent: true },
      { text: " yang cuma bisa hidup saat seluruh dunia sedang " },
      { text: "tertidur pulas", accent: true },
      { text: "." },
    ],
  },

  // Beat 6: vo-06-gentle-night (2397 - 2727)
  {
    start: 2397,
    end: 2566,
    parts: [
      { text: "Malam memperlakukan kita dengan " },
      { text: "begitu lembut", accent: true },
      { text: ", sementara pagi sering kali datang " },
      { text: "terlalu terburu-buru", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2571,
    end: 2727,
    parts: [
      { text: "Wajar kalau batinmu " },
      { text: "enggan beranjak dari sini", accent: true },
      { text: "." },
    ],
  },

  // Beat 7: vo-07-permission (2762 - 3201)
  {
    start: 2762,
    end: 2976,
    parts: [
      { text: "Tapi malam ini, " },
      { text: "izinkan dirimu beristirahat", accent: true },
      { text: ". Keheningan ini " },
      { text: "tidak akan pergi ke mana-mana", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2981,
    end: 3201,
    parts: [
      { text: "Ia akan " },
      { text: "selalu setia menunggumu di sini", accent: true },
      { text: "... setiap kali harimu terasa " },
      { text: "terlalu bising", accent: true },
      { text: "." },
    ],
  },
];

export interface AOERVERSE016Props {
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}

export const AOERVERSE016: React.FC<AOERVERSE016Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const totalFrames = AOERVERSE_016_CONFIG.durationInFrames;
  const stageY = AOERVERSE_016_CONFIG.stageY; // 1040

  const clamp = {
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
  };

  // =========================================================================
  // 1. NIGHT & ATMOSPHERE PROGRESSION
  // =========================================================================
  const nightAmount = interpolate(
    frame,
    [0, 120, 1425, 1636, 1806, 2006, 2762, 3206],
    [0.45, 0.62, 0.62, 0.40, 0.65, 0.68, 0.72, 0.72],
    clamp
  );

  // =========================================================================
  // 2. HERO SILHOUETTE CHOREOGRAPHY
  // =========================================================================
  const heroX = interpolate(
    frame,
    [0, 521, 606, 1002, 1106, 1425, 1606, 2012, 2397, 2762, 2866],
    [540, 540, 500, 500, 530, 530, 570, 540, 520, 520, 540],
    clamp
  );

  let heroFacing: 1 | -1 = 1;
  if (frame >= 521 && frame < 1002) {
    heroFacing = -1;
  } else {
    heroFacing = 1;
  }

  let heroArmPose: SilhouetteArmPose = "relaxed";
  if (frame < 521) {
    heroArmPose = "relaxed";
  } else if (frame >= 521 && frame < 740) {
    heroArmPose = "look_up";
  } else if (frame >= 740 && frame < 1002) {
    heroArmPose = "hands_pocket";
  } else if (frame >= 1002 && frame < 1425) {
    heroArmPose = "relaxed";
  } else if (frame >= 1425 && frame < 1806) {
    heroArmPose = "awkward_neck";
  } else if (frame >= 1806 && frame < 2012) {
    heroArmPose = "look_shoes";
  } else {
    heroArmPose = "relaxed";
  }

  const heroHeadTilt = interpolate(
    frame,
    [0, 250, 521, 636, 1002, 1186, 1425, 1686, 2012, 2186, 2397, 2762],
    [8, 12, 12, -14, 0, 6, 4, -6, 0, 6, 10, 0],
    clamp
  );

  const heroHunch = interpolate(
    frame,
    [0, 250, 521, 586, 1002, 1425, 1636, 2012, 2397, 2762],
    [0.24, 0.28, 0.28, 0.05, 0.05, 0.15, 0.08, 0.05, 0.18, 0.0],
    clamp
  );

  const heroWalkAmount = interpolate(
    frame,
    [521, 546, 596, 616, 1002, 1026, 1086, 1116, 1425, 1456, 1586, 1616],
    [0, 0.75, 0.75, 0, 0, 0.65, 0.65, 0, 0, 0.7, 0.7, 0],
    clamp
  );
  const heroWalkPhase = frame * 0.28;

  // Smooth reclining transition to lying down on the horizon line in Act 7
  const heroLieDown = interpolate(
    frame,
    [2762, 2846],
    [0, 1],
    {
      easing: Easing.bezier(0.25, 0.1, 0.25, 1.0),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const heroOpacity = interpolate(
    frame,
    [3216, 3246],
    [1, 0],
    clamp
  );

  // =========================================================================
  // 3. ACT-SPECIFIC VISUAL METAPHORS (Continuous 2D SVG)
  // =========================================================================

  // --- ACT 1: Floating Minimalist 02:00 Clock & Quiet Room Chair ---
  const act1Opacity = interpolate(frame, [0, 40, 480, 525], [0, 1, 1, 0], clamp);
  const act1ChairFade = interpolate(frame, [0, 30, 520, 555], [0, 1, 1, 0], clamp);
  const clockHandAngle = (frame * 0.12) % 360;

  // Starlight floor ripple in Act 1
  const ripple1Radius = ((frame * 0.9) % 240);
  const ripple1Opacity = (1 - ripple1Radius / 240) * act1Opacity * 0.45;

  // --- ACT 2: Dissolving Daytime Demands & Luminous Sanctuary Dome ---
  const act2Opacity = interpolate(frame, [516, 556, 966, 1006], [0, 1, 1, 0], clamp);
  const dissolveFigures = interpolate(frame, [556, 766], [0.8, 0], clamp);
  const domeRadius = interpolate(frame, [586, 886], [130, 230], clamp);
  const domePulse = 0.5 + 0.12 * Math.sin(frame * 0.08);

  // --- ACT 3: Acoustic Breath Concentric Waves & Sleeping City Archway ---
  const act3Opacity = interpolate(frame, [996, 1036, 1386, 1426], [0, 1, 1, 0], clamp);
  const breathPhase = (frame - 1002) % 100;
  const breathRing1 = interpolate(breathPhase, [0, 100], [10, 240], clamp);
  const breathRing1Alpha = interpolate(breathPhase, [0, 30, 100], [0, 0.45, 0], clamp) * act3Opacity;
  const breathPhase2 = (frame - 1002 + 50) % 100;
  const breathRing2 = interpolate(breathPhase2, [0, 100], [10, 240], clamp);
  const breathRing2Alpha = interpolate(breathPhase2, [0, 30, 100], [0, 0.45, 0], clamp) * act3Opacity;

  const windowShiftY = interpolate(frame, [1002, 1046], [20, 0], clamp);

  // --- ACT 4: The Fast-Forward Button & Threatening Dawn Glare Frozen ---
  const act4Opacity = interpolate(frame, [1416, 1456, 1976, 2016], [0, 1, 1, 0], clamp);
  const ffGlow = 0.65 + 0.35 * Math.sin(frame * 0.15);
  const dawnGlareHeight = interpolate(
    frame,
    [1466, 1666, 1766, 1906],
    [0, 260, 70, 0],
    clamp
  );
  const spinningNeedle = interpolate(
    frame,
    [1426, 1706, 1966],
    [0, 1800, 1800],
    clamp
  );
  const tetherTension = interpolate(frame, [1666, 1726], [0, 1], clamp) *
    interpolate(frame, [1946, 1986], [1, 0], clamp);

  // --- ACT 5: The True Self Glow & Stage Floor Water Reflection ---
  const act5Opacity = interpolate(frame, [2006, 2046, 2356, 2401], [0, 1, 1, 0], clamp);
  const heartCorePulse = 0.75 + 0.25 * Math.sin(frame * 0.12);
  const reflectionWaterWave = Math.sin(frame * 0.08) * 4;

  // --- ACT 6: The Gentle Celestial Night Veil Draping Down ---
  const act6Opacity = interpolate(frame, [2391, 2431, 2726, 2766], [0, 1, 1, 0], clamp);
  const veilLowerY = interpolate(frame, [2397, 2536], [-120, 80], clamp);

  // --- ACT 7: Permission To Rest & Peaceful Crescent Moon Bed ---
  const act7Opacity = interpolate(frame, [2756, 2806, 3216, 3246], [0, 1, 1, 0], clamp);
  const moonLowerY = interpolate(frame, [2762, 2906], [380, 480], clamp);
  const bedGlow = 0.5 + 0.18 * Math.sin(frame * 0.06);

  // --- ACT 8: Official Vector Closing Lockup ---
  const outroOpacity = interpolate(frame, [3220, 3265, 3375, 3405], [0, 1, 1, 0], clamp);

  // =========================================================================
  // 4. SUBTITLE ENGINE (Universal Safe Zone, Y=1215)
  // =========================================================================
  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);
  let subtitleOpacity = 0;
  let subtitleTranslateY = 0;

  if (activeCue) {
    const cueDuration = activeCue.end - activeCue.start;
    const elapsed = frame - activeCue.start;
    const remaining = activeCue.end - frame;

    const fadeIn = interpolate(elapsed, [0, Math.min(10, cueDuration / 3)], [0, 1], clamp);
    const fadeOut = interpolate(remaining, [0, Math.min(10, cueDuration / 3)], [0, 1], clamp);
    subtitleOpacity = Math.min(fadeIn, fadeOut);

    subtitleTranslateY = interpolate(
      elapsed,
      [0, Math.min(10, cueDuration / 3)],
      [6, 0],
      clamp
    );
  }

  const stageHalfWidth = 460;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: SURREAL_PALETTE.charcoal }}>
      {/* ===================================================================== */}
      {/* 1. SIGNATURE BLUE HORIZON CANVAS WITH MIDNIGHT TWILIGHT SHIFT          */}
      {/* ===================================================================== */}
      <SurrealBlueCanvas frame={frame} nightAmount={nightAmount} stageY={stageY} />

      {/* ===================================================================== */}
      {/* 2. CONTINUOUS 2D SVG METAPHOR CANVAS                                  */}
      {/* ===================================================================== */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <svg
          viewBox="0 0 1080 1920"
          width="1080"
          height="1920"
          style={{ width: "100%", height: "100%", overflow: "visible" }}
        >
          <defs>
            <radialGradient id="amberCoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.amberBright} stopOpacity="0.8" />
              <stop offset="45%" stopColor={SURREAL_PALETTE.amber} stopOpacity="0.35" />
              <stop offset="100%" stopColor={SURREAL_PALETTE.amber} stopOpacity="0" />
            </radialGradient>

            <radialGradient id="domeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.ivory} stopOpacity="0.12" />
              <stop offset="70%" stopColor={SURREAL_PALETTE.amberBright} stopOpacity="0.08" />
              <stop offset="100%" stopColor={SURREAL_PALETTE.ivory} stopOpacity="0" />
            </radialGradient>

            <linearGradient id="dawnGlareGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.amberBright} stopOpacity="0.55" />
              <stop offset="40%" stopColor={SURREAL_PALETTE.amber} stopOpacity="0.25" />
              <stop offset="100%" stopColor={SURREAL_PALETTE.amber} stopOpacity="0" />
            </linearGradient>

            <linearGradient id="veilGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.nightSkyTop} stopOpacity="0.85" />
              <stop offset="60%" stopColor={SURREAL_PALETTE.nightSkyMid} stopOpacity="0.45" />
              <stop offset="100%" stopColor={SURREAL_PALETTE.nightSkyMid} stopOpacity="0" />
            </linearGradient>

            <radialGradient id="bedGlowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={SURREAL_PALETTE.amberBright} stopOpacity="0.4" />
              <stop offset="60%" stopColor={SURREAL_PALETTE.ivory} stopOpacity="0.12" />
              <stop offset="100%" stopColor={SURREAL_PALETTE.ivory} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* ================================================================= */}
          {/* ACT 1: FLOATING 02:00 CLOCK & COZY ROOM CHAIR                     */}
          {/* ================================================================= */}
          {act1Opacity > 0.001 && (
            <g opacity={act1Opacity}>
              <circle
                cx={540}
                cy={stageY}
                r={ripple1Radius}
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="1.6"
                opacity={ripple1Opacity}
              />
              <circle
                cx={540}
                cy={stageY}
                r={Math.max(0, ripple1Radius - 60)}
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth="1.2"
                opacity={ripple1Opacity * 0.7}
              />

              <g transform="translate(540, 580)">
                <circle
                  cx={0}
                  cy={0}
                  r={86}
                  fill="none"
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                  opacity={0.65}
                />
                <circle cx={0} cy={0} r={48} fill="url(#amberCoreGlow)" opacity={0.6} />

                <line
                  x1={0}
                  y1={0}
                  x2={32}
                  y2={-18}
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <line
                  x1={0}
                  y1={0}
                  x2={0}
                  y2={-52}
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx={0} cy={0} r={4.5} fill={SURREAL_PALETTE.ivory} />

                <line
                  x1={0}
                  y1={0}
                  x2={Math.cos((clockHandAngle * Math.PI) / 180) * 62}
                  y2={Math.sin((clockHandAngle * Math.PI) / 180) * 62}
                  stroke={SURREAL_PALETTE.amber}
                  strokeWidth="1"
                  opacity={0.7}
                />

                <text
                  x={0}
                  y={130}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.ivory}
                  fontSize="28"
                  fontFamily={SURREAL_FONTS.sans}
                  fontWeight="600"
                  letterSpacing="6"
                  opacity={0.88}
                >
                  02 : 00
                </text>
                <text
                  x={0}
                  y={155}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.amberText}
                  fontSize="14"
                  fontFamily={SURREAL_FONTS.serif}
                  fontStyle="italic"
                  letterSpacing="2"
                  opacity={0.75}
                >
                  the sacred stillness
                </text>
              </g>
            </g>
          )}

          {act1ChairFade > 0.001 && (
            <g transform="translate(540, 1040)" opacity={act1ChairFade}>
              <ellipse
                cx={0}
                cy={-42}
                rx={24}
                ry={6}
                fill={SURREAL_PALETTE.charcoal}
              />
              <line
                x1={-16}
                y1={-40}
                x2={-20}
                y2={0}
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <line
                x1={16}
                y1={-40}
                x2={20}
                y2={0}
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <line
                x1={-18}
                y1={-18}
                x2={18}
                y2={-18}
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth="2"
                opacity={0.8}
              />
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 2: DISSOLVING DAYTIME DEMANDS & SANCTUARY DOME                 */}
          {/* ================================================================= */}
          {act2Opacity > 0.001 && (
            <g opacity={act2Opacity}>
              {dissolveFigures > 0.01 && (
                <g opacity={dissolveFigures}>
                  <g transform="translate(260, 1040)">
                    <HumanSilhouette
                      x={0}
                      y={0}
                      scale={0.92}
                      facing={1}
                      opacity={0.4}
                      color={SURREAL_PALETTE.charcoalSoft}
                      armPose="cross_arms"
                      hunch={0.1}
                    />
                    {[0, 1, 2, 3, 4].map((i) => {
                      const px = (i * 18 - 36) + Math.sin(frame * 0.1 + i) * 12;
                      const py = -140 - ((frame * 1.2 + i * 28) % 120);
                      return (
                        <circle
                          key={`lp-${i}`}
                          cx={px}
                          cy={py}
                          r={1.8}
                          fill={SURREAL_PALETTE.amberBright}
                          opacity={0.6 * (1 - Math.abs(py + 140) / 120)}
                        />
                      );
                    })}
                  </g>

                  <g transform="translate(820, 1040)">
                    <HumanSilhouette
                      x={0}
                      y={0}
                      scale={0.92}
                      facing={-1}
                      opacity={0.35}
                      color={SURREAL_PALETTE.charcoalSoft}
                      armPose="look_shoes"
                      hunch={0.15}
                    />
                    {[0, 1, 2, 3, 4].map((i) => {
                      const px = (i * 18 - 36) + Math.cos(frame * 0.1 + i) * 12;
                      const py = -140 - ((frame * 1.3 + i * 32) % 120);
                      return (
                        <circle
                          key={`rp-${i}`}
                          cx={px}
                          cy={py}
                          r={1.8}
                          fill={SURREAL_PALETTE.ivory}
                          opacity={0.6 * (1 - Math.abs(py + 140) / 120)}
                        />
                      );
                    })}
                  </g>
                </g>
              )}

              <g transform={`translate(${heroX}, ${stageY})`}>
                <path
                  d={`M ${-domeRadius} 0 A ${domeRadius} ${domeRadius * 1.1} 0 0 1 ${domeRadius} 0 Z`}
                  fill="url(#domeGlow)"
                  opacity={domePulse * 0.8}
                />
                <path
                  d={`M ${-domeRadius} 0 A ${domeRadius} ${domeRadius * 1.1} 0 0 1 ${domeRadius} 0`}
                  fill="none"
                  stroke={SURREAL_PALETTE.amberBright}
                  strokeWidth="1.8"
                  strokeDasharray="6 8"
                  opacity={0.6}
                />
                <circle
                  cx={0}
                  cy={-domeRadius * 1.1}
                  r={3.5}
                  fill={SURREAL_PALETTE.ivory}
                  opacity={0.8}
                />
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 3: BREATH CONCENTRIC WAVES & SLEEPING CITY ARCHWAY             */}
          {/* ================================================================= */}
          {act3Opacity > 0.001 && (
            <g opacity={act3Opacity}>
              <ellipse
                cx={heroX}
                cy={915}
                rx={breathRing1 * 1.2}
                ry={breathRing1 * 0.9}
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth="1.8"
                opacity={breathRing1Alpha}
              />
              <ellipse
                cx={heroX}
                cy={915}
                rx={breathRing2 * 1.2}
                ry={breathRing2 * 0.9}
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth="1.4"
                opacity={breathRing2Alpha}
              />

              <g transform={`translate(200, ${620 + windowShiftY})`}>
                <path
                  d="M -70 260 L -70 0 A 70 70 0 0 1 70 0 L 70 260 Z"
                  fill={SURREAL_PALETTE.nightGroundTop}
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="2.2"
                  opacity={0.92}
                />
                <path
                  d="M -68 260 L -68 180 L -45 180 L -45 150 L -25 150 L -25 190 L -5 190 L -5 165 L 20 165 L 20 200 L 45 200 L 45 175 L 68 175 L 68 260 Z"
                  fill={SURREAL_PALETTE.charcoal}
                />
                <rect x={-40} y={160} width={4} height={6} fill={SURREAL_PALETTE.amberBright} opacity={0.7} />
                <rect x={-20} y={175} width={4} height={6} fill={SURREAL_PALETTE.amberBright} opacity={0.5} />
                <rect x={30} y={185} width={4} height={6} fill={SURREAL_PALETTE.amberBright} opacity={0.6} />

                <path
                  d="M 28 35 A 16 16 0 0 0 44 58 A 19 19 0 0 1 28 35 Z"
                  fill={SURREAL_PALETTE.ivory}
                  opacity={0.88}
                />
                <line
                  x1={-82}
                  y1={260}
                  x2={82}
                  y2={260}
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </g>
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 4: FAST-FORWARD BUTTON & THREATENING DAWN GLARE               */}
          {/* ================================================================= */}
          {act4Opacity > 0.001 && (
            <g opacity={act4Opacity}>
              {dawnGlareHeight > 1 && (
                <g>
                  <rect
                    x={680}
                    y={stageY - dawnGlareHeight}
                    width={400}
                    height={dawnGlareHeight}
                    fill="url(#dawnGlareGrad)"
                  />
                  <ellipse
                    cx={880}
                    cy={stageY}
                    rx={140}
                    ry={dawnGlareHeight * 0.45}
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={0.35}
                  />
                </g>
              )}

              <g transform="translate(650, 620)">
                <g fill={SURREAL_PALETTE.amberBright} opacity={ffGlow}>
                  <polygon points="-24,-24 -24,24 6,0" />
                  <polygon points="6,-24 6,24 36,0" />
                </g>

                <circle
                  cx={6}
                  cy={0}
                  r={75}
                  fill="none"
                  stroke={SURREAL_PALETTE.ivoryLine}
                  strokeWidth="1.6"
                  strokeDasharray="4 6"
                  opacity={0.6}
                />

                <g transform={`rotate(${spinningNeedle}, 6, 0)`}>
                  <line
                    x1={6}
                    y1={0}
                    x2={6}
                    y2={-65}
                    stroke={SURREAL_PALETTE.amber}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx={6} cy={-65} r={3} fill={SURREAL_PALETTE.amberBright} />
                </g>

                <text
                  x={6}
                  y={110}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.ivory}
                  fontSize="18"
                  fontFamily={SURREAL_FONTS.sans}
                  fontWeight="600"
                  letterSpacing="4"
                  opacity={0.8}
                >
                  FAST - FORWARD
                </text>
              </g>

              {tetherTension > 0.01 && (
                <g opacity={tetherTension}>
                  <path
                    d={`M ${heroX + 28} 920 Q 610 820 656 620`}
                    fill="none"
                    stroke={SURREAL_PALETTE.amberBright}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle
                    cx={656}
                    cy={620}
                    r={4}
                    fill={SURREAL_PALETTE.ivory}
                  />
                </g>
              )}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 5: INNER TRUE SELF GLOW & WATER SURFACE REFLECTION            */}
          {/* ================================================================= */}
          {act5Opacity > 0.001 && (
            <g opacity={act5Opacity}>
              <circle
                cx={heroX}
                cy={915}
                r={38 * heartCorePulse}
                fill="url(#amberCoreGlow)"
              />
              <circle
                cx={heroX}
                cy={915}
                r={6}
                fill={SURREAL_PALETTE.ivory}
                opacity={0.9}
              />
              <path
                d={`M ${heroX - 14} 915 Q ${heroX} 915 ${heroX} ${915 - 14} Q ${heroX} 915 ${heroX + 14} 915 Q ${heroX} 915 ${heroX} ${915 + 14} Z`}
                fill={SURREAL_PALETTE.amberBright}
                opacity={heartCorePulse}
              />

              <g
                transform={`translate(${heroX}, ${stageY}) scale(1, -0.65) translate(0, ${reflectionWaterWave})`}
                opacity={0.38}
              >
                <HumanSilhouette
                  x={0}
                  y={0}
                  scale={1.02}
                  facing={1}
                  color={SURREAL_PALETTE.skyMid}
                  armPose="look_up"
                />
                <circle cx={14} cy={-130} r={16} fill="url(#amberCoreGlow)" opacity={0.8} />
                <circle cx={14} cy={-130} r={4} fill={SURREAL_PALETTE.ivory} />
              </g>

              {[-120, -50, 40, 110].map((dx, idx) => (
                <line
                  key={`wr-${idx}`}
                  x1={heroX + dx - 35}
                  y1={stageY + 18 + idx * 12}
                  x2={heroX + dx + 35}
                  y2={stageY + 18 + idx * 12}
                  stroke={SURREAL_PALETTE.skyHorizon}
                  strokeWidth="1.2"
                  opacity={0.4}
                />
              ))}

              {[0, 1, 2, 3, 4, 5].map((i) => {
                const mx = heroX + (i * 32 - 80) + Math.sin(frame * 0.08 + i) * 14;
                const my = stageY - 40 - ((frame * 1.1 + i * 40) % 220);
                return (
                  <circle
                    key={`sd-${i}`}
                    cx={mx}
                    cy={my}
                    r={2.2}
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={0.65 * (1 - Math.abs(my - (stageY - 150)) / 110)}
                  />
                );
              })}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 6: GENTLE CELESTIAL NIGHT VEIL DRAPING OVER                   */}
          {/* ================================================================= */}
          {act6Opacity > 0.001 && (
            <g opacity={act6Opacity}>
              <path
                d={`M 140 ${320 + veilLowerY} Q 540 ${460 + veilLowerY} 940 ${320 + veilLowerY} L 940 0 L 140 0 Z`}
                fill="url(#veilGrad)"
              />
              <path
                d={`M 140 ${320 + veilLowerY} Q 540 ${460 + veilLowerY} 940 ${320 + veilLowerY}`}
                fill="none"
                stroke={SURREAL_PALETTE.ivoryLine}
                strokeWidth="1.8"
                opacity={0.55}
              />
              {[220, 340, 460, 540, 620, 740, 860].map((tx, idx) => {
                const ty = 320 + veilLowerY + Math.sin((tx - 140) / 800 * Math.PI) * 140;
                return (
                  <circle
                    key={`vstar-${idx}`}
                    cx={tx}
                    cy={ty}
                    r={2}
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={0.75}
                  />
                );
              })}
            </g>
          )}

          {/* ================================================================= */}
          {/* ACT 7: PERMISSION TO REST & PEACEFUL CRESCENT MOON BED            */}
          {/* ================================================================= */}
          {act7Opacity > 0.001 && (
            <g opacity={act7Opacity}>
              <ellipse
                cx={heroX}
                cy={stageY + 4}
                rx={190}
                ry={22}
                fill="url(#bedGlowGrad)"
                opacity={bedGlow}
              />

              <g transform={`translate(540, ${moonLowerY})`}>
                <path
                  d="M -30 -50 A 62 62 0 0 0 35 45 A 72 72 0 0 1 -30 -50 Z"
                  fill={SURREAL_PALETTE.ivory}
                  opacity={0.92}
                />
                <circle cx={8} cy={-2} r={32} fill="url(#amberCoreGlow)" opacity={0.5} />
                <path
                  d="M 28 -18 Q 36 -18 36 -26 Q 36 -18 44 -18 Q 36 -18 36 -10 Q 36 -18 28 -18 Z"
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={0.88}
                />
              </g>

              <path
                d={`M 180 ${stageY} Q 360 ${stageY - 14 * Math.sin(frame * 0.05)} 540 ${stageY} Q 720 ${stageY + 14 * Math.sin(frame * 0.05)} 900 ${stageY}`}
                fill="none"
                stroke={SURREAL_PALETTE.ivoryLine}
                strokeWidth="1.4"
                opacity={0.4}
              />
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

          {/* ================================================================= */}
          {/* HERO CHARACTER SILHOUETTE                                         */}
          {/* ================================================================= */}
          {heroOpacity > 0.001 && (
            <HumanSilhouette
              x={heroX}
              y={stageY}
              scale={1.05}
              facing={heroFacing}
              opacity={heroOpacity}
              armPose={heroArmPose}
              headTilt={heroHeadTilt}
              hunch={heroHunch}
              walkAmount={heroWalkAmount}
              walkPhase={heroWalkPhase}
              lieDown={heroLieDown}
            />
          )}
        </svg>
      </AbsoluteFill>

      {/* ===================================================================== */}
      {/* 4. MINIMALIST EDITORIAL SUBTITLES                                     */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && (
        <MinimalSubtitle
          parts={activeCue.parts}
          opacity={subtitleOpacity}
          translateY={subtitleTranslateY}
        />
      )}

      {/* ===================================================================== */}
      {/* 5. OUTRO: OFFICIAL AOERVERSE MINIMAL LOCKUP (3220 - 3405)             */}
      {/* ===================================================================== */}
      {outroOpacity > 0.001 && (
        <AOERVERSEMinimalLockup frame={frame - 3220} opacity={outroOpacity} />
      )}

      {/* ===================================================================== */}
      {/* 6. AUDIO STACK: SANITIZED VO + ELEMENTARY PIANO BGM + HARMONIC SFX   */}
      {/* ===================================================================== */}

      {/* Track 1: Sanitized Indonesian Voice-Over (Charon 24kHz, 0% pop/kresek) */}
      <Sequence from={20} durationInFrames={466}>
        <Audio src={staticFile("assets/aoerverse016/audio/vo-01-stillness.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={521} durationInFrames={446}>
        <Audio src={staticFile("assets/aoerverse016/audio/vo-02-freedom.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={1002} durationInFrames={388}>
        <Audio src={staticFile("assets/aoerverse016/audio/vo-03-safe-silence.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={1425} durationInFrames={552}>
        <Audio src={staticFile("assets/aoerverse016/audio/vo-04-fast-forward.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={2012} durationInFrames={350}>
        <Audio src={staticFile("assets/aoerverse016/audio/vo-05-real-self.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={2397} durationInFrames={330}>
        <Audio src={staticFile("assets/aoerverse016/audio/vo-06-gentle-night.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={2762} durationInFrames={439}>
        <Audio src={staticFile("assets/aoerverse016/audio/vo-07-permission.wav")} volume={1.0} />
      </Sequence>

      {/* Track 2: Soft Intimate Elementary Piano BGM */}
      {enableMusic && (
        <Sequence durationInFrames={totalFrames}>
          <Audio
            src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
            loop
            volume={(f) =>
              interpolate(
                f,
                [0, 60, 521, 1425, 2012, 2762, 3225, totalFrames],
                [0, 0.12, 0.14, 0.16, 0.16, 0.14, 0.12, 0],
                clamp
              )
            }
          />
        </Sequence>
      )}

      {/* Track 3: Pure-Harmonic Musical Transition SFX (0% static / zero kresek!) */}
      {/* Silky transition before Freedom beat */}
      <Sequence from={480} durationInFrames={24}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.24} />
      </Sequence>

      {/* Gentle pluck before Safe Silence / Breath beat */}
      <Sequence from={962} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.24} />
      </Sequence>

      {/* Warm chime before Fast-Forward Button beat */}
      <Sequence from={1385} durationInFrames={30}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.26} />
      </Sequence>

      {/* Silky transition before Real Self beat */}
      <Sequence from={1972} durationInFrames={24}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.24} />
      </Sequence>

      {/* Gentle pluck before Gentle Night Veil beat */}
      <Sequence from={2357} durationInFrames={22}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.24} />
      </Sequence>

      {/* Warm chime before Permission to Rest beat */}
      <Sequence from={2722} durationInFrames={30}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.26} />
      </Sequence>

      {/* Soft resolve at peaceful closing reflection */}
      <Sequence from={3195} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.32} />
      </Sequence>

      {/* Optional Platform-Aware Safe Zone Overlay for QA */}
      {showSafeZoneGuide && <SafeZoneGuide platform="universal" />}
    </AbsoluteFill>
  );
};
