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
  HumanSilhouette,
  SURREAL_FONTS,
  SURREAL_PALETTE,
  SurrealBlueCanvas,
} from "../shared/Surreal2D";

/**
 * AOERVERSE EP022 — "Kenapa Mata Udah Perih dan Badan Remuk, Tapi Jari Tetap Nggak Bisa Berhenti Scroll HP di Kasur?"
 * Master Creative Standard: Story-First, Continuous 2D Motion Storytelling.
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 3600 frames (120.00s @ 30 FPS)
 *
 * Visual Storyline (Continuous Human-Centric World):
 * - Act 1 (Hook): Dark midnight bedroom, full anatomically complete silhouette sitting propped up in bed, glowing phone screen light on face, digital clock 01:42
 * - Act 2 (The Empty Feed): Upward stream of social cards dissolving into hollow wireframes & dust motes while character scrolls
 * - Act 3 (Science / Psychology): "Revenge Bedtime Procrastination" badge, brain reclaiming autonomy
 * - Act 4 (The Lost Day): Full human walking silhouettes, rushing clocks, office demands, and external expectations
 * - Act 5 (The Rebellion): Midnight bed as the only remaining sanctuary of personal freedom with warm golden aura
 * - Act 6 (Permission to Rest): Screen powers off, phone placed on bedside table, character sleeping peacefully under cozy blanket
 * - Act 7 (Official Outro): AOERVERSE Minimal Lockup
 */

