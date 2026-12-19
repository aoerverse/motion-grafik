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
  CafeTableForeground,
  WebtoonBagasCasual,
  WebtoonSintaCasual,
} from "../shared/WebtoonAboutYouPack";
import { WebtoonRakaSporty } from "../shared/WebtoonUntungnyaPack";
import {
  BgKosFanChill,
  BgTongkronganRame,
  SocialBatteryHud,
} from "../shared/WebtoonZonaPack";
import {
  WEBTOON_ZONA_CUES,
  WEBTOON_ZONA_FRAMES,
  ZONA_SCENES,
} from "../shared/webtoonZonaTiming";

export { WEBTOON_ZONA_FRAMES };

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
    e >= WEBTOON_ZONA_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_ZONA_CUES) {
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
  for (const cue of WEBTOON_ZONA_CUES) {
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

const ZonaEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
            &ldquo;Nggak apa-apa pulang duluan pas baterai sosialmu habis.&rdquo;
          </div>
          <div style={{ marginTop: 16, fontWeight: 600 }}>
            Mengisi ulang tenaga di zona nyamanmu sendiri bukan berarti sombong.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonZona: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, bagasMouth } = getSpeechState(frame);

  const s1 = win(frame, ZONA_SCENES.s1, ZONA_SCENES.s2);
  const s2 = win(frame, ZONA_SCENES.s2, ZONA_SCENES.s3);
  const s3 = win(frame, ZONA_SCENES.s3, ZONA_SCENES.s4);
  const s4 = win(frame, ZONA_SCENES.s4, WEBTOON_ZONA_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.014;

  // Social battery drains from 38% -> 10% in Scene 1, hits 1% in Scene 2, recharges 15% -> 100% in Scene 3!
  const batS1 = interpolate(frame, [0, ZONA_SCENES.s2], [38, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const batS3 = interpolate(frame, [ZONA_SCENES.s3, ZONA_SCENES.s4 - 60], [18, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const endCardProg = interpolate(frame, [ZONA_SCENES.s4 + 15, ZONA_SCENES.s4 + 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_ZONA_FRAMES - 75, WEBTOON_ZONA_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [120, 140], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp3 =
    interpolate(frame, [ZONA_SCENES.s3 + 8, ZONA_SCENES.s3 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [ZONA_SCENES.s3 + 120, ZONA_SCENES.s3 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#14101A", overflow: "hidden" }}>
      {/* Fourtwnty - Zona Nyaman with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-zona/zona.mp3")}
        volume={(f) => {
          const base =
            0.84 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_ZONA_FRAMES - 110, WEBTOON_ZONA_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 7 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_ZONA_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-zona/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: TONGKRONGAN KAFE RAME — BATERAI SOSIAL DRAINS 38% -> 10% */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgTongkronganRame frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagasCasual x={245} y={1360} scale={1.32} lookX={6} mouthOpen={bagasMouth} frame={frame} />
            <WebtoonRakaSporty x={545} y={1350} scale={1.36} mood="sad" lookX={0} frame={frame} />
            <WebtoonSintaCasual x={850} y={1365} scale={1.28} lookX={-6} frame={frame} />
            <SocialBatteryHud x={545} y={985} percent={batS1} frame={frame} />
          </svg>
          <CafeTableForeground />
          <TimePill text="20:45 — Tongkrongan Malam." opacity={tp1} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 2: BATERAI SOSIAL 1% MERAH! JURUS PAMIT KE TOILET! */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale * 1.03})` }}>
          <BgTongkronganRame frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagasCasual x={245} y={1360} scale={1.32} lookX={6} frame={frame} />
            <WebtoonRakaSporty x={545} y={1350} scale={1.38} mood="neutral" lookX={-4} mouthOpen={rakaMouth} frame={frame} />
            <WebtoonSintaCasual x={850} y={1365} scale={1.28} lookX={-6} frame={frame} />
            <SocialBatteryHud x={545} y={985} percent={1} frame={frame} />
          </svg>
          <CafeTableForeground />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 3: KAMAR KOS + KIPAS ANGIN MUTER — ⚡ CHARGING 100%! */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale * 1.02})` }}>
          <BgKosFanChill frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaSporty x={545} y={1355} scale={1.42} mood="warm" frame={frame} />
            <SocialBatteryHud x={545} y={975} percent={batS3} charging frame={frame} />
          </svg>
          <TimePill text="22:05 — Akhirnya sampai kos." opacity={tp3} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4: ENDING — KARTU REFLEKSI ZONA NYAMAN */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4 }}>
          <BgKosFanChill frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(10, 14, 24, 0.36)", pointerEvents: "none" }} />
          <ZonaEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < ZONA_SCENES.s4 && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "bagas" ? 415 : cue.speaker === "sinta" ? 640 : 540}
          y={740}
          tailDir={cue.thought ? "center" : cue.speaker === "bagas" ? "left" : "right"}
          thought={cue.thought}
          opacity={bubOp}
        />
      )}

      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#080B12", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
