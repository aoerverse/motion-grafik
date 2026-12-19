import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { AOER_V3_PALETTE } from "../shared/AOERCharacters2D";
import {
  AVBedroomMidnightV3,
  AVCafeteriaV3,
  AVClassroomV3,
  AVCorridorV3,
  AVSchoolCourtyardV3,
} from "../shared/AOERDramaEnvsV3";
import { GraceeV3, IanV3 } from "../shared/AOERDramaV3";
import {
  MobileChatBubble,
  MobileGalleryPopup,
  MobileSubtitleBar,
  MobileWhatsAppPopup,
} from "../shared/StylizedDrama2D";
import { EP01_SEGMENTS } from "../shared/unseenLoveEp01Timing";

export interface UnseenLoveEp01Props {
  enableMusic?: boolean;
}

interface ScheduledLine {
  id: string;
  speaker: "ian" | "gracee";
  mode: string;
  file: string;
  text: string;
  from: number;
  durationFrames: number;
  mouthCurve: number[];
}

const LINE_START_MAP: Record<string, number> = {
  "s1-01-gracee": 52,
  "s1-02-ian": 92,
  "s1-03-gracee": 162,
  "s1-04-ian": 228,
  "s1-05-gracee": 294,
  "s1-06-ian": 348,
  "s2-01-gracee": 452,
  "s2-02-ian": 480,
  "s2-03-gracee": 500,
  "s2-04-ian": 620,
  "s2-05-gracee": 684,
  "s2-06-ian": 716,
  "s2-07-gracee": 784,
  "s2-08-ian": 816,
  "s2-09-gracee": 838,
  "s2-10-ian": 914,
  "s3-01-gracee": 996,
  "s3-02-ian": 1110,
  "s3-03-gracee": 1170,
  "s3-04-ian": 1278,
  "s3-05-gracee": 1328,
  "s3-06-ian": 1398,
  "s4-01-gracee": 1520,
  "s4-02-ian": 1612,
  "s4-03-gracee": 1670,
  "s4-04-ian": 1758,
  "s4-05-ian-monolog": 1865,
  "s5-01-gracee": 2070,
  "s5-02-ian": 2126,
  "s5-03-gracee": 2158,
  "s5-04-ian": 2236,
  "s5-05-gracee": 2302,
  "s5-06-ian": 2382,
};

const LINE_TEXT_MAP: Record<string, string> = {
  "s1-01-gracee": "IANNN!",
  "s1-02-ian": "Apaan sih, pagi-pagi udah teriak.",
  "s1-03-gracee": "Lo udah ngerjain tugas matematika belum?",
  "s1-04-ian": "Belum aja udah nyari gue.",
  "s1-05-gracee": "Tolongin gue dong!",
  "s1-06-ian": "Dasar.",
  "s2-01-gracee": "Eh, Ian.",
  "s2-02-ian": "Hm?",
  "s2-03-gracee": "Menurut lo, gue cocok nggak kalau potong rambut pendek?",
  "s2-04-ian": "Kayaknya jangan deh.",
  "s2-05-gracee": "Kenapa?",
  "s2-06-ian": "Rambut panjang lo udah bagus.",
  "s2-07-gracee": "Serius?",
  "s2-08-ian": "Iya.",
  "s2-09-gracee": "HAHAHA, tumben muji.",
  "s2-10-ian": "Berisik.",
  "s3-01-gracee": "Ian, nanti pulang temenin gue ke toko buku, ya?",
  "s3-02-ian": "Kenapa nggak sama temen cewek lo?",
  "s3-03-gracee": "Males, mereka pasti lama milihnya.",
  "s3-04-ian": "Terus gue?",
  "s3-05-gracee": "Lo kan nggak banyak protes.",
  "s3-06-ian": "Enak aja.",
  "s4-01-gracee": "Good night, Ian. Jangan tidur terlalu malem!",
  "s4-02-ian": "Iya, cerewet.",
  "s4-03-gracee": "HAHAHA. Besok jangan telat!",
  "s4-04-ian": "Siap, bos.",
  "s4-05-ian-monolog": "Kalau setiap hari bisa kayak gini terus, kayaknya gue nggak bakal bosen.",
  "s5-01-gracee": "IAN! SINI!",
  "s5-02-ian": "Apaan?",
  "s5-03-gracee": "Nanti pulang sekolah temenin gue lagi, ya?",
  "s5-04-ian": "Lagi-lagi gue?",
  "s5-05-gracee": "Iya dong. Siapa lagi?",
  "s5-06-ian": "Ya udah.",
};

