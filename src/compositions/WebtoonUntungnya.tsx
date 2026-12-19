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
import { WebtoonBagasCasual } from "../shared/WebtoonAboutYouPack";
import { BgKosRoomNight } from "../shared/WebtoonBertautPack";
import {
  BgBuburAyamCart,
  BgCityParkMorning,
  BuburTableForeground,
  WebtoonRakaSporty,
} from "../shared/WebtoonUntungnyaPack";
import {
  UNTUNGN_SCENES,
  WEBTOON_UNTUNGNYA_CUES,
  WEBTOON_UNTUNGNYA_FRAMES,
} from "../shared/webtoonUntungnyaTiming";

export { WEBTOON_UNTUNGNYA_FRAMES };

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
    e >= WEBTOON_UNTUNGNYA_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_UNTUNGNYA_CUES) {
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
        bagasMouth: cue.speaker === "bagas" ? m : 0,
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, bagasMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_UNTUNGNYA_CUES) {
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

const UntungnyaEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
          boxShadow: "0 24px 64px rgba(0,0,0,0.34)",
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
            &ldquo;Untungnya, bumi masih berputar.&rdquo;
          </div>
          <div style={{ marginTop: 16, fontWeight: 600 }}>
            Untungnya, ku tak pilih menyerah.
          </div>
          <div style={{ marginTop: 12, fontSize: 34 }}>
            Hari-hari baik masih menunggu di depan.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonUntungnya: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, bagasMouth } = getSpeechState(frame);

  const s1 = win(frame, UNTUNGN_SCENES.s1, UNTUNGN_SCENES.s2);
  const s2 = win(frame, UNTUNGN_SCENES.s2, UNTUNGN_SCENES.s3);
  const s3 = win(frame, UNTUNGN_SCENES.s3, UNTUNGN_SCENES.s4);
  const s4 = win(frame, UNTUNGN_SCENES.s4, UNTUNGN_SCENES.s5);
  const s5 = win(frame, UNTUNGN_SCENES.s5, WEBTOON_UNTUNGNYA_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.014;
  const rakaWalkS4X = interpolate(frame, [UNTUNGN_SCENES.s4, UNTUNGN_SCENES.s5], [380, 680], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const endCardProg = interpolate(frame, [UNTUNGN_SCENES.s5 + 15, UNTUNGN_SCENES.s5 + 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_UNTUNGNYA_FRAMES - 75, WEBTOON_UNTUNGNYA_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp2 =
    interpolate(frame, [UNTUNGN_SCENES.s2 + 8, UNTUNGN_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [UNTUNGN_SCENES.s2 + 120, UNTUNGN_SCENES.s2 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#141824", overflow: "hidden" }}>
      {/* Bernadya - Untungnya, Hidup Harus Tetap Berjalan with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-untungnya/untungnya.mp3")}
        volume={(f) => {
          const base =
            0.84 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_UNTUNGNYA_FRAMES - 110, WEBTOON_UNTUNGNYA_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 11 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_UNTUNGNYA_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-untungnya/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: KAMAR KOS PAGI — HARI-HARI YANG TERASA BERAT */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgKosRoomNight frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaSporty x={545} y={1345} scale={1.4} mood="sad" frame={frame} />
          </svg>
          <TimePill text="Beberapa bulan yang lalu." opacity={tp1} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 2: TAMAN KOTA PAGI — DIAJAK BAGAS + ROMBONGAN SENAM PAGI! */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgCityParkMorning frame={frame} showSenam />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagasCasual x={345} y={1355} scale={1.34} lookX={6} mouthOpen={bagasMouth} frame={frame} />
            <WebtoonRakaSporty
              x={725}
              y={1350}
              scale={1.38}
              mood={frame > UNTUNGN_SCENES.s2 + 190 ? "warm" : "neutral"}
              lookX={-6}
              mouthOpen={rakaMouth}
              frame={frame}
            />
          </svg>
          <TimePill text="Minggu pagi, 06:15 — Taman Kota." opacity={tp2} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 3: GEROBAK BUBUR AYAM PAGI — DEBAT DIADUK VS NGGAK DIADUK! */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgBuburAyamCart frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagasCasual x={340} y={1365} scale={1.34} lookX={6} mouthOpen={bagasMouth} frame={frame} />
            <WebtoonRakaSporty x={730} y={1360} scale={1.38} mood="warm" lookX={-6} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <BuburTableForeground />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 4: TAMAN KOTA CERAH — MELANGKAH LAGI DENGAN SENYUM */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale * 1.02})` }}>
          <BgCityParkMorning frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaSporty x={rakaWalkS4X} y={1355} scale={1.42} mood="warm" walking frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 5: ENDING — KARTU REFLEKSI UNTUNGNYA */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgCityParkMorning frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(24, 32, 48, 0.25)", pointerEvents: "none" }} />
          <UntungnyaEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < UNTUNGN_SCENES.s5 && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "bagas" ? 435 : 540}
          y={770}
          tailDir={cue.thought ? "center" : cue.speaker === "bagas" ? "left" : "right"}
          thought={cue.thought}
          opacity={bubOp}
        />
      )}

      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#0D111A", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
