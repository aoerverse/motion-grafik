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
import { WebtoonRakaSporty } from "../shared/WebtoonUntungnyaPack";
import { BgKosFanChill } from "../shared/WebtoonZonaPack";
import {
  BgMinimarketAisle,
  BgMinimarketKasir,
  BgMinimarketTerasNight,
} from "../shared/WebtoonSatuBulanPack";
import {
  SATU_BULAN_SCENES,
  WEBTOON_SATU_BULAN_CUES,
  WEBTOON_SATU_BULAN_FRAMES,
} from "../shared/webtoonSatuBulanTiming";

export { WEBTOON_SATU_BULAN_FRAMES };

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
    e >= WEBTOON_SATU_BULAN_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_SATU_BULAN_CUES) {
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
        bagasMouth: cue.speaker === "bagas" && !cue.thought ? m : 0,
        kasirMouth: cue.speaker === "kasir" && !cue.thought ? m : 0,
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, bagasMouth: 0, kasirMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_SATU_BULAN_CUES) {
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

const SatuBulanEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
          <div style={{ color: "#7B5B3A", fontSize: 33 }}>
            &ldquo;Ternyata satu bulan memang belum cukup buat lupa.&rdquo;
          </div>
          <div style={{ marginTop: 16, fontWeight: 600 }}>
            Nggak apa-apa kalau hari ini masih kalah sama satu lagu. Sembuh itu proses, bukan lomba.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonSatuBulan: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, bagasMouth, kasirMouth } = getSpeechState(frame);

  const s1 = win(frame, SATU_BULAN_SCENES.s1, SATU_BULAN_SCENES.s2);
  const s2 = win(frame, SATU_BULAN_SCENES.s2, SATU_BULAN_SCENES.s3);
  const s3 = win(frame, SATU_BULAN_SCENES.s3, SATU_BULAN_SCENES.s4);
  const s4 = win(frame, SATU_BULAN_SCENES.s4, SATU_BULAN_SCENES.s5);
  const s5 = win(frame, SATU_BULAN_SCENES.s5, WEBTOON_SATU_BULAN_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.013;

  // Music notes turn on right as speaker cue starts (sb04)
  const speakerCueStart = WEBTOON_SATU_BULAN_CUES[3]?.startFrame ?? 700;
  const musicPlaying = frame >= speakerCueStart - 15;

  const endCardProg = interpolate(frame, [SATU_BULAN_SCENES.s5 + 14, SATU_BULAN_SCENES.s5 + 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_SATU_BULAN_FRAMES - 75, WEBTOON_SATU_BULAN_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [120, 140], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp2 =
    interpolate(frame, [SATU_BULAN_SCENES.s2 + 8, SATU_BULAN_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [SATU_BULAN_SCENES.s2 + 120, SATU_BULAN_SCENES.s2 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const tp3 =
    interpolate(frame, [SATU_BULAN_SCENES.s3 + 8, SATU_BULAN_SCENES.s3 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [SATU_BULAN_SCENES.s3 + 115, SATU_BULAN_SCENES.s3 + 135], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const tp4 =
    interpolate(frame, [SATU_BULAN_SCENES.s4 + 8, SATU_BULAN_SCENES.s4 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [SATU_BULAN_SCENES.s4 + 120, SATU_BULAN_SCENES.s4 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E1422", overflow: "hidden" }}>
      {/* Bernadya - Satu Bulan with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-satu-bulan/satu-bulan.mp3")}
        startFrom={1100}
        volume={(f) => {
          const base =
            0.84 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_SATU_BULAN_FRAMES - 110, WEBTOON_SATU_BULAN_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 9 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_SATU_BULAN_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-satu-bulan/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: KAMAR KOS — PEDE BILANG UDAH 100% MOVE ON */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgKosFanChill frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagasCasual
              x={385}
              y={1355}
              scale={1.34}
              lookX={8}
              mouthOpen={bagasMouth}
              frame={frame}
            />
            <WebtoonRakaSporty
              x={695}
              y={1355}
              scale={1.34}
              mood="warm"
              lookX={-8}
              mouthOpen={rakaMouth}
              frame={frame}
            />
          </svg>
          <TimePill text="Kamar Kos — 1 bulan setelah putus." opacity={tp1} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 2: LORONG MINIMARKET — SPEAKER MUTER LAGU KENANGAN */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale * 1.02})` }}>
          <BgMinimarketAisle frame={frame} musicPlaying={musicPlaying} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaSporty
              x={515}
              y={1365}
              scale={1.38}
              mood={musicPlaying ? "sad" : "neutral"}
              lookX={musicPlaying ? 8 : 0}
              frame={frame}
            />
          </svg>
          <TimePill text="21:15 — Minimarket Depan Kos." opacity={tp2} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 3: KASIR MINIMARKET — MELAMUN & DITEGUR MBAK KASIR */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgMinimarketKasir frame={frame} kasirMouth={kasirMouth} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaSporty
              x={745}
              y={1365}
              scale={1.36}
              mood="sad"
              lookX={-8}
              mouthOpen={rakaMouth}
              frame={frame}
            />
          </svg>
          <TimePill text="Kasir — Masih aja keinget." opacity={tp3} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4: TERAS MINIMARKET MALAM — REALISASI SATU BULAN */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale})` }}>
          <BgMinimarketTerasNight frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaSporty x={540} y={1365} scale={1.38} mood="sad" lookX={0} frame={frame} />
          </svg>
          <TimePill text="21:30 — Teras Minimarket." opacity={tp4} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 5: ENDING — KARTU REFLEKSI SATU BULAN */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgMinimarketTerasNight frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(8, 12, 22, 0.44)", pointerEvents: "none" }} />
          <SatuBulanEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < SATU_BULAN_SCENES.s5 && (() => {
        const isScene3 = frame >= SATU_BULAN_SCENES.s3 && frame < SATU_BULAN_SCENES.s4;
        const bx = cue.thought
          ? 540
          : isScene3
            ? cue.speaker === "kasir"
              ? 435
              : 650
            : cue.speaker === "bagas"
              ? 445
              : 635;
        const tail: "left" | "right" | "center" = cue.thought
          ? "center"
          : isScene3
            ? cue.speaker === "kasir"
              ? "left"
              : "right"
            : cue.speaker === "bagas"
              ? "left"
              : "right";
        return (
          <ChibiBubble
            text={cue.text}
            x={bx}
            y={715}
            tailDir={tail}
            thought={cue.thought}
            opacity={bubOp}
          />
        );
      })()}

      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#060912", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
