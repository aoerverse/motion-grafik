import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  GraceeAdultV3,
  GraceeV3,
  IanAdultV3,
  IanV3,
  RandyV3,
} from "../shared/AOERDramaV3";
import {
  AVBedroomMirrorV3,
  AVCafeteriaV3,
  AVCorridorV3,
  AVModernCafeV3,
  AVMorningParkV3,
  AVRainyClassroomV3,
  AVSchoolCourtyardV3,
  AVSidewalkLonelyV3,
} from "../shared/AOERDramaEnvsV3";
import {
  MobileGalleryPopup,
  MobileSubtitleBar,
} from "../shared/StylizedDrama2D";
import { AOERVERSEMinimalLockup } from "../shared/Surreal2D";
import {
  DialogCue,
  UNSEEN_LOVE_DIALOG_BY_ID,
  UNSEEN_LOVE_DIALOG_CUES,
  UNSEEN_LOVE_DIALOG_TOTAL_FRAMES,
} from "../shared/unseenLoveFullDialogTiming";

const TOTAL = UNSEEN_LOVE_DIALOG_TOTAL_FRAMES;
const C = UNSEEN_LOVE_DIALOG_BY_ID;

// Exact act boundaries derived dynamically from the character-only dialog schedule
const ACT1A_END = C["a1-07-gra"].endFrame + 22;
const ACT1B_END = ACT1A_END + 135;
const ACT2_END = C["a2-06-gra"].endFrame + 24;
const ACT3_END = C["a3-07-gra"].endFrame + 28;
const ACT4A_END = ACT3_END + 165;
const ACT4B_END = C["a4-03-ian-mono"].endFrame + 55;
const ACT5_END = ACT4B_END + 275;
const ACT6_END = C["a6-10-ian"].endFrame + 24;
const OUTRO_START = TOTAL - 105;

