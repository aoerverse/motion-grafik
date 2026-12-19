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
import { BgKosRoomNight } from "../shared/WebtoonBertautPack";
import { WebtoonRakaSporty } from "../shared/WebtoonUntungnyaPack";
import { BgPorchGoldenSunset, WebtoonRakaKid } from "../shared/WebtoonRumahPack";
import {
  RUMAH_SCENES,
  WEBTOON_RUMAH_CUES,
  WEBTOON_RUMAH_FRAMES,
} from "../shared/webtoonRumahTiming";

export { WEBTOON_RUMAH_FRAMES };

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
    e >= WEBTOON_RUMAH_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_RUMAH_CUES) {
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
        kidMouth: cue.speaker === "kid" ? m : 0,
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, kidMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_RUMAH_CUES) {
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

const RumahEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
          backgroundColor: "#FFF7E8",
          padding: "60px 54px",
          borderRadius: 12,
          boxShadow: "0 24px 64px rgba(0,0,0,0.42)",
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
            &ldquo;Dulu kita buru-buru ingin dewasa.&rdquo;
          </div>
          <div style={{ marginTop: 16, fontWeight: 600 }}>
            Ternyata pulang paling tenang adalah berdamai dengan diri sendiri.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonRumah: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, kidMouth } = getSpeechState(frame);

  const s1 = win(frame, RUMAH_SCENES.s1, RUMAH_SCENES.s2);
  const s2 = win(frame, RUMAH_SCENES.s2, RUMAH_SCENES.s3);
  const s3 = win(frame, RUMAH_SCENES.s3, RUMAH_SCENES.s4);
  const s4 = win(frame, RUMAH_SCENES.s4, RUMAH_SCENES.s5);
  const s5 = win(frame, RUMAH_SCENES.s5, WEBTOON_RUMAH_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.014;
  // Little Raka gently fades like a warm golden memory in Scene 4
  const kidFadeS4 = interpolate(frame, [RUMAH_SCENES.s4, RUMAH_SCENES.s4 + 120], [0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const endCardProg = interpolate(frame, [RUMAH_SCENES.s5 + 15, RUMAH_SCENES.s5 + 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_RUMAH_FRAMES - 75, WEBTOON_RUMAH_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp2 =
    interpolate(frame, [RUMAH_SCENES.s2 + 8, RUMAH_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [RUMAH_SCENES.s2 + 125, RUMAH_SCENES.s2 + 145], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#14100E", overflow: "hidden" }}>
      {/* Hindia - Rumah Ke Rumah with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-rumah/rumah.mp3")}
        volume={(f) => {
          const base =
            0.84 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_RUMAH_FRAMES - 110, WEBTOON_RUMAH_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 9 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_RUMAH_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-rumah/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: KAMAR KOS MALAM — RAKA DEWASA CAPEK */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgKosRoomNight frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaSporty x={545} y={1345} scale={1.4} mood="sad" frame={frame} />
          </svg>
          <TimePill text="Malam ini — Setelah hari yang panjang." opacity={tp1} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 2: TERAS RUMAH MASA KECIL SORE — KETEMU VERSI KECIL */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgPorchGoldenSunset frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaKid x={365} y={1450} scale={1.25} lookX={6} mouthOpen={kidMouth} frame={frame} />
            <WebtoonRakaSporty x={705} y={1355} scale={1.38} mood="warm" lookX={-6} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <TimePill text="Teras rumah — Sore yang nggak pernah lupa." opacity={tp2} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 3: TERAS RUMAH SENJA — PERCAKAPAN PALING NGENA */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale * 1.02})` }}>
          <BgPorchGoldenSunset frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaKid x={380} y={1450} scale={1.25} lookX={6} mouthOpen={kidMouth} frame={frame} />
            <WebtoonRakaSporty
              x={695}
              y={1355}
              scale={1.38}
              mood={frame > RUMAH_SCENES.s3 + 380 ? "warm" : "sad"}
              lookX={-6}
              mouthOpen={rakaMouth}
              frame={frame}
            />
          </svg>
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 4: TERAS RUMAH SENJA — RAKA DEWASA BERDAMAI */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale * 1.03})` }}>
          <BgPorchGoldenSunset frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            {kidFadeS4 > 0.01 && (
              <WebtoonRakaKid x={380} y={1450} scale={1.25} lookX={6} opacity={kidFadeS4} frame={frame} />
            )}
            <WebtoonRakaSporty x={645} y={1355} scale={1.4} mood="warm" lookX={-3} frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 5: ENDING — KARTU REFLEKSI RUMAH KE RUMAH */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgPorchGoldenSunset frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(24, 16, 10, 0.34)", pointerEvents: "none" }} />
          <RumahEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < RUMAH_SCENES.s5 && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "kid" ? 425 : 540}
          y={770}
          tailDir={cue.thought ? "center" : cue.speaker === "kid" ? "left" : "right"}
          thought={cue.thought}
          opacity={bubOp}
        />
      )}

      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#0D0A08", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
