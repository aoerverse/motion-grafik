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
  BgCityOverpassNight,
  BgCoffeeShopRain,
  CafeTableForeground,
  WebtoonBagasCasual,
  WebtoonNaraCasual,
  WebtoonRakaCasual,
  WebtoonSintaCasual,
} from "../shared/WebtoonAboutYouPack";
import {
  BgMinimarketNight,
  BgOfficeOvertimeNight,
  OfficeDeskForeground,
} from "../shared/WebtoonRuntuhPack";
import {
  RUNTUH_SCENES,
  WEBTOON_RUNTUH_CUES,
  WEBTOON_RUNTUH_FRAMES,
} from "../shared/webtoonRuntuhTiming";

export { WEBTOON_RUNTUH_FRAMES };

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
    e >= WEBTOON_RUNTUH_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_RUNTUH_CUES) {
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
        naraMouth: cue.speaker === "nara" ? m : 0,
        bagasMouth: cue.speaker === "bagas" ? m : 0,
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, naraMouth: 0, bagasMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_RUNTUH_CUES) {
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

const RuntuhEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
          backgroundColor: "#F5EDD8",
          padding: "60px 54px",
          borderRadius: 10,
          boxShadow: "0 24px 64px rgba(0,0,0,0.58)",
          border: "1px solid rgba(120,100,74,0.25)",
          backgroundImage:
            "linear-gradient(90deg, transparent 49.6%, rgba(120,100,74,0.14) 50%, transparent 50.4%)",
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
            &ldquo;Kita hanyalah manusia yang terluka,&rdquo;
          </div>
          <div style={{ marginTop: 14 }}>terbiasa pura-pura tertawa.</div>
          <div style={{ marginTop: 14, fontWeight: 600 }}>
            Nggak apa-apa kalau hari ini kamu cuma mau istirahat.
          </div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonRuntuh: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, naraMouth, bagasMouth } = getSpeechState(frame);

  const s1 = win(frame, RUNTUH_SCENES.s1, RUNTUH_SCENES.s2);
  const s2 = win(frame, RUNTUH_SCENES.s2, RUNTUH_SCENES.s3);
  const s3 = win(frame, RUNTUH_SCENES.s3, RUNTUH_SCENES.s4);
  const s4 = win(frame, RUNTUH_SCENES.s4, RUNTUH_SCENES.s5);
  const s5 = win(frame, RUNTUH_SCENES.s5, WEBTOON_RUNTUH_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.014;

  // In Scene 3, Nara walks in right before rt07 (startFrame of cue index 6)
  const rt07Start = WEBTOON_RUNTUH_CUES[6]?.startFrame ?? RUNTUH_SCENES.s3 + 180;
  const naraEnterX = interpolate(frame, [rt07Start - 45, rt07Start + 8], [-120, 445], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const naraIsWalking = frame >= rt07Start - 45 && frame < rt07Start + 5;

  // Raka fakes a smile during rt04 ("Hahaha aman banget kok Gas"), then drops to sad in rt05
  const rt04 = WEBTOON_RUNTUH_CUES[3];
  const rakaFakingSmile = rt04 && frame >= rt04.startFrame && frame <= rt04.startFrame + rt04.durationFrames;

  const endCardProg = interpolate(frame, [RUNTUH_SCENES.s5 + 15, RUNTUH_SCENES.s5 + 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_RUNTUH_FRAMES - 75, WEBTOON_RUNTUH_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp3 =
    interpolate(frame, [RUNTUH_SCENES.s3 + 8, RUNTUH_SCENES.s3 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [RUNTUH_SCENES.s3 + 125, RUNTUH_SCENES.s3 + 145], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D111A", overflow: "hidden" }}>
      {/* Feby Putri feat. Fiersa Besari - Runtuh with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-runtuh/runtuh.mp3")}
        volume={(f) => {
          const base =
            0.84 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_RUNTUH_FRAMES - 110, WEBTOON_RUNTUH_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* All 12 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_RUNTUH_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-runtuh/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: KANTOR LEMBUR MALAM (23:05) */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgOfficeOvertimeNight frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaCasual x={540} y={1360} scale={1.42} mood="sad" lookX={0} frame={frame} />
          </svg>
          <OfficeDeskForeground />
          <TimePill text="23:05 — Lembur lagi." opacity={tp1} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 2: KAFE KOPI SENJA — PURA-PURA KUAT DEPAN TEMAN */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgCoffeeShopRain frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagasCasual x={255} y={1360} scale={1.32} lookX={6} mouthOpen={bagasMouth} frame={frame} />
            <WebtoonRakaCasual
              x={545}
              y={1350}
              scale={1.36}
              mood={rakaFakingSmile ? "warm" : "sad"}
              lookX={-4}
              mouthOpen={rakaMouth}
              frame={frame}
            />
            <WebtoonSintaCasual x={845} y={1365} scale={1.28} lookX={-6} frame={frame} />
          </svg>
          <CafeTableForeground />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 3: TERAS MINIMARKET 24 JAM MALAM HARI + KUCING OREN + NARA DATANG! */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgMinimarketNight frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            {/* Nara walks in with warm presence */}
            {frame >= rt07Start - 45 && (
              <WebtoonNaraCasual
                x={naraEnterX}
                y={1305}
                scale={1.28}
                mood="warm"
                lookX={6}
                mouthOpen={naraMouth}
                walking={naraIsWalking}
                frame={frame}
              />
            )}
            {/* Raka full-body at the minimarket terrace */}
            <WebtoonRakaCasual
              x={745}
              y={1310}
              scale={1.34}
              mood="sad"
              lookX={frame >= rt07Start - 10 ? -6 : 0}
              mouthOpen={rakaMouth}
              frame={frame}
            />
          </svg>
          <TimePill text="01:12 — Teras Minimarket 24 Jam." opacity={tp3} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4: JPO MALAM KOTA — AKHIRNYA JUJUR & BERDAMAI */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale * 1.03})` }}>
          <BgCityOverpassNight frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonNaraCasual
              x={380}
              y={1330}
              scale={1.32}
              mood="warm"
              lookX={6}
              mouthOpen={naraMouth}
              frame={frame}
            />
            <WebtoonRakaCasual
              x={685}
              y={1325}
              scale={1.38}
              mood={frame > RUNTUH_SCENES.s4 + 210 ? "warm" : "sad"}
              lookX={-5}
              frame={frame}
            />
          </svg>
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 5: ENDING — KARTU REFLEKSI RUNTUH */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgCityOverpassNight frame={frame} />
          <RuntuhEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < RUNTUH_SCENES.s5 && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "nara" ? 455 : cue.speaker === "bagas" ? 395 : 540}
          y={770}
          tailDir={cue.thought ? "center" : cue.speaker === "nara" || cue.speaker === "bagas" ? "left" : "right"}
          thought={cue.thought}
          opacity={bubOp}
        />
      )}

      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#06080E", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