const SCHEDULED_LINES: ScheduledLine[] = EP01_SEGMENTS.map((seg) => ({
  ...seg,
  text: LINE_TEXT_MAP[seg.id] ?? "",
  from: LINE_START_MAP[seg.id] ?? 0,
}));

function getActiveSpeech(frame: number): {
  speaker: "ian" | "gracee" | null;
  text: string | null;
  isMonolog: boolean;
  ianMouth: number;
  graceeMouth: number;
} {
  for (const line of SCHEDULED_LINES) {
    const local = frame - line.from;
    if (local >= 0 && local < line.durationFrames) {
      const m = line.mouthCurve[local] ?? 0.25;
      const isMonolog = line.mode === "monolog";
      const isChatVoice = line.mode === "chat-voice";
      return {
        speaker: line.speaker,
        text: line.text,
        isMonolog,
        ianMouth: line.speaker === "ian" && !isMonolog ? m : 0,
        graceeMouth: line.speaker === "gracee" && !isChatVoice ? m : 0,
      };
    }
  }
  return { speaker: null, text: null, isMonolog: false, ianMouth: 0, graceeMouth: 0 };
}

export const UnseenLoveEp01: React.FC<UnseenLoveEp01Props> = ({
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const speech = getActiveSpeech(frame);

  // Scene dissolves
  const s1Op = interpolate(frame, [0, 16, 412, 434], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s2Op = interpolate(frame, [412, 434, 957, 979], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s3Op = interpolate(frame, [957, 979, 1472, 1496], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s4Op = interpolate(frame, [1472, 1496, 2032, 2054], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s5Op = interpolate(frame, [2032, 2054, 2494, 2520], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // SCENE 1 — HALAMAN SEKOLAH (0 - 434)
  // =========================================================================
  const s1TitleOp = interpolate(frame, [6, 18, 42, 54], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s1WalkEnd = frame >= 365;
  const s1IanX =
    frame < 55
      ? interpolate(frame, [0, 55], [220, 355], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : !s1WalkEnd
        ? 355
        : interpolate(frame, [365, 434], [355, 635], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s1GraceeX =
    frame < 55
      ? 815
      : !s1WalkEnd
        ? interpolate(frame, [55, 130], [815, 725], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        : interpolate(frame, [365, 434], [725, 920], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // Smooth camera framing zoom onto active speaker in Scene 1
  const s1CamScale =
    frame >= 52 && frame < 346
      ? speech.speaker === "gracee" || speech.speaker === "ian"
        ? 1.18
        : 1.08
      : 1.0;
  const s1CamOrigin =
    frame >= 52 && frame < 346
      ? speech.speaker === "gracee"
        ? "68% 68%"
        : speech.speaker === "ian"
          ? "34% 68%"
          : "50% 68%"
      : "50% 68%";

  // =========================================================================
  // SCENE 2 — RUANG KELAS (412 - 979)
  // =========================================================================
  const s2CamScale =
    frame >= 496 && frame < 965
      ? speech.speaker === "gracee" || speech.speaker === "ian"
        ? 1.24
        : 1.12
      : 1.04;
  const s2CamOrigin =
    speech.speaker === "gracee"
      ? "68% 66%"
      : speech.speaker === "ian"
        ? "34% 66%"
        : "50% 66%";

  // =========================================================================
  // SCENE 3 — KANTIN SEKOLAH (957 - 1496)
  // =========================================================================
  const s3CamScale =
    frame >= 996 && frame < 1435
      ? speech.speaker === "gracee" || speech.speaker === "ian"
        ? 1.22
        : 1.1
      : 1.04;
  const s3CamOrigin =
    speech.speaker === "gracee"
      ? "34% 66%"
      : speech.speaker === "ian"
        ? "68% 66%"
        : "50% 66%";

  // =========================================================================
  // SCENE 4 — KAMAR IAN 22:30 (1472 - 2054)
  // =========================================================================
  const s4WaOp = interpolate(frame, [1508, 1524, 1814, 1834], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s4GalOp = interpolate(frame, [1828, 1848, 2002, 2028], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s4IanX = interpolate(frame, [1814, 1846], [330, 540], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s4IanScale = interpolate(frame, [1814, 1990], [2.25, 2.52], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s4Messages: MobileChatBubble[] = [
    {
      id: "wa1",
      sender: "gracee",
      text: "Good night, Ian. Jangan tidur terlalu malem!",
      time: "22:30",
      showAtFrame: 1516,
    },
    {
      id: "wa2",
      sender: "ian",
      text: "Iya, cerewet.",
      time: "22:30",
      showAtFrame: 1608,
    },
    {
      id: "wa3",
      sender: "gracee",
      text: "HAHAHA. Besok jangan telat!",
      time: "22:31",
      showAtFrame: 1668,
    },
    {
      id: "wa4",
      sender: "ian",
      text: "Siap, bos.",
      time: "22:31",
      showAtFrame: 1756,
    },
    {
      id: "wa5",
      sender: "gracee",
      text: "sticker",
      time: "22:31",
      showAtFrame: 1786,
      isSticker: true,
    },
  ];

  // =========================================================================
  // SCENE 5 — KORIDOR SEKOLAH PAGI & ENDING WALK (2032 - 2520)
  // =========================================================================
  const s5WalkEnd = frame >= 2390;
  const s5IanX =
    frame < 2120
      ? interpolate(frame, [2040, 2120], [180, 360], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : !s5WalkEnd
        ? 360
        : interpolate(frame, [2390, 2520], [360, 680], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s5GraceeX = !s5WalkEnd
    ? 725
    : interpolate(frame, [2390, 2520], [725, 955], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s5CamScale =
    !s5WalkEnd && (speech.speaker === "gracee" || speech.speaker === "ian") ? 1.18 : 1.02;
  const s5CamOrigin =
    !s5WalkEnd && speech.speaker === "gracee"
      ? "68% 68%"
      : !s5WalkEnd && speech.speaker === "ian"
        ? "34% 68%"
        : "50% 68%";

  return (
    <AbsoluteFill style={{ backgroundColor: AOER_V3_PALETTE.ink, overflow: "hidden" }}>
      {/* =====================================================================
          SCENE 1 — HALAMAN SEKOLAH, PAGI (0 - 434)
      ===================================================================== */}
      {s1Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: s1Op,
            transform: `scale(${s1CamScale})`,
            transformOrigin: s1CamOrigin,
          }}
        >
          <AVSchoolCourtyardV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3
              x={s1IanX}
              y={1435}
              scale={1.85}
              facing="right"
              view={frame < 55 || s1WalkEnd ? "side" : "front"}
              pose={frame < 55 || s1WalkEnd ? "walk" : "book"}
              expression={
                frame >= 340
                  ? "happy"
                  : frame >= 52 && frame < 110
                    ? "surprised"
                    : "shy"
              }
              lookX={frame >= 52 ? 6 : 0}
              mouthOpen={speech.ianMouth}
              reaction={
                frame >= 52 && frame < 92
                  ? "exclaim"
                  : frame >= 348 && frame < 395
                    ? "sweat"
                    : "none"
              }
              frame={frame}
            />
            <GraceeV3
              x={s1GraceeX}
              y={1432}
              scale={1.8}
              facing={s1WalkEnd ? "right" : "left"}
              view={s1WalkEnd ? "side" : "front"}
              pose={
                s1WalkEnd
                  ? "walk"
                  : frame >= 48 && frame < 115
                    ? "wave"
                    : "idle"
              }
              expression={frame >= 292 ? "laugh" : "cheerful"}
              lookX={-6}
              mouthOpen={speech.graceeMouth}
              reaction={frame >= 52 && frame < 95 ? "music" : "none"}
              frame={frame}
            />
          </svg>

          {s1TitleOp > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: 72,
                right: 72,
                top: 190,
                opacity: s1TitleOp,
                padding: "18px 26px",
                backgroundColor: "rgba(18, 24, 36, 0.84)",
                borderLeft: "5px solid #D4A857",
                borderRadius: "0 14px 14px 0",
              }}
            >
              <div
                style={{
                  fontFamily: "sans-serif",
                  fontSize: 18,
                  letterSpacing: 3.5,
                  color: "#F5BE7C",
                  fontWeight: 700,
                }}
              >
                THE UNSEEN SIDE OF LOVE · BAB 1
              </div>
              <div
                style={{
                  fontFamily: "serif",
                  fontSize: 34,
                  color: "#F9F5EE",
                  fontWeight: 700,
                  marginTop: 6,
                }}
              >
                The Boy Who Always Stayed
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 2 — RUANG KELAS, SIANG (412 - 979)
      ===================================================================== */}
      {s2Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: s2Op,
            transform: `scale(${s2CamScale})`,
            transformOrigin: s2CamOrigin,
          }}
        >
          <AVClassroomV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3
              x={350}
              y={1525}
              scale={1.96}
              facing="right"
              view="front"
              pose="sit"
              backpack={false}
              expression={
                frame >= 910
                  ? "blush"
                  : frame >= 716 && frame < 910
                    ? "smile"
                    : "shy"
              }
              lookX={frame >= 910 ? -8 : 8}
              mouthOpen={speech.ianMouth}
              reaction={frame >= 910 ? "sweat" : "none"}
              frame={frame}
            />
            <GraceeV3
              x={735}
              y={1522}
              scale={1.92}
              facing="right"
              view="front"
              pose={frame >= 496 && frame < 620 ? "touch_hair" : "sit"}
              backpack={false}
              expression={
                frame >= 836 && frame < 912
                  ? "laugh"
                  : frame >= 780 && frame < 836
                    ? "cheerful"
                    : "smile"
              }
              lookX={-8}
              mouthOpen={speech.graceeMouth}
              reaction={frame >= 838 && frame < 905 ? "music" : "none"}
              frame={frame}
            />

            {/* Foreground Classroom Desks & Open Book */}
            <rect x={-10} y={1380} width={1100} height={34} fill="#C69462" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
            <rect x={-10} y={1414} width={1100} height={516} fill="#8C643E" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
            <rect x={245} y={1354} width={190} height={26} rx={4} fill="#FAF7F0" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.5} />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 3 — KANTIN SEKOLAH (957 - 1496)
      ===================================================================== */}
      {s3Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: s3Op,
            transform: `scale(${s3CamScale})`,
            transformOrigin: s3CamOrigin,
          }}
        >
          <AVCafeteriaV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <GraceeV3
              x={350}
              y={1522}
              scale={1.92}
              facing="right"
              view="front"
              pose="boba"
              backpack={false}
              expression={frame >= 1425 ? "laugh" : "cheerful"}
              lookX={8}
              mouthOpen={speech.graceeMouth}
              reaction={frame >= 1425 ? "music" : "none"}
              frame={frame}
            />
            <IanV3
              x={735}
              y={1525}
              scale={1.96}
              facing="right"
              view="front"
              pose="sit"
              backpack={false}
              expression={frame >= 1395 ? "happy" : frame >= 1275 ? "smile" : "shy"}
              lookX={-8}
              mouthOpen={speech.ianMouth}
              frame={frame}
            />

            {/* Canteen Wooden Table & Steaming Noodle Bowls */}
            <rect x={-10} y={1380} width={1100} height={34} fill="#C69462" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
            <rect x={-10} y={1414} width={1100} height={516} fill="#966C43" stroke={AOER_V3_PALETTE.ink} strokeWidth={3.5} />
            {/* Left Bowl */}
            <path d="M 270 1380 L 420 1380 L 398 1344 L 292 1344 Z" fill="#FAF7F2" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
            <ellipse cx={345} cy={1344} rx={52} ry={10} fill="#E5B970" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
            {/* Right Bowl */}
            <path d="M 660 1380 L 810 1380 L 788 1344 L 682 1344 Z" fill="#FAF7F2" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.8} />
            <ellipse cx={735} cy={1344} rx={52} ry={10} fill="#E5B970" stroke={AOER_V3_PALETTE.ink} strokeWidth={2.2} />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 4 — KAMAR IAN, MALAM 22:30 (1472 - 2054)
      ===================================================================== */}
      {s4Op > 0.001 && (
        <AbsoluteFill style={{ opacity: s4Op }}>
          <AVBedroomMidnightV3 frame={frame} />

          {/* Night Clock 22:30 */}
          <div
            style={{
              position: "absolute",
              left: 54,
              top: 96,
              padding: "10px 22px",
              borderRadius: 14,
              backgroundColor: "rgba(12, 18, 30, 0.84)",
              border: "2px solid rgba(130, 185, 240, 0.42)",
              color: "#B4D6F6",
              fontFamily: "monospace",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 3,
            }}
          >
            22:30
          </div>

          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3
              x={s4IanX}
              y={1495}
              scale={s4IanScale}
              facing="right"
              view="front"
              pose="phone"
              hoodie
              backpack={false}
              nightGlow
              expression={frame >= 1840 ? "happy" : "smile"}
              lookX={frame < 1825 ? 4 : 0}
              mouthOpen={speech.ianMouth}
              reaction={frame >= 1875 && frame < 1985 ? "heart" : "none"}
              frame={frame}
            />
          </svg>

          {s4WaOp > 0.01 && (
            <MobileWhatsAppPopup frame={frame} messages={s4Messages} opacity={s4WaOp} />
          )}

          {s4GalOp > 0.01 && (
            <MobileGalleryPopup
              opacity={s4GalOp}
              scale={interpolate(frame, [1828, 1852], [0.92, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 5 — KORIDOR SEKOLAH PAGI & AKHIR BAB 1 (2032 - 2520)
      ===================================================================== */}
      {s5Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: s5Op,
            transform: `scale(${s5CamScale})`,
            transformOrigin: s5CamOrigin,
          }}
        >
          <AVCorridorV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3
              x={s5IanX}
              y={1445}
              scale={1.85}
              facing="right"
              view={frame < 2120 || s5WalkEnd ? "side" : "front"}
              pose={frame < 2120 || s5WalkEnd ? "walk" : "idle"}
              expression={s5WalkEnd ? "happy" : "smile"}
              lookX={6}
              mouthOpen={speech.ianMouth}
              reaction={s5WalkEnd ? "heart" : "none"}
              frame={frame}
            />
            <GraceeV3
              x={s5GraceeX}
              y={1442}
              scale={1.8}
              facing={s5WalkEnd ? "right" : "left"}
              view={s5WalkEnd ? "side" : "front"}
              pose={
                s5WalkEnd
                  ? "walk"
                  : frame >= 2054 && frame < 2125
                    ? "wave"
                    : "idle"
              }
              expression={s5WalkEnd ? "laugh" : "cheerful"}
              lookX={-6}
              mouthOpen={speech.graceeMouth}
              reaction={s5WalkEnd || (frame >= 2070 && frame < 2120) ? "music" : "none"}
              frame={frame}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* BOLD MOBILE SUBTITLES */}
      <MobileSubtitleBar
        text={speech.text}
        speaker={speech.speaker}
        isMonolog={speech.isMonolog}
      />

      {/* AUDIO MIX — Soft Piano BGM + 2 Separate Character Voices (Puck & Sulafat) */}
      {enableMusic && (
        <Audio
          src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
          volume={(f) => {
            if (f >= 1472 && f <= 2035) return 0.085;
            if (f >= 2398) return interpolate(f, [2398, 2498, 2520], [0.13, 0.16, 0.02]);
            return 0.11;
          }}
        />
      )}

      <Sequence from={1516} durationInFrames={25}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.08} />
      </Sequence>
      <Sequence from={1608} durationInFrames={25}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.07} />
      </Sequence>
      <Sequence from={1668} durationInFrames={25}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.08} />
      </Sequence>
      <Sequence from={1756} durationInFrames={25}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.07} />
      </Sequence>
      <Sequence from={1786} durationInFrames={25}>
        <Audio src={staticFile("assets/shared/sfx/sfx-gentle-pluck.wav")} volume={0.08} />
      </Sequence>

      {SCHEDULED_LINES.map((line) => (
        <Sequence
          key={line.id}
          from={line.from}
          durationInFrames={line.durationFrames + 2}
        >
          <Audio
            src={staticFile(`assets/unseen-love-ep01/audio/${line.file}`)}
            volume={line.mode === "monolog" ? 0.92 : 0.98}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
