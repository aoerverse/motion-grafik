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
import { WebtoonRaka } from "../shared/WebtoonSchool2D";
import { WebtoonBagasCasual, WebtoonRakaCasual } from "../shared/WebtoonAboutYouPack";
import {
  BgKitchenHomeWarm,
  BgKosRoomNight,
  BgWartegWarmNight,
  WartegTableForeground,
  WebtoonMama,
} from "../shared/WebtoonBertautPack";
import {
  BERTAUT_SCENES,
  WEBTOON_BERTAUT_CUES,
  WEBTOON_BERTAUT_FRAMES,
} from "../shared/webtoonBertautTiming";

export { WEBTOON_BERTAUT_FRAMES };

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
    e >= WEBTOON_BERTAUT_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_BERTAUT_CUES) {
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
        mamaMouth: cue.speaker === "mama" ? m : 0,
        bagasMouth: cue.speaker === "bagas" ? m : 0,
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, mamaMouth: 0, bagasMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_BERTAUT_CUES) {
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

const BertautEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
          boxShadow: "0 24px 64px rgba(0,0,0,0.52)",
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
            &ldquo;Keras kepalaku sama denganmu, caraku marah, caraku tersenyum.&rdquo;
          </div>
          <div style={{ marginTop: 18, fontWeight: 600 }}>
            Terima kasih sudah selalu sabar memelukku pulang, Ma.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonBertaut: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, mamaMouth, bagasMouth } = getSpeechState(frame);

  const s1 = win(frame, BERTAUT_SCENES.s1, BERTAUT_SCENES.s2);
  const s2 = win(frame, BERTAUT_SCENES.s2, BERTAUT_SCENES.s3);
  const s3 = win(frame, BERTAUT_SCENES.s3, BERTAUT_SCENES.s4);
  const s4 = win(frame, BERTAUT_SCENES.s4, BERTAUT_SCENES.s5);
  const s5 = win(frame, BERTAUT_SCENES.s5, WEBTOON_BERTAUT_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.014;
  const endCardProg = interpolate(frame, [BERTAUT_SCENES.s5 + 15, BERTAUT_SCENES.s5 + 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_BERTAUT_FRAMES - 75, WEBTOON_BERTAUT_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp2 =
    interpolate(frame, [BERTAUT_SCENES.s2 + 8, BERTAUT_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [BERTAUT_SCENES.s2 + 125, BERTAUT_SCENES.s2 + 145], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const tp4 =
    interpolate(frame, [BERTAUT_SCENES.s4 + 8, BERTAUT_SCENES.s4 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [BERTAUT_SCENES.s4 + 125, BERTAUT_SCENES.s4 + 145], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#14100E", overflow: "hidden" }}>
      {/* Nadin Amizah - Bertaut with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-bertaut/bertaut.mp3")}
        volume={(f) => {
          const base =
            0.84 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_BERTAUT_FRAMES - 110, WEBTOON_BERTAUT_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 12 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_BERTAUT_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-bertaut/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: DAPUR RUMAH SORE — FLASHBACK BERANTEM KERAS KEPALA SAMA MAMA */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgKitchenHomeWarm frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonMama x={365} y={1345} scale={1.36} mood="stern" lookX={6} mouthOpen={mamaMouth} frame={frame} />
            <WebtoonRaka x={715} y={1340} scale={1.36} mood="sad" pose="idle" lookX={-6} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <TimePill text="Dulu, di dapur rumah." opacity={tp1} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2: KAMAR KOS MALAM — MERANTAU SENDIRIAN */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgKosRoomNight frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaCasual x={545} y={1345} scale={1.42} mood="sad" holdingPhone frame={frame} />
          </svg>
          <TimePill text="Beberapa tahun kemudian — Kamar Kos." opacity={tp2} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 3: WARTEG MALAM — BAGAS NYELETUK SIFAT RAKA PERSIS MAMA */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgWartegWarmNight frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagasCasual x={335} y={1360} scale={1.36} lookX={6} mouthOpen={bagasMouth} frame={frame} />
            <WebtoonRakaCasual
              x={725}
              y={1355}
              scale={1.38}
              mood={frame > BERTAUT_SCENES.s3 + 640 ? "warm" : "neutral"}
              lookX={-6}
              mouthOpen={rakaMouth}
              frame={frame}
            />
          </svg>
          <WartegTableForeground />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 4: DAPUR RUMAH SORE — PULANG & BERDAMAI SAMA MAMA */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale * 1.02})` }}>
          <BgKitchenHomeWarm frame={frame} golden />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonMama x={380} y={1345} scale={1.36} mood="warm" lookX={6} mouthOpen={mamaMouth} older frame={frame} />
            <WebtoonRakaCasual x={700} y={1340} scale={1.4} mood="warm" lookX={-6} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <TimePill text="Akhir pekan ini — Pulang ke rumah." opacity={tp4} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 5: ENDING — KARTU REFLEKSI BERTAUT */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgKitchenHomeWarm frame={frame} golden />
          <AbsoluteFill style={{ backgroundColor: "rgba(18, 12, 8, 0.42)", pointerEvents: "none" }} />
          <BertautEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < BERTAUT_SCENES.s5 && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "mama" || cue.speaker === "bagas" ? 445 : 540}
          y={770}
          tailDir={cue.thought ? "center" : cue.speaker === "mama" || cue.speaker === "bagas" ? "left" : "right"}
          thought={cue.thought}
          opacity={bubOp}
        />
      )}

      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#0C0907", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
