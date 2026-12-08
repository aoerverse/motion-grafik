import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SafeZoneGuide } from "../shared/SafeZone";
import {
  AOERVERSEMinimalLockup,
  SURREAL_FONTS,
  SURREAL_PALETTE,
  SurrealBlueCanvas,
} from "../shared/Surreal2D";

/**
 * =============================================================================
 * AOERVERSE EPISODE 025: BUKAN SEDIH, BUKAN SENANG, CUMA HAMPA
 * =============================================================================
 * Topic: Languishing & Emotional Numbing (Mati Rasa & Mode Autopilot)
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 3880 frames (~129.33s @ 30 FPS)
 *
 * Story Arc (Continuous 2D Canvas):
 * - Act 1 (Hook: 20 - 620): Midnight quiet bedroom, stickman staring into muted phone light, translucent autopilot looping cycle.
 * - Act 2 (The Void: 655 - 1170): Desaturated monochrome world, music turning to static, items losing emotional color.
 * - Act 3 (Psychology - Languishing: 1205 - 1805): The protective emotional fuse / volume slider pulled down to save energy.
 * - Act 4 (The Trap of Guilt: 1840 - 2280): Fragile smiling mask on a string, heavy expectation of "should be fine".
 * - Act 5 (Reframe - Thawing the Numbness: 2315 - 3140): Gentle amber warmth, night wind, sensory reconnection, heartbeat glowing.
 * - Act 6 (The Breath of Relief: 3170 - 3550): Stickman breathing freely at dawn horizon, takeaway reflection.
 * - Act 7 (Official Closing Outro: 3570 - 3880): Dedicated outro lockup synchronized with "Ini adalah AOERVERSE. Beyond what you see."
 */

