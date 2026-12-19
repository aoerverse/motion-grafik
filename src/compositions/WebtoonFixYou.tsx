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
  BgCoffeeShopRain,
  CafeTableForeground,
  WebtoonBagasCasual,
} from "../shared/WebtoonAboutYouPack";
import { WebtoonRakaSporty } from "../shared/WebtoonUntungnyaPack";
import { BgGarageMorning, WebtoonAyah } from "../shared/WebtoonFixYouPack";
import {
  FIX_YOU_SCENES,
  WEBTOON_FIX_YOU_CUES,
  WEBTOON_FIX_YOU_FRAMES,
} from "../shared/webtoonFixYouTiming";

export { WEBTOON_FIX_YOU_FRAMES };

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
    e >= WEBTOON_FIX_YOU_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_FIX_YOU_CUES) {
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
        ayahMouth: cue.speaker === "ayah" ? m : 0,
        bagasMouth: cue.speaker === "bagas" ? m : 0,
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, ayahMouth: 0, bagasMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_FIX_YOU_CUES) {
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

const FixYouEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
          backgroundColor: "#FFF8EC",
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
            &ldquo;Ayah memang tidak pandai merangkai kata.&rdquo;
          </div>
          <div style={{ marginTop: 16, fontWeight: 600 }}>
            Tapi bensin yang selalu penuh dan doa yang diam-diam dijaga adalah bahasanya mencintai.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonFixYou: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, ayahMouth, bagasMouth } = getSpeechState(frame);

  const s1 = win(frame, FIX_YOU_SCENES.s1, FIX_YOU_SCENES.s2);
  const s2 = win(frame, FIX_YOU_SCENES.s2, FIX_YOU_SCENES.s3);
  const s3 = win(frame, FIX_YOU_SCENES.s3, FIX_YOU_SCENES.s4);
  const s4 = win(frame, FIX_YOU_SCENES.s4, FIX_YOU_SCENES.s5);
  const s5 = win(frame, FIX_YOU_SCENES.s5, WEBTOON_FIX_YOU_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.014;
  const endCardProg = interpolate(frame, [FIX_YOU_SCENES.s5 + 15, FIX_YOU_SCENES.s5 + 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_FIX_YOU_FRAMES - 75, WEBTOON_FIX_YOU_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [120, 140], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp3 =
    interpolate(frame, [FIX_YOU_SCENES.s3 + 8, FIX_YOU_SCENES.s3 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [FIX_YOU_SCENES.s3 + 120, FIX_YOU_SCENES.s3 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#111622", overflow: "hidden" }}>
      {/* Coldplay - Fix You with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-fix-you/fix-you.mp3")}
        volume={(f) => {
          const base =
            0.84 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_FIX_YOU_FRAMES - 110, WEBTOON_FIX_YOU_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 9 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_FIX_YOU_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-fix-you/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: GARASI RUMAH PAGI (05:45) — AYAH IRIT NGOMONG */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgGarageMorning frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonAyah x={545} y={1340} scale={1.36} mood="stern" lookX={6} mouthOpen={ayahMouth} frame={frame} />
            <WebtoonRakaSporty x={825} y={1345} scale={1.34} mood="neutral" lookX={-6} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <TimePill text="05:45 — Garasi Rumah." opacity={tp1} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2: KAFE SORE BARENG BAGAS */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgCoffeeShopRain frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagasCasual x={340} y={1360} scale={1.34} lookX={6} mouthOpen={bagasMouth} frame={frame} />
            <WebtoonRakaSporty x={720} y={1355} scale={1.38} mood="sad" lookX={-6} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <CafeTableForeground />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 3: GARASI SUBUH (05:10) — RAKA LIHAT AYAH NGELAP JOK & BENSIN PENUH! */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgGarageMorning frame={frame} dawn showFuelBadge={frame > FIX_YOU_SCENES.s3 + 220} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonAyah x={515} y={1340} scale={1.34} mood="warm" lookX={-6} holdingCloth frame={frame} />
            <WebtoonRakaSporty x={825} y={1350} scale={1.36} mood="warm" lookX={-6} frame={frame} />
          </svg>
          <TimePill text="05:10 — Suatu subuh yang tenang." opacity={tp3} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4: GARASI RUMAH PAGI — SENYUM HANGAT AYAH */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale * 1.02})` }}>
          <BgGarageMorning frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonAyah x={545} y={1340} scale={1.36} mood="warm" lookX={6} mouthOpen={ayahMouth} frame={frame} />
            <WebtoonRakaSporty x={825} y={1345} scale={1.36} mood="warm" lookX={-6} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 5: ENDING — KARTU REFLEKSI FIX YOU */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgGarageMorning frame={frame} dawn />
          <AbsoluteFill style={{ backgroundColor: "rgba(12, 16, 26, 0.36)", pointerEvents: "none" }} />
          <FixYouEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < FIX_YOU_SCENES.s5 && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "ayah" || cue.speaker === "bagas" ? 455 : 540}
          y={770}
          tailDir={cue.thought ? "center" : cue.speaker === "ayah" || cue.speaker === "bagas" ? "left" : "right"}
          thought={cue.thought}
          opacity={bubOp}
        />
      )}

      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#080C14", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
