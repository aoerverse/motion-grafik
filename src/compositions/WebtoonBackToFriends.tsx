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
  WebtoonBagasCasual,
  WebtoonNaraCasual,
  WebtoonSintaCasual,
} from "../shared/WebtoonAboutYouPack";
import { WebtoonRakaSporty } from "../shared/WebtoonUntungnyaPack";
import { BgTongkronganRame } from "../shared/WebtoonZonaPack";
import {
  BgCafePatioNight,
  CircleTableForeground,
} from "../shared/WebtoonBackToFriendsPack";
import {
  BACK_TO_FRIENDS_SCENES,
  WEBTOON_BACK_TO_FRIENDS_CUES,
  WEBTOON_BACK_TO_FRIENDS_FRAMES,
} from "../shared/webtoonBackToFriendsTiming";

export { WEBTOON_BACK_TO_FRIENDS_FRAMES };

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
    e >= WEBTOON_BACK_TO_FRIENDS_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_BACK_TO_FRIENDS_CUES) {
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
        naraMouth: cue.speaker === "nara" && !cue.thought ? m : 0,
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, bagasMouth: 0, naraMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_BACK_TO_FRIENDS_CUES) {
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

const BackToFriendsEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
            &ldquo;How can we go back to being friends...&rdquo;
          </div>
          <div style={{ marginTop: 16, fontWeight: 600 }}>
            Kalau pernah sedekat itu, pura-pura jadi teman biasa cuma bikin dua-duanya terasa makin asing.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonBackToFriends: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, bagasMouth, naraMouth } = getSpeechState(frame);

  const s1 = win(frame, BACK_TO_FRIENDS_SCENES.s1, BACK_TO_FRIENDS_SCENES.s2);
  const s2 = win(frame, BACK_TO_FRIENDS_SCENES.s2, BACK_TO_FRIENDS_SCENES.s3);
  const s3 = win(frame, BACK_TO_FRIENDS_SCENES.s3, BACK_TO_FRIENDS_SCENES.s4);
  const s4 = win(frame, BACK_TO_FRIENDS_SCENES.s4, WEBTOON_BACK_TO_FRIENDS_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.013;

  const endCardProg = interpolate(
    frame,
    [BACK_TO_FRIENDS_SCENES.s4 + 14, BACK_TO_FRIENDS_SCENES.s4 + 70],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_BACK_TO_FRIENDS_FRAMES - 75, WEBTOON_BACK_TO_FRIENDS_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [120, 140], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp2 =
    interpolate(frame, [BACK_TO_FRIENDS_SCENES.s2 + 8, BACK_TO_FRIENDS_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [BACK_TO_FRIENDS_SCENES.s2 + 120, BACK_TO_FRIENDS_SCENES.s2 + 140], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const tp3 =
    interpolate(frame, [BACK_TO_FRIENDS_SCENES.s3 + 8, BACK_TO_FRIENDS_SCENES.s3 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [BACK_TO_FRIENDS_SCENES.s3 + 115, BACK_TO_FRIENDS_SCENES.s3 + 135], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B101D", overflow: "hidden" }}>
      {/* sombr - back to friends with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-back-to-friends/back-to-friends.mp3")}
        startFrom={950}
        volume={(f) => {
          const base =
            0.82 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_BACK_TO_FRIENDS_FRAMES - 110, WEBTOON_BACK_TO_FRIENDS_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 8 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_BACK_TO_FRIENDS_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-back-to-friends/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: FLASHBACK SORE — JANJI "KITA TETEP TEMENAN" */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgCafePatioNight frame={frame} variant="sunset" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonNaraCasual
              x={385}
              y={1360}
              scale={1.34}
              mood="neutral"
              lookX={8}
              mouthOpen={naraMouth}
              frame={frame}
            />
            <WebtoonRakaSporty
              x={695}
              y={1360}
              scale={1.34}
              mood="neutral"
              lookX={-8}
              frame={frame}
            />
          </svg>
          <TimePill text="Sebulan lalu — Janji sok dewasa." opacity={tp1} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2: TONGKRONGAN SATU CIRCLE — CANGGUNG DI MEJA YANG SAMA */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgTongkronganRame frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagasCasual
              x={175}
              y={1365}
              scale={1.24}
              lookX={8}
              mouthOpen={bagasMouth}
              frame={frame}
            />
            <WebtoonRakaSporty
              x={405}
              y={1360}
              scale={1.28}
              mood="sad"
              lookX={-10}
              frame={frame}
            />
            <WebtoonNaraCasual
              x={655}
              y={1365}
              scale={1.24}
              mood="neutral"
              lookX={10}
              mouthOpen={naraMouth}
              frame={frame}
            />
            <WebtoonSintaCasual
              x={885}
              y={1365}
              scale={1.22}
              lookX={-8}
              frame={frame}
            />
          </svg>
          <CircleTableForeground frame={frame} />
          <TimePill text="Malam ini — Satu circle ngumpul." opacity={tp2} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 3: TERAS LUAR KAFE MALAM — SALING ASING */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgCafePatioNight frame={frame} variant="night" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaSporty
              x={365}
              y={1360}
              scale={1.34}
              mood="sad"
              lookX={-6}
              mouthOpen={rakaMouth}
              frame={frame}
            />
            <WebtoonNaraCasual
              x={715}
              y={1360}
              scale={1.34}
              mood="neutral"
              lookX={6}
              mouthOpen={naraMouth}
              frame={frame}
            />
          </svg>
          <TimePill text="22:10 — Parkiran Kafe." opacity={tp3} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4: ENDING — KARTU REFLEKSI BACK TO FRIENDS */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4 }}>
          <BgCafePatioNight frame={frame} variant="night" />
          <AbsoluteFill style={{ backgroundColor: "rgba(8, 12, 22, 0.44)", pointerEvents: "none" }} />
          <BackToFriendsEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < BACK_TO_FRIENDS_SCENES.s4 && (() => {
        const isScene2 = frame >= BACK_TO_FRIENDS_SCENES.s2 && frame < BACK_TO_FRIENDS_SCENES.s3;
        const bx = cue.thought
          ? 540
          : isScene2
            ? cue.speaker === "bagas"
              ? 375
              : 620
            : cue.speaker === "nara"
              ? frame < BACK_TO_FRIENDS_SCENES.s2
                ? 445
                : 635
              : frame < BACK_TO_FRIENDS_SCENES.s2
                ? 635
                : 445;
        const tail: "left" | "right" | "center" = cue.thought
          ? "center"
          : isScene2
            ? cue.speaker === "bagas"
              ? "left"
              : "right"
            : cue.speaker === "nara"
              ? frame < BACK_TO_FRIENDS_SCENES.s2
                ? "left"
                : "right"
              : frame < BACK_TO_FRIENDS_SCENES.s2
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