export const AOERVERSE_022_CONFIG = {
  id: "AOERVERSE-022",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3600,
  stageY: 1040,
  audio: {
    vo01: { from: 20, duration: 420 }, // 20 - 440 (Hook)
    vo02: { from: 475, duration: 423 }, // 475 - 898 (Empty Feed)
    vo03: { from: 933, duration: 474 }, // 933 - 1407 (Science / Revenge Procrastination)
    vo04: { from: 1442, duration: 488 }, // 1442 - 1930 (Daytime Loss of Control)
    vo05: { from: 1965, duration: 471 }, // 1965 - 2436 (The Rebellion of Freedom)
    vo06: { from: 2471, duration: 437 }, // 2471 - 2908 (Reframe & Gentle Release)
    vo07: { from: 2943, duration: 449 }, // 2943 - 3392 (Closing: Sleep in peace)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 440)
  {
    start: 20,
    end: 220,
    parts: [
      { text: "Pernah nggak, jam dinding sudah lewat tengah malam, " },
      { text: "kelopak matamu perih, badan sudah remuk", accent: true },
      { text: " kecapekan..." },
    ],
  },
  {
    start: 225,
    end: 440,
    parts: [
      { text: "...tapi anehnya, jempolmu tetap bergerak mekanis " },
      { text: "men-scroll layar HP tanpa henti", accent: true },
      { text: "?" },
    ],
  },

  // Act 2: Empty Feed (475 - 898)
  {
    start: 475,
    end: 670,
    parts: [
      { text: "Bukan karena videonya seru. Malah kalau ditanya, kita " },
      { text: "bahkan nggak ingat apa isinya", accent: true },
      { text: " dari tiga video terakhir yang barusan kita lihat." },
    ],
  },
  {
    start: 675,
    end: 898,
    parts: [
      { text: "Kita cuma terus menggeser layar ke atas, " },
      { text: "menatap kekosongan demi kekosongan", accent: true },
      { text: "." },
    ],
  },

  // Act 3: Science / The Name (933 - 1407)
  {
    start: 933,
    end: 1140,
    parts: [
      { text: "Refleks pertama kita biasanya langsung " },
      { text: "menghakimi diri", accent: true },
      { text: ": 'Gue kurang disiplin', 'Gue kecanduan ponsel'." },
    ],
  },
  {
    start: 1145,
    end: 1407,
    parts: [
      { text: "Padahal secara psikologi, fenomena ini punya nama: " },
      { text: "Revenge Bedtime Procrastination", accent: true },
      { text: "." },
    ],
  },

  // Act 4: Loss of Control (1442 - 1930)
  {
    start: 1442,
    end: 1670,
    parts: [
      { text: "Dari pagi sampai petang, " },
      { text: "waktumu bukan milikmu", accent: true },
      { text: ". Jadwalmu diatur orang lain, energimu disedot deadline dan tuntutan sosial." },
    ],
  },
  {
    start: 1675,
    end: 1930,
    parts: [
      { text: "Seharian penuh, kamu harus " },
      { text: "patuh pada ekspektasi dunia luar", accent: true },
      { text: "." },
    ],
  },

  // Act 5: The Rebellion (1965 - 2436)
  {
    start: 1965,
    end: 2180,
    parts: [
      { text: "Maka saat lampu kamar mati dan kamu sendirian di atas kasur, " },
      { text: "alam bawah sadarmu berontak", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2185,
    end: 2436,
    parts: [
      { text: "Menunda tidur adalah bentuk balas dendam batin... cara terakhir jiwamu " },
      { text: "merebut kembali kendali atas waktumu", accent: true },
      { text: "." },
    ],
  },

  // Act 6: Reframe (2471 - 2908)
  {
    start: 2471,
    end: 2670,
    parts: [
      { text: "Tapi ingat, kamu " },
      { text: "tidak perlu menghukum tubuhmu sendiri", accent: true },
      { text: " untuk membalas dendam." },
    ],
  },
  {
    start: 2675,
    end: 2908,
    parts: [
      { text: "Hari ini kamu sudah bertahan dengan sangat baik. Kamu berhak atas istirahat malam ini, " },
      { text: "tanpa rasa bersalah", accent: true },
      { text: "." },
    ],
  },

  // Act 7: Closing (2943 - 3392)
  {
    start: 2943,
    end: 3150,
    parts: [
      { text: "Tarik napas pelan-pelan... hembuskan. " },
      { text: "Simpan ponselmu di samping", accent: true },
      { text: ", pejamkan matamu..." },
    ],
  },
  {
    start: 3155,
    end: 3392,
    parts: [
      { text: "...dan izinkan jiwamu beristirahat dengan damai. " },
      { text: "Selamat tidur", accent: true },
      { text: "." },
    ],
  },
];

/**
 * Anatomically complete, fully formed bedroom silhouette propped up on bed,
 * scrolling phone with complete torso, shoulders, arms, hands, neck, head, and blanket.
 */
const CompleteBedtimeCharacter: React.FC<{
  frame: number;
  phoneGlowGradientId?: string;
  showPhoneScreenGlow?: boolean;
}> = ({ frame, phoneGlowGradientId = "screenGlow022", showPhoneScreenGlow = true }) => {
  return (
    <g>
      {/* 1. Bed Frame & Headboard */}
      <rect x="280" y="750" width="22" height="290" rx="4" fill="#1C242D" />
      <rect x="280" y="960" width="600" height="80" rx="6" fill="#14181E" />

      {/* 2. Soft Pillows propped against headboard */}
      <rect
        x="300"
        y="830"
        width="45"
        height="120"
        rx="18"
        fill="#222B36"
        transform="rotate(12 320 890)"
      />
      <ellipse cx="370" cy="910" rx="50" ry="22" fill="#2E4054" />

      {/* 3. Character Body — Fully Connected Anatomy */}
      {/* Torso & Back leaning comfortably against pillows */}
      <path
        d="M 330 960 C 330 900 340 850 375 835 C 395 825 435 840 435 875 C 435 910 425 935 410 960 Z"
        fill="#14181E"
      />

      {/* Neck */}
      <path
        d="M 370 835 L 390 835 L 390 815 L 370 815 Z"
        fill="#14181E"
      />

      {/* Head tilted gently downward toward smartphone */}
      <circle cx="380" cy="795" r="30" fill="#14181E" />

      {/* Upper Arm extending from shoulder down to elbow */}
      <path
        d="M 405 850 L 445 920"
        stroke="#14181E"
        strokeWidth="16"
        strokeLinecap="round"
      />

      {/* Forearm extending forward to hold smartphone */}
      <path
        d="M 445 920 L 515 890"
        stroke="#14181E"
        strokeWidth="14"
        strokeLinecap="round"
      />

      {/* Second arm (supporting hand on other side) */}
      <path
        d="M 380 870 L 420 930 L 495 905"
        stroke="#14181E"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Hands holding the smartphone */}
      <ellipse cx="518" cy="888" rx="8" ry="12" fill="#14181E" />

      {/* 4. Lower Body & Curved Legs under Blanket */}
      <path
        d="M 410 960 C 470 935 550 935 640 960 C 700 965 760 970 820 980 L 820 1040 L 330 1040 Z"
        fill="#354B5E"
      />
      {/* Blanket Top Crease / Fold */}
      <path
        d="M 390 950 Q 520 915 720 945"
        fill="none"
        stroke="rgba(247, 242, 232, 0.4)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* 5. Smartphone Held in Hands */}
      <rect
        x="510"
        y="840"
        width="26"
        height="52"
        rx="4"
        transform="rotate(-12 523 866)"
        fill="#F7F2E8"
        stroke="#7C9EB2"
        strokeWidth="2"
      />

      {/* Cold/Warm Screen Light Projection onto Character's Face */}
      {showPhoneScreenGlow && (
        <polygon
          points="510,845 528,890 405,820 380,785"
          fill={`url(#${phoneGlowGradientId})`}
        />
      )}

      {/* Thumb scrolling movement on the screen */}
      {(() => {
        const thumbY = 868 + Math.sin(frame * 0.18) * 6;
        return (
          <ellipse
            cx="520"
            cy={thumbY}
            rx="4.5"
            ry="7.5"
            fill="#14181E"
          />
        );
      })()}
    </g>
  );
};

export const AOERVERSE022: React.FC<{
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

  // ---------------------------------------------------------------------------
  // ACT PROGRESSION & MASTER ATMOSPHERE
  // ---------------------------------------------------------------------------
  const nightAmount = interpolate(
    frame,
    [0, 600, 2000, 3400],
    [0.72, 0.85, 0.92, 0.98],
    clamp
  );

  // Main visual opacities for continuous morphing
  const act1Opacity = interpolate(frame, [0, 20, 440, 475], [0, 1, 1, 0], clamp);
  const act2Opacity = interpolate(frame, [455, 485, 900, 930], [0, 1, 1, 0], clamp);
  const act3Opacity = interpolate(frame, [915, 945, 1405, 1440], [0, 1, 1, 0], clamp);
  const act4Opacity = interpolate(frame, [1420, 1455, 1930, 1965], [0, 1, 1, 0], clamp);
  const act5Opacity = interpolate(frame, [1945, 1980, 2435, 2470], [0, 1, 1, 0], clamp);
  const act6Opacity = interpolate(frame, [2450, 2485, 3390, 3420], [0, 1, 1, 0], clamp);
  const outroOpacity = interpolate(frame, [3410, 3440, 3560, 3600], [0, 1, 1, 0], clamp);

  // Subtitle cue matching
  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0E14", overflow: "hidden" }}>
      {/* 1. Master Canvas: Dusty Blue 2D Horizon (Airy sky Y < 1040, Slate-blue ground Y > 1040) */}
      <SurrealBlueCanvas frame={frame} nightAmount={nightAmount} stageY={1040} />

      {/* 2. Visual Story World (Continuous 2D Canvas) */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {/* =================================================================== */}
        {/* ACT 1: HOOK — The Midnight Bed, Blue Glow & 01:42 Clock (0 - 475)   */}
        {/* =================================================================== */}
        {act1Opacity > 0.001 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: act1Opacity,
            }}
          >
            <svg
              width="1080"
              height="1920"
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0 }}
            >
              <defs>
                {/* Cold Blue Screen Glow */}
                <radialGradient id="screenGlow022" cx="30%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="rgba(148, 181, 198, 0.45)" />
                  <stop offset="50%" stopColor="rgba(148, 181, 198, 0.15)" />
                  <stop offset="100%" stopColor="rgba(148, 181, 198, 0.0)" />
                </radialGradient>
              </defs>

              {/* Digital LED Clock on Bedside Table (X: 180, Y: 845) */}
              <rect x="160" y="860" width="90" height="180" rx="4" fill="#14181E" />
              <ellipse cx="205" cy="860" rx="45" ry="10" fill="#1C242D" />
              <rect x="175" y="825" width="60" height="32" rx="4" fill="#0D1117" stroke="#222B36" strokeWidth="2" />
              <text
                x="205"
                y="848"
                fill="#E07A5F"
                fontFamily="Courier, monospace"
                fontSize="18"
                fontWeight="bold"
                textAnchor="middle"
                letterSpacing="0.08em"
              >
                01:42
              </text>

              {/* Complete, anatomically full character sitting propped on bed */}
              <CompleteBedtimeCharacter frame={frame} />

              {/* Ambient Floating Sleep Particles / Exhaustion Mist */}
              {[0, 1, 2, 3].map((idx) => {
                const pProg = ((frame * 0.01 + idx * 0.25) % 1);
                const px = 380 + Math.sin(frame * 0.05 + idx) * 40;
                const py = 760 - pProg * 120;
                const op = interpolate(pProg, [0, 0.3, 0.7, 1], [0, 0.5, 0.4, 0]);
                return (
                  <circle
                    key={idx}
                    cx={px}
                    cy={py}
                    r={2.5 + idx}
                    fill="#F5BE7C"
                    opacity={op}
                  />
                );
              })}
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 2: THE EMPTY FEED — Mindless Scroll to Emptiness (455 - 930)     */}
        {/* =================================================================== */}
        {act2Opacity > 0.001 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: act2Opacity,
            }}
          >
            <svg
              width="1080"
              height="1920"
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0 }}
            >
              <defs>
                <radialGradient id="screenGlowAct2" cx="30%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="rgba(148, 181, 198, 0.45)" />
                  <stop offset="50%" stopColor="rgba(148, 181, 198, 0.15)" />
                  <stop offset="100%" stopColor="rgba(148, 181, 198, 0.0)" />
                </radialGradient>
              </defs>

              {/* Full Character Propped on Bed */}
              <CompleteBedtimeCharacter frame={frame} phoneGlowGradientId="screenGlowAct2" />

              {/* Vertical Cascade of Empty Social Feed Cards Floating Upward */}
              {[0, 1, 2, 3, 4].map((cIdx) => {
                const streamSpeed = frame * 2.8;
                const initialY = 840;
                const targetY = 320;
                const rawY = initialY - ((streamSpeed + cIdx * 110) % (initialY - targetY + 120));
                const progress = interpolate(rawY, [targetY, initialY], [1, 0], clamp);
                const cardW = interpolate(progress, [0, 0.5, 1], [140, 220, 260]);
                const cardH = interpolate(progress, [0, 0.5, 1], [80, 120, 140]);
                const cardX = 540 - cardW / 2;
                const op = interpolate(progress, [0, 0.2, 0.8, 1], [0.1, 0.85, 0.6, 0]);
                const isGhost = progress > 0.45;

                return (
                  <g key={cIdx} opacity={op}>
                    <rect
                      x={cardX}
                      y={rawY}
                      width={cardW}
                      height={cardH}
                      rx="12"
                      fill={isGhost ? "rgba(34, 43, 54, 0.4)" : "rgba(20, 24, 30, 0.85)"}
                      stroke={isGhost ? "rgba(247, 242, 232, 0.15)" : "#E07A5F"}
                      strokeWidth={isGhost ? "1" : "2"}
                      strokeDasharray={isGhost ? "4 4" : "none"}
                    />
                    <rect
                      x={cardX + 14}
                      y={rawY + 14}
                      width={cardW - 28}
                      height={cardH - 46}
                      rx="6"
                      fill={isGhost ? "rgba(247, 242, 232, 0.05)" : "rgba(124, 158, 178, 0.2)"}
                    />
                    <line
                      x1={cardX + 16}
                      y1={rawY + cardH - 18}
                      x2={cardX + cardW * 0.6}
                      y2={rawY + cardH - 18}
                      stroke="rgba(247, 242, 232, 0.4)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {isGhost && (
                      <text
                        x={540}
                        y={rawY + cardH / 2 + 5}
                        fill="rgba(247, 242, 232, 0.45)"
                        fontFamily={SURREAL_FONTS.sans}
                        fontSize="18"
                        textAnchor="middle"
                      >
                        ?
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Tagline above */}
              <text
                x="540"
                y="300"
                fill="rgba(247, 242, 232, 0.65)"
                fontFamily={SURREAL_FONTS.serif}
                fontStyle="italic"
                fontSize="22"
                textAnchor="middle"
              >
                "Bahkan kita tidak ingat apa yang barusan kita lihat."
              </text>
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 3: SCIENCE — Revenge Bedtime Procrastination (915 - 1440)        */}
        {/* =================================================================== */}
        {act3Opacity > 0.001 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: act3Opacity,
            }}
          >
            <svg
              width="1080"
              height="1920"
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0 }}
            >
              <defs>
                <radialGradient id="screenGlowAct3" cx="30%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="rgba(148, 181, 198, 0.45)" />
                  <stop offset="50%" stopColor="rgba(148, 181, 198, 0.15)" />
                  <stop offset="100%" stopColor="rgba(148, 181, 198, 0.0)" />
                </radialGradient>
              </defs>

              {/* Top Badge: Psychology Explanation */}
              <g transform="translate(540, 360)">
                <rect
                  x="-230"
                  y="-24"
                  width="460"
                  height="48"
                  rx="24"
                  fill="rgba(20, 24, 30, 0.85)"
                  stroke="#E07A5F"
                  strokeWidth="2"
                />
                <text
                  x="0"
                  y="7"
                  fill="#F8C98E"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="17"
                  fontWeight="700"
                  textAnchor="middle"
                  letterSpacing="0.08em"
                >
                  REVENGE BEDTIME PROCRASTINATION
                </text>
              </g>

              {/* Subtitle Insight */}
              <text
                x="540"
                y="450"
                fill="rgba(247, 242, 232, 0.8)"
                fontFamily={SURREAL_FONTS.serif}
                fontStyle="italic"
                fontSize="22"
                textAnchor="middle"
              >
                "Bukan karena malas. Ini adalah perlawanan bawah sadar."
              </text>

              {/* Two Scales / Contrasting Thought Bubbles */}
              {/* Left Bubble: Self-Blame (Fading out & crossed) */}
              <g transform="translate(290, 620)">
                <rect
                  x="-150"
                  y="-55"
                  width="300"
                  height="110"
                  rx="16"
                  fill="rgba(34, 43, 54, 0.6)"
                  stroke="rgba(224, 122, 95, 0.4)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <text
                  x="0"
                  y="-15"
                  fill="rgba(224, 122, 95, 0.9)"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="14"
                  fontWeight="700"
                  textAnchor="middle"
                  letterSpacing="0.08em"
                >
                  PENGHAKIMAN DIRI
                </text>
                <text
                  x="0"
                  y="15"
                  fill="rgba(247, 242, 232, 0.65)"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="16"
                  textAnchor="middle"
                >
                  "Gue kurang disiplin."
                </text>
                <text
                  x="0"
                  y="38"
                  fill="rgba(247, 242, 232, 0.45)"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="13"
                  textAnchor="middle"
                >
                  "Gue kecanduan sosmed."
                </text>
              </g>

              {/* Right Bubble: Psychology Insight (Glowing Amber) */}
              <g transform="translate(790, 620)">
                <rect
                  x="-160"
                  y="-55"
                  width="320"
                  height="110"
                  rx="16"
                  fill="rgba(20, 24, 30, 0.9)"
                  stroke="#F5BE7C"
                  strokeWidth="2"
                />
                <text
                  x="0"
                  y="-15"
                  fill="#F8C98E"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="14"
                  fontWeight="700"
                  textAnchor="middle"
                  letterSpacing="0.08em"
                >
                  FAKTA PSIKOLOGI
                </text>
                <text
                  x="0"
                  y="15"
                  fill="#F7F2E8"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="16"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  Kebutuhan Memegang Kendali
                </text>
                <text
                  x="0"
                  y="38"
                  fill="rgba(247, 242, 232, 0.75)"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="13"
                  textAnchor="middle"
                >
                  Merebut waktu yang dirampas siang hari
                </text>
              </g>

              {/* Full Character Propped on Bed */}
              <CompleteBedtimeCharacter frame={frame} phoneGlowGradientId="screenGlowAct3" />
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 4: THE LOST DAY — Daytime Loss of Autonomy (1420 - 1965)         */}
        {/* =================================================================== */}
        {act4Opacity > 0.001 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: act4Opacity,
            }}
          >
            <svg
              width="1080"
              height="1920"
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0 }}
            >
              {/* Giant Rushing Daytime Clock Wheel above horizon (Y: 520) */}
              <g transform="translate(540, 500)">
                <circle
                  r="140"
                  fill="none"
                  stroke="rgba(224, 122, 95, 0.25)"
                  strokeWidth="4"
                  strokeDasharray="6 8"
                />
                {/* Spinning Clock Hands (Fast rushing daytime) */}
                <line
                  x1="0"
                  y1="0"
                  x2={Math.cos((frame * 0.08)) * 95}
                  y2={Math.sin((frame * 0.08)) * 95}
                  stroke="#E07A5F"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <line
                  x1="0"
                  y1="0"
                  x2={Math.cos((frame * 0.02)) * 65}
                  y2={Math.sin((frame * 0.02)) * 65}
                  stroke="#F5BE7C"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle r="8" fill="#14181E" stroke="#F5BE7C" strokeWidth="2" />
              </g>

              {/* Daytime Rush Vignettes around the clock */}
              <g transform="translate(220, 680)">
                <rect
                  x="-90"
                  y="-35"
                  width="180"
                  height="70"
                  rx="10"
                  fill="rgba(20, 24, 30, 0.75)"
                  stroke="rgba(247, 242, 232, 0.2)"
                />
                <text
                  x="0"
                  y="-5"
                  fill="#E07A5F"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="13"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  DEADLINE: 17:00
                </text>
                <text
                  x="0"
                  y="18"
                  fill="rgba(247, 242, 232, 0.65)"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="12"
                  textAnchor="middle"
                >
                  Tuntutan Kantor & Tugas
                </text>
              </g>

              <g transform="translate(860, 680)">
                <rect
                  x="-90"
                  y="-35"
                  width="180"
                  height="70"
                  rx="10"
                  fill="rgba(20, 24, 30, 0.75)"
                  stroke="rgba(247, 242, 232, 0.2)"
                />
                <text
                  x="0"
                  y="-5"
                  fill="#F5BE7C"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="13"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  EKSPETASI SOSIAL
                </text>
                <text
                  x="0"
                  y="18"
                  fill="rgba(247, 242, 232, 0.65)"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="12"
                  textAnchor="middle"
                >
                  Harus Siap & Ceria
                </text>
              </g>

              {/* Natural Walking Silhouettes (Using Master HumanSilhouette component) */}
              <text
                x="540"
                y="770"
                fill="rgba(247, 242, 232, 0.85)"
                fontFamily={SURREAL_FONTS.sans}
                fontSize="16"
                fontWeight="600"
                textAnchor="middle"
                letterSpacing="0.08em"
              >
                08:00 — 20:00 • WAKTU MILIK DUNIA
              </text>

              {/* Background commuter 1 */}
              <HumanSilhouette
                x={320}
                y={1040}
                scale={0.92}
                facing={1}
                walkPhase={frame * 0.22 + 1.2}
                walkAmount={0.75}
                color="#222B36"
              />
              {/* Center Main Character walking with backpack / fatigue */}
              <HumanSilhouette
                x={540}
                y={1040}
                scale={1.08}
                facing={1}
                walkPhase={frame * 0.22}
                walkAmount={0.85}
                hunch={0.15}
                color={SURREAL_PALETTE.charcoal}
              />
              {/* Background commuter 2 */}
              <HumanSilhouette
                x={760}
                y={1040}
                scale={0.92}
                facing={1}
                walkPhase={frame * 0.22 + 2.8}
                walkAmount={0.75}
                color="#222B36"
              />
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 5: THE REBELLION — Night as The Only Bastion of Freedom (1945-2470) */}
        {/* =================================================================== */}
        {act5Opacity > 0.001 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: act5Opacity,
            }}
          >
            <svg
              width="1080"
              height="1920"
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0 }}
            >
              <defs>
                <radialGradient id="freedomAura022" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(245, 190, 124, 0.35)" />
                  <stop offset="60%" stopColor="rgba(224, 122, 95, 0.12)" />
                  <stop offset="100%" stopColor="rgba(224, 122, 95, 0.0)" />
                </radialGradient>
                <radialGradient id="screenGlowWarm" cx="30%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="rgba(245, 190, 124, 0.45)" />
                  <stop offset="50%" stopColor="rgba(245, 190, 124, 0.15)" />
                  <stop offset="100%" stopColor="rgba(245, 190, 124, 0.0)" />
                </radialGradient>
              </defs>

              {/* The bed becomes an island of autonomy */}
              <circle cx="540" cy="880" r="260" fill="url(#freedomAura022)" />

              {/* Floating Golden Tag: Sovereign Hours */}
              <g transform="translate(540, 420)">
                <text
                  x="0"
                  y="0"
                  fill="#F8C98E"
                  fontFamily={SURREAL_FONTS.sans}
                  fontSize="18"
                  fontWeight="700"
                  textAnchor="middle"
                  letterSpacing="0.1em"
                >
                  BENTENG TERAKHIR KEBEBASAN
                </text>
                <text
                  x="0"
                  y="32"
                  fill="rgba(247, 242, 232, 0.75)"
                  fontFamily={SURREAL_FONTS.serif}
                  fontStyle="italic"
                  fontSize="22"
                  textAnchor="middle"
                >
                  "Satu-satunya jam di mana tidak ada yang bisa menuntutmu."
                </text>
              </g>

              {/* Full Character Propped on Bed with warm golden glow */}
              <CompleteBedtimeCharacter frame={frame} phoneGlowGradientId="screenGlowWarm" />

              {/* Delicate concentric ripples of reclaiming control */}
              {[0, 1, 2].map((rIdx) => {
                const prog = ((frame * 0.015 + rIdx * 0.33) % 1);
                const rad = interpolate(prog, [0, 1], [40, 180]);
                const op = interpolate(prog, [0, 0.3, 0.8, 1], [0, 0.5, 0.25, 0]);
                return (
                  <ellipse
                    key={rIdx}
                    cx="520"
                    cy="870"
                    rx={rad * 1.2}
                    ry={rad * 0.8}
                    fill="none"
                    stroke="#F5BE7C"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                    opacity={op}
                  />
                );
              })}
            </svg>
          </div>
        )}

        {/* =================================================================== */}
        {/* ACT 6: REFRAME & REST — Screen Off, Warm Bed, Deep Peace (2450-3420) */}
        {/* =================================================================== */}
        {act6Opacity > 0.001 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: act6Opacity,
            }}
          >
            <svg
              width="1080"
              height="1920"
              viewBox="0 0 1080 1920"
              style={{ position: "absolute", inset: 0 }}
            >
              <defs>
                <radialGradient id="lampCone022" cx="50%" cy="0%" r="90%">
                  <stop offset="0%" stopColor="rgba(245, 190, 124, 0.45)" />
                  <stop offset="70%" stopColor="rgba(245, 190, 124, 0.08)" />
                  <stop offset="100%" stopColor="rgba(245, 190, 124, 0.0)" />
                </radialGradient>
              </defs>

              {/* Crescent Moon & 4-Point Stars in high window/sky */}
              <g transform="translate(860, 320)">
                <path
                  d="M 40 -40 A 55 55 0 1 0 40 40 A 42 42 0 1 1 40 -40 Z"
                  fill="#F7F2E8"
                  opacity="0.9"
                />
                {[
                  { x: -90, y: -40, s: 0.8 },
                  { x: 60, y: 80, s: 0.6 },
                  { x: -140, y: 70, s: 0.7 },
                ].map((star, sIdx) => {
                  const starTwinkle = 0.5 + 0.5 * Math.sin(frame * 0.08 + sIdx * 2);
                  return (
                    <g
                      key={sIdx}
                      transform={`translate(${star.x}, ${star.y}) scale(${star.s * starTwinkle})`}
                    >
                      <path d="M 0 -12 L 3 -3 L 12 0 L 3 3 L 0 12 L -3 3 L -12 0 L -3 -3 Z" fill="#F5BE7C" />
                    </g>
                  );
                })}
              </g>

              {/* Bedside Table & Warm Lamp on left */}
              <rect x="160" y="860" width="90" height="180" rx="4" fill="#14181E" />
              <ellipse cx="205" cy="860" rx="45" ry="10" fill="#1C242D" />
              <line x1="205" y1="860" x2="205" y2="795" stroke="#F5BE7C" strokeWidth="3" />
              <polygon points="185,795 225,795 235,760 175,760" fill="#D97F3E" />
              <polygon points="175,795 235,795 440,1040 120,1040" fill="url(#lampCone022)" />

              {/* Phone is NOW placed flat on the bedside table (Screen OFF) */}
              <rect
                x="180"
                y="852"
                width="48"
                height="8"
                rx="2"
                fill="#222B36"
                stroke="rgba(247, 242, 232, 0.2)"
                strokeWidth="1.5"
              />

              {/* The Cozy Bed Frame */}
              <rect x="280" y="750" width="22" height="290" rx="4" fill="#1C242D" />
              <rect x="280" y="960" width="600" height="80" rx="6" fill="#14181E" />

              {/* Pillow */}
              <ellipse cx="370" cy="920" rx="55" ry="24" fill="#2E4054" />

              {/* Sleeping Character head resting comfortably with eyes closed */}
              <circle cx="375" cy="895" r="28" fill="#14181E" />

              {/* Neck & Shoulder extending to body */}
              <path
                d="M 370 918 C 370 940 400 950 440 950 L 440 980 L 340 980 Z"
                fill="#14181E"
              />
              {/* Arm resting peacefully on mattress */}
              <path
                d="M 400 935 Q 430 945 470 945"
                stroke="#14181E"
                strokeWidth="12"
                strokeLinecap="round"
              />

              {/* Warm Blanket pulled up over shoulders, with gentle breathing cycle */}
              {(() => {
                const breathOffset = Math.sin(frame * 0.07) * 4.5;
                return (
                  <path
                    d={`M 385 ${935 + breathOffset} Q 560 ${895 + breathOffset} 820 955 L 820 1040 L 320 1040 Z`}
                    fill="#354B5E"
                  />
                );
              })()}
              {/* Soft blanket fold */}
              <path
                d="M 385 935 Q 540 905 700 930"
                fill="none"
                stroke="rgba(247, 242, 232, 0.4)"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Gentle floating dust motes of peace */}
              {[
                { x: 420, y: 760 },
                { x: 580, y: 720 },
                { x: 740, y: 780 },
                { x: 500, y: 840 },
                { x: 660, y: 820 },
              ].map((dot, dIdx) => {
                const floatY = dot.y + Math.sin(frame * 0.04 + dIdx) * 10;
                return (
                  <circle
                    key={dIdx}
                    cx={dot.x}
                    cy={floatY}
                    r="3.5"
                    fill="#F5BE7C"
                    opacity={0.6 + 0.3 * Math.sin(frame * 0.08 + dIdx)}
                  />
                );
              })}
            </svg>
          </div>
        )}
      </AbsoluteFill>

      {/* ===================================================================== */}
      {/* 3. EDITORIAL SUBTITLE CONTAINER (Universal Safe Zone Y: 1215)          */}
      {/* ===================================================================== */}
      {showSubtitles && activeCue && outroOpacity < 0.2 && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            justifyContent: "flex-start",
            alignItems: "center",
            top: 1215,
          }}
        >
          <div
            style={{
              maxWidth: 880,
              padding: "20px 32px",
              textAlign: "center",
              lineHeight: 1.45,
            }}
          >
            <span
              style={{
                fontFamily: SURREAL_FONTS.sans,
                fontSize: 34,
                fontWeight: 500,
                color: SURREAL_PALETTE.ivory,
                letterSpacing: "0.015em",
                textShadow: "0 2px 16px rgba(0,0,0,0.75)",
              }}
            >
              {activeCue.parts.map((p, i) =>
                p.accent ? (
                  <span
                    key={i}
                    style={{
                      fontFamily: SURREAL_FONTS.serif,
                      fontStyle: "italic",
                      fontWeight: 600,
                      color: SURREAL_PALETTE.amberBright,
                      margin: "0 4px",
                    }}
                  >
                    {p.text}
                  </span>
                ) : (
                  <span key={i}>{p.text}</span>
                )
              )}
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* 4. OFFICIAL AOERVERSE MINIMAL LOCKUP (Act 7: 3410 - 3600)             */}
      {/* =================================================================== */}
      {outroOpacity > 0.001 && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            justifyContent: "center",
            alignItems: "center",
            opacity: outroOpacity,
          }}
        >
          <AOERVERSEMinimalLockup
            frame={frame - 3410}
            tagline="Cerita, visual, dan ruang untuk bernapas."
            scale={1.05}
          />
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* 5. AUDIO PIPELINE (Sanitized Charon VO + Piano BGM + Spatial SFX)     */}
      {/* ===================================================================== */}
      {/* Voiceover Sequences */}
      <Sequence
        from={AOERVERSE_022_CONFIG.audio.vo01.from}
        durationInFrames={AOERVERSE_022_CONFIG.audio.vo01.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse022/audio/vo-01-hook.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_022_CONFIG.audio.vo02.from}
        durationInFrames={AOERVERSE_022_CONFIG.audio.vo02.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse022/audio/vo-02-empty-feed.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_022_CONFIG.audio.vo03.from}
        durationInFrames={AOERVERSE_022_CONFIG.audio.vo03.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse022/audio/vo-03-science-name.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_022_CONFIG.audio.vo04.from}
        durationInFrames={AOERVERSE_022_CONFIG.audio.vo04.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse022/audio/vo-04-loss-of-control.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_022_CONFIG.audio.vo05.from}
        durationInFrames={AOERVERSE_022_CONFIG.audio.vo05.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse022/audio/vo-05-the-rebellion.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_022_CONFIG.audio.vo06.from}
        durationInFrames={AOERVERSE_022_CONFIG.audio.vo06.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse022/audio/vo-06-reframe.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_022_CONFIG.audio.vo07.from}
        durationInFrames={AOERVERSE_022_CONFIG.audio.vo07.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse022/audio/vo-07-closing.wav")}
          volume={1.0}
        />
      </Sequence>

      {/* Gentle Piano BGM (Ducked at 0.14) */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.14], clamp);
            const fadeOut = interpolate(f, [3500, 3600], [0.14, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* Spatial SFX Cues */}
      <Sequence from={20} durationInFrames={40}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")}
          volume={0.22}
        />
      </Sequence>

      <Sequence from={933} durationInFrames={60}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")}
          volume={0.28}
        />
      </Sequence>

      <Sequence from={1965} durationInFrames={90}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")}
          volume={0.32}
        />
      </Sequence>

      <Sequence from={2471} durationInFrames={90}>
        <Audio
          src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")}
          volume={0.26}
        />
      </Sequence>

      {/* Safe Zone Visual Guide in Dev Mode */}
      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
