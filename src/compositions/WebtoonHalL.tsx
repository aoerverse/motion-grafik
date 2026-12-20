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
  WebtoonNaraCasual,
  WebtoonRakaCasual,
} from "../shared/WebtoonAboutYouPack";
import { BgKosFanChill } from "../shared/WebtoonZonaPack";
import { BgNightStreetMogok } from "../shared/WebtoonBirdsPack";
import {
  BgBirthdayCafeWindow,
  GiftBoxProp,
} from "../shared/WebtoonHalLPack";
import {
  HAL_L_SCENES,
  WEBTOON_HAL_L_CUES,
  WEBTOON_HAL_L_FRAMES,
} from "../shared/webtoonHalLTiming";

export { WEBTOON_HAL_L_FRAMES };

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
    e >= WEBTOON_HAL_L_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_HAL_L_CUES) {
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
  for (const cue of WEBTOON_HAL_L_CUES) {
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

const HalLEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
            &ldquo;Terima kasih sudah pernah singgah.&rdquo;
          </div>
          <div style={{ marginTop: 16, fontWeight: 600 }}>
            Jangan habiskan waktumu untuk orang yang cuma mengingatmu saat langitnya gelap.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonHalL: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, naraMouth } = getSpeechState(frame);

  const s1 = win(frame, HAL_L_SCENES.s1, HAL_L_SCENES.s2);
  const s2 = win(frame, HAL_L_SCENES.s2, HAL_L_SCENES.s3);
  const s3 = win(frame, HAL_L_SCENES.s3, HAL_L_SCENES.s4);
  const s4 = win(frame, HAL_L_SCENES.s4, HAL_L_SCENES.s5);
  const s5 = win(frame, HAL_L_SCENES.s5, WEBTOON_HAL_L_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.013;

  // Raka walks slowly down the street in Scene 4 carrying the unopened gift
  const walkX = interpolate(
    frame,
    [HAL_L_SCENES.s4, HAL_L_SCENES.s5],
    [450, 620],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const endCardProg = interpolate(
    frame,
    [HAL_L_SCENES.s5 + 14, HAL_L_SCENES.s5 + 70],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_HAL_L_FRAMES - 75, WEBTOON_HAL_L_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [120, 140], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp2 =
    interpolate(frame, [HAL_L_SCENES.s2 + 8, HAL_L_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [HAL_L_SCENES.s2 + 115, HAL_L_SCENES.s2 + 135], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const tp3 =
    interpolate(frame, [HAL_L_SCENES.s3 + 8, HAL_L_SCENES.s3 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [HAL_L_SCENES.s3 + 120, HAL_L_SCENES.s3 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const tp4 =
    interpolate(frame, [HAL_L_SCENES.s4 + 8, HAL_L_SCENES.s4 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [HAL_L_SCENES.s4 + 120, HAL_L_SCENES.s4 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#090D18", overflow: "hidden" }}>
      {/* Hal - L with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-hal-l/hal-l.mp3")}
        startFrom={1100}
        volume={(f) => {
          const base =
            0.84 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_HAL_L_FRAMES - 110, WEBTOON_HAL_L_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 8 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_HAL_L_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-hal-l/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: MALAM HUJAN — SAAT DIA TERPURUK, RAKA PERTAMA DATANG */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgCoffeeShopRain frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonNaraCasual
              x={385}
              y={1360}
              scale={1.34}
              mood="neutral"
              lookX={8}
              mouthOpen={naraMouth}
              withUmbrella
              frame={frame}
            />
            <WebtoonRakaCasual
              x={695}
              y={1355}
              scale={1.38}
              mood="warm"
              lookX={-8}
              mouthOpen={rakaMouth}
              frame={frame}
            />
          </svg>
          <TimePill text="23:10 — Saat langitnya gelap." opacity={tp1} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 2: KAMAR KOS MALAM — SELALU SIAP BANTU TENGAH MALAM */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale * 1.02})` }}>
          <BgKosFanChill frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaCasual
              x={540}
              y={1360}
              scale={1.4}
              mood="warm"
              lookX={4}
              holdingPhone
              frame={frame}
            />
          </svg>
          <TimePill text="Setiap kali dia butuh bantuan..." opacity={tp2} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 3: PESTA ULANG TAHUN DI KAFE — RAKA DI LUAR JENDELA BAWA KADO */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgBirthdayCafeWindow frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaCasual
              x={210}
              y={1360}
              scale={1.34}
              mood="sad"
              lookX={10}
              frame={frame}
            />
            <GiftBoxProp x={275} y={1415} />
          </svg>
          <TimePill text="Malam ulang tahunnya — Di luar jendela." opacity={tp3} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4: JALAN PULANG MALAM SENDIRIAN BAWA KADO */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale})` }}>
          <BgNightStreetMogok frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaCasual
              x={walkX}
              y={1360}
              scale={1.38}
              mood="sad"
              lookX={0}
              walking
              frame={frame}
            />
            <GiftBoxProp x={walkX + 62} y={1418} />
          </svg>
          <TimePill text="Jalan pulang — Nggak pernah dianggap." opacity={tp4} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 5: ENDING — KARTU REFLEKSI HAL - L */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgNightStreetMogok frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(8, 12, 22, 0.44)", pointerEvents: "none" }} />
          <HalLEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < HAL_L_SCENES.s5 && (() => {
        const isScene3 = frame >= HAL_L_SCENES.s3 && frame < HAL_L_SCENES.s4;
        const bx = cue.thought
          ? isScene3
            ? 380
            : 540
          : isScene3
            ? 650
            : cue.speaker === "nara"
              ? 445
              : 635;
        const tail: "left" | "right" | "center" = cue.thought
          ? "center"
          : isScene3
            ? "right"
            : cue.speaker === "nara"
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
