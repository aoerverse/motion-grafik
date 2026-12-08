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
 * AOERVERSE EP012 — SOLOMON'S PARADOX
 * "Kenapa Kita Gampang Kasih Saran ke Teman, Tapi Buntu di Masalah Sendiri?"
 * Format: AOERVERSE V2.0 (Locked Standard) — Continuous 2D Motion Storytelling
 * Duration: 3110 frames (103.67 seconds @ 30 FPS) — Audio-First Synced to Sanitized VO
 * Resolution: 1080 x 1920 (Vertical 9:16)
 * Audio: Sanitized Charon VO + Soft Piano BGM + Pure-Harmonic Musical Transition SFX (0% static/kresek)
 */
export const AOERVERSE_012_CONFIG = {
  id: "AOERVERSE-012",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3110,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 300 },   // 0:00.7 - 0:10.7
    vo02: { from: 350, duration: 356 },  // 0:11.7 - 0:23.5
    vo03: { from: 736, duration: 383 },  // 0:24.5 - 0:37.3
    vo04: { from: 1150, duration: 228 }, // 0:38.3 - 0:45.9
    vo05: { from: 1406, duration: 358 }, // 0:46.9 - 0:58.8
    vo06: { from: 1794, duration: 424 }, // 0:59.8 - 1:13.9
    vo07: { from: 2250, duration: 314 }, // 1:15.0 - 1:25.5
    vo08: { from: 2594, duration: 328 }, // 1:26.5 - 1:37.4
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: SubtitlePart[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Beat 1: vo-01-friend (20 - 320)
  {
    start: 20,
    end: 165,
    parts: [
      { text: "Aneh nggak sih? Waktu temanmu cerita soal masalahnya, dalam " },
      { text: "lima menit", accent: true },
      { text: " kamu langsung lihat solusinya dengan jernih—" },
    ],
  },
  {
    start: 168,
    end: 320,
    parts: [
      { text: "bahkan kalimatmu terdengar " },
      { text: "bijak banget", accent: true },
      { text: "." },
    ],
  },
  // Beat 2: vo-02-stuck (350 - 706)
  {
    start: 350,
    end: 515,
    parts: [
      { text: "Tapi giliran kamu sendiri yang mengalami masalah yang persis sama? Tiba-tiba kepalamu " },
      { text: "buntu", accent: true },
      { text: "." },
    ],
  },
  {
    start: 520,
    end: 706,
    parts: [
      { text: "Kamu " },
      { text: "muter-muter", accent: true },
      { text: " di tempat yang sama berminggu-minggu, nggak tahu mulai dari mana." },
    ],
  },
  // Beat 3: vo-03-solomon (736 - 1119)
  {
    start: 736,
    end: 875,
    parts: [
      { text: "Di psikologi, fenomena ini disebut " },
      { text: "Solomon's Paradox", accent: true },
      { text: "." },
    ],
  },
  {
    start: 880,
    end: 1119,
    parts: [
      { text: "Diambil dari kisah Raja Salomo yang sangat bijak menyelesaikan persoalan orang lain, tapi sering " },
      { text: "tersandung", accent: true },
      { text: " oleh keputusannya sendiri." },
    ],
  },
  // Beat 4: vo-04-distance (1150 - 1378)
  {
    start: 1150,
    end: 1270,
    parts: [
      { text: "Kenapa bisa begitu? Bukan karena kamu kurang pintar saat menghadapi masalah sendiri." },
    ],
  },
  {
    start: 1274,
    end: 1378,
    parts: [
      { text: "Bedanya cuma satu: " },
      { text: "jarak pandang", accent: true },
      { text: "." },
    ],
  },
  // Beat 5: vo-05-outside (1406 - 1764)
  {
    start: 1406,
    end: 1575,
    parts: [
      { text: "Saat melihat masalah teman, kamu berdiri " },
      { text: "beberapa langkah di luar", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1580,
    end: 1764,
    parts: [
      { text: "Kamu bisa melihat " },
      { text: "seluruh petanya", accent: true },
      { text: " dengan tenang, tanpa ikut tenggelam dalam rasa takut, gengsi, atau cemasnya." },
    ],
  },
  // Beat 6: vo-06-wall (1794 - 2218)
  {
    start: 1794,
    end: 1995,
    parts: [
      { text: "Tapi saat itu masalahmu sendiri, kamu berdiri terlalu dekat—persis " },
      { text: "menempel di depan temboknya", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2000,
    end: 2218,
    parts: [
      { text: "Emosi menutupi sudut pandangmu, sampai semua jalan terasa buntu, padahal jalurnya cuma " },
      { text: "beberapa langkah di sampingmu", accent: true },
      { text: "." },
    ],
  },
  // Beat 7: vo-07-trick (2250 - 2564)
  {
    start: 2250,
    end: 2395,
    parts: [
      { text: "Lucunya, para peneliti menemukan " },
      { text: "trik sederhana", accent: true },
      { text: " untuk memutus kebuntuan ini:" },
    ],
  },
  {
    start: 2400,
    end: 2564,
    parts: [
      { text: "coba ceritakan masalahmu di kepala seolah-olah itu sedang dialami oleh " },
      { text: "sahabatmu sendiri", accent: true },
      { text: "." },
    ],
  },
  // Beat 8: vo-08-payoff (2594 - 2922)
  {
    start: 2594,
    end: 2755,
    parts: [
      { text: "Begitu kamu memberi sedikit jarak dan melihatnya dari " },
      { text: "sudut pandang orang lain", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 2760,
    end: 2922,
    parts: [
      { text: "sering kali jawaban yang kamu cari selama ini, ternyata " },
      { text: "sudah lama kamu tahu", accent: true },
      { text: "." },
    ],
  },
];

export interface AOERVERSE012Props {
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

export const AOERVERSE012: React.FC<AOERVERSE012Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const stageY = AOERVERSE_012_CONFIG.stageY;
  const totalFrames = AOERVERSE_012_CONFIG.durationInFrames;

  // =========================================================================
  // 1. CONTINUOUS ATMOSPHERE & DRAMATIC 2D CAMERA ZOOM (PURE 2D SCALE)
  // =========================================================================

  // Subtle moody deepen ONLY when hero is trapped nose-to-wall in emotional haze (1840 - 2430)
  const nightAmount = smoothInOut(frame, 1840, 1950, 2320, 2450) * 0.44;

  // Dramatic 2D Zoom-In (claustrophobia) -> BIG Zoom-Out Reveal (full map clarity!)
  const cameraScale =
    frame < 420
      ? 1.0
      : frame < 515
        ? interpolate(frame, [420, 515], [1.0, 1.3], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          })
        : frame < 705
          ? 1.3
          : frame < 795
            ? interpolate(frame, [705, 795], [1.3, 1.0], {
                ...clamp,
                easing: Easing.inOut(Easing.cubic),
              })
            : frame < 1850
              ? 1.0
              : frame < 1965
                ? interpolate(frame, [1850, 1965], [1.0, 1.36], {
                    ...clamp,
                    easing: Easing.inOut(Easing.cubic),
                  })
                : frame < 2310
                  ? 1.36
                  : frame < 2485
                    ? interpolate(frame, [2310, 2485], [1.36, 0.58], {
                        ...clamp,
                        easing: Easing.inOut(Easing.cubic),
                      })
                    : frame < 2635
                      ? 0.58
                      : frame < 2765
                        ? interpolate(frame, [2635, 2765], [0.58, 0.94], {
                            ...clamp,
                            easing: Easing.inOut(Easing.cubic),
                          })
                        : 0.94;

  // Horizon line widens cleanly during the 0.58x wide zoom-out reveal!
  const stageHalfWidth =
    frame < 40
      ? interpolate(frame, [0, 40], [0, 440], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })
      : frame < 2310
        ? 440
        : frame < 2485
          ? interpolate(frame, [2310, 2485], [440, 860], {
              ...clamp,
              easing: Easing.inOut(Easing.cubic),
            })
          : frame < 2635
            ? 860
            : frame < 2765
              ? interpolate(frame, [2635, 2765], [860, 440], {
                  ...clamp,
                  easing: Easing.inOut(Easing.cubic),
                })
              : frame < 2925
                ? 440
                : interpolate(frame, [2925, 2995], [440, 175], {
                    ...clamp,
                    easing: Easing.inOut(Easing.cubic),
                  });

  const stageLineOpacity = interpolate(
    frame,
    [0, 18, 3070, 3110],
    [0, 0.85, 0.65, 0.35],
    clamp
  );

  // =========================================================================
  // 2. CONTINUOUS HERO KINEMATICS (ONE PROTAGONIST, NO HARD CUTS)
  // =========================================================================

  let heroX = 270;
  let heroFacing: 1 | -1 = 1;
  let heroWalkAmount = 0;

  if (frame < 110) {
    // Walks in calmly from left to x = 270 to advise friend
    heroX = interpolate(frame, [12, 105], [115, 270], {
      ...clamp,
      easing: Easing.out(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 12, 24, 92, 105);
  } else if (frame < 335) {
    heroX = 270;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else if (frame < 430) {
    // Walks into center (x = 540) as tall corridor walls rise around him
    heroX = interpolate(frame, [335, 425], [270, 540], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 335, 348, 412, 425);
  } else if (frame < 565) {
    // Pacing restlessly right inside narrow wall trap
    heroX = interpolate(frame, [495, 560], [540, 610], {
      ...clamp,
      easing: Easing.inOut(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 495, 506, 548, 560);
  } else if (frame < 650) {
    // Pacing left inside narrow wall trap
    heroX = interpolate(frame, [570, 645], [610, 470], {
      ...clamp,
      easing: Easing.inOut(Easing.quad),
    });
    heroFacing = -1;
    heroWalkAmount = smoothInOut(frame, 570, 582, 632, 645);
  } else if (frame < 735) {
    // Returns to center x = 540
    heroX = interpolate(frame, [655, 725], [470, 540], {
      ...clamp,
      easing: Easing.inOut(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 655, 667, 712, 725);
  } else if (frame < 1325) {
    // Centered through Solomon's Paradox & Distance intro
    heroX = 540;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else if (frame < 1415) {
    // Steps smoothly back to x = 235 ("berdiri beberapa langkah di luar")
    heroX = interpolate(frame, [1325, 1410], [540, 235], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
    heroFacing = frame < 1411 ? -1 : 1;
    heroWalkAmount = smoothInOut(frame, 1325, 1338, 1396, 1410);
  } else if (frame < 1775) {
    // Standing calmly outside viewing full friend map on right
    heroX = 235;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else if (frame < 1875) {
    // Walks right up to the looming wall (x = 505)
    heroX = interpolate(frame, [1775, 1870], [235, 505], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 1775, 1788, 1856, 1870);
  } else if (frame < 2630) {
    // Stuck nose-to-wall at x = 505 -> Observer Self steps out -> Camera zooms out revealing simple exit!
    heroX = 505;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else if (frame < 2820) {
    // Walks calmly right past the open corner of the maze to freedom (x = 835)
    heroX = interpolate(frame, [2630, 2815], [505, 835], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 2630, 2645, 2800, 2815);
  } else {
    // Walks lightly and freely off stage to the right
    heroX = interpolate(frame, [2835, 2975], [835, 1240], {
      ...clamp,
      easing: Easing.in(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 2835, 2850, 2970, 2980);
  }

  // Expressive posture
  const hunchTrap1 = smoothInOut(frame, 445, 500, 700, 750) * 0.65;
  const hunchWall = smoothInOut(frame, 1890, 1970, 2500, 2600) * 0.72;
  const heroHunch = Math.max(hunchTrap1, hunchWall);

  let heroArmPose: SilhouetteArmPose = "relaxed";
  if (frame >= 445 && frame < 710) {
    heroArmPose = "awkward_neck";
  } else if (frame >= 1895 && frame < 2495) {
    heroArmPose = "awkward_neck";
  } else if (frame >= 2495 && frame < 2630) {
    heroArmPose = "look_up";
  }

  // =========================================================================
  // 3. BEAT 1: FRIEND IN MAZE BOX & CLEAR AMBER ADVICE ARC (35 - 345)
  // =========================================================================

  const beat1Opacity = smoothInOut(frame, 35, 75, 310, 345);
  const adviceArcProgress = interpolate(frame, [145, 230], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  // =========================================================================
  // 4. BEAT 2: CLAUSTROPHOBIC CORRIDOR WALLS & STUCK LOOP (415 - 735)
  // =========================================================================

  const trapWallsOpacity = smoothInOut(frame, 415, 455, 695, 735);
  const trapWallHeight = interpolate(frame, [415, 495], [0, 440], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const stuckLoopAngle = (frame - 480) * 2.2;

  // =========================================================================
  // 5. BEAT 3: SOLOMON'S PARADOX CROWN & CONTRAST (745 - 1135)
  // =========================================================================

  const solomonOpacity = smoothInOut(frame, 745, 790, 1085, 1135);
  const pebbleOpacity = smoothInOut(frame, 975, 1015, 1090, 1135);

  // =========================================================================
  // 6. BEAT 4 & 5: DISTANCE RULER & FULL MAP FROM OUTSIDE (1250 - 1785)
  // =========================================================================

  const rulerOpacity = smoothInOut(frame, 1255, 1300, 1410, 1455);
  const mapBeatOpacity = smoothInOut(frame, 1410, 1465, 1740, 1785);
  const mapPathProgress = interpolate(frame, [1525, 1650], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  // =========================================================================
  // 7. BEAT 6 & 7: NOSE-TO-WALL + EMOTION HAZE -> BIG ZOOM-OUT REVEAL!
  // (Frames 1835 - 2875)
  // =========================================================================

  const mainMazeOpacity = smoothInOut(frame, 1835, 1895, 2795, 2865);
  const mainMazeHeightScale =
    frame < 1925
      ? interpolate(frame, [1835, 1925], [0, 1], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })
      : frame < 2775
        ? 1
        : interpolate(frame, [2775, 2865], [1, 0], {
            ...clamp,
            easing: Easing.in(Easing.cubic),
          });

  // Emotion haze circles blocking vision right between hero (505) and looming wall (575)
  const emotionHazeOpacity = smoothInOut(frame, 1955, 2025, 2320, 2410);

  // Observer Self steps smoothly OUT to the left during the Best-Friend perspective trick!
  const observerOpacity = smoothInOut(frame, 2300, 2360, 2610, 2675);
  const observerX = interpolate(frame, [2305, 2465], [505, 115], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });

  // Glowing exit route revealed clearly around the wall once zoomed out!
  const revealExitProgress = interpolate(frame, [2425, 2545], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const revealExitOpacity = smoothInOut(frame, 2415, 2460, 2780, 2835);

  // =========================================================================
  // 8. OUTRO LOCKUP (2930 - 3110) — OFFICIAL ΛOERVERSE VECTOR
  // =========================================================================

  const lockupProgress = interpolate(frame, [2930, 3045], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const lockupOpacity = interpolate(frame, [2930, 2970], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const lockupScale = interpolate(frame, [2930, 3020], [0.96, 1.0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  // =========================================================================
  // 9. ACTIVE SUBTITLE CUE
  // =========================================================================

  const activeCue = SUBTITLE_CUES.find(
    (c) => frame >= c.start && frame <= c.end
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
    <AbsoluteFill>
      {/* Signature AOERVERSE V2.0 Dusty Powder-Blue + Muted Slate-Blue Canvas */}
      <SurrealBlueCanvas frame={frame} nightAmount={nightAmount} stageY={stageY} />

      {/* ================================================================= */}
      {/* SINGLE CONTINUOUS 2D VECTOR STAGE (1080 x 1920)                   */}
      {/* ================================================================= */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Minimalist Title & Crown Marker: SOLOMON'S PARADOX (745 - 1135) */}
        {solomonOpacity > 0.01 && (
          <g opacity={solomonOpacity}>
            {/* Clean minimalist geometric 3-point crown outline */}
            <g transform="translate(540, 292)">
              <path
                d="M -28 14 L -34 -12 L -12 2 L 0 -18 L 12 2 L 34 -12 L 28 14 Z"
                fill="none"
                stroke={SURREAL_PALETTE.amber}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <circle cx={0} cy={-24} r={3} fill={SURREAL_PALETTE.ivory} />
            </g>
            <text
              x={540}
              y={350}
              textAnchor="middle"
              fill={SURREAL_PALETTE.charcoal}
              fontFamily={SURREAL_FONTS.sans}
              fontSize={16}
              fontWeight={800}
              letterSpacing={6}
              opacity={0.85}
            >
              SOLOMON&apos;S PARADOX
            </text>
            <line
              x1={460}
              y1={370}
              x2={620}
              y2={370}
              stroke={SURREAL_PALETTE.amber}
              strokeWidth={1.8}
              opacity={0.9}
            />
          </g>
        )}

        {/* UNIFIED 2D CAMERA GROUP */}
        <g
          transform={`translate(540, ${stageY}) scale(${cameraScale}) translate(-540, ${-stageY})`}
        >
          {/* Thin Horizontal Horizon / Stage Ground Line */}
          <line
            x1={540 - stageHalfWidth}
            y1={stageY}
            x2={540 + stageHalfWidth}
            y2={stageY}
            stroke={SURREAL_PALETTE.ivory}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={stageLineOpacity}
          />

          {/* Subtle spatial tick marks below stage line */}
          {Array.from({ length: 21 }, (_, idx) => {
            const tickX = (idx - 10) * 82 + 540;
            const visible =
              Math.abs(tickX - 540) < stageHalfWidth - 15 && stageLineOpacity > 0.2;
            if (!visible) return null;
            return (
              <circle
                key={idx}
                cx={tickX}
                cy={stageY + 13}
                r={1.3}
                fill={SURREAL_PALETTE.ivory}
                opacity={stageLineOpacity * 0.4}
              />
            );
          })}

          {/* ============================================================= */}
          {/* BEAT 1: FRIEND INSIDE SMALL MAZE + CLEAR AMBER ADVICE PATH    */}
          {/* ============================================================= */}
          {beat1Opacity > 0.01 && (
            <g opacity={beat1Opacity}>
              {/* Minimalist square maze frame around friend */}
              <path
                d={`M 595 ${stageY} L 595 ${stageY - 240} L 835 ${stageY - 240} L 835 ${stageY - 105}`}
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.72}
              />
              {/* Inner baffle wall */}
              <line
                x1={660}
                y1={stageY - 240}
                x2={660}
                y2={stageY - 125}
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth={2}
                opacity={0.5}
              />
              {/* Friend silhouette inside maze */}
              <HumanSilhouette
                x={715}
                y={stageY}
                scale={0.94}
                facing={-1}
                opacity={0.68}
                color={SURREAL_PALETTE.charcoalSoft}
                hunch={interpolate(adviceArcProgress, [0, 1], [0.6, 0.05], clamp)}
                armPose={adviceArcProgress > 0.7 ? "relaxed" : "awkward_neck"}
                idlePhase={frame * 0.05}
              />

              {/* Clear Terracotta-Amber dotted advice arc from hero straight to open exit */}
              {adviceArcProgress > 0.02 && (
                <g opacity={adviceArcProgress}>
                  <path
                    d={`M 295 ${stageY - 148} Q 540 ${stageY - 345} 878 ${stageY - 52}`}
                    fill="none"
                    stroke={SURREAL_PALETTE.amber}
                    strokeWidth={2.6}
                    strokeDasharray="6 8"
                    strokeLinecap="round"
                  />
                  {/* Glowing open exit beacon */}
                  <circle
                    cx={882}
                    cy={stageY - 48}
                    r={12}
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={0.3}
                  />
                  <circle cx={882} cy={stageY - 48} r={5.5} fill={SURREAL_PALETTE.amber} />
                </g>
              )}
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 2: CLAUSTROPHOBIC CORRIDOR WALLS & STUCK LOOP            */}
          {/* ============================================================= */}
          {trapWallsOpacity > 0.01 && (
            <g opacity={trapWallsOpacity}>
              {/* Left & Right towering walls closing hero in */}
              <rect
                x={392}
                y={stageY - trapWallHeight}
                width={18}
                height={trapWallHeight}
                fill={SURREAL_PALETTE.charcoal}
                opacity={0.82}
              />
              <rect
                x={670}
                y={stageY - trapWallHeight}
                width={18}
                height={trapWallHeight}
                fill={SURREAL_PALETTE.charcoal}
                opacity={0.82}
              />
              {/* Subtle vertical wall sheen lines */}
              <line
                x1={410}
                y1={stageY - trapWallHeight}
                x2={410}
                y2={stageY}
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.2}
                opacity={0.35}
              />
              <line
                x1={670}
                y1={stageY - trapWallHeight}
                x2={670}
                y2={stageY}
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.2}
                opacity={0.35}
              />

              {/* Circular stuck/looping arrows above hero */}
              <g
                transform={`translate(${heroX}, ${stageY - 225}) rotate(${stuckLoopAngle})`}
                opacity={smoothInOut(frame, 495, 530, 680, 715)}
              >
                <path
                  d="M 22 -6 A 23 23 0 1 1 10 -20"
                  fill="none"
                  stroke={SURREAL_PALETTE.amber}
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
                <polyline
                  points="4,-24 12,-20 8,-12"
                  fill="none"
                  stroke={SURREAL_PALETTE.amber}
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 3: SOLOMON CONTRAST (OUTWARD BEAM VS TINY PEBBLE)        */}
          {/* ============================================================= */}
          {solomonOpacity > 0.01 && (
            <g opacity={solomonOpacity}>
              {/* Clean outward golden insight ray pointing far right */}
              <line
                x1={568}
                y1={stageY - 148}
                x2={875}
                y2={stageY - 225}
                stroke={SURREAL_PALETTE.amber}
                strokeWidth={2}
                strokeDasharray="6 8"
                strokeLinecap="round"
                opacity={0.75}
              />
              <circle cx={882} cy={stageY - 227} r={6} fill={SURREAL_PALETTE.amberBright} />

              {/* Tiny amber stumbling block right at Solomon's own feet */}
              {pebbleOpacity > 0.01 && (
                <g opacity={pebbleOpacity}>
                  <polygon
                    points={`575,${stageY} 588,${stageY - 16} 602,${stageY}`}
                    fill={SURREAL_PALETTE.amber}
                  />
                </g>
              )}
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 4: DISTANCE RULER ("JARAK PANDANG")                      */}
          {/* ============================================================= */}
          {rulerOpacity > 0.01 && (
            <g opacity={rulerOpacity}>
              <line
                x1={235}
                y1={stageY - 245}
                x2={785}
                y2={stageY - 245}
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.6}
                strokeDasharray="5 7"
                opacity={0.78}
              />
              <line x1={235} y1={stageY - 258} x2={235} y2={stageY - 232} stroke={SURREAL_PALETTE.ivory} strokeWidth={1.8} />
              <line x1={785} y1={stageY - 258} x2={785} y2={stageY - 232} stroke={SURREAL_PALETTE.ivory} strokeWidth={1.8} />
              <text
                x={510}
                y={stageY - 266}
                textAnchor="middle"
                fill={SURREAL_PALETTE.charcoal}
                fontFamily={SURREAL_FONTS.sans}
                fontSize={13}
                fontWeight={800}
                letterSpacing={4.5}
              >
                JARAK PANDANG
              </text>
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 5: SEEING FRIEND'S FULL MAP FROM OUTSIDE                 */}
          {/* ============================================================= */}
          {mapBeatOpacity > 0.01 && (
            <g opacity={mapBeatOpacity}>
              {/* Architectural minimalist 2D map frame */}
              <rect
                x={535}
                y={stageY - 310}
                width={340}
                height={310}
                fill="rgba(247, 242, 232, 0.1)"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth={2}
                opacity={0.75}
              />
              {/* Simple interior maze partitions */}
              <line x1={625} y1={stageY - 310} x2={625} y2={stageY - 120} stroke={SURREAL_PALETTE.charcoal} strokeWidth={2} opacity={0.55} />
              <line x1={720} y1={stageY - 200} x2={720} y2={stageY} stroke={SURREAL_PALETTE.charcoal} strokeWidth={2} opacity={0.55} />
              <line x1={795} y1={stageY - 310} x2={795} y2={stageY - 110} stroke={SURREAL_PALETTE.charcoal} strokeWidth={2} opacity={0.55} />

              {/* Friend standing small inside the map */}
              <HumanSilhouette
                x={582}
                y={stageY}
                scale={0.82}
                facing={1}
                opacity={0.62}
                color={SURREAL_PALETTE.charcoalSoft}
                armPose="hands_pocket"
                idlePhase={frame * 0.05}
              />

              {/* Clear glowing amber solution path weaving through the open gaps */}
              {mapPathProgress > 0.02 && (
                <g opacity={mapPathProgress}>
                  <path
                    d={`M 596 ${stageY - 62} L 672 ${stageY - 62} L 672 ${stageY - 235} L 758 ${stageY - 235} L 758 ${stageY - 58} L 910 ${stageY - 58}`}
                    fill="none"
                    stroke={SURREAL_PALETTE.amber}
                    strokeWidth={3.2}
                    strokeDasharray="7 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx={914} cy={stageY - 58} r={7} fill={SURREAL_PALETTE.amber} />
                </g>
              )}

              {/* Dotted sightline from hero outside straight to the full map */}
              <line
                x1={258}
                y1={stageY - 148}
                x2={530}
                y2={stageY - 210}
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.5}
                strokeDasharray="4 7"
                opacity={0.65}
              />
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 6, 7 & 8: LOOMING WALL -> BIG ZOOM-OUT MAZE EXIT REVEAL! */}
          {/* ============================================================= */}
          {mainMazeOpacity > 0.01 && (
            <g opacity={mainMazeOpacity}>
              {/* The Looming Wall right in front of Hero (x = 576) — looks HUGE at 1.36x, tiny & simple at 0.58x! */}
              <rect
                x={576}
                y={stageY - 360 * mainMazeHeightScale}
                width={20}
                height={360 * mainMazeHeightScale}
                fill={SURREAL_PALETTE.charcoal}
                opacity={0.88}
              />
              {/* Back wall & outer maze geometry (only visible once camera zooms out!) */}
              <path
                d={`M 380 ${stageY} L 380 ${stageY - 360 * mainMazeHeightScale} L 790 ${stageY - 360 * mainMazeHeightScale} L 790 ${stageY - 190 * mainMazeHeightScale}`}
                fill="none"
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth={4.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.78}
              />
              {/* Clear open doorway gap on the right (y = stageY - 190 to stageY)! */}
              <line
                x1={576}
                y1={stageY - 360 * mainMazeHeightScale}
                x2={576}
                y2={stageY - 180 * mainMazeHeightScale}
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.5}
                opacity={0.4}
              />

              {/* Emotion Haze Circles right in front of hero's face when zoomed in tight */}
              {emotionHazeOpacity > 0.01 && (
                <g opacity={emotionHazeOpacity}>
                  {[
                    { cx: 548, cy: stageY - 165, r: 36, label: "CEMAS" },
                    { cx: 525, cy: stageY - 225, r: 28, label: "TAKUT" },
                    { cx: 562, cy: stageY - 105, r: 25, label: "GENGSI" },
                  ].map((h, i) => {
                    const pulse = 1 + 0.06 * Math.sin(frame * 0.09 + i * 1.4);
                    return (
                      <g key={i}>
                        <circle
                          cx={h.cx}
                          cy={h.cy}
                          r={h.r * pulse}
                          fill={SURREAL_PALETTE.amber}
                          opacity={0.28}
                        />
                        <circle
                          cx={h.cx}
                          cy={h.cy}
                          r={h.r * pulse}
                          fill="none"
                          stroke={SURREAL_PALETTE.amberBright}
                          strokeWidth={1.2}
                          opacity={0.55}
                        />
                      </g>
                    );
                  })}
                </g>
              )}

              {/* THE BIG ZOOM-OUT PAYOFF: Glowing Amber Exit Route right around the wall! */}
              {revealExitOpacity > 0.01 && revealExitProgress > 0.02 && (
                <g opacity={revealExitOpacity * revealExitProgress}>
                  {/* Wide glowing path arcing gracefully over/around the wall straight out the open right doorway */}
                  <path
                    d={`M 520 ${stageY - 72} Q 625 ${stageY - 465} 835 ${stageY - 78} L 1060 ${stageY - 78}`}
                    fill="none"
                    stroke={SURREAL_PALETTE.amberBright}
                    strokeWidth={4.2}
                    strokeDasharray="10 10"
                    strokeLinecap="round"
                  />
                  {/* Open Exit Glow Beacon on the right */}
                  <circle
                    cx={1068}
                    cy={stageY - 78}
                    r={28}
                    fill={SURREAL_PALETTE.amberBright}
                    opacity={0.28}
                  />
                  <circle cx={1068} cy={stageY - 78} r={11} fill={SURREAL_PALETTE.amber} />
                  <text
                    x={950}
                    y={stageY - 132}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.charcoal}
                    fontFamily={SURREAL_FONTS.sans}
                    fontSize={19}
                    fontWeight={800}
                    letterSpacing={5}
                  >
                    JALAN KELUAR
                  </text>
                </g>
              )}
            </g>
          )}

          {/* BEAT 7: "OBSERVER SELF" STEPPING OUT TO THE LEFT (BEST-FRIEND PERSPECTIVE) */}
          {observerOpacity > 0.01 && (
            <g opacity={observerOpacity}>
              {/* Perspective halo ring around Observer Self */}
              <circle
                cx={observerX}
                cy={stageY - 98}
                r={112}
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={2}
                strokeDasharray="8 10"
                opacity={0.62}
              />
              <HumanSilhouette
                x={observerX}
                y={stageY}
                scale={1.0}
                facing={1}
                opacity={0.78}
                color={SURREAL_PALETTE.ivory}
                armPose="relaxed"
                idlePhase={frame * 0.05}
              />
              {/* Sightline from Observer Self looking calmly at the whole maze */}
              <line
                x1={observerX + 32}
                y1={stageY - 150}
                x2={560}
                y2={stageY - 260}
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth={2.4}
                strokeDasharray="8 10"
                opacity={0.72}
              />
            </g>
          )}

          {/* ============================================================= */}
          {/* HERO SILHOUETTE (THE CONTINUOUS PROTAGONIST)                  */}
          {/* ============================================================= */}
          <HumanSilhouette
            x={heroX}
            y={stageY}
            scale={1.0}
            facing={heroFacing}
            opacity={interpolate(frame, [0, 15], [0, 1], clamp)}
            color={SURREAL_PALETTE.charcoal}
            walkPhase={frame * 0.24}
            walkAmount={heroWalkAmount}
            hunch={heroHunch}
            armPose={heroArmPose}
            idlePhase={frame * 0.05}
          />
        </g>
      </svg>

      {/* ================================================================= */}
      {/* MINIMALIST EDITORIAL SUBTITLES (Universal Safe Zone)              */}
      {/* ================================================================= */}
      {showSubtitles && activeCue && (
        <MinimalSubtitle
          parts={activeCue.parts}
          opacity={subtitleOpacity}
          translateY={subtitleTranslateY}
        />
      )}

      {/* ================================================================= */}
      {/* OFFICIAL AOERVERSE V2.0 TRANSPARENT VECTOR OUTRO LOCKUP           */}
      {/* ================================================================= */}
      <AOERVERSEMinimalLockup
        opacity={lockupOpacity}
        scale={lockupScale}
        progress={lockupProgress}
        frame={frame}
      />

      {/* ================================================================= */}
      {/* AUDIO ARCHITECTURE: SANITIZED VO + SOFT PIANO + CLEAN MUSICAL SFX */}
      {/* ================================================================= */}

      {/* Track 1: 8 Sanitized Indonesian Voice-Over Clips (Charon, 24 kHz, 0% kresek) */}
      <Sequence
        from={AOERVERSE_012_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_012_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse012/audio/vo-01-friend.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_012_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_012_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse012/audio/vo-02-stuck.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_012_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_012_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse012/audio/vo-03-solomon.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_012_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_012_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse012/audio/vo-04-distance.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_012_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_012_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse012/audio/vo-05-outside.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_012_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_012_CONFIG.audio.vo06.duration}
      >
        <Audio src={staticFile("assets/aoerverse012/audio/vo-06-wall.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_012_CONFIG.audio.vo07.from}
        durationInFrames={AOERVERSE_012_CONFIG.audio.vo07.duration}
      >
        <Audio src={staticFile("assets/aoerverse012/audio/vo-07-trick.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_012_CONFIG.audio.vo08.from}
        durationInFrames={AOERVERSE_012_CONFIG.audio.vo08.duration}
      >
        <Audio src={staticFile("assets/aoerverse012/audio/vo-08-payoff.wav")} volume={1.0} />
      </Sequence>

      {/* Track 2: Soft Minimalist Piano BGM (ducked gently beneath VO) */}
      {enableMusic && (
        <Sequence durationInFrames={totalFrames}>
          <Audio
            src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
            loop
            volume={(f) =>
              interpolate(
                f,
                [0, 45, 2945, totalFrames],
                [0, 0.13, 0.15, 0],
                clamp
              )
            }
          />
        </Sequence>
      )}

      {/* Track 3: Pure-Harmonic Musical Transition "Bumbu" SFX (0% static/kresek!) */}
      {/* Gentle pluck when clear advice arc appears for friend */}
      <Sequence from={145} durationInFrames={15}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.25} />
      </Sequence>

      {/* Silky transition on pause before Trapped Walls beat */}
      <Sequence from={326} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Silky transition on pause before Solomon's Paradox crown beat */}
      <Sequence from={712} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Silky transition on pause before Jarak Pandang beat */}
      <Sequence from={1126} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Gentle pluck when Jarak Pandang ruler draws */}
      <Sequence from={1260} durationInFrames={15}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.22} />
      </Sequence>

      {/* Warm chime when full map solution illuminates from outside */}
      <Sequence from={1535} durationInFrames={32}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.24} />
      </Sequence>

      {/* Silky transition on pause before Nose-to-Wall beat */}
      <Sequence from={1770} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Silky transition on pause before Best-Friend Perspective Trick */}
      <Sequence from={2224} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Warm bell chime right at the iconic Zoom-Out Exit Reveal! */}
      <Sequence from={2465} durationInFrames={32}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      {/* Peaceful two-note musical resolve (G4 -> C5) as hero walks out free! */}
      <Sequence from={2760} durationInFrames={36}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.32} />
      </Sequence>

      {/* Optional Platform-Aware Safe Zone Overlay for QA */}
      {showSafeZoneGuide && <SafeZoneGuide platform="universal" />}
    </AbsoluteFill>
  );
};
