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
  BgBedroomRain,
  BgBusStopRain,
  BgClassroomMorning,
  ChibiBubble,
  FilmGrainOverlay,
  TimePill,
} from "../shared/ChibiSchool2D";
import { WebtoonNara, WebtoonRaka } from "../shared/WebtoonSchool2D";
import {
  CrowdPasserby,
  IbuNoteCard,
  IbuPhoneCallPopup,
  WebtoonBagas,
  WebtoonSinta,
} from "../shared/WebtoonFriends2D";
import { WEBTOON_JIWA_CUES } from "../shared/webtoonJiwaTiming";

export const WEBTOON_JIWA_BERSEDIH_FRAMES = 2940; // 98s = 1m 38s @ 30 FPS

function win(frame: number, s: number, e: number, fade = 15): number {
  if (frame < s - fade || frame > e + fade) return 0;
  const fi =
    s === 0
      ? 1
      : interpolate(frame, [s - fade, s + 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const fo =
    e >= WEBTOON_JIWA_BERSEDIH_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_JIWA_CUES) {
    const rel = frame - cue.startFrame;
    if (rel >= 0 && rel < cue.durationFrames) {
      const m = cue.mouth[rel] ?? 0;
      const op =
        interpolate(rel, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
        interpolate(rel, [cue.durationFrames - 10, cue.durationFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      return {
        cue,
        opacity: op,
        rakaMouth: cue.speaker === "raka" && !cue.thought ? m : 0,
        naraMouth: cue.speaker === "nara" ? m : 0,
        bagasMouth: cue.speaker === "bagas" ? m : 0,
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, naraMouth: 0, bagasMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_JIWA_CUES) {
    const d =
      interpolate(frame, [cue.startFrame - 10, cue.startFrame], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }) *
      interpolate(frame, [cue.startFrame + cue.durationFrames, cue.startFrame + cue.durationFrames + 14], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    if (d > duck) duck = d;
  }
  return duck;
}

export const WebtoonJiwaBersedih: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, naraMouth, bagasMouth } = getSpeechState(frame);

  const s1 = win(frame, 0, 490);         // 0:00-0:16.3: Crowded Hangout (Bagas, Nara, Raka, Sinta)
  const s2 = win(frame, 490, 960);       // 0:16.3-0:32.0: Cloudy Bus Stop amidst passing crowd
  const s3 = win(frame, 960, 1620);      // 0:32.0-0:54.0: Dark Bedroom + Ibu Phone Call
  const s4 = win(frame, 1620, 2260);     // 0:54.0-1:15.3: REFF CLIMAX! Crying alone in dark room
  const s5 = win(frame, 2260, 2940);     // 1:15.3-1:38.0: Folded Note from Ibu + Warm Resolve

  const camScale = 1 + Math.sin(frame * 0.012) * 0.015;
  const p1X = interpolate(frame, [490, 960], [-120, 1220], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p2X = interpolate(frame, [560, 960], [1180, -140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p3X = interpolate(frame, [640, 960], [-160, 1140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const phoneOp =
    interpolate(frame, [1005, 1025], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [1595, 1618], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const callEnded = frame >= 1525;

  const noteProg = interpolate(frame, [2350, 2410], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(frame, [2855, 2935], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const timePill2 =
    interpolate(frame, [505, 520], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [660, 680], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const timePill3 =
    interpolate(frame, [975, 990], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [1065, 1085], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D111A", overflow: "hidden" }}>
      {/* Ghea Indrawari - Jiwa Yang Bersedih with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-jiwa/jiwa-yang-bersedih.mp3")}
        volume={(f) => {
          const base =
            0.88 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [2820, 2935], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.68);
        }}
      />

      {/* Seamless Rain SFX under night bedroom scenes */}
      <Sequence from={960} durationInFrames={1300}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-rain-long.wav")} volume={0.18} />
      </Sequence>

      {/* Phone Notification Pop when Ibu calls */}
      <Sequence from={1005} durationInFrames={20}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-notif-pop.wav")} volume={0.45} />
      </Sequence>

      {/* All 8 Acoustically Verified Character Voice Cues */}
      {WEBTOON_JIWA_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio
            src={staticFile(`assets/webtoon-jiwa/audio/${c.file}`)}
            startFrom={c.srcStart}
            endAt={c.srcEnd + 2}
            volume={1.0}
          />
        </Sequence>
      ))}

      {/* SCENE 1 (0..490): RAMAI BARENG TEMAN-TEMAN (BAGAS, NARA, RAKA, SINTA) */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgClassroomMorning frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagas x={175} y={1180} scale={1.15} lookX={6} mouthOpen={bagasMouth} frame={frame} />
            <WebtoonNara x={415} y={1195} scale={1.18} mood="warm" pose="sit" lookX={4} mouthOpen={naraMouth} frame={frame} />
            <WebtoonRaka x={675} y={1175} scale={1.22} mood="warm" pose="sit" lookX={-4} mouthOpen={rakaMouth} frame={frame} />
            <WebtoonSinta x={910} y={1195} scale={1.14} lookX={-6} frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2 (490..960): HALTE SORE MENDUNG — SENDIRIAN DI TENGAH KERAMAIAN */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgBusStopRain frame={frame} mood="storm" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            {/* Passing crowd silhouettes in background */}
            <CrowdPasserby x={p1X} y={1255} scale={0.95} color="#1E2A38" frame={frame} />
            <CrowdPasserby x={p2X} y={1265} scale={1.0} color="#283546" frame={frame + 12} />
            <CrowdPasserby x={p3X} y={1250} scale={0.9} color="#1A2430" frame={frame + 24} />
            {/* Raka sitting completely alone, shoulders down */}
            <WebtoonRaka x={540} y={1185} scale={1.34} mood="sad" pose="sit" lookX={0} frame={frame} />
          </svg>
          <TimePill text="Sore harinya." opacity={timePill2} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 3 (960..1620): KAMAR GELAP MALAM — TELEPON DARI IBU */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgBedroomRain frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRaka
              x={465}
              y={1185}
              scale={1.36}
              mood={callEnded ? "sad" : frame >= 1265 ? "warm" : "neutral"}
              pose="sit"
              lookX={2}
              mouthOpen={rakaMouth}
              frame={frame}
            />
          </svg>
          <TimePill text="23:14 · Kamar Kos" opacity={timePill3} />
          <IbuPhoneCallPopup opacity={phoneOp} ended={callEnded} frame={frame} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4 (1620..2260): KLIMAKS REFF — RUNTUH MENANGIS SENDIRIAN */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale * 1.04})` }}>
          <BgBedroomRain frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(8, 12, 24, 0.34)", pointerEvents: "none" }} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRaka x={490} y={1195} scale={1.42} mood="crying" pose="sit" frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 5 (2260..2940): CATATAN LIPAT DARI IBU + SENYUM TIPIS */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgBedroomRain frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRaka x={490} y={1190} scale={1.32} mood="warm" pose="sit" frame={frame} />
          </svg>
          <IbuNoteCard progress={noteProg} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && (
        <ChibiBubble
          text={cue.text}
          x={
            cue.speaker === "bagas"
              ? 360
              : cue.speaker === "nara"
                ? 440
                : cue.speaker === "ibu"
                  ? 540
                  : 550
          }
          y={cue.speaker === "ibu" ? 730 : 790}
          tailDir={
            cue.thought
              ? "center"
              : cue.speaker === "bagas" || cue.speaker === "nara"
                ? "left"
                : cue.speaker === "ibu"
                  ? "center"
                  : "right"
          }
          thought={cue.thought}
          opacity={bubOp}
        />
      )}

      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#06080E", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
