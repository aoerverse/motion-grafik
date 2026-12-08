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
 * AOERVERSE EP010 — MENGAPA MALAM MEMBUAT KITA LEBIH BANYAK BERPIKIR?
 * Format: AOERVERSE V2.0 (Locked Standard) — Continuous 2D Motion Storytelling
 * Duration: 3280 frames (109.33 seconds @ 30 FPS) — Audio-First Synced to Real Indonesian VO
 * Resolution: 1080 x 1920 (Vertical 9:16)
 * Visuals: Dusty Powder-Blue + Muted Slate-Blue Horizon + Ink Charcoal + Terracotta-Amber
 */
export const AOERVERSE_010_CONFIG = {
  id: "AOERVERSE-010",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3280,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 311 },   // 0:00.7 - 0:11.0
    vo02: { from: 360, duration: 475 },  // 0:12.0 - 0:27.8
    vo03: { from: 865, duration: 608 },  // 0:28.8 - 0:49.1
    vo04: { from: 1500, duration: 344 }, // 0:50.0 - 1:01.5
    vo05: { from: 1875, duration: 514 }, // 1:02.5 - 1:19.6
    vo06: { from: 2420, duration: 400 }, // 1:20.7 - 1:34.0
    vo07: { from: 2850, duration: 254 }, // 1:35.0 - 1:43.5
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: SubtitlePart[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Beat 1: vo-01-hook (20 - 331)
  {
    start: 20,
    end: 152,
    parts: [
      { text: "Pernah nggak, seharian kamu merasa " },
      { text: "baik-baik aja", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 156,
    end: 331,
    parts: [
      { text: "tapi begitu lampu dimatikan dan kepala menyentuh bantal, otakmu malah tiba-tiba jadi " },
      { text: "paling berisik", accent: true },
      { text: "?" },
    ],
  },
  // Beat 2: vo-02-midnight (360 - 835)
  {
    start: 360,
    end: 515,
    parts: [
      { text: "Anehnya, masalahmu nggak ikut bertambah di " },
      { text: "jam dua belas malam", accent: true },
      { text: "." },
    ],
  },
  {
    start: 520,
    end: 675,
    parts: [
      { text: "Tapi entah kenapa, di jam segitu semua hal mulai bermunculan—" },
    ],
  },
  {
    start: 680,
    end: 835,
    parts: [
      { text: "dari " },
      { text: "obrolan canggung", accent: true },
      { text: " kemarin, hal yang belum selesai, sampai rencana lima tahun ke depan." },
    ],
  },
  // Beat 3: vo-03-daytime (865 - 1473)
  {
    start: 865,
    end: 1005,
    parts: [
      { text: "Sebenarnya, bukan malam yang " },
      { text: "menciptakan", accent: true },
      { text: " pikiran-pikiran itu." },
    ],
  },
  {
    start: 1010,
    end: 1255,
    parts: [
      { text: "Sepanjang siang, kepalamu cuma terlalu sibuk menghadapi dunia luar: " },
      { text: "notifikasi, pekerjaan, dan suara sekitar", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1260,
    end: 1473,
    parts: [
      { text: "Jadi pikiran-pikiran yang lebih dalam cuma " },
      { text: "mengantre diam-diam", accent: true },
      { text: " di belakang, menunggu giliran." },
    ],
  },
  // Beat 4: vo-04-queue-opens (1500 - 1844)
  {
    start: 1500,
    end: 1665,
    parts: [
      { text: "Nah, begitu malam datang dan semuanya hening, " },
      { text: "antrean itu akhirnya terbuka", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1670,
    end: 1844,
    parts: [
      { text: "Semua yang seharian kamu tunda, tiba-tiba masuk bersamaan ke " },
      { text: "ruang utama kepalamu", accent: true },
      { text: "." },
    ],
  },
  // Beat 5: vo-05-giant (1875 - 2389)
  {
    start: 1875,
    end: 2045,
    parts: [
      { text: "Ditambah lagi, di malam hari bagian otak yang menjaga " },
      { text: "logika tetap tenang", accent: true },
      { text: " sudah mulai lelah." },
    ],
  },
  {
    start: 2050,
    end: 2195,
    parts: [
      { text: "Ibarat " },
      { text: "rem yang mulai melonggar", accent: true },
      { text: ", perasaan jadi lebih mudah membesar." },
    ],
  },
  {
    start: 2200,
    end: 2389,
    parts: [
      { text: "Itu sebabnya hal kecil yang siangnya biasa saja, bisa mendadak terasa " },
      { text: "raksasa", accent: true },
      { text: " di jam satu pagi." },
    ],
  },
  // Beat 6: vo-06-reframe (2420 - 2820)
  {
    start: 2420,
    end: 2605,
    parts: [
      { text: "Jadi kalau malam ini pikiranmu terasa penuh banget, belum tentu hidupmu sedang " },
      { text: "berantakan", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2610,
    end: 2820,
    parts: [
      { text: "Bisa jadi kepalamu cuma baru menemukan " },
      { text: "ruang sepi", accent: true },
      { text: " untuk membereskan apa yang seharian belum sempat kamu dengar." },
    ],
  },
  // Beat 7: vo-07-dawn (2850 - 3104)
  {
    start: 2850,
    end: 2980,
    parts: [
      { text: "Dan sering kali, sesuatu yang terasa begitu berat di tengah malam..." },
    ],
  },
  {
    start: 2985,
    end: 3104,
    parts: [
      { text: "akan terlihat jauh lebih " },
      { text: "sederhana", accent: true },
      { text: " begitu pagi datang." },
    ],
  },
];

export interface AOERVERSE010Props {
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

export const AOERVERSE010: React.FC<AOERVERSE010Props> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const stageY = AOERVERSE_010_CONFIG.stageY;
  const totalFrames = AOERVERSE_010_CONFIG.durationInFrames;

  // =========================================================================
  // 1. CONTINUOUS DAY -> NIGHT -> DAY -> NIGHT -> DAWN SKY CYCLE
  // =========================================================================

  // Night Beat A: frames 155 - 920 (Bedtime & 12 AM overflow)
  const nightA = smoothInOut(frame, 155, 240, 860, 945);
  // Night Beat B: frames 1485 - 2990 (Queue opens, 1 AM giant sphere -> dawn breaks at 2875!)
  const nightB = smoothInOut(frame, 1485, 1575, 2875, 3005);
  const nightAmount = Math.max(nightA, nightB);

  // Subtle 2D camera breathing & slight zoom-out when giant 1 AM sphere looms
  const cameraScale =
    frame < 2110
      ? 1.0
      : frame < 2285
        ? interpolate(frame, [2110, 2285], [1.0, 0.84], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          })
        : frame < 2450
          ? 0.84
          : frame < 2620
            ? interpolate(frame, [2450, 2620], [0.84, 0.96], {
                ...clamp,
                easing: Easing.inOut(Easing.cubic),
              })
            : 0.96;

  // Horizon stage line width
  const stageHalfWidth =
    frame < 40
      ? interpolate(frame, [0, 40], [0, 440], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        })
      : frame < 3120
        ? 440
        : interpolate(frame, [3120, 3190], [440, 175], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          });

  const stageLineOpacity = interpolate(
    frame,
    [0, 18, 3240, 3280],
    [0, 0.85, 0.65, 0.35],
    clamp
  );

  // =========================================================================
  // 2. SUN & MOON CELESTIAL MOTION (CLIPPED CLEANLY ABOVE HORIZON LINE)
  // =========================================================================

  // Sun appears in Beat 1 (setting), Beat 3 (daytime high), Beat 7 (dawn rising!)
  let sunX = 240;
  let sunY = 340;
  let sunOpacity = 0;

  if (frame < 245) {
    sunX = 250;
    sunY = interpolate(frame, [20, 225], [320, stageY + 65], {
      ...clamp,
      easing: Easing.inOut(Easing.quad),
    });
    sunOpacity = interpolate(frame, [0, 25, 205, 240], [0, 0.92, 0.92, 0], clamp);
  } else if (frame >= 870 && frame < 1570) {
    sunX = 825;
    sunY = interpolate(frame, [870, 960, 1465, 1565], [stageY + 60, 310, 310, stageY + 60], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
    sunOpacity = smoothInOut(frame, 875, 935, 1510, 1565) * 0.92;
  } else if (frame >= 2860) {
    // Dawn rising serenely on the upper-left horizon
    sunX = 250;
    sunY = interpolate(frame, [2865, 3045], [stageY + 55, 355], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    });
    sunOpacity = interpolate(frame, [2865, 2930, 3130, 3185], [0, 0.95, 0.95, 0], clamp);
  }

  // Crescent moon appears softly during both night beats
  const moonOpacityA = smoothInOut(frame, 200, 255, 845, 895);
  const moonOpacityB = smoothInOut(frame, 1530, 1595, 2860, 2925);
  const moonOpacity = Math.max(moonOpacityA, moonOpacityB);

  // Subtle dawn horizon warm wash as morning arrives
  const dawnGlowOpacity = smoothInOut(frame, 2860, 2975, 3110, 3180);

  // =========================================================================
  // 3. CONTINUOUS HERO KINEMATICS (ONE PROTAGONIST, NO HARD CUTS)
  // =========================================================================

  let heroX = 540;
  let heroFacing: 1 | -1 = 1;
  let heroWalkAmount = 0;

  if (frame < 130) {
    // Walks casually into center during calm daytime opening
    heroX = interpolate(frame, [12, 125], [140, 540], {
      ...clamp,
      easing: Easing.out(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 12, 26, 110, 125);
  } else if (frame < 935) {
    // Lies down for bedtime & midnight thoughts, then rises smoothly
    heroX = 540;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else if (frame < 1015) {
    // Walks gently left to x = 445 to face the busy daytime world while queue waits behind
    heroX = interpolate(frame, [935, 1005], [540, 445], {
      ...clamp,
      easing: Easing.inOut(Easing.quad),
    });
    heroFacing = frame < 1006 ? -1 : 1;
    heroWalkAmount = smoothInOut(frame, 935, 948, 992, 1005);
  } else if (frame < 1515) {
    // Standing at x = 445 facing daytime distractions, queue behind back
    heroX = 445;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else if (frame < 1590) {
    // Steps smoothly back to dead center x = 540 as night falls and queue opens
    heroX = interpolate(frame, [1515, 1585], [445, 540], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 1515, 1528, 1572, 1585);
  } else if (frame < 3040) {
    // Grounded at center through queue swirl, giant 1 AM sphere, reframing, and sunrise
    heroX = 540;
    heroFacing = 1;
    heroWalkAmount = 0;
  } else {
    // Walks freely and lightly off stage to the right in the bright morning
    heroX = interpolate(frame, [3040, 3175], [540, 1230], {
      ...clamp,
      easing: Easing.in(Easing.quad),
    });
    heroFacing = 1;
    heroWalkAmount = smoothInOut(frame, 3040, 3055, 3170, 3180);
  }

  // Smooth bedtime lie-down (frames 170 - 935)
  const heroLieDown = smoothInOut(frame, 170, 235, 865, 930);

  // Subtle posture hunch under the weight of the giant 1 AM sphere, relaxing at reframe
  const heroHunch = smoothInOut(frame, 2140, 2240, 2440, 2540) * 0.65;

  let heroArmPose: SilhouetteArmPose = "relaxed";
  if (frame >= 1015 && frame < 1500) {
    heroArmPose = "hands_pocket";
  } else if (frame >= 1610 && frame < 2140) {
    heroArmPose = "look_up";
  } else if (frame >= 2140 && frame < 2475) {
    heroArmPose = "awkward_neck";
  } else if (frame >= 2475 && frame < 3035) {
    heroArmPose = "look_up";
  } else {
    heroArmPose = "relaxed";
  }

  // =========================================================================
  // 4. BEAT 1: HANGING BEDSIDE LAMP CLICKS OFF (Frames 125 - 235)
  // =========================================================================

  const lampOpacity = smoothInOut(frame, 120, 150, 215, 250);
  const lampIsOn = frame < 176;

  // =========================================================================
  // 5. BEAT 2: 12:00 MIDNIGHT CLOCK & 3 FLOATING MEMORY GLYPHS (310 - 865)
  // =========================================================================

  const noiseBurstOpacity = smoothInOut(frame, 238, 275, 360, 405);
  const clockOpacity = smoothInOut(frame, 365, 415, 815, 860);
  const minuteHandAngle = interpolate(frame, [365, 465], [-26, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  const glyph1Opacity = smoothInOut(frame, 585, 625, 815, 855); // awkward chat
  const glyph2Opacity = smoothInOut(frame, 645, 685, 815, 855); // unfinished checklist
  const glyph3Opacity = smoothInOut(frame, 705, 745, 815, 855); // 5-year plan

  // =========================================================================
  // 6. BEAT 3 & 4: DAYTIME DISTRACTIONS + WAITING QUEUE BARRIER (955 - 1885)
  // =========================================================================

  const distractionsOpacity = smoothInOut(frame, 995, 1055, 1490, 1550);
  const barrierOpacity = smoothInOut(frame, 1215, 1265, 1585, 1635);
  const barrierSplitOffset =
    frame > 1585
      ? interpolate(frame, [1585, 1645], [0, 120], {
          ...clamp,
          easing: Easing.in(Easing.cubic),
        })
      : 0;

  // 6 Queued Thought Orbs: wait quietly behind barrier -> rush into orbit above hero!
  const queuedOrbs = [
    { id: 0, waitX: 295, waitY: stageY - 125, r: 9, amber: true, orbitR: 92, speed: 0.032, offset: 0 },
    { id: 1, waitX: 252, waitY: stageY - 148, r: 7, amber: false, orbitR: 124, speed: -0.026, offset: 1.1 },
    { id: 2, waitX: 214, waitY: stageY - 112, r: 10, amber: true, orbitR: 152, speed: 0.022, offset: 2.3 },
    { id: 3, waitX: 178, waitY: stageY - 155, r: 6.5, amber: false, orbitR: 108, speed: -0.034, offset: 3.4 },
    { id: 4, waitX: 142, waitY: stageY - 120, r: 8.5, amber: false, orbitR: 138, speed: 0.028, offset: 4.5 },
    { id: 5, waitX: 108, waitY: stageY - 144, r: 7.5, amber: true, orbitR: 168, speed: -0.02, offset: 5.4 },
  ];

  // =========================================================================
  // 7. BEAT 5: TIRED LOGIC BALANCE BEAM (1875 - 2135)
  // =========================================================================

  const beamOpacity = smoothInOut(frame, 1885, 1935, 2095, 2145);
  const beamTilt = interpolate(frame, [1935, 2085], [0, -24], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });

  // =========================================================================
  // 8. BEAT 5-7: THE GIANT 1 AM AMBER SPHERE -> SHRINKING AT DAWN!
  // (Frames 2095 - 3060)
  // =========================================================================

  const sphereVisible = frame >= 2095 && frame <= 3065;
  const sphereOpacity =
    frame < 2135
      ? interpolate(frame, [2095, 2135], [0, 1], clamp)
      : frame < 2985
        ? 1
        : interpolate(frame, [2985, 3060], [1, 0], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          });

  // Tiny pebble (r=18) -> Monumental 1 AM giant (r=238) -> Peaceful shrink back to tiny dot (r=9) at dawn!
  const sphereRadius =
    frame < 2125
      ? 18
      : frame < 2325
        ? interpolate(frame, [2125, 2325], [18, 238], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          })
        : frame < 2865
          ? 238 + Math.sin(frame * 0.045) * 4.5
          : interpolate(frame, [2865, 3015], [238, 9], {
              ...clamp,
              easing: Easing.inOut(Easing.cubic),
            });

  // As the sphere shrinks to a tiny dot at dawn, it floats effortlessly upward
  const sphereCenterY =
    frame < 2865
      ? interpolate(sphereRadius, [18, 238], [stageY - 380, stageY - 465], clamp)
      : interpolate(frame, [2865, 3060], [stageY - 465, stageY - 620], {
          ...clamp,
          easing: Easing.out(Easing.quad),
        });

  const oneAmLabelOpacity = smoothInOut(frame, 2210, 2255, 2380, 2425);
  const sortingRingsOpacity = smoothInOut(frame, 2530, 2600, 2845, 2905);

  // =========================================================================
  // 9. OUTRO LOCKUP (Frames 3125 - 3280) — OFFICIAL ΛOERVERSE VECTOR
  // =========================================================================

  const lockupProgress = interpolate(frame, [3125, 3230], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const lockupOpacity = interpolate(frame, [3125, 3165], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const lockupScale = interpolate(frame, [3125, 3205], [0.96, 1.0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  // =========================================================================
  // 10. ACTIVE SUBTITLE CUE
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
        <defs>
          {/* Clip sky celestial elements cleanly above the horizon line */}
          <clipPath id="ep010-sky-clip">
            <rect x="0" y="0" width="1080" height={stageY} />
          </clipPath>

          {/* Warm Dawn Horizon Glow */}
          <radialGradient id="ep010-dawn-glow" cx="50%" cy="100%" r="70%">
            <stop offset="0%" stopColor={SURREAL_PALETTE.amberBright} stopOpacity="0.45" />
            <stop offset="55%" stopColor={SURREAL_PALETTE.ivory} stopOpacity="0.16" />
            <stop offset="100%" stopColor={SURREAL_PALETTE.ivory} stopOpacity="0" />
          </radialGradient>

          {/* Giant 1 AM Surreal Terracotta-Amber Sphere Gradient */}
          <radialGradient id="ep010-giant-sphere" cx="38%" cy="34%" r="65%">
            <stop offset="0%" stopColor="#F8D29D" />
            <stop offset="48%" stopColor="#E59A52" />
            <stop offset="88%" stopColor="#C86D32" />
            <stop offset="100%" stopColor="#A95624" />
          </radialGradient>

          {/* Soft glow behind giant sphere */}
          <radialGradient id="ep010-sphere-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={SURREAL_PALETTE.amberBright} stopOpacity="0.32" />
            <stop offset="100%" stopColor={SURREAL_PALETTE.amber} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sky-clipped Sun, Moon & Dawn Glow */}
        <g clipPath="url(#ep010-sky-clip)">
          {/* Warm Dawn Horizon Glow */}
          {dawnGlowOpacity > 0.01 && (
            <rect
              x="0"
              y={stageY - 460}
              width="1080"
              height="460"
              fill="url(#ep010-dawn-glow)"
              opacity={dawnGlowOpacity}
            />
          )}

          {/* Minimalist Soft Ivory Sun Disc */}
          {sunOpacity > 0.01 && (
            <g opacity={sunOpacity}>
              <circle
                cx={sunX}
                cy={sunY}
                r={52}
                fill={SURREAL_PALETTE.ivory}
                opacity={0.14}
              />
              <circle cx={sunX} cy={sunY} r={34} fill={SURREAL_PALETTE.ivory} />
            </g>
          )}

          {/* Minimalist Crescent Moon */}
          {moonOpacity > 0.01 && (
            <g
              transform={`translate(835, ${interpolate(moonOpacity, [0, 1], [375, 345])})`}
              opacity={moonOpacity}
            >
              <path
                d="M 14 -34 A 34 34 0 1 0 34 18 A 26 26 0 1 1 14 -34 Z"
                fill={SURREAL_PALETTE.ivory}
                opacity={0.92}
              />
            </g>
          )}
        </g>

        {/* Subtle 01:00 AM Timestamp Marker during Giant Sphere beat */}
        {oneAmLabelOpacity > 0.01 && (
          <g opacity={oneAmLabelOpacity}>
            <text
              x={540}
              y={260}
              textAnchor="middle"
              fill={SURREAL_PALETTE.amberBright}
              fontFamily={SURREAL_FONTS.sans}
              fontSize={22}
              fontWeight={700}
              letterSpacing={8}
            >
              01:00
            </text>
            <line
              x1={495}
              y1={276}
              x2={585}
              y2={276}
              stroke={SURREAL_PALETTE.ivory}
              strokeWidth={1.1}
              opacity={0.45}
            />
          </g>
        )}

        {/* =============================================================== */}
        {/* UNIFIED 2D CAMERA GROUP (Pure 2D Scale & Translate)             */}
        {/* =============================================================== */}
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
          {/* BEAT 1: HANGING BEDSIDE LAMP THAT CLICKS OFF                  */}
          {/* ============================================================= */}
          {lampOpacity > 0.01 && (
            <g opacity={lampOpacity}>
              <line
                x1={540}
                y1={stageY - 620}
                x2={540}
                y2={stageY - 465}
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth={1.6}
                opacity={0.7}
              />
              {lampIsOn && (
                <polygon
                  points={`522,${stageY - 460} 558,${stageY - 460} 670,${stageY} 410,${stageY}`}
                  fill={SURREAL_PALETTE.amberBright}
                  opacity={0.22}
                />
              )}
              <path
                d={`M 516 ${stageY - 460} Q 540 ${stageY - 480} 564 ${stageY - 460} Z`}
                fill={SURREAL_PALETTE.charcoal}
              />
              <circle
                cx={540}
                cy={stageY - 456}
                r={5.5}
                fill={lampIsOn ? SURREAL_PALETTE.ivory : SURREAL_PALETTE.charcoalSoft}
              />
            </g>
          )}

          {/* Sudden brain noise burst when head hits pillow */}
          {noiseBurstOpacity > 0.01 && (
            <g opacity={noiseBurstOpacity}>
              {[0, 1, 2, 3, 4].map((i) => {
                const angle = (frame * 0.045) + i * ((Math.PI * 2) / 5);
                const radius = 58 + (i % 2) * 28;
                const cx = 540 + Math.cos(angle) * radius;
                const cy = stageY - 165 + Math.sin(angle) * (radius * 0.6);
                return (
                  <g key={i}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={i % 2 === 0 ? 5.5 : 3.5}
                      fill={
                        i % 2 === 0
                          ? SURREAL_PALETTE.amberBright
                          : SURREAL_PALETTE.ivory
                      }
                      opacity={0.85}
                    />
                  </g>
                );
              })}
              <circle
                cx={540}
                cy={stageY - 165}
                r={76}
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.2}
                strokeDasharray="4 8"
                opacity={0.45}
              />
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 2: 12:00 MIDNIGHT CLOCK & 3 FLOATING MEMORY GLYPHS       */}
          {/* ============================================================= */}
          {clockOpacity > 0.01 && (
            <g transform={`translate(540, ${stageY - 565})`} opacity={clockOpacity}>
              <circle
                cx={0}
                cy={0}
                r={52}
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.8}
                opacity={0.78}
              />
              {/* 12 / 3 / 6 / 9 minimalist hour ticks */}
              {[0, 90, 180, 270].map((deg) => (
                <line
                  key={deg}
                  x1={0}
                  y1={-46}
                  x2={0}
                  y2={-38}
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth={1.8}
                  transform={`rotate(${deg})`}
                  opacity={0.8}
                />
              ))}
              {/* Hour hand at 12 */}
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={-24}
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={2.4}
                strokeLinecap="round"
              />
              {/* Minute hand sweeping cleanly into 12:00 */}
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={-36}
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth={2}
                strokeLinecap="round"
                transform={`rotate(${minuteHandAngle})`}
              />
              <circle cx={0} cy={0} r={3} fill={SURREAL_PALETTE.amberBright} />
              <text
                x={0}
                y={78}
                textAnchor="middle"
                fill={SURREAL_PALETTE.ivoryMuted}
                fontFamily={SURREAL_FONTS.sans}
                fontSize={14}
                fontWeight={700}
                letterSpacing={5}
              >
                00:00
              </text>
            </g>
          )}

          {/* Glyph 1: Awkward Conversation (Left) */}
          {glyph1Opacity > 0.01 && (
            <g
              transform={`translate(280, ${stageY - 295 + Math.sin(frame * 0.05) * 6})`}
              opacity={glyph1Opacity}
            >
              <rect
                x={-38}
                y={-22}
                width={60}
                height={34}
                rx={10}
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.8}
                opacity={0.85}
              />
              <path
                d="M -22 12 L -30 22 L -12 12"
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
              <path
                d="M -22 -5 C -16 -13, -8 3, -2 -5 C 4 -13, 12 3, 16 -5"
                fill="none"
                stroke={SURREAL_PALETTE.amberBright}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Glyph 2: Unfinished Tasks (Center) */}
          {glyph2Opacity > 0.01 && (
            <g
              transform={`translate(540, ${stageY - 340 + Math.cos(frame * 0.045) * 6})`}
              opacity={glyph2Opacity}
            >
              <rect
                x={-32}
                y={-36}
                width={64}
                height={72}
                rx={8}
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.8}
                opacity={0.85}
              />
              {/* Completed lines */}
              <line x1={-16} y1={-14} x2={18} y2={-14} stroke={SURREAL_PALETTE.ivory} strokeWidth={1.8} opacity={0.5} />
              <line x1={-16} y1={2} x2={18} y2={2} stroke={SURREAL_PALETTE.ivory} strokeWidth={1.8} opacity={0.5} />
              {/* Highlighted unfinished amber row */}
              <circle cx={-16} cy={18} r={4.5} fill="none" stroke={SURREAL_PALETTE.amberBright} strokeWidth={2} />
              <line x1={-4} y1={18} x2={18} y2={18} stroke={SURREAL_PALETTE.amberBright} strokeWidth={2.2} strokeLinecap="round" />
            </g>
          )}

          {/* Glyph 3: 5-Year Future Path (Right) */}
          {glyph3Opacity > 0.01 && (
            <g
              transform={`translate(800, ${stageY - 295 + Math.sin(frame * 0.055 + 1.4) * 6})`}
              opacity={glyph3Opacity}
            >
              <path
                d="M -36 18 Q -6 14, 4 -4 T 36 -22"
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.8}
                strokeDasharray="4 6"
                strokeLinecap="round"
              />
              <circle cx={-36} cy={18} r={4} fill={SURREAL_PALETTE.ivory} />
              <circle cx={36} cy={-22} r={6} fill={SURREAL_PALETTE.amberBright} />
              <text
                x={36}
                y={-36}
                textAnchor="middle"
                fill={SURREAL_PALETTE.amberBright}
                fontFamily={SURREAL_FONTS.serif}
                fontSize={18}
                fontWeight={700}
              >
                ?
              </text>
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 3: BUSY DAYTIME WORLD IN FRONT OF HERO (x: 590..920)     */}
          {/* ============================================================= */}
          {distractionsOpacity > 0.01 && (
            <g opacity={distractionsOpacity}>
              {/* Two passing secondary crowd silhouettes in front */}
              <HumanSilhouette
                x={765 + Math.sin(frame * 0.025) * 18}
                y={stageY}
                scale={0.92}
                facing={-1}
                opacity={0.42}
                color={SURREAL_PALETTE.charcoalSoft}
                armPose="hands_pocket"
                idlePhase={frame * 0.05}
              />
              <HumanSilhouette
                x={885 + Math.cos(frame * 0.02) * 14}
                y={stageY}
                scale={0.88}
                facing={-1}
                opacity={0.32}
                color={SURREAL_PALETTE.charcoalSoft}
                armPose="cross_arms"
                idlePhase={frame * 0.04 + 2}
              />

              {/* Floating minimalist notification envelope ping */}
              <g transform={`translate(635, ${stageY - 235 + Math.sin(frame * 0.08) * 7})`}>
                <rect
                  x={-26}
                  y={-18}
                  width={52}
                  height={36}
                  rx={6}
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth={2}
                  opacity={0.75}
                />
                <polyline
                  points="-24,-15 0,2 24,-15"
                  fill="none"
                  stroke={SURREAL_PALETTE.charcoal}
                  strokeWidth={1.8}
                  opacity={0.75}
                />
                <circle cx={24} cy={-16} r={6} fill={SURREAL_PALETTE.amber} />
              </g>

              {/* Floating minimalist work-task bars */}
              <g transform={`translate(765, ${stageY - 310 + Math.cos(frame * 0.07) * 6})`}>
                <rect x={-32} y={-22} width={64} height={9} rx={4.5} fill={SURREAL_PALETTE.charcoal} opacity={0.55} />
                <rect x={-32} y={-5} width={48} height={9} rx={4.5} fill={SURREAL_PALETTE.charcoal} opacity={0.4} />
                <rect x={-32} y={12} width={56} height={9} rx={4.5} fill={SURREAL_PALETTE.amber} opacity={0.75} />
              </g>

              {/* Ambient daytime soundwave arcs */}
              <g transform={`translate(665, ${stageY - 140})`} opacity={0.55}>
                {[12, 24, 36].map((r, i) => (
                  <path
                    key={i}
                    d={`M ${r} -14 A ${r} ${r} 0 0 1 ${r} 14`}
                    fill="none"
                    stroke={SURREAL_PALETTE.charcoal}
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    opacity={0.4 + 0.4 * Math.sin(frame * 0.14 - i)}
                  />
                ))}
              </g>
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 3 & 4: WAITING ROOM DIVIDER BARRIER + 6 QUEUED ORBS      */}
          {/* ============================================================= */}
          {barrierOpacity > 0.01 && (
            <g opacity={barrierOpacity}>
              <line
                x1={355}
                y1={stageY - 380 - barrierSplitOffset}
                x2={355}
                y2={stageY - barrierSplitOffset}
                stroke={SURREAL_PALETTE.charcoal}
                strokeWidth={1.8}
                strokeDasharray="6 8"
                opacity={0.62}
              />
              <text
                x={225}
                y={stageY - 235 - barrierSplitOffset * 0.4}
                textAnchor="middle"
                fill={SURREAL_PALETTE.charcoalSoft}
                fontFamily={SURREAL_FONTS.sans}
                fontSize={12}
                fontWeight={800}
                letterSpacing={3.5}
                opacity={0.7}
              >
                RUANG TUNGGU
              </text>
            </g>
          )}

          {/* 6 Queued Thought Orbs: wait quietly behind barrier (1220-1610) -> swirl into hero's head (1610-1895)! */}
          {frame >= 1215 && frame <= 1930 &&
            queuedOrbs.map((orb, idx) => {
              const enterOpacity = interpolate(
                frame,
                [1225 + idx * 14, 1265 + idx * 14],
                [0, 1],
                clamp
              );
              const exitOpacity = interpolate(frame, [1865, 1925], [1, 0], clamp);
              const alpha = Math.min(enterOpacity, exitOpacity);
              if (alpha <= 0.01) return null;

              // Rush transition from queue to orbiting above hero
              const rushT = interpolate(
                frame,
                [1605 + idx * 18, 1710 + idx * 18],
                [0, 1],
                {
                  ...clamp,
                  easing: Easing.inOut(Easing.cubic),
                }
              );

              const angle = frame * orb.speed + orb.offset;
              const orbitX = 540 + Math.cos(angle) * orb.orbitR;
              const orbitY = stageY - 340 + Math.sin(angle) * (orb.orbitR * 0.52);

              const waitBobY = orb.waitY + Math.sin(frame * 0.06 + idx) * 6;
              const cx = interpolate(rushT, [0, 1], [orb.waitX, orbitX]);
              const cy =
                interpolate(rushT, [0, 1], [waitBobY, orbitY]) -
                Math.sin(rushT * Math.PI) * 95;

              return (
                <g key={orb.id} opacity={alpha}>
                  {/* Soft halo */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={orb.r * 2.1}
                    fill={
                      orb.amber
                        ? SURREAL_PALETTE.amberBright
                        : SURREAL_PALETTE.ivory
                    }
                    opacity={0.22}
                  />
                  {/* Core orb */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={orb.r}
                    fill={
                      orb.amber
                        ? SURREAL_PALETTE.amberBright
                        : SURREAL_PALETTE.ivory
                    }
                  />
                </g>
              );
            })}

          {/* ============================================================= */}
          {/* BEAT 5: TIRED LOGIC COUNTERWEIGHT BALANCE BEAM                */}
          {/* ============================================================= */}
          {beamOpacity > 0.01 && (
            <g transform={`translate(540, ${stageY - 405})`} opacity={beamOpacity}>
              {/* Minimalist fulcrum triangle */}
              <polygon
                points="0,6 -10,24 10,24"
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.6}
                opacity={0.65}
              />

              {/* Tilting balance beam */}
              <g transform={`rotate(${beamTilt})`}>
                <line
                  x1={-155}
                  y1={0}
                  x2={155}
                  y2={0}
                  stroke={SURREAL_PALETTE.ivory}
                  strokeWidth={2}
                  strokeLinecap="round"
                  opacity={0.8}
                />
                {/* Left side: Tired Logic block dimming & sinking */}
                <g
                  transform="translate(-145, -20)"
                  opacity={interpolate(beamTilt, [-24, 0], [0.35, 0.95], clamp)}
                >
                  <rect
                    x={-16}
                    y={-16}
                    width={32}
                    height={32}
                    rx={4}
                    fill="none"
                    stroke={SURREAL_PALETTE.ivory}
                    strokeWidth={2}
                  />
                  <text
                    x={0}
                    y={48}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.ivoryMuted}
                    fontFamily={SURREAL_FONTS.sans}
                    fontSize={12}
                    fontWeight={700}
                    letterSpacing={3}
                  >
                    LOGIKA
                  </text>
                </g>

                {/* Right side: Emotion / Amber pebble growing heavier & brighter */}
                <g transform="translate(145, -22)">
                  <circle
                    cx={0}
                    cy={0}
                    r={interpolate(beamTilt, [-24, 0], [24, 14], clamp)}
                    fill={SURREAL_PALETTE.amberBright}
                  />
                  <text
                    x={0}
                    y={50}
                    textAnchor="middle"
                    fill={SURREAL_PALETTE.amberBright}
                    fontFamily={SURREAL_FONTS.sans}
                    fontSize={12}
                    fontWeight={700}
                    letterSpacing={3}
                  >
                    PERASAAN
                  </text>
                </g>
              </g>
            </g>
          )}

          {/* ============================================================= */}
          {/* BEAT 5-7: THE GIANT 1 AM AMBER SPHERE -> SHRINKING AT DAWN!   */}
          {/* ============================================================= */}
          {sphereVisible && sphereOpacity > 0.01 && (
            <g opacity={sphereOpacity}>
              {/* Outer atmospheric amber halo */}
              <circle
                cx={540}
                cy={sphereCenterY}
                r={sphereRadius * 1.45}
                fill="url(#ep010-sphere-halo)"
              />

              {/* Subtle peaceful sorting/organizing rings during Beat 6 Reframe */}
              {sortingRingsOpacity > 0.01 && (
                <g opacity={sortingRingsOpacity}>
                  <circle
                    cx={540}
                    cy={sphereCenterY}
                    r={sphereRadius + 28}
                    fill="none"
                    stroke={SURREAL_PALETTE.ivory}
                    strokeWidth={1.3}
                    strokeDasharray="8 10"
                    opacity={0.48}
                    transform={`rotate(${frame * 0.25}, 540, ${sphereCenterY})`}
                  />
                  <circle
                    cx={540}
                    cy={sphereCenterY}
                    r={sphereRadius + 56}
                    fill="none"
                    stroke={SURREAL_PALETTE.ivory}
                    strokeWidth={1}
                    strokeDasharray="4 14"
                    opacity={0.32}
                    transform={`rotate(${-frame * 0.18}, 540, ${sphereCenterY})`}
                  />
                </g>
              )}

              {/* The Iconic Surreal Terracotta-Amber Sphere */}
              <circle
                cx={540}
                cy={sphereCenterY}
                r={sphereRadius}
                fill="url(#ep010-giant-sphere)"
              />

              {/* Subtle delicate rim highlight for flat-editorial sculptural depth */}
              <circle
                cx={540}
                cy={sphereCenterY}
                r={sphereRadius}
                fill="none"
                stroke={SURREAL_PALETTE.ivory}
                strokeWidth={1.4}
                opacity={0.3}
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
            lieDown={heroLieDown}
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
      {/* AUDIO ARCHITECTURE: INDONESIAN VO + SOFT PIANO + TACTILE SFX      */}
      {/* ================================================================= */}

      {/* Track 1: 7 Synced Indonesian Voice-Over Clips (Charon, 24 kHz, 0 overlap) */}
      <Sequence
        from={AOERVERSE_010_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_010_CONFIG.audio.vo01.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse010/audio/vo-01-hook.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_010_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_010_CONFIG.audio.vo02.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse010/audio/vo-02-midnight.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_010_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_010_CONFIG.audio.vo03.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse010/audio/vo-03-daytime.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_010_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_010_CONFIG.audio.vo04.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse010/audio/vo-04-queue-opens.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_010_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_010_CONFIG.audio.vo05.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse010/audio/vo-05-giant.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_010_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_010_CONFIG.audio.vo06.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse010/audio/vo-06-reframe.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_010_CONFIG.audio.vo07.from}
        durationInFrames={AOERVERSE_010_CONFIG.audio.vo07.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse010/audio/vo-07-dawn.wav")}
          volume={1.0}
        />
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
                [0, 45, 3130, totalFrames],
                [0, 0.14, 0.16, 0],
                clamp
              )
            }
          />
        </Sequence>
      )}

      {/* Track 3: Clean studio silence between VO segments (zero noisy SFX) */}

      {/* Optional Platform-Aware Safe Zone Overlay for QA */}
      {showSafeZoneGuide && <SafeZoneGuide platform="universal" />}
    </AbsoluteFill>
  );
};
