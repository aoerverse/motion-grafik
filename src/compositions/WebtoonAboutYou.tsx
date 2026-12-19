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
import {
  BgBusStopRain,
  ChibiBubble,
  FilmGrainOverlay,
  TimePill,
  YellowUmbrella,
} from "../shared/ChibiSchool2D";
import { WebtoonNara, WebtoonRaka } from "../shared/WebtoonSchool2D";
import { CrowdPasserby } from "../shared/WebtoonFriends2D";
import {
  AboutYouCarRoofGuy,
  BgCityOverpassNight,
  BgCoffeeShopRain,
  CafeTableForeground,
  WebtoonBagasCasual,
  WebtoonNaraCasual,
  WebtoonRakaCasual,
  WebtoonSintaCasual,
} from "../shared/WebtoonAboutYouPack";
import {
  ABOUT_YOU_SCENES,
  WEBTOON_ABOUT_YOU_CUES,
  WEBTOON_ABOUT_YOU_FRAMES,
} from "../shared/webtoonAboutYouTiming";

export { WEBTOON_ABOUT_YOU_FRAMES };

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
    e >= WEBTOON_ABOUT_YOU_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_ABOUT_YOU_CUES) {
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
  for (const cue of WEBTOON_ABOUT_YOU_CUES) {
    const d =
      interpolate(frame, [cue.startFrame - 10, cue.startFrame], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }) *
      interpolate(frame, [cue.startFrame + cue.durationFrames, cue.startFrame + cue.durationFrames + 14], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    if (d > duck) duck = d;
  }
  return duck;
}

const AboutYouEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
          width: 820,
          backgroundColor: "#F5EDD8",
          padding: "62px 56px",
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
            fontSize: 40,
            lineHeight: 1.62,
            color: "#2C251F",
            textAlign: "center",
          }}
        >
          <div style={{ color: "#7B5B3A", fontSize: 34 }}>&ldquo;Do you think I have forgotten?&rdquo;</div>
          <div style={{ marginTop: 18 }}>Kita memang tidak berakhir bersama,</div>
          <div>tapi aku tidak pernah benar-benar lupa.</div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonAboutYou: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, naraMouth, bagasMouth } = getSpeechState(frame);

  const s1 = win(frame, ABOUT_YOU_SCENES.s1, ABOUT_YOU_SCENES.s2);
  const s2 = win(frame, ABOUT_YOU_SCENES.s2, ABOUT_YOU_SCENES.s3);
  const s3 = win(frame, ABOUT_YOU_SCENES.s3, ABOUT_YOU_SCENES.s4);
  const s4 = win(frame, ABOUT_YOU_SCENES.s4, ABOUT_YOU_SCENES.s5);
  const s5 = win(frame, ABOUT_YOU_SCENES.s5, WEBTOON_ABOUT_YOU_FRAMES);

  const camScale = 1 + Math.sin(frame * 0.011) * 0.015;
  const naraPassX = interpolate(frame, [ABOUT_YOU_SCENES.s3, ABOUT_YOU_SCENES.s4], [620, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const crowdX = interpolate(frame, [ABOUT_YOU_SCENES.s3, ABOUT_YOU_SCENES.s4], [-100, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Absurd TikTok "About You" car-roof pose glides into the road behind the bus stop!
  const carMemeX = interpolate(frame, [ABOUT_YOU_SCENES.s3 + 15, ABOUT_YOU_SCENES.s3 + 115], [-240, 295], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const tp2 =
    interpolate(frame, [ABOUT_YOU_SCENES.s2 + 8, ABOUT_YOU_SCENES.s2 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [ABOUT_YOU_SCENES.s2 + 110, ABOUT_YOU_SCENES.s2 + 130], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const endCardProg = interpolate(frame, [ABOUT_YOU_SCENES.s5 + 15, ABOUT_YOU_SCENES.s5 + 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(
    frame,
    [WEBTOON_ABOUT_YOU_FRAMES - 75, WEBTOON_ABOUT_YOU_FRAMES - 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const tp1 =
    interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [150, 170], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp3 =
    interpolate(frame, [ABOUT_YOU_SCENES.s3 + 10, ABOUT_YOU_SCENES.s3 + 25], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [ABOUT_YOU_SCENES.s3 + 130, ABOUT_YOU_SCENES.s3 + 150], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D111A", overflow: "hidden" }}>
      {/* The 1975 - About You with Smart Auto-Ducking */}
      <Audio
        src={staticFile("assets/webtoon-about-you/about-you.mp3")}
        volume={(f) => {
          const base =
            0.84 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [WEBTOON_ABOUT_YOU_FRAMES - 110, WEBTOON_ABOUT_YOU_FRAMES - 5], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* Seamless Rain SFX during rain scenes */}
      <Sequence from={ABOUT_YOU_SCENES.s3} durationInFrames={WEBTOON_ABOUT_YOU_FRAMES - ABOUT_YOU_SCENES.s3}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-rain-long.wav")} volume={0.18} />
      </Sequence>

      {/* All 12 Frame-Accurate ElevenLabs v3 Native Indonesian Voice Clips */}
      {WEBTOON_ABOUT_YOU_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio src={staticFile(`assets/webtoon-about-you/audio/${c.file}`)} volume={1.0} />
        </Sequence>
      ))}

      {/* SCENE 1: FLASHBACK — HALTE SENJA & PAYUNG KUNING */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgBusStopRain frame={frame} mood="sunset" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <YellowUmbrella x={540} y={922} scale={1.48} />
            <WebtoonNara x={430} y={1185} scale={1.25} mood="warm" pose="sit" lookX={5} mouthOpen={naraMouth} frame={frame} />
            <WebtoonRaka x={645} y={1170} scale={1.28} mood="warm" pose="sit" lookX={-5} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <TimePill text="Bertahun-tahun lalu." opacity={tp1} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2: SEKARANG — NONGKRONG DI KEDAI KOPI BARENG BAGAS & SINTA (VERSI DEWASA/KASUAL) */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgCoffeeShopRain frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagasCasual x={255} y={1360} scale={1.32} lookX={6} mouthOpen={bagasMouth} frame={frame} />
            <WebtoonRakaCasual x={545} y={1350} scale={1.36} mood="neutral" lookX={-4} mouthOpen={rakaMouth} frame={frame} />
            <WebtoonSintaCasual x={845} y={1365} scale={1.28} lookX={-6} frame={frame} />
          </svg>
          <CafeTableForeground />
          <TimePill text="Bertahun-tahun kemudian — Kopi Senja." opacity={tp2} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 3: SORE HUJAN — HALTE + PAPASAN NARA + MOMEN ABSURD POSE ABOUT YOU DI ATAS MOBIL! */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgBusStopRain frame={frame} mood="storm" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            {/* Absurd meme guy standing on top of car roof grounded on the road behind the bus stop! */}
            <AboutYouCarRoofGuy x={carMemeX} y={1318} scale={0.94} frame={frame} />
            <CrowdPasserby x={crowdX} y={1330} scale={0.95} color="#1E2B3A" frame={frame} />
            {/* Adult Nara full-body in beige trench coat & clear umbrella walking past */}
            <WebtoonNaraCasual
              x={naraPassX}
              y={1285}
              scale={1.08}
              mood="warm"
              lookX={-5}
              withUmbrella
              walking
              frame={frame}
            />
            {/* Adult Raka full-body standing deadpan & melancholic in foreground watching her pass */}
            <WebtoonRakaCasual x={785} y={1340} scale={1.42} mood="sad" lookX={-6} frame={frame} />
          </svg>
          <TimePill text="Sore ini, di halte yang sama." opacity={tp3} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4: MALAM HUJAN — JPO / BALKON KOTA BERDAMAI DENGAN KENANGAN */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale * 1.04})` }}>
          <BgCityOverpassNight frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRakaCasual
              x={510}
              y={1330}
              scale={1.46}
              mood={frame > ABOUT_YOU_SCENES.s4 + 340 ? "warm" : "sad"}
              holdingPhone
              frame={frame}
            />
          </svg>
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 5: ENDING — KARTU REFLEKSI ABOUT YOU DI ATAS KOTA MALAM */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgCityOverpassNight frame={frame} />
          <AboutYouEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < ABOUT_YOU_SCENES.s5 && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "nara" ? 445 : cue.speaker === "bagas" ? 395 : 540}
          y={790}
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
