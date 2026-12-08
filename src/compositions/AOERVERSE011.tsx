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
 * AOERVERSE EP011 — KENAPA HAL YANG BELUM SELESAI TERUS MENGHANTUI? (THE ZEIGARNIK EFFECT)
 * Format: AOERVERSE V2.0 (Locked Standard) — Continuous 2D Motion Storytelling
 * Duration: 3390 frames (113.0 seconds @ 30 FPS) — Audio-First Synced to Sanitized Indonesian VO
 * Resolution: 1080 x 1920 (Vertical 9:16)
 * Audio: Sanitized Charon VO + Soft Piano BGM + Pure-Harmonic Musical Transition SFX (0% static/kresek)
 */
export const AOERVERSE_011_CONFIG = {
  id: "AOERVERSE-011",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3390,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 331 },   // 0:00.7 - 0:11.7
    vo02: { from: 380, duration: 276 },  // 0:12.7 - 0:21.9
    vo03: { from: 689, duration: 573 },  // 0:23.0 - 0:42.1
    vo04: { from: 1289, duration: 242 }, // 0:43.0 - 0:51.0
    vo05: { from: 1562, duration: 394 }, // 0:52.1 - 1:05.2
    vo06: { from: 1984, duration: 248 }, // 1:06.1 - 1:14.4
    vo07: { from: 2264, duration: 462 }, // 1:15.5 - 1:30.9
    vo08: { from: 2758, duration: 452 }, // 1:31.9 - 1:47.0
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: SubtitlePart[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Beat 1: vo-01-hook (20 - 351)
  {
    start: 20,
    end: 175,
    parts: [
      { text: "Pernah nggak, kamu lupa total sama sepuluh pekerjaan yang sudah " },
      { text: "beres kemarin", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 180,
    end: 351,
    parts: [
      { text: "tapi satu tugas kecil yang baru selesai " },
      { text: "delapan puluh persen", accent: true },
      { text: " malah terus terngiang sampai malam?" },
    ],
  },
  // Beat 2: vo-02-cliffhanger (380 - 656)
  {
    start: 380,
    end: 515,
    parts: [
      { text: "Atau perhatikan hal lain: kenapa serial yang episodenya berakhir " },
      { text: "menggantung", accent: true },
    ],
  },
  {
    start: 518,
    end: 656,
    parts: [
      { text: "jauh lebih bikin kepikiran daripada yang " },
      { text: "tamat dengan rapi", accent: true },
      { text: "?" },
    ],
  },
  // Beat 3: vo-03-vienna (689 - 1262)
  {
    start: 689,
    end: 830,
    parts: [
      { text: "Fenomena ini punya nama: " },
      { text: "Zeigarnik Effect", accent: true },
      { text: ". Ceritanya unik banget." },
    ],
  },
  {
    start: 835,
    end: 1035,
    parts: [
      { text: "Dulu, psikolog bernama Bluma Zeigarnik duduk di sebuah " },
      { text: "restoran di Wina", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1040,
    end: 1262,
    parts: [
      { text: "Ia heran melihat para pelayan bisa menghafal pesanan banyak meja sekaligus " },
      { text: "tanpa mencatat satu pun", accent: true },
      { text: "." },
    ],
  },
  // Beat 4: vo-04-waiter-forgets (1289 - 1531)
  {
    start: 1289,
    end: 1410,
    parts: [
      { text: "Tapi begitu makanannya selesai diantar dan " },
      { text: "tagihannya dibayar", accent: true },
      { text: "?" },
    ],
  },
  {
    start: 1414,
    end: 1531,
    parts: [
      { text: "Para pelayan itu langsung " },
      { text: "lupa total", accent: true },
      { text: " apa saja yang baru dipesan meja tadi." },
    ],
  },
  // Beat 5: vo-05-browser-tabs (1562 - 1956)
  {
    start: 1562,
    end: 1765,
    parts: [
      { text: "Ternyata, otak memperlakukan hal yang belum selesai seperti " },
      { text: "tab browser yang terus terbuka", accent: true },
      { text: " di latar belakang." },
    ],
  },
  {
    start: 1770,
    end: 1956,
    parts: [
      { text: "Ia sengaja menjaga sedikit " },
      { text: "ketegangan", accent: true },
      { text: " supaya kamu nggak lupa kembali dan menyelesaikannya." },
    ],
  },
  // Beat 6: vo-06-closed-loop (1984 - 2232)
  {
    start: 1984,
    end: 2105,
    parts: [
      { text: "Begitu urusannya tuntas, " },
      { text: "lingkaran itu tertutup", accent: true },
      { text: "—" },
    ],
  },
  {
    start: 2108,
    end: 2232,
    parts: [
      { text: "otak merasa aman, lalu langsung membuang bebannya supaya ruang kepalamu " },
      { text: "lega lagi", accent: true },
      { text: "." },
    ],
  },
  // Beat 7: vo-07-modern-loops (2264 - 2726)
  {
    start: 2264,
    end: 2435,
    parts: [
      { text: "Masalahnya, di hidup kita sekarang, terlalu banyak hal yang dibiarkan " },
      { text: "menggantung", accent: true },
      { text: ":" },
    ],
  },
  {
    start: 2440,
    end: 2600,
    parts: [
      { text: "kerjaan yang ditunda, " },
      { text: "pesan yang nggak dibalas", accent: true },
      { text: ", sampai percakapan tanpa penutup." },
    ],
  },
  {
    start: 2605,
    end: 2726,
    parts: [
      { text: "Semua " },
      { text: "lingkaran terbuka", accent: true },
      { text: " itu diam-diam ikut memenuhi kepala kita." },
    ],
  },
  // Beat 8: vo-08-payoff (2758 - 3210)
  {
    start: 2758,
    end: 2905,
    parts: [
      { text: "Padahal, sering kali otakmu nggak butuh semuanya " },
      { text: "beres detik ini juga", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2910,
    end: 3065,
    parts: [
      { text: "Cukup tuliskan " },
      { text: "langkah berikutnya", accent: true },
      { text: ", atau putuskan kapan kamu mau melanjutkannya." },
    ],
  },
  {
    start: 3070,
    end: 3210,
    parts: [
      { text: "Karena begitu otak melihat ada " },
      { text: "rencana yang jelas", accent: true },
      { text: ", ia akhirnya berani melepaskan ketegangannya." },
    ],
  },
];

export interface AOERVERSE011Props {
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

/**
 * Iconic Zeigarnik Loop Ring Primitive:
 * Smoothly animates between an open 80% amber loop (nagging gap)
 * and a closed 100% ivory circle (peaceful completion).
 */
const ZeigarnikLoop: React.FC<{
  x: number;
  y: number;
  r: number;
  fillRatio: number; // 0.80 = nagging open loop, 1.00 = closed complete loop
  rotation?: number;
  opacity?: number;
  strokeWidth?: number;
  color?: string;
  showGlow?: boolean;
  children?: React.ReactNode;
}> = ({
  x,
  y,
  r,
  fillRatio,
  rotation = 0,
  opacity = 1,
  strokeWidth = 4.2,
  color = SURREAL_PALETTE.amber,
  showGlow = false,
  children,
}) => {
  if (opacity <= 0.01) return null;
  const circumference = 2 * Math.PI * r;
  const clampedFill = Math.max(0.01, Math.min(1, fillRatio));
  const dashArray = `${circumference * clampedFill} ${circumference}`;

  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity}>
      {showGlow && (
        <circle
          cx={0}
          cy={0}
          r={r + 12}
          fill={SURREAL_PALETTE.amberBright}
          opacity={0.14}
        />
      )}
      {/* Subtle ghost track showing the missing 20% gap */}
      <circle
        cx={0}
        cy={0}
        r={r}
        fill="none"
        stroke={SURREAL_PALETTE.ivory}
        strokeWidth={1.2}
        strokeDasharray="3 6"
        opacity={clampedFill < 0.99 ? 0.35 : 0}
      />
      {/* Active Zeigarnik ring arc */}
      <circle
        cx={0}
        cy={0}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashArray}
        transform={`rotate(${rotation - 90})`}
      />
      {children}
    </g>
  );
};

export const AOERVERSE011: React.FC<AOERVERSE011Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const stageY = AOERVERSE_011_CONFIG.stageY;
  const totalFrames = AOERVERSE_011_CONFIG.durationInFrames;

  // =========================================================================
  // 1. CONTINUOUS ATMOSPHERE & 2D CAMERA SCALE
  // =========================================================================

  // Slight peaceful evening deepen during modern hanging loops (Beat 7), brightens on Plan Payoff!
  const nightAmount = smoothInOut(frame, 2280, 2410, 2860, 3020) * 0.48;

  const cameraScale =
    frame < 2260
      ? 1.0
      : frame < 2390
        ? interpolate(frame, [2260, 2390], [1.0, 0.9], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          })
        : frame < 2740
          ? 0.9
          : frame < 2850
            ? interpolate(frame, [2740, 2850], [0.9, 0.97], {
                ...clamp,
                easing: Easing.inOut(Easing.cubic),
              })
            : 0.97;

  const stageHalfWidth =
    frame < 40
      ? interpolate(frame, [0, 40], [0, 440], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })
      : frame < 3215
        ? 440
        : interpolate(frame, [3215, 3285], [440, 175], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          });

  const stageLineOpacity = interpolate(
    frame,
    [0, 18, 3350, 3390],
    [0, 0.85, 0.65, 0.35],
    clamp
  );

  // =========================================================================
  // 2. CONTINUOUS HERO KINEMATICS (ONE PROTAGONIST, NO HARD CUTS)
  // =========================================================================

  let heroX = 540;
  let heroFacing: 1 | -1 = 1;
  let heroWalkAmount = 0;

  if (frame < 125) {
    // Walks in casually from left to center
    heroX = interpolate(frame, [15, 125], [135, 540], {
      ...clamp,
      easing: Easing.out(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 15, 28, 110, 125);
  } else if (frame < 365) {
    // Shifts gently right and back while the 80% amber ring persistently follows him
    heroX =
      frame < 255
        ? interpolate(frame, [185, 255], [540, 620], {
            ...clamp,
            easing: Easing.inOut(Easing.quad),
          })
        : interpolate(frame, [265, 345], [620, 540], {
            ...clamp,
            easing: Easing.inOut(Easing.quad),
          });
    heroFacing = frame < 260 ? 1 : -1;
    heroWalkAmount =
      frame < 260
        ? smoothInOut(frame, 185, 198, 242, 255)
        : smoothInOut(frame, 265, 278, 332, 345);
  } else if (frame < 685) {
    // Stands centered watching cliffhanger vs clean ending comparison
    heroX = 540;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else if (frame < 785) {
    // Walks left to x = 235 to become the Vienna waiter observing 3 café tables
    heroX = interpolate(frame, [685, 775], [540, 235], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
    heroFacing = frame < 777 ? -1 : 1;
    heroWalkAmount = smoothInOut(frame, 685, 698, 762, 775);
  } else if (frame < 1295) {
    // Holds at x = 235 memorizing all 3 open restaurant orders
    heroX = 235;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else if (frame < 1455) {
    // Delivers orders smoothly past Table 1 (460), Table 2 (650), Table 3 (840)!
    heroX = interpolate(frame, [1295, 1445], [235, 840], {
      ...clamp,
      easing: Easing.inOut(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 1295, 1308, 1430, 1445);
  } else if (frame < 1565) {
    // Walks back cleanly from x = 840 to center x = 540
    heroX = interpolate(frame, [1490, 1560], [840, 540], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
    heroFacing = frame < 1558 ? -1 : 1;
    heroWalkAmount = smoothInOut(frame, 1490, 1502, 1548, 1560);
  } else if (frame < 2760) {
    // Centered through Browser Tabs, Closed Loop Relief, and Modern Hanging Loops
    heroX = 540;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else if (frame < 2845) {
    // Steps gently left to x = 385 to make space for the Plan Card on the right
    heroX = interpolate(frame, [2760, 2835], [540, 385], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
    heroFacing = frame < 2837 ? -1 : 1;
    heroWalkAmount = smoothInOut(frame, 2760, 2772, 2822, 2835);
  } else if (frame < 3145) {
    // Standing calmly at x = 385 watching loops anchor into plan & dissolve
    heroX = 385;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else {
    // Walks lightly and freely off stage to the right
    heroX = interpolate(frame, [3145, 3285], [385, 1230], {
      ...clamp,
      easing: Easing.in(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 3145, 3162, 3280, 3290);
  }

  // Expressive posture & hunch synced to mental tension vs relief
  const tensionHunch1 = smoothInOut(frame, 1600, 1660, 2030, 2090) * 0.45;
  const tensionHunch2 = smoothInOut(frame, 2380, 2480, 3000, 3085) * 0.62;
  const heroHunch = Math.max(tensionHunch1, tensionHunch2);

  let heroArmPose: SilhouetteArmPose = "relaxed";
  if (frame >= 200 && frame < 365) {
    heroArmPose = "look_up";
  } else if (frame >= 1610 && frame < 2040) {
    heroArmPose = "awkward_neck";
  } else if (frame >= 2380 && frame < 3020) {
    heroArmPose = "awkward_neck";
  } else if (frame >= 3020 && frame < 3145) {
    heroArmPose = "look_up";
  }

  // =========================================================================
  // 3. BEAT 1: 5 COMPLETED RINGS FADING VS 1 NAGGING 80% AMBER RING
  // =========================================================================

  const completedCircles = [
    { x: 245, y: stageY - 380, start: 35 },
    { x: 385, y: stageY - 455, start: 55 },
    { x: 540, y: stageY - 485, start: 75 },
    { x: 695, y: stageY - 455, start: 95 },
    { x: 835, y: stageY - 380, start: 115 },
  ];

  const nagging80Opacity = smoothInOut(frame, 180, 212, 355, 385);
  const naggingPulse = 1 + 0.045 * Math.sin(frame * 0.14);

  // =========================================================================
  // 4. BEAT 2: CLIFFHANGER VS CLEAN ENDING COMPARISON (380 - 685)
  // =========================================================================

  const cliffOpacity = smoothInOut(frame, 385, 425, 650, 685);
  const cleanEndingDim = interpolate(frame, [535, 625], [1, 0.25], clamp);

  // =========================================================================
  // 5. BEAT 3 & 4: VIENNA RESTAURANT — 3 TABLES & WAITER MEMORY (695 - 1545)
  // =========================================================================

  const titleLabelOpacity = smoothInOut(frame, 695, 735, 830, 870);
  const cafeOpacity = smoothInOut(frame, 835, 895, 1485, 1535);
  const tables = [
    { id: 0, x: 465, orderFrame: 1035, serveFrame: 1338 },
    { id: 1, x: 655, orderFrame: 1090, serveFrame: 1388 },
    { id: 2, x: 845, orderFrame: 1145, serveFrame: 1435 },
  ];

  // =========================================================================
  // 6. BEAT 5 & 6: OPEN BROWSER TABS -> SINGLE CLOSED LOOP RELIEF (1565 - 2255)
  // =========================================================================

  const tabsOpacity = smoothInOut(frame, 1580, 1630, 1955, 1995);
  const singleLoopOpacity = smoothInOut(frame, 1985, 2020, 2175, 2235);
  const singleLoopFill = interpolate(frame, [2025, 2090], [0.8, 1.0], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const singleLoopExpand =
    frame > 2110
      ? interpolate(frame, [2110, 2235], [1, 1.42], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })
      : 1;

  // =========================================================================
  // 7. BEAT 7 & 8: MODERN HANGING LOOPS -> PLAN CARD CLOSES THEM (2270 - 3150)
  // =========================================================================

  const modernLoops = [
    { id: "task", enter: 2335, anchorFrame: 2910, orbitR: 158, speed: 0.022, offset: 2.35, r: 44, kind: "task" as const },
    { id: "chat", enter: 2450, anchorFrame: 2965, orbitR: 175, speed: -0.019, offset: 4.5, r: 46, kind: "chat" as const },
    { id: "talk", enter: 2540, anchorFrame: 3020, orbitR: 152, speed: 0.024, offset: 0.55, r: 42, kind: "talk" as const },
    { id: "mini1", enter: 2610, anchorFrame: 2980, orbitR: 210, speed: 0.016, offset: 3.4, r: 24, kind: "mini" as const },
    { id: "mini2", enter: 2645, anchorFrame: 3035, orbitR: 198, speed: -0.017, offset: 1.4, r: 20, kind: "mini" as const },
  ];

  const planCardOpacity = smoothInOut(frame, 2815, 2870, 3115, 3165);

  // =========================================================================
  // 8. OUTRO LOCKUP (3220 - 3390) — OFFICIAL ΛOERVERSE TRANSPARENT VECTOR
  // =========================================================================

  const lockupProgress = interpolate(frame, [3220, 3330], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const lockupOpacity = interpolate(frame, [3220, 3260], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const lockupScale = interpolate(frame, [3220, 3305], [0.96, 1.0], {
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
        {/* Minimalist Title Marker: THE ZEIGARNIK EFFECT */}
        {titleLabelOpacity > 0.01 && (
          <g opacity={titleLabelOpacity}>
            <text
              x={540}
              y={340}
              textAnchor="middle"
              fill={SURREAL_PALETTE.charcoal}
              fontFamily={SURREAL_FONTS.sans}
              fontSize={16}
              fontWeight={800}
              letterSpacing={6}
              opacity={0.85}
            >
              THE ZEIGARNIK EFFECT
            </text>
            <line
              x1={465}
              y1={360}
              x2={615}
              y2={360}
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
          {Array.from({ length: 13 }, (_, idx) => {
            const tickX = (idx - 6) * 72 + 540;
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
          {/* BEAT 1: 5 COMPLETED IVORY RINGS FADING OUT PEACEFULLY         */}
          {/* ============================================================= */}
          {completedCircles.map((c, idx) => {
            const cOp = smoothInOut(frame, c.start, c.start + 22, c.start + 62, c.start + 102);
            if (cOp <= 0.01) return null;
            const driftUp = interpolate(frame, [c.start + 55, c.start + 105], [0, -34], clamp);
            return (
              <ZeigarnikLoop
                key={idx}
                x={c.x}
                y={c.y + driftUp}
                r={26}
                fillRatio={1}
                opacity={cOp * 0.78}
                strokeWidth={2.2}
                color={SURREAL_PALETTE.ivory}
              >
                {/* Clean tiny checkmark inside completed circle */}
                <polyline
                  points="-8,1 -2,7 9,-6"
                  fill="none"
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </ZeigarnikLoop>
            );
          })}

          {/* BEAT 1: THE ONE NAGGING 80% OPEN AMBER LOOP FOLLOWING HERO */}
          {nagging80Opacity > 0.01 && (
            <g transform={`translate(${heroX}, ${stageY - 315}) scale(${naggingPulse}) translate(${-heroX}, ${-(stageY - 315)})`}>
              <ZeigarnikLoop
                x={heroX}
                y={stageY - 315}
                r={54}
                fillRatio={0.8}
                rotation={frame * 1.1}
                opacity={nagging80Opacity}
                strokeWidth={5.5}
                color={SURREAL_PALETTE.amber}
                showGlow
              >
                <text
                  x={0}
                  y={7}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.charcoal}
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize={22}
                  fontWeight={800}
                >
                  80%
                </text>
              </ZeigarnikLoop>
              {/* Subtle vertical tension tether linking open loop to hero's head */}
              <line
                x1={heroX}
                y1={stageY - 252}
                x2={heroX}
                y2={stageY - 178}
                stroke={SURREAL_PALETTE.amber}
                strokeWidth={1.6}
                strokeDasharray="4 6"
                opacity={nagging80Opacity * 0.65}
              />
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 2: CLIFFHANGER (LEFT) VS CLEAN ENDING (RIGHT)            */}
          {/* ============================================================= */}
          {cliffOpacity > 0.01 && (
            <g opacity={cliffOpacity}>
              {/* Left Card: Cliffhanger (unfinished open arc + amber ?) */}
              <g transform={`translate(320, ${stageY - 375})`}>
                <rect
                  x={-115}
                  y={-72}
                  width={230}
                  height={144}
                  rx={14}
                  fill="rgba(247, 242, 232, 0.14)"
                  stroke={SURREAL_PALETTE.amber}
                  strokeWidth={2}
                />
                <path
                  d="M -78 24 Q -24 -26, 26 -6"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth={2.8}
                  strokeLinecap="round"
                />
                <path
                  d="M 36 -2 Q 62 6, 76 -16"
                  fill="none"
                  stroke={SURREAL_PALETTE.amber}
                  strokeWidth={2.4}
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                />
                <circle
                  cx={80}
                  cy={-20}
                  r={7 + Math.sin(frame * 0.15) * 1.5}
                  fill={SURREAL_PALETTE.amber}
                />
                <text
                  x={0}
                  y={52}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.charcoal}
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize={12}
                  fontWeight={800}
                  letterSpacing={3}
                >
                  BERSAMBUNG...
                </text>
              </g>

              {/* Right Card: Clean Ending (closed complete line, fades calmly) */}
              <g transform={`translate(760, ${stageY - 375})`} opacity={cleanEndingDim}>
                <rect
                  x={-115}
                  y={-72}
                  width={230}
                  height={144}
                  rx={14}
                  fill="rgba(247, 242, 232, 0.08)"
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth={1.6}
                  opacity={0.75}
                />
                <path
                  d="M -78 24 Q 0 -30, 74 0"
                  fill="none"
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
                <circle cx={78} cy={0} r={6} fill={SURREAL_PALETTE.ivory} />
                <text
                  x={0}
                  y={52}
                  textAnchor="middle"
                  fill={SURREAL_PALETTE.ivory}
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize={12}
                  fontWeight={700}
                  letterSpacing={3}
                >
                  TAMAT
                </text>
              </g>
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 3 & 4: VIENNA CAFÉ — 3 TABLES & WAITER MEMORY THREADS    */}
          {/* ============================================================= */}
          {cafeOpacity > 0.01 && (
            <g opacity={cafeOpacity}>
              {tables.map((t) => {
                const orderIn = interpolate(frame, [t.orderFrame, t.orderFrame + 28], [0, 1], clamp);
                const servedProgress = interpolate(frame, [t.serveFrame, t.serveFrame + 26], [0, 1], {
                  ...clamp,
                  easing: Easing.inOut(Easing.cubic),
                });
                const loopFill = interpolate(servedProgress, [0, 1], [0.8, 1.0], clamp);
                const loopFadeOut = interpolate(frame, [t.serveFrame + 32, t.serveFrame + 72], [1, 0], clamp);
                const loopLift = interpolate(frame, [t.serveFrame + 24, t.serveFrame + 72], [0, -45], clamp);
                const memoryThreadOpacity = orderIn * (1 - servedProgress) * 0.6;

                return (
                  <g key={t.id}>
                    {/* Minimalist Café Table Geometry */}
                    <line
                      x1={t.x - 42}
                      y1={stageY - 76}
                      x2={t.x + 42}
                      y2={stageY - 76}
                      stroke={SURREAL_PALETTE.charcoal}
                      strokeWidth={3.5}
                      strokeLinecap="round"
                    />
                    <line
                      x1={t.x}
                      y1={stageY - 76}
                      x2={t.x}
                      y2={stageY}
                      stroke={SURREAL_PALETTE.charcoal}
                      strokeWidth={2.8}
                    />
                    <line
                      x1={t.x - 22}
                      y1={stageY - 1}
                      x2={t.x + 22}
                      y2={stageY - 1}
                      stroke={SURREAL_PALETTE.charcoal}
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                    {/* Tiny flat cup/plate sitting on table once served */}
                    {servedProgress > 0.2 && (
                      <g opacity={servedProgress}>
                        <path
                          d={`M ${t.x - 14} ${stageY - 82} Q ${t.x} ${stageY - 96} ${t.x + 14} ${stageY - 82} Z`}
                          fill={SURREAL_PALETTE.ivory}
                        />
                        <line
                          x1={t.x - 18}
                          y1={stageY - 81}
                          x2={t.x + 18}
                          y2={stageY - 81}
                          stroke={SURREAL_PALETTE.ivory}
                          strokeWidth={2}
                          strokeLinecap="round"
                        />
                      </g>
                    )}

                    {/* Dashed Memory Thread connecting active unpaid order straight to waiter's head */}
                    {memoryThreadOpacity > 0.01 && (
                      <path
                        d={`M ${heroX + 16} ${stageY - 150} Q ${(heroX + t.x) / 2} ${stageY - 310 - t.id * 22} ${t.x} ${stageY - 210}`}
                        fill="none"
                        stroke={SURREAL_PALETTE.amber}
                        strokeWidth={1.7}
                        strokeDasharray="5 7"
                        opacity={memoryThreadOpacity}
                      />
                    )}

                    {/* Order Loop Ring above table: 80% Amber (remembered) -> 100% Ivory & dissolves (forgotten!) */}
                    {orderIn > 0.01 && loopFadeOut > 0.01 && (
                      <ZeigarnikLoop
                        x={t.x}
                        y={stageY - 210 + loopLift}
                        r={30}
                        fillRatio={loopFill}
                        rotation={frame * (0.9 + t.id * 0.2)}
                        opacity={orderIn * loopFadeOut}
                        strokeWidth={3.8}
                        color={
                          servedProgress > 0.55
                            ? SURREAL_PALETTE.ivory
                            : SURREAL_PALETTE.amber
                        }
                        showGlow={servedProgress < 0.5}
                      >
                        {servedProgress > 0.65 && (
                          <polyline
                            points="-8,1 -2,7 9,-6"
                            fill="none"
                            stroke={SURREAL_PALETTE.ivory}
                            strokeWidth={2.2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}
                      </ZeigarnikLoop>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 5: OPEN BROWSER TABS FLOATING ABOVE HERO                 */}
          {/* ============================================================= */}
          {tabsOpacity > 0.01 && (
            <g opacity={tabsOpacity}>
              {[
                { dy: -395, dx: -26, w: 250, active: false },
                { dy: -352, dx: -10, w: 262, active: false },
                { dy: -309, dx: 8, w: 274, active: false },
                { dy: -266, dx: 22, w: 286, active: true },
              ].map((tab, idx) => {
                const floatY = Math.sin(frame * 0.055 + idx * 0.9) * 3.5;
                return (
                  <g
                    key={idx}
                    transform={`translate(${540 + tab.dx}, ${stageY + tab.dy + floatY})`}
                  >
                    <rect
                      x={-tab.w / 2}
                      y={-17}
                      width={tab.w}
                      height={34}
                      rx={9}
                      fill={
                        tab.active
                          ? "rgba(217, 127, 62, 0.24)"
                          : "rgba(247, 242, 232, 0.16)"
                      }
                      stroke={
                        tab.active
                          ? SURREAL_PALETTE.amber
                          : SURREAL_PALETTE.ivory
                      }
                      strokeWidth={tab.active ? 2.2 : 1.4}
                    />
                    <circle
                      cx={-tab.w / 2 + 20}
                      cy={0}
                      r={4.5}
                      fill={
                        tab.active
                          ? SURREAL_PALETTE.amber
                          : SURREAL_PALETTE.ivory
                      }
                      opacity={tab.active ? 0.95 : 0.65}
                    />
                    <line
                      x1={-tab.w / 2 + 38}
                      y1={0}
                      x2={tab.w / 2 - 48}
                      y2={0}
                      stroke={
                        tab.active
                          ? SURREAL_PALETTE.charcoal
                          : SURREAL_PALETTE.ivory
                      }
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      opacity={0.65}
                    />
                  </g>
                );
              })}

              {/* Subtle tension tether from open tabs to hero's head */}
              <line
                x1={540}
                y1={stageY - 242}
                x2={540}
                y2={stageY - 178}
                stroke={SURREAL_PALETTE.amber}
                strokeWidth={1.6}
                strokeDasharray="4 6"
                opacity={0.7}
              />
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 6: SINGLE BIG LOOP CLOSING 80% -> 100% & DISSOLVING      */}
          {/* ============================================================= */}
          {singleLoopOpacity > 0.01 && (
            <g
              transform={`translate(540, ${stageY - 365}) scale(${singleLoopExpand}) translate(-540, ${-(stageY - 365)})`}
            >
              <ZeigarnikLoop
                x={540}
                y={stageY - 365}
                r={92}
                fillRatio={singleLoopFill}
                rotation={frame * 0.7}
                opacity={singleLoopOpacity}
                strokeWidth={6}
                color={
                  singleLoopFill > 0.95
                    ? SURREAL_PALETTE.ivory
                    : SURREAL_PALETTE.amber
                }
                showGlow={singleLoopFill < 0.95}
              >
                {singleLoopFill > 0.96 && (
                  <polyline
                    points="-20,2 -5,17 24,-15"
                    fill="none"
                    stroke={SURREAL_PALETTE.ivory}
                    strokeWidth={3.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </ZeigarnikLoop>
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 7 & 8: 5 MODERN HANGING LOOPS -> ANCHORED INTO PLAN CARD */}
          {/* ============================================================= */}
          {frame >= 2325 && frame <= 3130 &&
            modernLoops.map((loop, idx) => {
              const enterOp = interpolate(frame, [loop.enter, loop.enter + 32], [0, 1], clamp);
              const closeProgress = interpolate(
                frame,
                [loop.anchorFrame, loop.anchorFrame + 38],
                [0, 1],
                {
                  ...clamp,
                  easing: Easing.inOut(Easing.cubic),
                }
              );
              const dissolveOp = interpolate(
                frame,
                [loop.anchorFrame + 34, loop.anchorFrame + 76],
                [1, 0],
                clamp
              );
              const alpha = Math.min(enterOp, dissolveOp);
              if (alpha <= 0.01) return null;

              const angle = frame * loop.speed + loop.offset;
              const orbitCenterX = interpolate(frame, [2760, 2835], [540, 385], {
                ...clamp,
                easing: Easing.inOut(Easing.cubic),
              });
              const cx = orbitCenterX + Math.cos(angle) * loop.orbitR;
              const cy =
                stageY -
                365 +
                Math.sin(angle) * (loop.orbitR * 0.56) -
                closeProgress * 58;
              const fillRatio = interpolate(closeProgress, [0, 1], [0.8, 1.0], clamp);

              return (
                <ZeigarnikLoop
                  key={loop.id}
                  x={cx}
                  y={cy}
                  r={loop.r}
                  fillRatio={fillRatio}
                  rotation={frame * (0.9 + idx * 0.25)}
                  opacity={alpha}
                  strokeWidth={loop.kind === "mini" ? 2.8 : 4.2}
                  color={
                    closeProgress > 0.6
                      ? SURREAL_PALETTE.ivory
                      : SURREAL_PALETTE.amberBright
                  }
                  showGlow={closeProgress < 0.5 && loop.kind !== "mini"}
                >
                  {loop.kind === "task" && (
                    <g opacity={1 - closeProgress * 0.8}>
                      <line x1={-12} y1={-6} x2={12} y2={-6} stroke={SURREAL_PALETTE.ivory} strokeWidth={2} strokeLinecap="round" />
                      <line x1={-12} y1={5} x2={6} y2={5} stroke={SURREAL_PALETTE.ivory} strokeWidth={2} strokeLinecap="round" />
                    </g>
                  )}
                  {loop.kind === "chat" && (
                    <g opacity={1 - closeProgress * 0.8}>
                      <circle cx={-10} cy={0} r={2.8} fill={SURREAL_PALETTE.ivory} />
                      <circle cx={0} cy={0} r={2.8} fill={SURREAL_PALETTE.ivory} />
                      <circle cx={10} cy={0} r={2.8} fill={SURREAL_PALETTE.ivory} />
                    </g>
                  )}
                  {loop.kind === "talk" && (
                    <g opacity={1 - closeProgress * 0.8}>
                      <line x1={-15} y1={0} x2={-4} y2={0} stroke={SURREAL_PALETTE.ivory} strokeWidth={2.2} strokeLinecap="round" />
                      <line x1={4} y1={0} x2={15} y2={0} stroke={SURREAL_PALETTE.ivory} strokeWidth={2.2} strokeLinecap="round" />
                    </g>
                  )}
                </ZeigarnikLoop>
              );
            })}

          {/* BEAT 8: SERENE MINIMALIST PLAN CARD (Closing Mental Tension!) */}
          {planCardOpacity > 0.01 && (
            <g transform={`translate(675, ${stageY - 260})`} opacity={planCardOpacity}>
              <rect
                x={-115}
                y={-135}
                width={230}
                height={270}
                rx={16}
                fill="rgba(247, 242, 232, 0.16)"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={2}
              />
              <text
                x={0}
                y={-94}
                textAnchor="middle"
                fill={SURREAL_PALETTE.charcoal}
                fontFamily={SURREAL_FONTS.sans}
                fontSize={12}
                fontWeight={800}
                letterSpacing={3.5}
              >
                LANGKAH BERIKUTNYA
              </text>
              <line
                x1={-75}
                y1={-78}
                x2={75}
                y2={-78}
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.2}
                opacity={0.6}
              />

              {/* 3 Concrete Plan Rows lighting up one by one as open loops close */}
              {[
                { y: -32, trigger: 2910 },
                { y: 24, trigger: 2965 },
                { y: 80, trigger: 3020 },
              ].map((row, idx) => {
                const lineDone = interpolate(
                  frame,
                  [row.trigger, row.trigger + 28],
                  [0, 1],
                  {
                    ...clamp,
                    easing: Easing.out(Easing.cubic),
                  }
                );
                return (
                  <g key={idx} transform={`translate(0, ${row.y})`}>
                    {/* Circle anchor bullet */}
                    <circle
                      cx={-68}
                      cy={0}
                      r={10}
                      fill={lineDone > 0.5 ? SURREAL_PALETTE.amber : "none"}
                      stroke={SURREAL_PALETTE.ivory}
                      strokeWidth={1.8}
                    />
                    {lineDone > 0.55 && (
                      <polyline
                        points="-72,0 -69,3 -63,-3"
                        fill="none"
                        stroke={SURREAL_PALETTE.ivory}
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                    {/* Plan line drawing smoothly across */}
                    <line
                      x1={-46}
                      y1={0}
                      x2={interpolate(lineDone, [0, 1], [-46, 72], clamp)}
                      y2={0}
                      stroke={SURREAL_PALETTE.charcoal}
                      strokeWidth={3}
                      strokeLinecap="round"
                      opacity={0.78}
                    />
                  </g>
                );
              })}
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
        from={AOERVERSE_011_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_011_CONFIG.audio.vo01.duration}
      >
        <Audio src={staticFile("assets/aoerverse011/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_011_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_011_CONFIG.audio.vo02.duration}
      >
        <Audio src={staticFile("assets/aoerverse011/audio/vo-02-cliffhanger.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_011_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_011_CONFIG.audio.vo03.duration}
      >
        <Audio src={staticFile("assets/aoerverse011/audio/vo-03-vienna.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_011_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_011_CONFIG.audio.vo04.duration}
      >
        <Audio src={staticFile("assets/aoerverse011/audio/vo-04-waiter-forgets.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_011_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_011_CONFIG.audio.vo05.duration}
      >
        <Audio src={staticFile("assets/aoerverse011/audio/vo-05-browser-tabs.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_011_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_011_CONFIG.audio.vo06.duration}
      >
        <Audio src={staticFile("assets/aoerverse011/audio/vo-06-closed-loop.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_011_CONFIG.audio.vo07.from}
        durationInFrames={AOERVERSE_011_CONFIG.audio.vo07.duration}
      >
        <Audio src={staticFile("assets/aoerverse011/audio/vo-07-modern-loops.wav")} volume={1.0} />
      </Sequence>

      <Sequence
        from={AOERVERSE_011_CONFIG.audio.vo08.from}
        durationInFrames={AOERVERSE_011_CONFIG.audio.vo08.duration}
      >
        <Audio src={staticFile("assets/aoerverse011/audio/vo-08-payoff.wav")} volume={1.0} />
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
                [0, 45, 3230, totalFrames],
                [0, 0.13, 0.15, 0],
                clamp
              )
            }
          />
        </Sequence>
      )}

      {/* Track 3: Pure-Harmonic Musical Transition "Bumbu" SFX (0% static/kresek!) */}
      {/* Gentle pluck when the 80% nagging amber ring pops in */}
      <Sequence from={182} durationInFrames={15}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.28} />
      </Sequence>

      {/* Silky harmonic transition swell on pause before Cliffhanger beat */}
      <Sequence from={358} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Silky harmonic transition swell on pause before Vienna Café story */}
      <Sequence from={666} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Soft marimba plucks as the 3 café table orders pop into waiter's memory */}
      {[1035, 1090, 1145].map((f, idx) => (
        <Sequence key={idx} from={f} durationInFrames={14}>
          <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.2} />
        </Sequence>
      ))}

      {/* Warm bell chime as restaurant order loops close & clear from waiter's mind */}
      <Sequence from={1388} durationInFrames={32}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.25} />
      </Sequence>

      {/* Silky transition on pause before Browser Tabs beat */}
      <Sequence from={1540} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Warm bell chime right when the single big 80% loop snaps shut to 100% */}
      <Sequence from={2068} durationInFrames={32}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      {/* Silky transition on pause before Modern Hanging Loops beat */}
      <Sequence from={2240} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Silky transition on pause before Plan Card Payoff */}
      <Sequence from={2735} durationInFrames={20}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      {/* Gentle plucks as steps anchor onto Plan Card */}
      {[2910, 2965].map((f, idx) => (
        <Sequence key={idx} from={f} durationInFrames={14}>
          <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.22} />
        </Sequence>
      ))}

      {/* Peaceful two-note musical resolve (G4 -> C5) as all loops close & release! */}
      <Sequence from={3020} durationInFrames={36}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.32} />
      </Sequence>

      {/* Optional Platform-Aware Safe Zone Overlay for QA */}
      {showSafeZoneGuide && <SafeZoneGuide platform="universal" />}
    </AbsoluteFill>
  );
};
