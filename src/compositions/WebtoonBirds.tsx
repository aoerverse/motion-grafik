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
import {
  BgNightRoadMoving,
  BgNightStreetMogok,
  BgPomBensinNight,
  GroupChatReadPopup,
  MotorMaticSide,
  NyetepRidersDuo,
} from "../shared/WebtoonBirdsPack";
import {
  BIRDS_SCENES,
  WEBTOON_BIRDS_CUES,
  WEBTOON_BIRDS_FRAMES,
} from "../shared/webtoonBirdsTiming";

export { WEBTOON_BIRDS_FRAMES };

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
    e >= WEBTOON_BIRDS_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_BIRDS_CUES) {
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
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, bagasMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_BIRDS_CUES) {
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

const BirdsEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
            &ldquo;Nggak perlu ratusan teman yang cuma rame pas lagi seneng.&rdquo;
          </div>
          <div style={{ marginTop: 16, fontWeight: 600 }}>
            Cukup satu sahabat yang tetap datang jam 12 malam — bahkan cuma buat dorongin motor mogok.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonBirds: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, bagasMouth } = getSpeechState(frame);

  const s1 = win(frame, BIRDS_SCENES.s1, BIRDS_SCENES.s2);
  const s2 = win(frame, BIRDS_SCENES.s2, BIRDS_SCENES.s3);
  const s3 = win(frame, BIRDS_SCENES.s3, BIRDS_SCENES.s4);
  const s4 = win(frame, BIRDS_SCENES.s4, BIRDS_SCENES.s5);
  const s5 = win(frame, BIRDS_SCENES.s5, WEBTOON_BIRDS_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.013;

  // Group chat popup appears right on Scene 1 second line (bf02)
  const chatStart = WEBTOON_BIRDS_CUES[1]?.startFrame ?? 250;
  const chatPop =
    interpolate(frame, [chatStart - 6, chatStart + 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [BIRDS_SCENES.s2 - 20, BIRDS_SCENES.s2], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Incoming headlight & Bagas gliding in from right in Scene 2
  const bagasGlideX = interpolate(
    frame,
    [BIRDS_SCENES.s2 - 5, BIRDS_SCENES.s2 + 32],
    [1220, 745],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );
  const incomingBeam = interpolate(
    frame,
    [BIRDS_SCENES.s2 - 60, BIRDS_SCENES.s2 + 10],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const endCardProg = interpolate(frame, [BIRDS_SCENES.s5 + 12, BIRDS_SCENES.s5 + 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_BIRDS_FRAMES - 70, WEBTOON_BIRDS_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [120, 140], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp2 =
    interpolate(frame, [BIRDS_SCENES.s2 + 8, BIRDS_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [BIRDS_SCENES.s2 + 115, BIRDS_SCENES.s2 + 135], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const tp3 =
    interpolate(frame, [BIRDS_SCENES.s3 + 8, BIRDS_SCENES.s3 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [BIRDS_SCENES.s3 + 110, BIRDS_SCENES.s3 + 130], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const tp4 =
    interpolate(frame, [BIRDS_SCENES.s4 + 8, BIRDS_SCENES.s4 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [BIRDS_SCENES.s4 + 120, BIRDS_SCENES.s4 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#090E1B", overflow: "hidden" }}>
      {/* Billie Eilish - BIRDS OF A FEATHER with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-birds/birds.mp3")}
        startFrom={1350}
        volume={(f) => {
          const base =
            0.82 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_BIRDS_FRAMES - 105, WEBTOON_BIRDS_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 10 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_BIRDS_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-birds/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: MOTOR MOGOK TENGAH MALAM + GROUP CHAT DI-READ */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgNightStreetMogok frame={frame} incomingBeam={incomingBeam * 0.6} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <MotorMaticSide x={755} y={1470} scale={1.18} bodyColor="#2E4C78" mogok frame={frame} flipX />
            <WebtoonRakaSporty x={335} y={1340} scale={1.34} mood="sad" lookX={8} frame={frame} />
          </svg>
          <GroupChatReadPopup progress={chatPop} />
          <TimePill text="23:55 — Jalanan Sepi." opacity={tp1} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 2: BAGAS DATANG NAIK MOTOR PAKAI SANDAL JEPIT! */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgNightStreetMogok frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <MotorMaticSide x={245} y={1475} scale={1.12} bodyColor="#2E4C78" mogok frame={frame} />
            <MotorMaticSide x={855} y={1485} scale={1.1} bodyColor="#8C3B32" headlight frame={frame} flipX />
            <WebtoonRakaSporty
              x={385}
              y={1350}
              scale={1.34}
              mood="warm"
              lookX={8}
              mouthOpen={rakaMouth}
              frame={frame}
            />
            <WebtoonBagasCasual
              x={bagasGlideX}
              y={1350}
              scale={1.34}
              lookX={-8}
              mouthOpen={bagasMouth}
              frame={frame}
            />
          </svg>
          <TimePill text="00:12 — Sahabat datang bawa sandal jepit." opacity={tp2} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 3: KOMEDI NYETEP MOTOR TENGAH MALAM */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3 }}>
          <BgNightRoadMoving frame={frame} />
          <NyetepRidersDuo frame={frame} rakaMouth={rakaMouth} bagasMouth={bagasMouth} />
          <TimePill text="00:24 — Misi Nyetep ke Pom Bensin!" opacity={tp3} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4: POM BENSIN 24 JAM — HANGAT & BERSYUKUR */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale})` }}>
          <BgPomBensinNight frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaSporty
              x={380}
              y={1355}
              scale={1.34}
              mood="warm"
              lookX={8}
              mouthOpen={rakaMouth}
              frame={frame}
            />
            <WebtoonBagasCasual
              x={645}
              y={1355}
              scale={1.34}
              lookX={-8}
              mouthOpen={bagasMouth}
              frame={frame}
            />
          </svg>
          <TimePill text="00:52 — Pom Bensin 24 Jam." opacity={tp4} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 5: ENDING — KARTU REFLEKSI SAHABAT SEJATI */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgPomBensinNight frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(8, 12, 22, 0.42)", pointerEvents: "none" }} />
          <BirdsEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < BIRDS_SCENES.s5 && (() => {
        const isScene3 = frame >= BIRDS_SCENES.s3 && frame < BIRDS_SCENES.s4;
        const bx = cue.thought
          ? 540
          : isScene3
            ? cue.speaker === "bagas"
              ? 445
              : 635
            : cue.speaker === "bagas"
              ? 625
              : 455;
        const tail: "left" | "right" | "center" = cue.thought
          ? "center"
          : isScene3
            ? cue.speaker === "bagas"
              ? "left"
              : "right"
            : cue.speaker === "bagas"
              ? "right"
              : "left";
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
