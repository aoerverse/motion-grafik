import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { ChibiBubble, FilmGrainOverlay, TimePill } from "../shared/ChibiSchool2D";
import { WebtoonNaraCasual, WebtoonRakaCasual } from "../shared/WebtoonAboutYouPack";
import {
  BgTrainInterior,
  BgTrainStationPlatform,
} from "../shared/WebtoonHatiHatiPack";
import {
  HATI_HATI_SCENES,
  WEBTOON_HATI_HATI_CUES,
  WEBTOON_HATI_HATI_FRAMES,
} from "../shared/webtoonHatiHatiTiming";

export { WEBTOON_HATI_HATI_FRAMES };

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
    e >= WEBTOON_HATI_HATI_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_HATI_HATI_CUES) {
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
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, naraMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_HATI_HATI_CUES) {
    const d =
      interpolate(frame, [cue.startFrame - 10, cue.startFrame], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }) *
      interpolate(
        frame,
        [cue.startFrame + cue.durationFrames, cue.startFrame + cue.durationFrames + 14],
        [1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      );
    if (d > duck) duck = d;
  }
  return duck;
}

const HatiHatiEndCard: React.FC<{ progress: number }> = ({ progress }) => {
  if (progress <= 0.01) return null;
  const sc = interpolate(progress, [0, 1], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: progress,
        transform: `scale(${sc})`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 830,
          backgroundColor: "#F5EDD8",
          padding: "60px 54px",
          borderRadius: 10,
          boxShadow: "0 24px 64px rgba(0,0,0,0.58)",
          border: "1px solid rgba(120,100,74,0.25)",
          backgroundImage:
            "linear-gradient(90deg, transparent 49.6%, rgba(120,100,74,0.14) 50%, transparent 50.4%)",
        }}
      >
        <div
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontStyle: "italic",
            fontSize: 38,
            lineHeight: 1.64,
            color: "#2C251F",
            textAlign: "center",
          }}
        >
          <div style={{ color: "#7B5B3A", fontSize: 33 }}>
            &ldquo;Kukira kita akan bersama, begitu banyak yang sama.&rdquo;
          </div>
          <div style={{ marginTop: 18, fontWeight: 600 }}>
            Hati-hati di jalan, semoga tujuan barumu selalu menjagamu.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonHatiHati: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, naraMouth } = getSpeechState(frame);

  const s1 = win(frame, HATI_HATI_SCENES.s1, HATI_HATI_SCENES.s2);
  const s2 = win(frame, HATI_HATI_SCENES.s2, HATI_HATI_SCENES.s3);
  const s3 = win(frame, HATI_HATI_SCENES.s3, HATI_HATI_SCENES.s4);
  const s4 = win(frame, HATI_HATI_SCENES.s4, HATI_HATI_SCENES.s5);
  const s5 = win(frame, HATI_HATI_SCENES.s5, WEBTOON_HATI_HATI_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.014;

  // Train glides into the station near the end of Scene 2, holds during Scene 3 announcement, then departs!
  const trainArriveX = interpolate(
    frame,
    [HATI_HATI_SCENES.s3 - 130, HATI_HATI_SCENES.s3 - 10],
    [-1250, -50],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );
  const trainDepartX = interpolate(
    frame,
    [HATI_HATI_SCENES.s3 + 150, HATI_HATI_SCENES.s4 + 10],
    [-50, 1220],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) }
  );
  const trainX = frame < HATI_HATI_SCENES.s3 + 150 ? trainArriveX : trainDepartX;

  // Raka walks away toward the train during Scene 3
  const rakaBoardX = interpolate(
    frame,
    [HATI_HATI_SCENES.s3 + 20, HATI_HATI_SCENES.s3 + 140],
    [695, 1180],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const endCardProg = interpolate(frame, [HATI_HATI_SCENES.s5 + 15, HATI_HATI_SCENES.s5 + 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_HATI_HATI_FRAMES - 75, WEBTOON_HATI_HATI_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp2 =
    interpolate(frame, [HATI_HATI_SCENES.s2 + 8, HATI_HATI_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [HATI_HATI_SCENES.s2 + 125, HATI_HATI_SCENES.s2 + 145], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D111A", overflow: "hidden" }}>
      {/* Tulus - Hati-Hati di Jalan with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-hati-hati/hati-hati.mp3")}
        volume={(f) => {
          const base =
            0.84 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_HATI_HATI_FRAMES - 110, WEBTOON_HATI_HATI_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 11 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_HATI_HATI_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-hati-hati/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: DALAM GERBONG KRL SORE (DULU — SEJALAN) */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgTrainInterior frame={frame} mood="sunset" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonNaraCasual x={385} y={1345} scale={1.34} mood="warm" lookX={6} mouthOpen={naraMouth} frame={frame} />
            <WebtoonRakaCasual x={695} y={1340} scale={1.38} mood="warm" lookX={-6} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <TimePill text="Dulu, di gerbong yang sama." opacity={tp1} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2: PERON STASIUN KRL SENJA (SEKARANG — PAMITAN DEWASA) */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgTrainStationPlatform frame={frame} trainX={trainX} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonNaraCasual x={385} y={1355} scale={1.34} mood="warm" lookX={6} mouthOpen={naraMouth} frame={frame} />
            <WebtoonRakaCasual x={695} y={1350} scale={1.38} mood="sad" lookX={-6} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <TimePill text="Sore ini — Peron 2." opacity={tp2} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 3: KERETA MASUK & BERANGKAT — NARA MELAMBAI DI PERON */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgTrainStationPlatform frame={frame} trainX={trainX} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonNaraCasual x={385} y={1355} scale={1.34} mood="warm" lookX={6} mouthOpen={naraMouth} frame={frame} />
            {rakaBoardX < 1150 && (
              <WebtoonRakaCasual x={rakaBoardX} y={1350} scale={1.36} mood="sad" lookX={-6} frame={frame} />
            )}
          </svg>
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 4: DALAM GERBONG KERETA MALAM (SENDIRIAN, BERDAMAI) */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale * 1.03})` }}>
          <BgTrainInterior frame={frame} mood="night" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaCasual
              x={540}
              y={1350}
              scale={1.42}
              mood={frame > HATI_HATI_SCENES.s4 + 190 ? "warm" : "sad"}
              holdingPhone
              frame={frame}
            />
          </svg>
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 5: ENDING — KARTU REFLEKSI HATI-HATI DI JALAN */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgTrainInterior frame={frame} mood="night" />
          <AbsoluteFill style={{ backgroundColor: "rgba(10, 14, 24, 0.38)", pointerEvents: "none" }} />
          <HatiHatiEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < HATI_HATI_SCENES.s5 && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "nara" ? 445 : 540}
          y={770}
          tailDir={cue.thought || cue.speaker === "bagas" ? "center" : cue.speaker === "nara" ? "left" : "right"}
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
