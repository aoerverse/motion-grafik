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
  ChibiBubble,
  FilmGrainOverlay,
  TimePill,
} from "../shared/ChibiSchool2D";
import { WebtoonRaka } from "../shared/WebtoonSchool2D";
import {
  BgDiningRoomWarm,
  BgHomePorchWarm,
  DiningTableForeground,
  GalaHomeEndCard,
  WebtoonAyah,
  WebtoonIbu,
} from "../shared/WebtoonFamily2D";
import {
  GALA_SCENE_STARTS,
  WEBTOON_GALA_CUES,
  WEBTOON_GALA_TOTAL_FRAMES,
} from "../shared/webtoonGalaTiming";

export { WEBTOON_GALA_TOTAL_FRAMES };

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
    e >= WEBTOON_GALA_TOTAL_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_GALA_CUES) {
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
        ibuMouth: cue.speaker === "ibu" ? m : 0,
        ayahMouth: cue.speaker === "ayah" ? m : 0,
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, ibuMouth: 0, ayahMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_GALA_CUES) {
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

export const WebtoonGalaPulang: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, ibuMouth, ayahMouth } = getSpeechState(frame);

  const s1 = win(frame, GALA_SCENE_STARTS.s1, GALA_SCENE_STARTS.s2);
  const s2 = win(frame, GALA_SCENE_STARTS.s2, GALA_SCENE_STARTS.s3);
  const s3 = win(frame, GALA_SCENE_STARTS.s3, GALA_SCENE_STARTS.s4);
  const s4 = win(frame, GALA_SCENE_STARTS.s4, GALA_SCENE_STARTS.s5);
  const s5 = win(frame, GALA_SCENE_STARTS.s5, WEBTOON_GALA_TOTAL_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.014;
  const endCardProg = interpolate(frame, [GALA_SCENE_STARTS.s5 + 15, GALA_SCENE_STARTS.s5 + 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_GALA_TOTAL_FRAMES - 75, WEBTOON_GALA_TOTAL_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [145, 165], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#141216", overflow: "hidden" }}>
      {/* Sal Priadi - Gala Bunga Matahari starting at 24s so warm chorus swells during aging realization! */}
      <Audio
        src={staticFile("assets/webtoon-gala/gala-bunga-matahari.mp3")}
        startFrom={720}
        volume={(f) => {
          const base =
            0.86 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_GALA_TOTAL_FRAMES - 110, WEBTOON_GALA_TOTAL_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 12 Frame-Accurate ElevenLabs Family Voice Clips */}
      {WEBTOON_GALA_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-gala/audio-el-id/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: DEPAN RUMAH SENJA — PULANG SETELAH 2 TAHUN MERANTAU */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgHomePorchWarm frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRaka x={540} y={1185} scale={1.32} mood="warm" pose="idle" lookX={0} frame={frame} />
          </svg>
          <TimePill text="Setelah 2 tahun merantau." opacity={tp1} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2: TERAS RUMAH — SAMBUTAN HANGAT IBU */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgHomePorchWarm frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonIbu x={395} y={1195} scale={1.26} lookX={5} mouthOpen={ibuMouth} frame={frame} />
            <WebtoonRaka x={680} y={1175} scale={1.3} mood="warm" pose="idle" lookX={-5} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 3: MEJA MAKAN HANGAT — AYAH, IBU, & RAKA */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgDiningRoomWarm frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonAyah x={235} y={1185} scale={1.22} lookX={6} mouthOpen={ayahMouth} frame={frame} />
            <WebtoonIbu x={540} y={1195} scale={1.2} lookX={3} frame={frame} />
            <WebtoonRaka x={840} y={1180} scale={1.24} mood="warm" pose="sit" lookX={-6} mouthOpen={rakaMouth} frame={frame} />
            <DiningTableForeground frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 4: KLIMAKS — SADAR RAMBUT AYAH MEMUTIH & IBU MENUA */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale * 1.05})` }}>
          <BgDiningRoomWarm frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(18, 12, 16, 0.25)", pointerEvents: "none" }} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonAyah x={245} y={1185} scale={1.24} lookX={5} frame={frame} />
            <WebtoonIbu x={540} y={1195} scale={1.22} lookX={4} frame={frame} />
            <WebtoonRaka
              x={835}
              y={1180}
              scale={1.26}
              mood={frame > GALA_SCENE_STARTS.s4 + 260 ? "crying" : "sad"}
              pose="sit"
              lookX={-6}
              frame={frame}
            />
            <DiningTableForeground frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 5: ENDING — KARTU REFLEKSI PULANG */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgDiningRoomWarm frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(14, 10, 14, 0.45)", pointerEvents: "none" }} />
          <GalaHomeEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < GALA_SCENE_STARTS.s5 && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "ayah" ? 410 : cue.speaker === "ibu" ? 445 : 545}
          y={790}
          tailDir={cue.thought ? "center" : cue.speaker === "ayah" || cue.speaker === "ibu" ? "left" : "right"}
          thought={cue.thought}
          opacity={bubOp}
        />
      )}

      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#080609", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