export const AOERVERSE_025_CONFIG = {
  id: "AOERVERSE-025",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3880,
  stageY: 1080,
  audio: {
    vo01: { from: 20, duration: 598 }, // 20 - 618 (Hook)
    vo02: { from: 655, duration: 514 }, // 655 - 1169 (Rasa Hampa)
    vo03: { from: 1205, duration: 598 }, // 1205 - 1803 (Languishing & Sekring Emosi)
    vo04: { from: 1840, duration: 440 }, // 1840 - 2280 (Jerat Rasa Bersalah)
    vo05: { from: 2315, duration: 821 }, // 2315 - 3136 (Reframe: Menghangatkan Rasa)
    vo06: { from: 3170, duration: 376 }, // 3170 - 3546 (Closing: Lu Cuma Sedang Lelah)
    vo07: { from: 3590, duration: 131 }, // 3590 - 3721 (Outro Lockup: AOERVERSE Beyond what you see)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 618)
  {
    start: 20,
    end: 310,
    parts: [
      { text: "Pernah nggak, lu duduk melamun di kamar... nggak ada masalah besar yang bikin menangis, " },
      { text: "tapi lu juga nggak bahagia", accent: true },
      { text: "?" },
    ],
  },
  {
    start: 315,
    end: 618,
    parts: [
      { text: "Hari-hari cuma lewat begitu aja. Bangun, beraktivitas, scroll tanpa tujuan... seolah cuma " },
      { text: "penonton yang hidup di mode autopilot", accent: true },
      { text: "." },
    ],
  },

  // Act 2: The Void (655 - 1169)
  {
    start: 655,
    end: 910,
    parts: [
      { text: "Lu nggak terluka parah. Tapi ada " },
      { text: "rasa hampa yang aneh di dada", accent: true },
      { text: ". Makanan terasa biasa, lagu favorit cuma terdengar bising..." },
    ],
  },
  {
    start: 915,
    end: 1169,
    parts: [
      { text: "...dan obrolan dengan teman rasanya sangat melelahkan. " },
      { text: "Lu merasa... mati rasa", accent: true },
      { text: "." },
    ],
  },

  // Act 3: Psychology - Languishing (1205 - 1803)
  {
    start: 1205,
    end: 1490,
    parts: [
      { text: "Di dalam psikologi, kondisi ini disebut " },
      { text: "Languishing", accent: true },
      { text: ". Lu nggak depresi, tapi lu juga sedang tidak bertumbuh." },
    ],
  },
  {
    start: 1495,
    end: 1803,
    parts: [
      { text: "Mati rasa ini adalah " },
      { text: "sekring pelindung otakmu", accent: true },
      { text: ". Otak sengaja menurunkan volume emosi karena lu sudah terlalu lama menahan lelah." },
    ],
  },

  // Act 4: The Trap of Guilt (1840 - 2280)
  {
    start: 1840,
    end: 2060,
    parts: [
      { text: "Dan yang paling menyiksa adalah rasa bersalah. Bersalah karena hampa padahal hidup terlihat " },
      { text: "'baik-baik saja'", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 2065,
    end: 2280,
    parts: [
      { text: "...lu memaksa diri untuk ceria, padahal yang lu butuhkan bukanlah kepura-puraan, " },
      { text: "melainkan sebuah jeda", accent: true },
      { text: "." },
    ],
  },

  // Act 5: Reframe - Thawing the Numbness (2315 - 3136)
  {
    start: 2315,
    end: 2680,
    parts: [
      { text: "Jangan paksa dirimu bahagia hari ini. Jika hatimu sedang beku, " },
      { text: "dekati dengan kehangatan kecil", accent: true },
      { text: ". Sentuh air sejuk, rasakan angin malam, dengar detak jantungmu." },
    ],
  },
  {
    start: 2685,
    end: 3136,
    parts: [
      { text: "Menjadi hidup kembali tidak dimulai dari tawa kencang, tapi dari " },
      { text: "keberanian merasakan satu hal kecil", accent: true },
      { text: " secara sadar." },
    ],
  },

  // Act 6: Closing & Relief (3170 - 3546)
  {
    start: 3170,
    end: 3340,
    parts: [
      { text: "Tarik napas panjang, dan hembuskan perlahan. " },
      { text: "Lu nggak rusak, lu cuma sedang lelah", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 3345,
    end: 3546,
    parts: [
      { text: "...beri ruang bagi dirimu untuk " },
      { text: "kembali merasa, setitik demi setitik", accent: true },
      { text: "." },
    ],
  },

  // Act 7: Official Closing Outro (3590 - 3721)
  {
    start: 3590,
    end: 3721,
    parts: [
      { text: "Ini adalah AOERVERSE. " },
      { text: "Beyond what you see.", accent: true },
    ],
  },
];

/**
 * Standard Pictogram Stickman sitting on bedroom edge / desk (Aligned with locked visual reference)
 */
const BedroomMelonScene: React.FC<{
  frame: number;
  stageY: number;
  holdingPhone?: boolean;
}> = ({ frame, stageY, holdingPhone = true }) => {
  const breathY = Math.sin(frame * 0.05) * 1.8;
  const charColor = "#141A23";

  return (
    <g transform={`translate(0, ${stageY - 1080})`}>
      {/* 1. Bed / Low Platform Frame */}
      <rect x="240" y="880" width="360" height="20" rx="4" fill="#18202A" />
      <line x1="240" y1="880" x2="600" y2="880" stroke="rgba(247, 242, 232, 0.3)" strokeWidth="1.5" />
      {/* Bed Base Legs */}
      <line x1="260" y1="900" x2="260" y2="1080" stroke="#121720" strokeWidth="8" strokeLinecap="round" />
      <line x1="580" y1="900" x2="580" y2="1080" stroke="#121720" strokeWidth="8" strokeLinecap="round" />

      {/* Bed Headboard on Left */}
      <rect x="220" y="700" width="24" height="200" rx="4" fill="#121720" />

      {/* Soft Pillow */}
      <rect x="244" y="850" width="70" height="30" rx="8" fill="#202A36" />

      {/* 2. Window Frame on Far Right */}
      <rect x="760" y="560" width="220" height="340" rx="6" fill="#0E141E" stroke="#1F2A38" strokeWidth="4" />
      <line x1="870" y1="560" x2="870" y2="900" stroke="#1F2A38" strokeWidth="3" />
      <line x1="760" y1="730" x2="980" y2="730" stroke="#1F2A38" strokeWidth="3" />
      {/* Soft Midnight Stars through Window */}
      <circle cx="820" cy="620" r="1.5" fill="#F7F2E8" opacity="0.6" />
      <circle cx="920" cy="660" r="2" fill="#F5BE7C" opacity="0.8" />
      <circle cx="940" cy="600" r="1.2" fill="#F7F2E8" opacity="0.5" />
      <circle cx="800" cy="700" r="1.8" fill="#8EA8C3" opacity="0.7" />

      {/* Soft Moon Crescent */}
      <path
        d="M 910 595 A 16 16 0 0 0 926 620 A 13 13 0 0 1 910 595 Z"
        fill="#F7F2E8"
        opacity="0.85"
      />

      {/* 3. Standard Pictogram Stickman sitting on edge of bed looking down */}
      <g transform={`translate(0, ${breathY})`}>
        {/* Legs: Sitting on bed edge */}
        {/* Thigh (Horizontal) */}
        <line
          x1="450"
          y1="875"
          x2="550"
          y2="875"
          stroke={charColor}
          strokeWidth="28"
          strokeLinecap="round"
        />
        {/* Shin (Dropping vertically to floor) */}
        <line
          x1="550"
          y1="875"
          x2="550"
          y2="1065"
          stroke={charColor}
          strokeWidth="24"
          strokeLinecap="round"
        />
        {/* Foot resting flat */}
        <line
          x1="550"
          y1="1065"
          x2="585"
          y2="1065"
          stroke={charColor}
          strokeWidth="18"
          strokeLinecap="round"
        />

        {/* Torso: Leaning forward slightly in quiet rumination */}
        <path
          d="M 450 870 C 445 810 460 760 490 705"
          fill="none"
          stroke={charColor}
          strokeWidth="38"
          strokeLinecap="round"
        />

        {/* Signature Floating Circle Head (Detached gap) */}
        <circle
          cx="520"
          cy={635 + breathY * 0.4}
          r="30"
          fill={charColor}
        />

        {/* Arms: Holding smartphone in lap */}
        {holdingPhone ? (
          <>
            {/* Back Arm */}
            <path
              d="M 480 720 L 510 795 L 590 845"
              fill="none"
              stroke={charColor}
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.4"
            />
            {/* Front Arm */}
            <path
              d="M 490 715 L 525 795 L 605 842"
              fill="none"
              stroke={charColor}
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Minimal Smartphone */}
            <rect
              x="598"
              y="826"
              width="14"
              height="26"
              rx="3"
              fill="#222C38"
              stroke="#43556A"
              strokeWidth="1.2"
              transform="rotate(22 605 839)"
            />
            {/* Faint Screen Light Cone */}
            <polygon
              points="605,835 570,760 515,690 535,840"
              fill="url(#phone-glow)"
              opacity="0.32"
            />
          </>
        ) : (
          <>
            {/* Relaxed hands resting on knees */}
            <path
              d="M 485 715 L 520 795 L 555 870"
              fill="none"
              stroke={charColor}
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
      </g>
    </g>
  );
};

export const AOERVERSE025: React.FC<{
  showSubtitles?: boolean;
  showSafeZoneGuide?: boolean;
  enableMusic?: boolean;
}> = ({
  showSubtitles = true,
  showSafeZoneGuide = false,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  // Subtitles
  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);

  // Transitions between Acts
  const act1Opacity = interpolate(frame, [0, 20, 618, 655], [0, 1, 1, 0], clamp);
  const act2Opacity = interpolate(frame, [650, 670, 1169, 1205], [0, 1, 1, 0], clamp);
  const act3Opacity = interpolate(frame, [1195, 1215, 1803, 1840], [0, 1, 1, 0], clamp);
  const act4Opacity = interpolate(frame, [1830, 1850, 2280, 2315], [0, 1, 1, 0], clamp);
  const act5Opacity = interpolate(frame, [2305, 2325, 3136, 3170], [0, 1, 1, 0], clamp);
  const act6Opacity = interpolate(frame, [3160, 3180, 3546, 3570], [0, 1, 1, 0], clamp);
  // Dedicated Outro starts at frame 3570, with VO starting at 3590
  const outroOpacity = interpolate(frame, [3570, 3590, 3840, 3880], [0, 1, 1, 0], clamp);

  const stageY = AOERVERSE_025_CONFIG.stageY;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0C131D", color: "#FFFFFF", overflow: "hidden" }}>
      {/* Continuous 2D Canvas with Dawn Warmth Awakening */}
      <SurrealBlueCanvas
        frame={frame}
        nightAmount={interpolate(frame, [2300, 3200], [1, 0.25], clamp)}
      />

      {/* SVG Definitions */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <linearGradient id="phone-glow" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#8EA8C3" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#8EA8C3" stopOpacity="0.0" />
          </linearGradient>

          <linearGradient id="warm-heart-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5BE7C" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D97F3E" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="ice-dome-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A4B8C4" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#A4B8C4" stopOpacity="0.03" />
          </linearGradient>
        </defs>
      </svg>

      {/* ===================================================================== */}
      {/* ACT 1: HOOK — MELAMUN & MODE AUTOPILOT (20 - 618)                     */}
      {/* ===================================================================== */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity, pointerEvents: "none" }}>
          {/* Top Badge */}
          <div
            style={{
              position: "absolute",
              top: 130,
              left: 70,
              right: 70,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: SURREAL_FONTS.sans,
              fontSize: 16,
              letterSpacing: 3,
              color: "#8EA8C3",
              textTransform: "uppercase",
            }}
          >
            <span>● AOERVERSE // REFLEKSI BATIN</span>
            <span>Ep. 025 • Languishing</span>
          </div>

          {/* Floating Pill Tag: Autopilot Mode */}
          <div
            style={{
              position: "absolute",
              top: 360,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              alignItems: "center",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(22, 30, 42, 0.85)",
                border: "1px solid rgba(142, 168, 195, 0.35)",
                borderRadius: 24,
                padding: "10px 24px",
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 15,
                color: "#F7F2E8",
                letterSpacing: 2,
              }}
            >
              ● STATUS: AUTOPILOT MODE • EMOSI: 0%
            </div>

            {/* Loop Steps: Bangun -> Scroll -> Kerja -> Tidur */}
            <div
              style={{
                display: "flex",
                gap: 16,
                alignItems: "center",
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 13,
                color: "#8EA8C3",
                letterSpacing: 1.5,
              }}
            >
              <span style={{ color: "#F5BE7C" }}>BANGUN</span> → <span>SCROLL</span> → <span>KERJA</span> → <span>TIDUR</span> ↺
            </div>
          </div>

          {/* Bedroom Stickman Scene */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <BedroomMelonScene frame={frame} stageY={stageY} holdingPhone={true} />
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 2: THE VOID — RASA HAMPA & MATI RASA (655 - 1169)                 */}
      {/* ===================================================================== */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity, pointerEvents: "none" }}>
          {/* Large Muted Floating Headline */}
          <div
            style={{
              position: "absolute",
              top: 280,
              left: 80,
              right: 80,
              textAlign: "center",
              fontFamily: SURREAL_FONTS.serif,
              fontSize: 38,
              color: "#F7F2E8",
              lineHeight: 1.35,
            }}
          >
            Bukan Sedang Terluka Parah, Tapi Ada Hampa yang Dingin di Dada.
          </div>

          {/* Monochrome Desaturated Glass Landscape with Autopilot Orbit */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Semi-transparent Protective Ice Dome over Character */}
              <path
                d="M 320 1080 C 320 680 760 680 760 1080 Z"
                fill="url(#ice-dome-grad)"
                stroke="rgba(164, 184, 196, 0.4)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />

              {/* Stickman inside the dome */}
              <g transform="translate(15, 0)">
                {/* Sitting on a lone stone seat */}
                <rect x="500" y="930" width="80" height="150" rx="6" fill="#141B24" />

                {/* Torso */}
                <path
                  d="M 540 920 C 535 860 545 810 555 760"
                  fill="none"
                  stroke="#141A23"
                  strokeWidth="38"
                  strokeLinecap="round"
                />
                {/* Floating Head */}
                <circle cx="560" cy="700" r="30" fill="#141A23" />
                {/* Drooping arms resting on knees */}
                <path
                  d="M 555 770 L 535 845 L 530 925"
                  fill="none"
                  stroke="#141A23"
                  strokeWidth="22"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Legs */}
                <line x1="540" y1="925" x2="570" y2="925" stroke="#141A23" strokeWidth="26" strokeLinecap="round" />
                <line x1="570" y1="925" x2="570" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
              </g>

              {/* Muted everyday items orbiting outside the dome */}
              {/* 1. Coffee cup with no steam */}
              <g transform="translate(240, 820)">
                <rect x="0" y="0" width="36" height="40" rx="4" fill="none" stroke="#52657A" strokeWidth="2" />
                <path d="M 36 8 C 48 8 48 30 36 30" fill="none" stroke="#52657A" strokeWidth="2" />
                <text x="18" y="60" textAnchor="middle" fill="#8EA8C3" fontSize="12" fontFamily={SURREAL_FONTS.sans}>
                  RASA
                </text>
              </g>

              {/* 2. Headphones with broken soundwaves */}
              <g transform="translate(800, 810)">
                <path d="M 0 30 C 0 5 40 5 40 30" fill="none" stroke="#52657A" strokeWidth="2.5" />
                <rect x="-8" y="24" width="16" height="24" rx="4" fill="#52657A" />
                <rect x="32" y="24" width="16" height="24" rx="4" fill="#52657A" />
                <text x="20" y="70" textAnchor="middle" fill="#8EA8C3" fontSize="12" fontFamily={SURREAL_FONTS.sans}>
                  LAGU
                </text>
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 3: PSYCHOLOGY — LANGUISHING & SEKRING EMOSI (1205 - 1803)         */}
      {/* ===================================================================== */}
      {act3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Opacity, pointerEvents: "none" }}>
          {/* Top Title */}
          <div
            style={{
              position: "absolute",
              top: 260,
              left: 80,
              right: 80,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 16, color: "#F5BE7C", letterSpacing: 3, fontWeight: "bold" }}>
              PSIKOLOGI EMOSIONAL
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 44, color: "#F7F2E8", marginTop: 10 }}>
              The Circuit Breaker: Languishing
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 17, color: "#8EA8C3", marginTop: 12, maxWidth: 800, lineHeight: 1.5 }}>
              Mati rasa bukanlah tanda kamu tidak berperasaan. Ini adalah sekring pelindung ketika energimu habis terkuras.
            </div>
          </div>

          {/* Graphic Equalizer / Master Volume Sliders of Emotion */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Base Line */}
              <line x1="160" y1="1080" x2="920" y2="1080" stroke="rgba(247, 242, 232, 0.2)" strokeWidth="2" />

              {/* 4 Fader Channels: KEBAHAGIAAN, KESEDIHAN, ANTUSIASME, EMPATI */}
              {[
                { label: "SENANG", x: 260, val: 0.12 },
                { label: "SEDIH", x: 440, val: 0.15 },
                { label: "ANTUSIAS", x: 620, val: 0.08 },
                { label: "KEHAWATIRAN", x: 800, val: 0.1 },
              ].map((fader, idx) => {
                const trackTop = 640;
                const trackBottom = 960;
                const sliderY = interpolate(fader.val, [0, 1], [trackBottom, trackTop]);

                return (
                  <g key={idx}>
                    {/* Track */}
                    <line x1={fader.x} y1={trackTop} x2={fader.x} y2={trackBottom} stroke="#1C2735" strokeWidth="6" strokeLinecap="round" />
                    {/* Dim Track Level */}
                    <line x1={fader.x} y1={sliderY} x2={fader.x} y2={trackBottom} stroke="#52657A" strokeWidth="6" strokeLinecap="round" />
                    {/* Fader Handle */}
                    <rect x={fader.x - 28} y={sliderY - 10} width="56" height="20" rx="5" fill="#2E3C4E" stroke="#8EA8C3" strokeWidth="1.5" />
                    <line x1={fader.x - 18} y1={sliderY} x2={fader.x + 18} y2={sliderY} stroke="#F5BE7C" strokeWidth="2" />

                    {/* Channel Label */}
                    <text x={fader.x} y={trackBottom + 40} textAnchor="middle" fill="#8EA8C3" fontSize="13" fontFamily={SURREAL_FONTS.sans} letterSpacing="1.5">
                      {fader.label}
                    </text>
                    {/* Percentage */}
                    <text x={fader.x} y={sliderY - 18} textAnchor="middle" fill="#F5BE7C" fontSize="13" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                      {Math.round(fader.val * 100)}%
                    </text>
                  </g>
                );
              })}

              {/* Protective Shield Overlay Tag */}
              <rect x="360" y="580" width="360" height="38" rx="19" fill="rgba(245, 190, 124, 0.12)" stroke="#F5BE7C" strokeWidth="1.5" />
              <text x="540" y="604" textAnchor="middle" fill="#F5BE7C" fontSize="13" fontFamily={SURREAL_FONTS.sans} fontWeight="bold" letterSpacing="1">
                SEKRING AKTIF: LOW-POWER MODE
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 4: THE TRAP OF GUILT — JERAT RASA BERSALAH (1840 - 2280)          */}
      {/* ===================================================================== */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity, pointerEvents: "none" }}>
          {/* Top Headline */}
          <div
            style={{
              position: "absolute",
              top: 280,
              left: 80,
              right: 80,
              textAlign: "center",
              fontFamily: SURREAL_FONTS.serif,
              fontSize: 38,
              color: "#F7F2E8",
              lineHeight: 1.35,
            }}
          >
            Bersalah Karena Merasa Hampa... Padahal Hidup Terlihat Baik-Baik Saja.
          </div>

          {/* Visual: Stickman holding a paper smiling mask on a thin wooden rod */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Ground Line */}
              <line x1="200" y1="1080" x2="880" y2="1080" stroke="rgba(247, 242, 232, 0.2)" strokeWidth="1.5" />

              {/* Standing Stickman */}
              <g transform="translate(540, 0)">
                {/* Legs */}
                <line x1="-15" y1="880" x2="-20" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="15" y1="880" x2="20" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                {/* Torso */}
                <line x1="0" y1="720" x2="0" y2="880" stroke="#141A23" strokeWidth="36" strokeLinecap="round" />
                {/* Head */}
                <circle cx="0" cy="650" r="30" fill="#141A23" />

                {/* Right Arm Holding Mask Up to Face */}
                <path d="M 12 730 L 45 770 L 25 680" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
                {/* Wooden Stick */}
                <line x1="25" y1="710" x2="25" y2="640" stroke="#8EA8C3" strokeWidth="3" strokeLinecap="round" />
                {/* Paper Smile Mask */}
                <circle cx="25" cy="640" r="28" fill="#F7F2E8" stroke="#3D5066" strokeWidth="1.5" />
                {/* Drawn Eyes & Forced Smile on Mask */}
                <circle cx="17" cy="632" r="2.5" fill="#141A23" />
                <circle cx="33" cy="632" r="2.5" fill="#141A23" />
                <path d="M 15 646 Q 25 658 35 646" fill="none" stroke="#141A23" strokeWidth="2.5" strokeLinecap="round" />

                {/* Left Arm Hanging Limp */}
                <line x1="-12" y1="730" x2="-25" y2="840" stroke="#141A23" strokeWidth="20" strokeLinecap="round" />
              </g>

              {/* Subconscious Whispers floating around */}
              <g opacity="0.6">
                <text x="240" y="700" fill="#8EA8C3" fontSize="14" fontFamily={SURREAL_FONTS.sans} fontStyle="italic">
                  "Harusnya lu bersyukur..."
                </text>
                <text x="760" y="740" fill="#8EA8C3" fontSize="14" fontFamily={SURREAL_FONTS.sans} fontStyle="italic">
                  "Kenapa lu selemah ini?"
                </text>
                <text x="280" y="820" fill="#8EA8C3" fontSize="14" fontFamily={SURREAL_FONTS.sans} fontStyle="italic">
                  "Kurang ibadah kali..."
                </text>
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 5: REFRAME — MENGHANGATKAN YANG BEKU (2315 - 3136)                */}
      {/* ===================================================================== */}
      {act5Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Opacity, pointerEvents: "none" }}>
          {/* Top Affirmation */}
          <div
            style={{
              position: "absolute",
              top: 260,
              left: 70,
              right: 70,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 16, color: "#F5BE7C", letterSpacing: 3, fontWeight: "bold" }}>
              THE ART OF FEELING AGAIN
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 40, color: "#F7F2E8", marginTop: 10, maxWidth: 900, lineHeight: 1.35 }}>
              Dekati Hatimu dengan Kehangatan Kecil. Rasakan Satu Hal Secara Sadar.
            </div>
          </div>

          {/* Visual: Glowing heart pulse inside stickman, gentle wind waves, floating golden embers */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Gentle Horizon Ground with Warm Terracotta Glow */}
              <ellipse cx="540" cy="1120" rx="600" ry="80" fill="rgba(217, 127, 62, 0.15)" />
              <line x1="160" y1="1080" x2="920" y2="1080" stroke="rgba(245, 190, 124, 0.4)" strokeWidth="2" />

              {/* Stickman sitting peacefully, one hand on chest feeling heartbeat */}
              <g transform="translate(540, 0)">
                {/* Cross-legged meditation posture */}
                <path
                  d="M -70 1075 C -30 1040 30 1040 70 1075"
                  fill="none"
                  stroke="#141A23"
                  strokeWidth="26"
                  strokeLinecap="round"
                />
                {/* Torso */}
                <line x1="0" y1="910" x2="0" y2="1050" stroke="#141A23" strokeWidth="36" strokeLinecap="round" />
                {/* Head tilted peacefully */}
                <circle cx="0" cy="840" r="30" fill="#141A23" />

                {/* Hand on Chest (Reconnecting with Heartbeat) */}
                <path d="M 12 920 L 40 960 L 5 965" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
                {/* Hand on Knee */}
                <path d="M -12 920 L -35 980 L -50 1055" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />

                {/* Glowing Pulse at Heart Center */}
                {(() => {
                  const pulse = (Math.sin(frame * 0.12) + 1) / 2;
                  return (
                    <g transform="translate(0, 965)">
                      <circle cx="0" cy="0" r={16 + pulse * 14} fill="url(#warm-heart-glow)" opacity={0.65} />
                      <circle cx="0" cy="0" r={6 + pulse * 4} fill="#F5BE7C" />
                    </g>
                  );
                })()}
              </g>

              {/* 3 Sensory Grounding Spheres Floating Nearby */}
              {/* 1. Air Segar */}
              <g transform="translate(280, 880)">
                <circle cx="0" cy="0" r="32" fill="rgba(142, 168, 195, 0.15)" stroke="#8EA8C3" strokeWidth="1.5" />
                <path d="M 0 -12 C 10 0 10 10 0 14 C -10 10 -10 0 0 -12 Z" fill="#8EA8C3" />
                <text x="0" y="52" textAnchor="middle" fill="#8EA8C3" fontSize="13" fontFamily={SURREAL_FONTS.sans}>
                  Air Dingin
                </text>
              </g>

              {/* 2. Angin Malam */}
              <g transform="translate(800, 880)">
                <circle cx="0" cy="0" r="32" fill="rgba(245, 190, 124, 0.15)" stroke="#F5BE7C" strokeWidth="1.5" />
                <path d="M -14 -4 Q 0 -12 14 -4 T 18 6" fill="none" stroke="#F5BE7C" strokeWidth="2" strokeLinecap="round" />
                <path d="M -18 4 Q -4 -4 10 4" fill="none" stroke="#F5BE7C" strokeWidth="2" strokeLinecap="round" />
                <text x="0" y="52" textAnchor="middle" fill="#F5BE7C" fontSize="13" fontFamily={SURREAL_FONTS.sans}>
                  Angin Malam
                </text>
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 6: CLOSING MESSAGE — LU NGGAK RUSAK (3170 - 3546)                 */}
      {/* ===================================================================== */}
      {act6Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act6Opacity, pointerEvents: "none" }}>
          {/* Master Reflection Callout (Narrative Focus — No Logo yet) */}
          <div
            style={{
              position: "absolute",
              top: 260,
              left: 70,
              right: 70,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: SURREAL_FONTS.serif,
                fontSize: 40,
                color: "#F7F2E8",
                lineHeight: 1.35,
                maxWidth: 880,
              }}
            >
              Lu Nggak Rusak. Lu Cuma Sedang Lelah.
            </div>

            <div
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 18,
                color: SURREAL_PALETTE.amberBright,
                marginTop: 20,
                letterSpacing: 2,
              }}
            >
              Beri ruang bagi dirimu untuk kembali merasa, setitik demi setitik.
            </div>
          </div>

          {/* Stickman standing upright at dawn horizon, taking a deep peaceful breath */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Dawn Horizon Line */}
              <line x1="120" y1="1080" x2="960" y2="1080" stroke="rgba(245, 190, 124, 0.45)" strokeWidth="2" />

              {/* Stickman Standing Free, Arms Open */}
              <g transform="translate(540, 0)">
                {/* Legs */}
                <line x1="-15" y1="880" x2="-25" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="15" y1="880" x2="25" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                {/* Torso */}
                <line x1="0" y1="720" x2="0" y2="880" stroke="#141A23" strokeWidth="36" strokeLinecap="round" />
                {/* Head looking slightly upward toward sunrise sky */}
                <circle cx="0" cy="650" r="30" fill="#141A23" />

                {/* Arms gently opened to sides */}
                <path d="M 0 740 Q 60 760 110 740" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" />
                <path d="M 0 740 Q -60 760 -110 740" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 7: DEDICATED OFFICIAL AOERVERSE CLOSING OUTRO (3570 - 3880)        */}
      {/* (Synchronized with "Ini adalah AOERVERSE. Beyond what you see.")      */}
      {/* ===================================================================== */}
      {outroOpacity > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: outroOpacity,
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AOERVERSEMinimalLockup frame={frame - 3570} scale={1.15} />
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* SYNCHRONIZED SUBTITLES LAYER                                          */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && (
        <div
          style={{
            position: "absolute",
            bottom: 230,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 40,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(18, 25, 34, 0.94)",
              border: "1px solid rgba(164, 184, 196, 0.3)",
              borderRadius: 20,
              padding: "24px 36px",
              maxWidth: 920,
              boxShadow: "0 16px 48px rgba(0, 0, 0, 0.8), 0 0 20px rgba(245, 190, 124, 0.1)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 29,
                lineHeight: 1.45,
                fontWeight: 600,
                color: "#F7F2E8",
                fontFamily: SURREAL_FONTS.sans,
                letterSpacing: "-0.01em",
              }}
            >
              {activeCue.parts.map((p, idx) => (
                <span
                  key={idx}
                  style={
                    p.accent
                      ? {
                          color: "#F5BE7C",
                          fontWeight: 700,
                          textShadow: "0 0 16px rgba(245, 190, 124, 0.4)",
                        }
                      : {}
                  }
                >
                  {p.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* AUDIO ENGINE: VO, SIGNATURE PIANO BGM, CALM AMBIENCE, & SFX           */}
      {/* ===================================================================== */}
      {/* 1. Charon Voiceover Pipeline */}
      <Sequence from={AOERVERSE_025_CONFIG.audio.vo01.from} durationInFrames={AOERVERSE_025_CONFIG.audio.vo01.duration}>
        <Audio src={staticFile("assets/aoerverse025/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_025_CONFIG.audio.vo02.from} durationInFrames={AOERVERSE_025_CONFIG.audio.vo02.duration}>
        <Audio src={staticFile("assets/aoerverse025/audio/vo-02-void.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_025_CONFIG.audio.vo03.from} durationInFrames={AOERVERSE_025_CONFIG.audio.vo03.duration}>
        <Audio src={staticFile("assets/aoerverse025/audio/vo-03-psychology.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_025_CONFIG.audio.vo04.from} durationInFrames={AOERVERSE_025_CONFIG.audio.vo04.duration}>
        <Audio src={staticFile("assets/aoerverse025/audio/vo-04-guilt.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_025_CONFIG.audio.vo05.from} durationInFrames={AOERVERSE_025_CONFIG.audio.vo05.duration}>
        <Audio src={staticFile("assets/aoerverse025/audio/vo-05-reframe.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_025_CONFIG.audio.vo06.from} durationInFrames={AOERVERSE_025_CONFIG.audio.vo06.duration}>
        <Audio src={staticFile("assets/aoerverse025/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      {/* Official Outro VO: Plays right as the logo appears at frame 3590 */}
      <Sequence from={AOERVERSE_025_CONFIG.audio.vo07.from} durationInFrames={AOERVERSE_025_CONFIG.audio.vo07.duration}>
        <Audio src={staticFile("assets/aoerverse025/audio/vo-07-aoerverse-beyond.wav")} volume={1.0} />
      </Sequence>

      {/* 2. Signature Scott Buckley Piano Track ("Elementary") */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.22], clamp);
            const fadeOut = interpolate(f, [3800, 3880], [0.22, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* 3. Deep Calming Room Ambience (Gentle Wind / Quiet Midnight Air) */}
      <Audio
        src={staticFile("assets/aoerverse007/audio/ambience-gentle-wind.wav")}
        volume={0.12}
        loop
      />

      {/* 4. Subtle Clock Ticking in Midnight Room (Act 1) */}
      <Sequence from={20} durationInFrames={500}>
        <Audio
          src={staticFile("assets/aoerverse004/audio/sfx-clock-tick.mp3")}
          volume={0.12}
          loop
        />
      </Sequence>

      {/* 5. Delicate Musical Plucks, Transitions & Chimes */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={655} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={1205} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={1840} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.26} />
      </Sequence>

      <Sequence from={2315} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={3170} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.3} />
      </Sequence>

      {/* Outro Logo Lockup Chime */}
      <Sequence from={3590} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.32} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