function windowOp(frame: number, start: number, end: number, fade = 18): number {
  if (frame < start - fade || frame > end + fade) return 0;
  const fadeIn =
    start === 0
      ? 1
      : interpolate(frame, [start - fade, start + 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const fadeOut =
    end >= TOTAL - 10
      ? 1
      : interpolate(frame, [end - 4, end + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fadeIn * fadeOut;
}

function getSpeechState(frame: number): {
  ianMouth: number;
  graceeMouth: number;
  activeCue: DialogCue | null;
} {
  for (const cue of UNSEEN_LOVE_DIALOG_CUES) {
    if (frame >= cue.startFrame && frame < cue.endFrame) {
      const idx = Math.min(
        cue.mouthCurve.length - 1,
        Math.max(0, frame - cue.startFrame)
      );
      const val = cue.mouthCurve[idx] || 0;
      return {
        ianMouth: cue.speaker === "ian" ? val : 0,
        graceeMouth: cue.speaker === "gracee" ? val : 0,
        activeCue: cue,
      };
    }
  }
  return { ianMouth: 0, graceeMouth: 0, activeCue: null };
}

const ChapterCard: React.FC<{
  title: string;
  subtitle?: string;
  opacity: number;
}> = ({ title, subtitle, opacity }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: 170,
        opacity,
        padding: "20px 28px",
        backgroundColor: "rgba(18, 24, 36, 0.84)",
        borderLeft: "5px solid #D4A857",
        borderRadius: "0 14px 14px 0",
        boxShadow: "0 14px 36px rgba(0, 0, 0, 0.35)",
      }}
    >
      <div
        style={{
          fontFamily: "'Inter', 'Segoe UI', sans-serif",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 3.5,
          color: "#D4A857",
          textTransform: "uppercase",
        }}
      >
        {subtitle || "AOERVERSE DRAMA"}
      </div>
      <div
        style={{
          fontFamily: "'Inter', 'Segoe UI', sans-serif",
          fontSize: 38,
          fontWeight: 800,
          color: "#FAF7F0",
          marginTop: 6,
          letterSpacing: 0.8,
        }}
      >
        {title}
      </div>
    </div>
  );
};

export const UnseenLoveFull: React.FC = () => {
  const frame = useCurrentFrame();
  const speech = getSpeechState(frame);

  // Soft Piano BGM: slightly richer during silent visual storytelling beats, gentle under dialog
  const bgmBaseVol = speech.activeCue ? 0.095 : 0.16;
  const bgmFadeOut = interpolate(frame, [TOTAL - 105, TOTAL - 10], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgmVol = bgmBaseVol * bgmFadeOut;

  // Scene opacities
  const act1aOp = windowOp(frame, 0, ACT1A_END);
  const act1bOp = windowOp(frame, ACT1A_END, ACT1B_END);
  const act2Op = windowOp(frame, ACT1B_END, ACT2_END);
  const act3Op = windowOp(frame, ACT2_END, ACT3_END);
  const act4aOp = windowOp(frame, ACT3_END, ACT4A_END);
  const act4bOp = windowOp(frame, ACT4A_END, ACT4B_END);
  const act5Op = windowOp(frame, ACT4B_END, ACT5_END);
  const act6Op = windowOp(frame, ACT5_END, ACT6_END);
  const act7Op = windowOp(frame, ACT6_END, OUTRO_START + 12);
  const outroOp = interpolate(frame, [OUTRO_START, OUTRO_START + 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // ACT 1A — CORRIDOR MORNING
  // =========================================================================
  const a1CallStart = C["a1-02-gra"].startFrame;
  const a1IanReply = C["a1-04-ian"].startFrame;
  const a1TitleOp =
    interpolate(frame, [10, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [85, 110], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const a1IanX = interpolate(frame, [0, a1CallStart - 5], [160, 340], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const a1GraceeX = interpolate(frame, [a1CallStart - 5, a1IanReply - 5], [1160, 740], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const a1CamScale = speech.activeCue ? 1.07 : 1.01;
  const a1CamOrigin =
    speech.activeCue?.speaker === "gracee"
      ? "72% 62%"
      : speech.activeCue?.speaker === "ian"
        ? "30% 62%"
        : "50% 60%";

  // =========================================================================
  // ACT 1B — COURTYARD WALK TOGETHER (Silent Visual Beat)
  // =========================================================================
  const a1bWalkX = interpolate(frame, [ACT1A_END, ACT1B_END], [220, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // ACT 2 — CAFETERIA & RANDY
  // =========================================================================
  const a2GraAsk = C["a2-03-gra"].startFrame;
  const a2IanPauseStart = C["a2-03-gra"].endFrame;
  const a2IanReply = C["a2-05-ian"].startFrame;
  const a2RandyOpacity =
    interpolate(frame, [ACT1B_END + 10, ACT1B_END + 35], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [a2GraAsk - 10, a2GraAsk + 20], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const a2CamScale =
    speech.activeCue?.speaker === "gracee"
      ? 1.06
      : speech.activeCue?.speaker === "ian" ||
          (frame >= a2IanPauseStart && frame < C["a2-05-ian"].endFrame)
        ? 1.1
        : 1.02;
  const a2CamOrigin =
    speech.activeCue?.speaker === "gracee"
      ? "32% 66%"
      : speech.activeCue?.speaker === "ian" ||
          (frame >= a2IanPauseStart && frame < C["a2-05-ian"].endFrame)
        ? "72% 66%"
        : "50% 62%";

  // =========================================================================
  // ACT 3 — RAINY CLASSROOM HEARTBREAK
  // =========================================================================
  const a3GraEnter = C["a3-02-gra"].startFrame;
  const a3ConfessEnd = C["a3-04-gra"].endFrame;
  const a3IanForceSmile = C["a3-06-ian"].startFrame;
  const a3GraceeX = interpolate(frame, [ACT2_END + 30, a3GraEnter - 4], [1160, 725], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const a3FreezeTint = interpolate(
    frame,
    [a3ConfessEnd - 4, a3ConfessEnd + 24, a3IanForceSmile - 12, a3IanForceSmile + 18],
    [0, 0.36, 0.36, 0.14],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const a3PushIn = interpolate(frame, [a3ConfessEnd, a3IanForceSmile], [1.03, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // ACT 4A — LONELY SIDEWALK + RANDY & GRACEE AT MOTORBIKE (Silent Visual Beat)
  // =========================================================================
  const a4IanWalkX = interpolate(frame, [ACT3_END, ACT4A_END], [120, 470], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // ACT 5 — 3 YEARS LATER GLOW-UP MONTAGE (Silent Visual Beat)
  // =========================================================================
  const a5TitleOp =
    interpolate(frame, [ACT4B_END + 8, ACT4B_END + 28], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [ACT4B_END + 88, ACT4B_END + 115], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const a5IsJogging = frame < ACT4B_END + 145;
  const a5GalleryStart = ACT4B_END + 165;
  const a5GalleryOp =
    interpolate(frame, [a5GalleryStart, a5GalleryStart + 22], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [ACT5_END - 24, ACT5_END - 4], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // =========================================================================
  // ACT 6 — 4 YEARS LATER MODERN CAFE
  // =========================================================================
  const a6GraCall = C["a6-02-gra"].startFrame;
  const a6IanGreet = C["a6-04-ian"].startFrame;
  const a6SitStart = C["a6-06-ian"].endFrame + 24;
  const a6TitleOp =
    interpolate(frame, [ACT5_END + 8, ACT5_END + 26], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [a6GraCall - 20, a6GraCall], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const a6Seated = frame >= a6SitStart;
  const a6IanWalkInX = interpolate(frame, [ACT5_END, a6GraCall - 6], [200, 400], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const a6CamScale = speech.activeCue ? 1.07 : 1.02;
  const a6CamOrigin =
    speech.activeCue?.speaker === "gracee"
      ? "70% 62%"
      : speech.activeCue?.speaker === "ian"
        ? "32% 62%"
        : "50% 60%";

  // =========================================================================
  // ACT 7 — WALKING OUT GLASS CAFE DOOR (Silent Visual Ending)
  // =========================================================================
  const a7IanOutX = interpolate(frame, [ACT6_END, OUTRO_START - 12], [450, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#141A24", overflow: "hidden" }}>
      {/* Soft Piano BGM (Zero Narrator!) */}
      <Audio
        src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
        volume={bgmVol}
      />

      {/* Character Dialog & Monolog Clips ONLY (Ian & Gracee) */}
      {UNSEEN_LOVE_DIALOG_CUES.map((cue) => (
        <Sequence key={cue.id} from={cue.startFrame} durationInFrames={cue.durationFrames + 6}>
          <Audio
            src={staticFile(`assets/unseen-love-full/audio/${cue.file}`)}
            volume={cue.mode === "monolog" ? 0.94 : 1.0}
          />
        </Sequence>
      ))}

      {/* =====================================================================
          ACT 1A — KORIDOR PAGI
      ===================================================================== */}
      {act1aOp > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: act1aOp,
            transform: `scale(${a1CamScale})`,
            transformOrigin: a1CamOrigin,
          }}
        >
          <AVCorridorV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3
              x={a1IanX}
              y={1445}
              scale={1.85}
              facing="right"
              view={frame < a1CallStart - 5 ? "side" : "front"}
              pose={frame < a1CallStart - 5 ? "walk" : "book"}
              expression={
                frame >= a1CallStart && frame < a1IanReply
                  ? "surprised"
                  : frame >= a1IanReply
                    ? "smile"
                    : "shy"
              }
              lookX={frame >= a1CallStart ? 6 : 0}
              mouthOpen={speech.ianMouth}
              reaction={
                frame >= a1CallStart && frame < a1CallStart + 45
                  ? "exclaim"
                  : frame >= C["a1-06-ian"].startFrame && frame < C["a1-06-ian"].endFrame
                    ? "sweat"
                    : "none"
              }
              frame={frame}
            />
            {frame >= a1CallStart - 5 && (
              <GraceeV3
                x={a1GraceeX}
                y={1445}
                scale={1.82}
                facing="left"
                view={frame < a1IanReply - 8 ? "side" : "front"}
                pose={
                  frame < a1IanReply - 8
                    ? "walk"
                    : frame < C["a1-05-gra"].startFrame
                      ? "wave"
                      : "idle"
                }
                expression={
                  frame >= C["a1-05-gra"].startFrame && frame < C["a1-06-ian"].startFrame
                    ? "laugh"
                    : "cheerful"
                }
                lookX={-6}
                mouthOpen={speech.graceeMouth}
                reaction={frame >= a1CallStart && frame < a1IanReply ? "music" : "none"}
                frame={frame}
              />
            )}
          </svg>
          <ChapterCard title="THE UNSEEN SIDE OF LOVE" subtitle="AOERVERSE DRAMA" opacity={a1TitleOp} />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          ACT 1B — COURTYARD WALK TOGETHER (Pure Visual Storytelling)
      ===================================================================== */}
      {act1bOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act1bOp }}>
          <AVSchoolCourtyardV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3
              x={a1bWalkX}
              y={1435}
              scale={1.82}
              facing="right"
              view="side"
              pose="walk"
              expression="smile"
              mouthOpen={0}
              reaction="heart"
              frame={frame}
            />
            <GraceeV3
              x={a1bWalkX + 235}
              y={1435}
              scale={1.8}
              facing="right"
              view="side"
              pose="walk"
              expression="cheerful"
              mouthOpen={0}
              reaction="music"
              frame={frame}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          ACT 2 — KANTIN SEKOLAH & HADIRNYA RANDY
      ===================================================================== */}
      {act2Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: act2Op,
            transform: `scale(${a2CamScale})`,
            transformOrigin: a2CamOrigin,
          }}
        >
          <AVCafeteriaV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            {a2RandyOpacity > 0.01 && (
              <g opacity={a2RandyOpacity}>
                <RandyV3 x={540} y={1020} scale={1.32} facing="left" view="front" pose="wave" frame={frame} />
              </g>
            )}

            <GraceeV3
              x={345}
              y={1525}
              scale={1.92}
              facing="right"
              view="front"
              pose="boba"
              expression={frame >= a2GraAsk ? "laugh" : "cheerful"}
              lookX={6}
              mouthOpen={speech.graceeMouth}
              reaction={frame >= a2GraAsk && frame < a2IanPauseStart ? "heart" : "none"}
              frame={frame}
            />
            <IanV3
              x={745}
              y={1525}
              scale={1.92}
              facing="left"
              view="front"
              pose="sit"
              backpack={false}
              expression={frame >= a2IanPauseStart ? "tired" : "shy"}
              lookX={frame >= a2IanPauseStart && frame < a2IanReply ? -2 : -6}
              mouthOpen={speech.ianMouth}
              frame={frame}
            />

            <rect x={0} y={1380} width={1080} height={46} fill="#B38353" stroke="#181C24" strokeWidth={4} />
            <rect x={0} y={1426} width={1080} height={500} fill="#8D643D" stroke="#181C24" strokeWidth={3} />
            <rect x={712} y={1315} width={44} height={65} rx={6} fill="#C68642" stroke="#181C24" strokeWidth={3.2} />
            <line x1={744} y1={1292} x2={730} y2={1358} stroke="#FAF7F0" strokeWidth={4} strokeLinecap="round" />
            <ellipse cx={345} cy={1355} rx={62} ry={16} fill="#F2D091" stroke="#181C24" strokeWidth={3} />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          ACT 3 — SORE MENDUNG DI KELAS: HEARTBREAK
      ===================================================================== */}
      {act3Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: act3Op,
            transform: `scale(${frame >= a3ConfessEnd && frame < a3IanForceSmile ? a3PushIn : 1.03})`,
            transformOrigin: frame >= a3ConfessEnd && frame < C["a3-06-ian"].endFrame ? "33% 62%" : "50% 60%",
          }}
        >
          <AVRainyClassroomV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanV3
              x={345}
              y={1445}
              scale={1.88}
              facing="right"
              view="front"
              pose="idle"
              expression={
                frame >= a3IanForceSmile
                  ? "smile"
                  : frame >= a3ConfessEnd
                    ? "tired"
                    : "shy"
              }
              lookX={frame >= a3ConfessEnd && frame < a3IanForceSmile ? 2 : 6}
              mouthOpen={speech.ianMouth}
              frame={frame}
            />
            {frame >= ACT2_END + 30 && (
              <GraceeV3
                x={a3GraceeX}
                y={1445}
                scale={1.85}
                facing="left"
                view={frame < a3GraEnter - 6 ? "side" : "front"}
                pose={frame < a3GraEnter - 6 ? "walk" : "wave"}
                expression={frame >= C["a3-04-gra"].startFrame ? "laugh" : "cheerful"}
                lookX={-6}
                mouthOpen={speech.graceeMouth}
                reaction={
                  frame >= C["a3-04-gra"].startFrame && frame < a3ConfessEnd + 25
                    ? "heart"
                    : "none"
                }
                frame={frame}
              />
            )}
          </svg>
          {a3FreezeTint > 0.01 && (
            <AbsoluteFill
              style={{
                backgroundColor: `rgba(14, 28, 52, ${a3FreezeTint})`,
                pointerEvents: "none",
              }}
            />
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          ACT 4A — TROTOAR SEPI + GRACEE & RANDY DI MOTOR (Pure Visual Beat)
      ===================================================================== */}
      {act4aOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act4aOp }}>
          <AVSidewalkLonelyV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <RandyV3 x={855} y={1320} scale={1.25} facing="left" view="front" pose="idle" varsity frame={frame} />
            <GraceeV3
              x={720}
              y={1322}
              scale={1.22}
              facing="right"
              view="front"
              pose="idle"
              expression="laugh"
              mouthOpen={0}
              reaction="music"
              frame={frame}
            />
            <IanV3
              x={a4IanWalkX}
              y={1495}
              scale={1.85}
              facing="right"
              view="side"
              pose="walk"
              expression="tired"
              mouthOpen={0}
              frame={frame}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          ACT 4B — KAMAR CERMIN TENGAH MALAM & MONOLOG BATIN IAN
      ===================================================================== */}
      {act4bOp > 0.001 && (
        <AbsoluteFill style={{ opacity: act4bOp }}>
          <AVBedroomMirrorV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <g opacity={0.42}>
              <IanV3
                x={730}
                y={1285}
                scale={1.58}
                facing="left"
                view="front"
                pose="idle"
                hoodie
                backpack={false}
                expression={frame >= C["a4-03-ian-mono"].startFrame ? "shy" : "tired"}
                mouthOpen={speech.ianMouth * 0.4}
                frame={frame}
              />
            </g>
            <IanV3
              x={365}
              y={1495}
              scale={1.92}
              facing="right"
              view="front"
              pose="idle"
              hoodie
              backpack={false}
              expression={frame >= C["a4-03-ian-mono"].startFrame ? "shy" : "tired"}
              lookX={6}
              mouthOpen={speech.ianMouth}
              frame={frame}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          ACT 5 — TIGA TAHUN BERLALU: GLOW-UP & HEALING (Pure Visual Montage)
      ===================================================================== */}
      {act5Op > 0.001 && (
        <AbsoluteFill style={{ opacity: act5Op }}>
          <AVMorningParkV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <IanAdultV3
              x={540}
              y={1480}
              scale={1.92}
              facing="right"
              view={a5IsJogging ? "side" : "front"}
              pose={a5IsJogging ? "jog" : "idle"}
              outfit={a5IsJogging ? "jogging" : "casual"}
              expression={frame >= a5GalleryStart ? "peaceful" : "calm"}
              mouthOpen={0}
              frame={frame}
            />
          </svg>
          <ChapterCard title="TIGA TAHUN BERLALU" subtitle="MEMBANGUN DIRI" opacity={a5TitleOp} />
          {a5GalleryOp > 0.01 && (
            <MobileGalleryPopup
              opacity={a5GalleryOp}
              scale={interpolate(frame, [a5GalleryStart, a5GalleryStart + 24], [0.92, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />
          )}
        </AbsoluteFill>
      )}

      {/* =====================================================================
          ACT 6 — EMPAT TAHUN KEMUDIAN: KAFE PUSAT KOTA
      ===================================================================== */}
      {act6Op > 0.001 && (
        <AbsoluteFill
          style={{
            opacity: act6Op,
            transform: `scale(${a6CamScale})`,
            transformOrigin: a6CamOrigin,
          }}
        >
          <AVModernCafeV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            {!a6Seated ? (
              <g>
                <IanAdultV3
                  x={a6IanWalkInX}
                  y={1470}
                  scale={1.88}
                  facing="right"
                  view={frame < a6GraCall - 4 ? "side" : "front"}
                  pose={frame < a6GraCall - 4 ? "walk" : "idle"}
                  outfit="cafe"
                  expression={frame >= a6IanGreet ? "warm" : "calm"}
                  lookX={6}
                  mouthOpen={speech.ianMouth}
                  frame={frame}
                />
                {frame >= a6GraCall - 8 && (
                  <GraceeAdultV3
                    x={740}
                    y={1470}
                    scale={1.84}
                    facing="left"
                    pose="idle"
                    expression={frame < C["a6-06-ian"].startFrame ? "surprised" : "warm"}
                    lookX={-6}
                    mouthOpen={speech.graceeMouth}
                    frame={frame}
                  />
                )}
              </g>
            ) : (
              <g>
                <IanAdultV3
                  x={340}
                  y={1525}
                  scale={1.92}
                  facing="right"
                  view="front"
                  pose="sit"
                  outfit="cafe"
                  expression={frame >= C["a6-10-ian"].startFrame ? "warm" : "calm"}
                  lookX={6}
                  mouthOpen={speech.ianMouth}
                  frame={frame}
                />
                <GraceeAdultV3
                  x={745}
                  y={1525}
                  scale={1.9}
                  facing="left"
                  pose="sit"
                  expression={frame >= C["a6-08-gra"].startFrame ? "nostalgic" : "warm"}
                  lookX={-6}
                  mouthOpen={speech.graceeMouth}
                  frame={frame}
                />
                <rect x={0} y={1380} width={1080} height={44} fill="#8C623E" stroke="#181C24" strokeWidth={4} />
                <rect x={0} y={1424} width={1080} height={500} fill="#66452B" stroke="#181C24" strokeWidth={3} />
                <rect x={355} y={1330} width={44} height={50} rx={8} fill="#FAF7F0" stroke="#181C24" strokeWidth={3} />
                <rect x={685} y={1330} width={44} height={50} rx={8} fill="#FAF7F0" stroke="#181C24" strokeWidth={3} />
              </g>
            )}
          </svg>
          <ChapterCard title="EMPAT TAHUN KEMUDIAN" subtitle="KAFE PUSAT KOTA" opacity={a6TitleOp} />
        </AbsoluteFill>
      )}

      {/* =====================================================================
          ACT 7 — PINTU KACA & PENUTUP (Pure Visual Ending)
      ===================================================================== */}
      {act7Op > 0.001 && (
        <AbsoluteFill style={{ opacity: act7Op }}>
          <AVModernCafeV3 frame={frame} />
          <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            <GraceeAdultV3
              x={290}
              y={1470}
              scale={1.82}
              facing="right"
              pose="idle"
              expression="quiet"
              lookX={7}
              mouthOpen={0}
              frame={frame}
            />
            <IanAdultV3
              x={a7IanOutX}
              y={1465}
              scale={1.8}
              facing="right"
              view="side"
              pose="walk"
              outfit="cafe"
              expression="calm"
              mouthOpen={0}
              frame={frame}
            />
          </svg>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          CHARACTER DIALOG SUBTITLES ONLY (Zero Narrator!)
      ===================================================================== */}
      {speech.activeCue && outroOp < 0.5 && (
        <MobileSubtitleBar
          speaker={speech.activeCue.speaker}
          text={speech.activeCue.text}
          isMonolog={speech.activeCue.mode === "monolog"}
        />
      )}

      {/* =====================================================================
          OFFICIAL AOERVERSE CLOSING LOCKUP
      ===================================================================== */}
      {outroOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: outroOp,
            backgroundColor: "#141A24",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 4,
              color: "#D4A857",
              marginBottom: 24,
            }}
          >
            THE UNSEEN SIDE OF LOVE
          </div>
          <AOERVERSEMinimalLockup />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
