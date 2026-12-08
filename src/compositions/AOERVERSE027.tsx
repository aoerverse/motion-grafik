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
 * AOERVERSE EPISODE 027: SELALU MERASA BERSALAH KALAU LAGI ISTIRAHAT
 * =============================================================================
 * Topic: Resting Guilt, Toxic Productivity & Internalized Exhaustion
 * Format: Vertical 9:16 (1080 x 1920 @ 30 FPS)
 * Total Duration: 4080 frames (~136.00s @ 30 FPS)
 *
 * Story Arc (Continuous 2D Canvas):
 * - Act 1 (Hook: 20 - 735): Bedroom at rest, phone scrolling, floating anxiety clouds & ticking clock.
 * - Act 2 (The Hustle Treadmill: 740 - 1380): Running on giant clock gear, the false equation of self-worth.
 * - Act 3 (Psychology - Resting Guilt: 1380 - 2100): Human Battery vs Factory Machine diagram.
 * - Act 4 (The Reframe - The Bow & Seasons: 2100 - 2660): Archery bow tension release & autumn tree rest.
 * - Act 5 (Digital Therapy - The Permission: 2660 - 3360): Laying down the burden, window warm dawn light.
 * - Act 6 (Closing Reflection: 3360 - 3775): Wide horizon, breathing freely, self-compassion.
 * - Act 7 (Dedicated Outro: 3780 - 4080): Official vector lockup synchronized with "Ini adalah AOERVERSE. Beyond what you see."
 */

