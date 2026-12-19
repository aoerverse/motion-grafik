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
import {
  WebtoonNaraCasual,
  WebtoonRakaCasual,
} from "../shared/WebtoonAboutYouPack";
import { BgDermagaSenja } from "../shared/WebtoonSoraiPack";
import {
  SORAI_SCENES,
  WEBTOON_SORAI_CUES,
  WEBTOON_SORAI_FRAMES,
} from "../shared/webtoonSoraiTiming";

export { WEBTOON_SORAI_FRAMES };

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
    e >= WEBTOON_SORAI_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_SORAI_CUES) {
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
        naraMouth: cue.speaker === "nara" && !cue.thought ? m : 0,
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, naraMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_SORAI_CUES) {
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

const SoraiEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
          backgroundColor: "#FFF9EE",
          padding: "60px 54px",
          borderRadius: 12,
          boxShadow: "0 24px 64px rgba(0,0,0,0.45)",
          border: "1px solid rgba(120,100,74,0.22)",
          backgroundImage:
            "linear-gradient(90deg, transparent 49.6%, rgba(120,100,74,0.12) 50%, transparent 50.4%)",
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
            &ldquo;Ternyata merelakan bukan berarti membenci atau melupakan.&rdquo;
          </div>
          <div style={{ marginTop: 16, fontWeight: 600 }}>
            Kadang bentuk sayang paling dewasa cuma mendoakan kebahagiaannya... dari jauh.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonSorai: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, naraMouth } = getSpeechState(frame);

  const s1 = win(frame, SORAI_SCENES.s1, SORAI_SCENES.s2);
  const s2 = win(frame, SORAI_SCENES.s2, SORAI_SCENES.s3);
  const s3 = win(frame, SORAI_SCENES.s3, SORAI_SCENES.s4);
  const s4 = win(frame, SORAI_SCENES.s4, WEBTOON_SORAI_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.014;

  const endCardProg = interpolate(frame, [SORAI_SCENES.s4 + 15, SORAI_SCENES.s4 + 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_SORAI_FRAMES - 75, WEBTOON_SORAI_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [120, 140], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp2 =
    interpolate(frame, [SORAI_SCENES.s2 + 8, SORAI_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [SORAI_SCENES.s2 + 120, SORAI_SCENES.s2 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const tp3 =
    interpolate(frame, [SORAI_SCENES.s3 + 8, SORAI_SCENES.s3 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [SORAI_SCENES.s3 + 120, SORAI_SCENES.s3 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#141024", overflow: "hidden" }}>
      {/* Nadin Amizah - Sorai with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-sorai/sorai.mp3")}
        startFrom={1050}
        volume={(f) => {
          const base =
            0.84 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_SORAI_FRAMES - 110, WEBTOON_SORAI_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 6 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_SORAI_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-sorai/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: FLASHBACK DERMAGA SENJA HANGAT — JANJI DULU */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgDermagaSenja frame={frame} variant="flashback" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonNaraCasual x={385} y={1360} scale={1.34} mood="warm" lookX={8} mouthOpen={naraMouth} frame={frame} />
            <WebtoonRakaCasual x={695} y={1355} scale={1.38} mood="warm" lookX={-8} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <TimePill text="Dua tahun lalu — Dermaga Senja." opacity={tp1} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2: DERMAGA SENJA SEKARANG — MELIHAT DARI JAUH SUDAH BAHAGIA */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale * 1.02})` }}>
          <BgDermagaSenja frame={frame} variant="dusk" showDistantWalkers />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaCasual x={380} y={1365} scale={1.38} mood="warm" lookX={10} frame={frame} />
          </svg>
          <TimePill text="Senja ini — Dermaga yang sama." opacity={tp2} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 3: LAMPION TERBANG — MERELAKAN DENGAN SENYUM TULUS */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale * 1.02})` }}>
          <BgDermagaSenja frame={frame} variant="dusk" showLanterns />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaCasual x={540} y={1365} scale={1.4} mood="warm" lookX={0} frame={frame} />
          </svg>
          <TimePill text="Dan mulai hari ini, aku ikhlas." opacity={tp3} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 4: ENDING — KARTU REFLEKSI SORAI */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4 }}>
          <BgDermagaSenja frame={frame} variant="dusk" showLanterns />
          <AbsoluteFill style={{ backgroundColor: "rgba(12, 10, 24, 0.38)", pointerEvents: "none" }} />
          <SoraiEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < SORAI_SCENES.s4 && (
        <ChibiBubble
          text={cue.text}
          x={
            cue.thought
              ? frame < SORAI_SCENES.s3
                ? 440
                : 540
              : cue.speaker === "nara"
                ? 445
                : 635
          }
          y={730}
          tailDir={
            cue.thought
              ? "center"
              : cue.speaker === "nara"
                ? "left"
                : "right"
          }
          thought={cue.thought}
          opacity={bubOp}
        />
      )}

      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#0B0916", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
