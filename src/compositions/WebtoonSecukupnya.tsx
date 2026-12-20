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
import { BgKosFanChill } from "../shared/WebtoonZonaPack";
import {
  BgGedungKantorTerik,
  IbuCallBanner,
  RejectionEmailPopup,
  WebtoonRakaInterview,
} from "../shared/WebtoonSecukupnyaPack";
import {
  SECUKUPNYA_SCENES,
  WEBTOON_SECUKUPNYA_CUES,
  WEBTOON_SECUKUPNYA_FRAMES,
} from "../shared/webtoonSecukupnyaTiming";

export { WEBTOON_SECUKUPNYA_FRAMES };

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
    e >= WEBTOON_SECUKUPNYA_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_SECUKUPNYA_CUES) {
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
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_SECUKUPNYA_CUES) {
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

const SecukupnyaEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
            &ldquo;Hari ini boleh gagal dan istirahat secukupnya.&rdquo;
          </div>
          <div style={{ marginTop: 16, fontWeight: 600 }}>
            Doa Ibu dari rumah selalu lebih besar dari jumlah penolakan yang kamu terima hari ini.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonSecukupnya: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth } = getSpeechState(frame);

  const s1 = win(frame, SECUKUPNYA_SCENES.s1, SECUKUPNYA_SCENES.s2);
  const s2 = win(frame, SECUKUPNYA_SCENES.s2, SECUKUPNYA_SCENES.s3);
  const s3 = win(frame, SECUKUPNYA_SCENES.s3, SECUKUPNYA_SCENES.s4);
  const s4 = win(frame, SECUKUPNYA_SCENES.s4, WEBTOON_SECUKUPNYA_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.013;

  const emailPop =
    interpolate(frame, [45, 65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [SECUKUPNYA_SCENES.s2 - 20, SECUKUPNYA_SCENES.s2], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const callPop =
    interpolate(frame, [SECUKUPNYA_SCENES.s2 + 6, SECUKUPNYA_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [SECUKUPNYA_SCENES.s3 - 18, SECUKUPNYA_SCENES.s3], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const endCardProg = interpolate(
    frame,
    [SECUKUPNYA_SCENES.s4 + 14, SECUKUPNYA_SCENES.s4 + 70],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_SECUKUPNYA_FRAMES - 75, WEBTOON_SECUKUPNYA_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [120, 140], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp2 =
    interpolate(frame, [SECUKUPNYA_SCENES.s2 + 8, SECUKUPNYA_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [SECUKUPNYA_SCENES.s2 + 120, SECUKUPNYA_SCENES.s2 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const tp3 =
    interpolate(frame, [SECUKUPNYA_SCENES.s3 + 8, SECUKUPNYA_SCENES.s3 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [SECUKUPNYA_SCENES.s3 + 120, SECUKUPNYA_SCENES.s3 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1322", overflow: "hidden" }}>
      {/* Hindia - Secukupnya with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-secukupnya/secukupnya.mp3")}
        startFrom={1100}
        volume={(f) => {
          const base =
            0.82 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_SECUKUPNYA_FRAMES - 110, WEBTOON_SECUKUPNYA_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 7 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_SECUKUPNYA_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-secukupnya/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: TERIK SIANG DEPAN GEDUNG KANTOR — PENOLAKAN KE-17 */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgGedungKantorTerik frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaInterview x={365} y={1360} scale={1.36} mood="sad" lookX={4} frame={frame} />
          </svg>
          <RejectionEmailPopup progress={emailPop} />
          <TimePill text="14:05 — Depan Gedung Kantor." opacity={tp1} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2: TELEPON DARI IBU — PASANG SUARA PALING TEGAR */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgGedungKantorTerik frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaInterview
              x={380}
              y={1360}
              scale={1.36}
              mood="warm"
              lookX={4}
              mouthOpen={rakaMouth}
              holdingPhone
              frame={frame}
            />
          </svg>
          <IbuCallBanner progress={callPop} />
          <TimePill text="Telepon masuk — Ibu ❤️" opacity={tp2} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 3: KAMAR KOS MALAM — ISTIRAHAT SECUKUPNYA */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale * 1.02})` }}>
          <BgKosFanChill frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaInterview
              x={540}
              y={1365}
              scale={1.38}
              mood="neutral"
              lookX={0}
              withFolder={false}
              frame={frame}
            />
          </svg>
          <TimePill text="20:30 — Kamar Kos." opacity={tp3} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4: ENDING — KARTU REFLEKSI SECUKUPNYA */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4 }}>
          <BgKosFanChill frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(8, 12, 22, 0.44)", pointerEvents: "none" }} />
          <SecukupnyaEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < SECUKUPNYA_SCENES.s4 && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "ibu" ? 635 : frame < SECUKUPNYA_SCENES.s3 ? 425 : 540}
          y={715}
          tailDir={cue.thought ? "center" : cue.speaker === "ibu" ? "right" : "left"}
          thought={cue.thought}
          opacity={bubOp}
        />
      )}

      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#060912", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
