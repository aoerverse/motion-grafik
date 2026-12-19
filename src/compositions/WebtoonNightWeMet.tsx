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
import { WebtoonNaraCasual } from "../shared/WebtoonAboutYouPack";
import { WebtoonRakaSporty } from "../shared/WebtoonUntungnyaPack";
import {
  BgBianglalaCabin,
  BgPasarMalamNight,
  CabinForegroundRail,
} from "../shared/WebtoonNightPack";
import {
  NIGHT_SCENES,
  WEBTOON_NIGHT_CUES,
  WEBTOON_NIGHT_FRAMES,
} from "../shared/webtoonNightTiming";

export { WEBTOON_NIGHT_FRAMES };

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
    e >= WEBTOON_NIGHT_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_NIGHT_CUES) {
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
  for (const cue of WEBTOON_NIGHT_CUES) {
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

const NightEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
          boxShadow: "0 24px 64px rgba(0,0,0,0.48)",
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
          <div style={{ color: "#6E5840", fontSize: 33 }}>
            &ldquo;Beberapa tempat nggak pernah benar-benar berubah.&rdquo;
          </div>
          <div style={{ marginTop: 16, fontWeight: 600 }}>
            Yang bikin terasa asing cuma fakta bahwa orang yang dulu menemani kita, sekarang cuma tinggal di ingatan.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonNightWeMet: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, naraMouth } = getSpeechState(frame);

  const s1 = win(frame, NIGHT_SCENES.s1, NIGHT_SCENES.s2);
  const s2 = win(frame, NIGHT_SCENES.s2, NIGHT_SCENES.s3);
  const s3 = win(frame, NIGHT_SCENES.s3, NIGHT_SCENES.s4);
  const s4 = win(frame, NIGHT_SCENES.s4, WEBTOON_NIGHT_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.014;

  const endCardProg = interpolate(frame, [NIGHT_SCENES.s4 + 15, NIGHT_SCENES.s4 + 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_NIGHT_FRAMES - 75, WEBTOON_NIGHT_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [120, 140], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp2 =
    interpolate(frame, [NIGHT_SCENES.s2 + 8, NIGHT_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [NIGHT_SCENES.s2 + 120, NIGHT_SCENES.s2 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const tp3 =
    interpolate(frame, [NIGHT_SCENES.s3 + 8, NIGHT_SCENES.s3 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [NIGHT_SCENES.s3 + 120, NIGHT_SCENES.s3 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1020", overflow: "hidden" }}>
      {/* Lord Huron - The Night We Met with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-night/night.mp3")}
        startFrom={1200}
        volume={(f) => {
          const base =
            0.84 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_NIGHT_FRAMES - 110, WEBTOON_NIGHT_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 7 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_NIGHT_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-night/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: FLASHBACK — PASAR MALAM TAHUN LALU (HANGAT, RAKA & NARA BERDUA) */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgPasarMalamNight frame={frame} variant="warm" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaSporty x={385} y={1360} scale={1.34} mood="warm" lookX={8} mouthOpen={rakaMouth} frame={frame} />
            <WebtoonNaraCasual x={695} y={1360} scale={1.34} mood="warm" lookX={-8} mouthOpen={naraMouth} frame={frame} />
          </svg>
          <TimePill text="Setahun lalu — Pasar Malam Kota." opacity={tp1} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 2: PRESENT — PASAR MALAM MALAM INI (DINGIN, RAKA SENDIRIAN) */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale * 1.02})` }}>
          <BgPasarMalamNight frame={frame} variant="cold" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaSporty x={540} y={1360} scale={1.38} mood="sad" lookX={4} frame={frame} />
          </svg>
          <TimePill text="Malam ini — Tempat yang sama." opacity={tp2} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 3: DI PUNCAK KABIN BIANGLALA — KURSI SEBELAH KOSONG */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale * 1.02})` }}>
          <BgBianglalaCabin frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaSporty x={335} y={1365} scale={1.42} mood="sad" lookX={10} frame={frame} />
          </svg>
          <CabinForegroundRail />
          <TimePill text="Di puncak bianglala — 1 tiket." opacity={tp3} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4: ENDING — KARTU REFLEKSI THE NIGHT WE MET */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4 }}>
          <BgPasarMalamNight frame={frame} variant="cold" />
          <AbsoluteFill style={{ backgroundColor: "rgba(8, 12, 24, 0.42)", pointerEvents: "none" }} />
          <NightEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < NIGHT_SCENES.s4 && (
        <ChibiBubble
          text={cue.text}
          x={
            cue.thought
              ? 540
              : cue.speaker === "nara"
                ? 620
                : 455
          }
          y={730}
          tailDir={cue.thought ? "center" : cue.speaker === "nara" ? "right" : "left"}
          thought={cue.thought}
          opacity={bubOp}
        />
      )}

      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#060913", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