export const AOERVERSE_027_CONFIG = {
  id: "AOERVERSE-027",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 4080,
  stageY: 1080,
  audio: {
    vo01: { from: 20, duration: 688 }, // 20 - 708 (Hook: Rebahan tapi Gelisah)
    vo02: { from: 745, duration: 602 }, // 745 - 1347 (Toxic Productivity: Dunia Memuja Kesibukan)
    vo03: { from: 1385, duration: 682 }, // 1385 - 2067 (Psikologi: Resting Guilt & Baterai Manusia)
    vo04: { from: 2105, duration: 522 }, // 2105 - 2627 (Reframe: Busur Panah yang Dikendurkan)
    vo05: { from: 2665, duration: 663 }, // 2665 - 3328 (Digital Therapy: Meletakkan Beban & Izin Rehat)
    vo06: { from: 3365, duration: 381 }, // 3365 - 3746 (Closing: Berdamai dengan Ketenangan)
    vo07: { from: 3800, duration: 114 }, // 3800 - 3914 (Outro: AOERVERSE Beyond what you see)
  },
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: { text: string; accent?: boolean }[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  // Act 1: Hook (20 - 708)
  {
    start: 20,
    end: 360,
    parts: [
      { text: "Pernah nggak, pas lagi ada waktu luang atau rebahan di kasur... " },
      { text: "batin lu bukannya tenang, malah gelisah", accent: true },
      { text: "?" },
    ],
  },
  {
    start: 365,
    end: 708,
    parts: [
      { text: "Lu buka HP, scrolling tanpa arah, tapi di dalam kepala ada suara yang berbisik: " },
      { text: "lu lagi buang-buang waktu, lu tertinggal dari orang lain", accent: true },
      { text: ". Akhirnya waktu istirahatmu dipenuhi cemas." },
    ],
  },

  // Act 2: Toxic Productivity (745 - 1347)
  {
    start: 745,
    end: 1040,
    parts: [
      { text: "Kita hidup di dunia yang memuja kesibukan. Di mana seberapa lelah tubuhmu " },
      { text: "dijadikan bukti seberapa berharganya dirimu", accent: true },
      { text: "..." },
    ],
  },
  {
    start: 1045,
    end: 1347,
    parts: [
      { text: "...tanpa sadar, kita belajar bahwa berhenti sejenak adalah sebuah dosa. " },
      { text: "Tidur dan duduk tenang pun terasa seperti sebuah kesalahan", accent: true },
      { text: "." },
    ],
  },

  // Act 3: Psychology - Resting Guilt (1385 - 2067)
  {
    start: 1385,
    end: 1720,
    parts: [
      { text: "Di dalam psikologi, ini dikenal sebagai " },
      { text: "Resting Guilt", accent: true },
      { text: ", atau kecemasan produktivitas kronis. Rasa bersalah ini lahir dari trauma lingkungan yang " },
      { text: "hanya memujimu saat berprestasi", accent: true },
      { text: "." },
    ],
  },
  {
    start: 1725,
    end: 2067,
    parts: [
      { text: "Lu mengira harga dirimu sama dengan hasil kerjamu. " },
      { text: "Bahwa lu baru berhak bernapas... setelah lu benar-benar tumbang", accent: true },
      { text: "." },
    ],
  },

  // Act 4: The Reframe - The Bow (2105 - 2627)
  {
    start: 2105,
    end: 2360,
    parts: [
      { text: "Tapi lu lupa satu hal penting: lu adalah manusia, bukan mesin pabrik. " },
      { text: "Bahkan busur panah pun harus dikendurkan agar talinya tidak putus", accent: true },
      { text: "." },
    ],
  },
  {
    start: 2365,
    end: 2627,
    parts: [
      { text: "Istirahat bukanlah hadiah yang baru boleh didapat setelah hancur kelelahan. " },
      { text: "Istirahat adalah hak biologis agar jiwamu tetap utuh", accent: true },
      { text: "." },
    ],
  },

  // Act 5: Digital Therapy - The Permission (2665 - 3328)
  {
    start: 2665,
    end: 3010,
    parts: [
      { text: "Hari ini, saat lu meletakkan pekerjaanmu... katakan pada dirimu sendiri: " },
      { text: "'Gue sudah berusaha hari ini, dan saat ini gue memilih istirahat.'", accent: true },
    ],
  },
  {
    start: 3015,
    end: 3328,
    parts: [
      { text: "Tarik napas dalam-dalam, lepaskan rasa cemas itu. " },
      { text: "Dunia tidak akan runtuh hanya karena lu memejamkan mata sejenak", accent: true },
      { text: "." },
    ],
  },

  // Act 6: Closing Reflection (3365 - 3746)
  {
    start: 3365,
    end: 3560,
    parts: [
      { text: "Belajarlah untuk berdamai dengan ketenangan. " },
      { text: "Lu tidak perlu membuktikan apa pun kepada siapa pun", accent: true },
      { text: " saat sedang memulihkan diri." },
    ],
  },
  {
    start: 3565,
    end: 3746,
    parts: [
      { text: "Bernapaslah... " },
      { text: "lu berhak untuk beristirahat", accent: true },
      { text: "." },
    ],
  },

  // Act 7: Official Closing Outro (3800 - 3914)
  {
    start: 3800,
    end: 3914,
    parts: [
      { text: "Ini adalah AOERVERSE. " },
      { text: "Beyond what you see.", accent: true },
    ],
  },
];

export const AOERVERSE027: React.FC<{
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
  const act1Opacity = interpolate(frame, [0, 20, 715, 745], [0, 1, 1, 0], clamp);
  const act2Opacity = interpolate(frame, [740, 765, 1347, 1385], [0, 1, 1, 0], clamp);
  const act3Opacity = interpolate(frame, [1380, 1405, 2067, 2105], [0, 1, 1, 0], clamp);
  const act4Opacity = interpolate(frame, [2100, 2125, 2627, 2665], [0, 1, 1, 0], clamp);
  const act5Opacity = interpolate(frame, [2660, 2685, 3328, 3365], [0, 1, 1, 0], clamp);
  const act6Opacity = interpolate(frame, [3360, 3385, 3746, 3780], [0, 1, 1, 0], clamp);
  const outroOpacity = interpolate(frame, [3780, 3800, 4040, 4080], [0, 1, 1, 0], clamp);

  const stageY = AOERVERSE_027_CONFIG.stageY;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0C131D", color: "#FFFFFF", overflow: "hidden" }}>
      {/* 2D Canvas with Dawn Awakening */}
      <SurrealBlueCanvas
        frame={frame}
        nightAmount={interpolate(frame, [2500, 3400], [1, 0.25], clamp)}
      />

      {/* SVG Definitions */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <linearGradient id="warm-dawn-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D97F3E" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#F5BE7C" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F5BE7C" stopOpacity="0.0" />
          </linearGradient>

          <linearGradient id="anxiety-pulse" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E06D53" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#E06D53" stopOpacity="0.0" />
          </linearGradient>

          <linearGradient id="battery-fill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E06D53" />
            <stop offset="100%" stopColor="#D97F3E" />
          </linearGradient>
        </defs>
      </svg>

      {/* ===================================================================== */}
      {/* ACT 1: HOOK — REBAHAN TAPI BATIN GELISAH (20 - 745)                    */}
      {/* ===================================================================== */}
      {act1Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act1Opacity, pointerEvents: "none" }}>
          {/* Top Series Badge */}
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
            <span>Ep. 027 • The Resting Guilt</span>
          </div>

          {/* Floating Mental Overthinking Card */}
          <div
            style={{
              position: "absolute",
              top: 220,
              left: 90,
              right: 90,
              backgroundColor: "rgba(18, 25, 34, 0.96)",
              border: "1.5px solid rgba(224, 109, 83, 0.45)",
              borderRadius: 24,
              padding: "24px 28px",
              boxShadow: "0 24px 64px rgba(0, 0, 0, 0.75), 0 0 30px rgba(224, 109, 83, 0.12)",
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
                paddingBottom: 10,
                borderBottom: "1px solid rgba(142, 168, 195, 0.15)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: "#E06D53",
                    boxShadow: "0 0 10px #E06D53",
                  }}
                />
                <span
                  style={{
                    fontFamily: SURREAL_FONTS.sans,
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#F7F2E8",
                  }}
                >
                  Internal Voice • Suara di Kepala
                </span>
              </div>
              <span
                style={{
                  fontFamily: SURREAL_FONTS.sans,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  padding: "4px 10px",
                  borderRadius: 6,
                  backgroundColor: "rgba(224, 109, 83, 0.18)",
                  color: "#E06D53",
                  textTransform: "uppercase",
                }}
              >
                ● Chronic Alert
              </span>
            </div>

            <div
              style={{
                backgroundColor: "rgba(28, 38, 52, 0.75)",
                border: "1px solid rgba(142, 168, 195, 0.2)",
                borderRadius: 16,
                padding: "20px 24px",
                minHeight: 110,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  fontFamily: SURREAL_FONTS.sans,
                  fontSize: 23,
                  lineHeight: 1.55,
                  color: "#F7F2E8",
                  wordBreak: "break-word",
                  overflowWrap: "break-word",
                }}
              >
                "Lu nggak boleh santai... lu lagi buang-buang waktu berharga, orang lain lagi berproses maju..."
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 14,
              }}
            >
              <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, color: "#8EA8C3" }}>
                Status Tubuh: Rebahan di kasur
              </span>
              <span style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 13, color: "#E06D53", fontWeight: 600 }}>
                Status Batin: 100% Cemas
              </span>
            </div>
          </div>

          {/* Emotional Tag Pill */}
          <div
            style={{
              position: "absolute",
              top: 525,
              left: 90,
              right: 90,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(18, 25, 34, 0.9)",
                border: "1px solid rgba(245, 190, 124, 0.35)",
                borderRadius: 20,
                padding: "8px 22px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: SURREAL_FONTS.sans,
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: 1,
                  color: "#F5BE7C",
                  textTransform: "uppercase",
                }}
              >
                RESTING GUILT • TIDAK BISA MENIKMATI WAKTU DIAM
              </span>
            </div>
          </div>

          {/* Visual: Pictogram Stickman Sitting on Bed, Tension Head Aura */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Bed Frame & Pillow */}
              <rect x="220" y="880" width="380" height="20" rx="4" fill="#18202A" />
              <line x1="220" y1="880" x2="600" y2="880" stroke="rgba(247, 242, 232, 0.3)" strokeWidth="1.5" />
              <line x1="240" y1="900" x2="240" y2="1080" stroke="#121720" strokeWidth="8" strokeLinecap="round" />
              <line x1="580" y1="900" x2="580" y2="1080" stroke="#121720" strokeWidth="8" strokeLinecap="round" />
              <rect x="200" y="700" width="24" height="200" rx="4" fill="#121720" />
              <rect x="224" y="850" width="75" height="30" rx="8" fill="#202A36" />

              {/* Night Window with Distant Moon */}
              <rect x="760" y="560" width="220" height="340" rx="6" fill="#0E141E" stroke="#1F2A38" strokeWidth="4" />
              <line x1="870" y1="560" x2="870" y2="900" stroke="#1F2A38" strokeWidth="3" />
              <line x1="760" y1="730" x2="980" y2="730" stroke="#1F2A38" strokeWidth="3" />
              <circle cx="920" cy="640" r="18" fill="#F7F2E8" opacity="0.3" />

              {/* Stickman sitting stiffly on bed holding phone */}
              <g transform="translate(0, 0)">
                <line x1="450" y1="875" x2="550" y2="875" stroke="#141A23" strokeWidth="28" strokeLinecap="round" />
                <line x1="550" y1="875" x2="550" y2="1065" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="550" y1="1065" x2="585" y2="1065" stroke="#141A23" strokeWidth="18" strokeLinecap="round" />

                {/* Torso hunched tense */}
                <path d="M 450 870 C 445 810 460 760 490 705" fill="none" stroke="#141A23" strokeWidth="38" strokeLinecap="round" />

                {/* Floating Head */}
                <circle cx="520" cy="635" r="30" fill="#141A23" />

                {/* Overthinking Spinning Aura above Head */}
                <g transform={`translate(520, 580) rotate(${frame * 2})`}>
                  <circle cx="0" cy="0" r="28" fill="none" stroke="#E06D53" strokeWidth="2" strokeDasharray="6 4" opacity="0.75" />
                  <circle cx="28" cy="0" r="4" fill="#F5BE7C" />
                </g>

                {/* Arms holding phone */}
                <path d="M 490 715 L 525 795 L 605 842" fill="none" stroke="#141A23" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="598" y="826" width="14" height="26" rx="3" fill="#222C38" stroke="#43556A" strokeWidth="1.2" transform="rotate(22 605 839)" />
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 2: TOXIC PRODUCTIVITY — DUNIA MEMUJA KESIBUKAN (745 - 1385)        */}
      {/* ===================================================================== */}
      {act2Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act2Opacity, pointerEvents: "none" }}>
          {/* Top Headline */}
          <div
            style={{
              position: "absolute",
              top: 250,
              left: 70,
              right: 70,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 16, color: "#F5BE7C", letterSpacing: 3, fontWeight: "bold" }}>
              THE HUSTLE TRAP
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 40, color: "#F7F2E8", marginTop: 10, maxWidth: 900, lineHeight: 1.35 }}>
              Kita Belajar Bahwa Berhenti Sejenak Adalah Sebuah Dosa.
            </div>
          </div>

          {/* Visual: Giant Ticking Clockwork Gear & Relentless Running Stickman */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Giant Clock Gear Floor */}
              <g transform={`translate(540, 1080) rotate(${frame * 0.4})`}>
                <circle cx="0" cy="0" r="320" fill="none" stroke="rgba(142, 168, 195, 0.2)" strokeWidth="6" strokeDasharray="16 12" />
                <circle cx="0" cy="0" r="160" fill="none" stroke="rgba(245, 190, 124, 0.25)" strokeWidth="3" />
                {/* Gear teeth */}
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                  <line
                    key={i}
                    x1="0"
                    y1="0"
                    x2={Math.cos((angle * Math.PI) / 180) * 330}
                    y2={Math.sin((angle * Math.PI) / 180) * 330}
                    stroke="rgba(142, 168, 195, 0.15)"
                    strokeWidth="3"
                  />
                ))}
              </g>

              {/* Walking/Jogging Stickman running against the clock */}
              <g transform="translate(540, 0)">
                {/* Legs in walking cycle */}
                {(() => {
                  const legCycle = Math.sin(frame * 0.18);
                  return (
                    <>
                      <line x1="0" y1="880" x2={legCycle * 40} y2="980" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                      <line x1={legCycle * 40} y1="980" x2={legCycle * 55} y2="1080" stroke="#141A23" strokeWidth="22" strokeLinecap="round" />
                      <line x1="0" y1="880" x2={-legCycle * 40} y2="980" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                      <line x1={-legCycle * 40} y1="980" x2={-legCycle * 55} y2="1080" stroke="#141A23" strokeWidth="22" strokeLinecap="round" />
                    </>
                  );
                })()}

                {/* Torso leaning forward */}
                <line x1="0" y1="880" x2="25" y2="720" stroke="#141A23" strokeWidth="36" strokeLinecap="round" />

                {/* Head */}
                <circle cx="35" cy="650" r="30" fill="#141A23" />

                {/* Heavy Backpack / Burden of Expectation */}
                <rect x="-45" y="720" width="45" height="70" rx="8" fill="#E06D53" opacity="0.85" />
                <line x1="-25" y1="720" x2="10" y2="740" stroke="#141A23" strokeWidth="8" strokeLinecap="round" />
                <text x="-22" y="762" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                  BEBAN
                </text>
              </g>

              {/* Tag Callout */}
              <rect x="310" y="460" width="460" height="42" rx="21" fill="rgba(18, 25, 34, 0.95)" stroke="#E06D53" strokeWidth="1.2" />
              <text x="540" y="486" textAnchor="middle" fill="#F7F2E8" fontSize="13" fontFamily={SURREAL_FONTS.sans} fontWeight="bold" letterSpacing="1">
                SEBERAPA LELAH = SEBERAPA BERHARGA?
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 3: PSYCHOLOGY — RESTING GUILT & BATERAI MANUSIA (1385 - 2105)       */}
      {/* ===================================================================== */}
      {act3Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act3Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 250,
              left: 80,
              right: 80,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 16, color: "#F5BE7C", letterSpacing: 3, fontWeight: "bold" }}>
              PSIKOLOGI PRODUKTIVITAS
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 44, color: "#F7F2E8", marginTop: 10 }}>
              The Chronic Fatigue Falsehood
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 17, color: "#8EA8C3", marginTop: 12, maxWidth: 820, lineHeight: 1.5 }}>
              Keyakinan keliru bahwa kita baru berhak bernapas setelah tubuh benar-benar tumbang.
            </div>
          </div>

          {/* Minimalist Battery Comparison Diagram */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Battery Frame */}
              <g transform="translate(420, 650)">
                <rect x="0" y="0" width="240" height="110" rx="16" fill="rgba(18, 25, 34, 0.9)" stroke="#8EA8C3" strokeWidth="4" />
                <rect x="240" y="32" width="16" height="46" rx="4" fill="#8EA8C3" />

                {/* Low Battery Indicator Flashing */}
                {(() => {
                  const pulse = Math.sin(frame * 0.2) > 0 ? 0.9 : 0.4;
                  return (
                    <>
                      <rect x="12" y="12" width="45" height="86" rx="8" fill="url(#battery-fill)" opacity={pulse} />
                      <text x="140" y="65" fill="#E06D53" fontSize="26" fontFamily={SURREAL_FONTS.sans} fontWeight="bold">
                        5%
                      </text>
                    </>
                  );
                })()}
              </g>

              {/* Warning Text */}
              <text x="540" y="810" textAnchor="middle" fill="#E06D53" fontSize="15" fontFamily={SURREAL_FONTS.sans} letterSpacing="1.5" fontWeight="bold">
                ⚠️ CRITICAL LEVEL: FORCED EXHAUSTION
              </text>

              {/* Insight Pill */}
              <rect x="310" y="940" width="460" height="44" rx="22" fill="rgba(18, 25, 34, 0.95)" stroke="#F5BE7C" strokeWidth="1.2" />
              <text x="540" y="967" textAnchor="middle" fill="#F7F2E8" fontSize="14" fontFamily={SURREAL_FONTS.sans} letterSpacing="1">
                HARGA DIRIMU BUKAN HASIL KERJAMU
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 4: THE REFRAME — BUSUR PANAH YANG DIKENDURKAN (2105 - 2665)         */}
      {/* ===================================================================== */}
      {act4Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act4Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 250,
              left: 70,
              right: 70,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 16, color: "#F5BE7C", letterSpacing: 3, fontWeight: "bold" }}>
              THE REFRAME
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 40, color: "#F7F2E8", marginTop: 10, maxWidth: 900, lineHeight: 1.35 }}>
              Bahkan Busur Panah Harus Dikendurkan Agar Tidak Putus.
            </div>
          </div>

          {/* Visual: Ancient Archery Bow Relaxes & Nature Leaf */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Wooden Bow Limb */}
              <g transform="translate(540, 720)">
                <path
                  d="M -160 0 Q 0 -120 160 0"
                  fill="none"
                  stroke="#D97F3E"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                {/* Bowstring relaxing */}
                <line
                  x1="-160"
                  y1="0"
                  x2="160"
                  y2="0"
                  stroke="#F7F2E8"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                  opacity="0.85"
                />
                {/* Golden spark at center */}
                <circle cx="0" cy="0" r="6" fill="#F5BE7C" />
              </g>

              {/* Autumn Leaf drifting down peacefully */}
              <g transform={`translate(540, ${620 + ((frame * 1.5) % 320)})`}>
                <ellipse cx="0" cy="0" rx="14" ry="7" fill="#F5BE7C" transform={`rotate(${frame * 1.2})`} opacity="0.8" />
              </g>

              {/* Callout Pill */}
              <rect x="330" y="930" width="420" height="42" rx="21" fill="rgba(18, 25, 34, 0.95)" stroke="#F5BE7C" strokeWidth="1.2" />
              <text x="540" y="956" textAnchor="middle" fill="#F7F2E8" fontSize="14" fontFamily={SURREAL_FONTS.sans} letterSpacing="1">
                ISTIRAHAT ADALAH HAK BIOLOGIS
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 5: DIGITAL THERAPY — MELETAKKAN BEBAN & IZIN REHAT (2665 - 3365)    */}
      {/* ===================================================================== */}
      {act5Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Opacity, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: 250,
              left: 70,
              right: 70,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: SURREAL_FONTS.sans, fontSize: 16, color: "#F5BE7C", letterSpacing: 3, fontWeight: "bold" }}>
              LANGKAH PEMULIHAN
            </div>
            <div style={{ fontFamily: SURREAL_FONTS.serif, fontSize: 40, color: "#F7F2E8", marginTop: 10, maxWidth: 900, lineHeight: 1.35 }}>
              Dunia Tidak Akan Runtuh Hanya Karena Lu Memejamkan Mata Sejenak.
            </div>
          </div>

          {/* Visual: Stickman peacefully sitting by window, burden placed down */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              {/* Floor line */}
              <line x1="200" y1="1080" x2="880" y2="1080" stroke="rgba(247, 242, 232, 0.25)" strokeWidth="2" />

              {/* Wooden Chair / Bench */}
              <line x1="480" y1="920" x2="620" y2="920" stroke="#18202A" strokeWidth="14" strokeLinecap="round" />
              <line x1="500" y1="920" x2="500" y2="1080" stroke="#121720" strokeWidth="8" strokeLinecap="round" />
              <line x1="600" y1="920" x2="600" y2="1080" stroke="#121720" strokeWidth="8" strokeLinecap="round" />

              {/* Heavy Burden Box placed down on the floor */}
              <rect x="360" y="1010" width="80" height="65" rx="8" fill="#18202A" stroke="#52657A" strokeWidth="2" />
              <text x="400" y="1048" textAnchor="middle" fill="#8EA8C3" fontSize="12" fontFamily={SURREAL_FONTS.sans}>
                BEBAN
              </text>

              {/* Stickman Sitting Relaxed, breathing softly */}
              {(() => {
                const calmBreath = Math.sin(frame * 0.05) * 2;
                return (
                  <g transform={`translate(550, ${calmBreath})`}>
                    <line x1="0" y1="915" x2="35" y2="915" stroke="#141A23" strokeWidth="26" strokeLinecap="round" />
                    <line x1="35" y1="915" x2="35" y2="1080" stroke="#141A23" strokeWidth="22" strokeLinecap="round" />
                    {/* Torso straight & relaxed */}
                    <line x1="0" y1="750" x2="0" y2="915" stroke="#141A23" strokeWidth="34" strokeLinecap="round" />
                    {/* Head */}
                    <circle cx="0" cy="680" r="28" fill="#141A23" />
                    {/* Arms resting gently on thighs */}
                    <path d="M 0 765 L 25 825 L 30 905" fill="none" stroke="#141A23" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                );
              })()}

              {/* Warm Golden Dawn Light Spreading */}
              <ellipse cx="650" cy="1075" rx="220" ry="25" fill="rgba(245, 190, 124, 0.2)" />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 6: CLOSING MESSAGE — BERDAMAI DENGAN KETENANGAN (3365 - 3780)      */}
      {/* ===================================================================== */}
      {act6Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: act6Opacity, pointerEvents: "none" }}>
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
              Belajarlah untuk Berdamai dengan Ketenangan.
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
              Lu tidak perlu membuktikan apa pun saat sedang memulihkan diri.
            </div>
          </div>

          {/* Stickman standing freely at dawn horizon */}
          <svg width="1080" height="1920" style={{ position: "absolute", top: 0, left: 0 }}>
            <g transform={`translate(0, ${stageY - 1080})`}>
              <line x1="120" y1="1080" x2="960" y2="1080" stroke="rgba(245, 190, 124, 0.45)" strokeWidth="2" />
              <g transform="translate(540, 0)">
                <line x1="-15" y1="880" x2="-25" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="15" y1="880" x2="25" y2="1080" stroke="#141A23" strokeWidth="24" strokeLinecap="round" />
                <line x1="0" y1="720" x2="0" y2="880" stroke="#141A23" strokeWidth="36" strokeLinecap="round" />
                <circle cx="0" cy="650" r="30" fill="#141A23" />
                <path d="M 0 740 Q 60 760 110 740" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" />
                <path d="M 0 740 Q -60 760 -110 740" fill="none" stroke="#141A23" strokeWidth="20" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ===================================================================== */}
      {/* ACT 7: DEDICATED OFFICIAL AOERVERSE CLOSING OUTRO (3780 - 4080)        */}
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
          <AOERVERSEMinimalLockup frame={frame - 3780} scale={1.15} />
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
      <Sequence from={AOERVERSE_027_CONFIG.audio.vo01.from} durationInFrames={AOERVERSE_027_CONFIG.audio.vo01.duration}>
        <Audio src={staticFile("assets/aoerverse027/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_027_CONFIG.audio.vo02.from} durationInFrames={AOERVERSE_027_CONFIG.audio.vo02.duration}>
        <Audio src={staticFile("assets/aoerverse027/audio/vo-02-toxic-productivity.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_027_CONFIG.audio.vo03.from} durationInFrames={AOERVERSE_027_CONFIG.audio.vo03.duration}>
        <Audio src={staticFile("assets/aoerverse027/audio/vo-03-psychology.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_027_CONFIG.audio.vo04.from} durationInFrames={AOERVERSE_027_CONFIG.audio.vo04.duration}>
        <Audio src={staticFile("assets/aoerverse027/audio/vo-04-reframe.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_027_CONFIG.audio.vo05.from} durationInFrames={AOERVERSE_027_CONFIG.audio.vo05.duration}>
        <Audio src={staticFile("assets/aoerverse027/audio/vo-05-therapy.wav")} volume={1.0} />
      </Sequence>

      <Sequence from={AOERVERSE_027_CONFIG.audio.vo06.from} durationInFrames={AOERVERSE_027_CONFIG.audio.vo06.duration}>
        <Audio src={staticFile("assets/aoerverse027/audio/vo-06-closing.wav")} volume={1.0} />
      </Sequence>

      {/* Official Outro VO: Synchronized strictly when logo appears at frame 3800 */}
      <Sequence from={AOERVERSE_027_CONFIG.audio.vo07.from} durationInFrames={AOERVERSE_027_CONFIG.audio.vo07.duration}>
        <Audio src={staticFile("assets/aoerverse027/audio/vo-07-aoerverse-beyond.wav")} volume={1.0} />
      </Sequence>

      {/* 2. Signature Scott Buckley Piano Track ("Elementary") */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 60], [0, 0.22], clamp);
            const fadeOut = interpolate(f, [4000, 4080], [0.22, 0], clamp);
            return Math.min(fadeIn, fadeOut);
          }}
        />
      )}

      {/* 3. Deep Calming Room Ambience */}
      <Audio
        src={staticFile("assets/aoerverse007/audio/ambience-gentle-wind.wav")}
        volume={0.1}
        loop
      />

      {/* 4. Musical Pluck & Soft Transition SFX */}
      <Sequence from={20} durationInFrames={40}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={745} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={1385} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-soft-resolve.wav")} volume={0.3} />
      </Sequence>

      <Sequence from={2105} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={2665} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-silky-transition.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={3365} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.3} />
      </Sequence>

      {/* Outro Logo Lockup Chime */}
      <Sequence from={3800} durationInFrames={60}>
        <Audio src={staticFile("assets/shared/sfx/sfx-warm-chime.wav")} volume={0.32} />
      </Sequence>

      {showSafeZoneGuide && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
