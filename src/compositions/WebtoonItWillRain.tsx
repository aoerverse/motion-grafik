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
  BgBedroomRain,
  BgBusStopRain,
  BgClassroomMorning,
  ChibiBubble,
  FilmGrainOverlay,
  FoldedNoteCard,
  TimePill,
  YellowUmbrella,
} from "../shared/ChibiSchool2D";
import { WebtoonNara, WebtoonRaka } from "../shared/WebtoonSchool2D";
import { WEBTOON_RAIN_CUES } from "../shared/webtoonRainTiming";

export const WEBTOON_IT_WILL_RAIN_FRAMES = 3060; // 102s = 1m 42s @ 30 FPS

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
    e >= WEBTOON_IT_WILL_RAIN_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_RAIN_CUES) {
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
      };
    }
  }
  return { cue: null, opacity: 0, rakaMouth: 0, naraMouth: 0 };
}

function isVoiceActive(frame: number): number {
  let duck = 0;
  for (const cue of WEBTOON_RAIN_CUES) {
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

const WebtoonTrainStation: React.FC<{ frame: number; trainOffset: number; naraMouth: number }> = ({
  frame,
  trainOffset,
  naraMouth,
}) => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
    <rect width="1080" height="1920" fill="#27364A" />
    <rect x={0} y={0} width={1080} height={240} fill="#161D28" />
    <rect x={315} y={295} width={450} height={138} rx={18} fill="#141820" stroke="#364254" strokeWidth={4} />
    <text x={540} y={355} textAnchor="middle" fill="#F4C542" fontSize={36} fontWeight={800} fontFamily="sans-serif">
      PERON 2 · 07:15
    </text>
    <text x={540} y={404} textAnchor="middle" fill="#EAEFF5" fontSize={30} fontWeight={600} fontFamily="sans-serif">
      KEBERANGKATAN
    </text>
    <g transform={`translate(${trainOffset}, 0)`}>
      <rect x={-140} y={760} width={1360} height={470} rx={26} fill="#F5F7FA" stroke="#231F20" strokeWidth={6} />
      <rect x={-140} y={1080} width={1360} height={24} fill="#315C99" />
      <rect x={-140} y={1108} width={1360} height={14} fill="#E07543" />
      <rect x={210} y={845} width={150} height={365} rx={12} fill="#66707D" stroke="#231F20" strokeWidth={5} />
      {[10, 420, 645, 870].map((wx) => (
        <rect key={wx} x={wx} y={850} width={175} height={195} rx={16} fill="#D5E4F0" stroke="#231F20" strokeWidth={5} />
      ))}
      <g clipPath="url(#wt-train-win)">
        <defs>
          <clipPath id="wt-train-win">
            <rect x={648} y={853} width={169} height={189} rx={14} />
          </clipPath>
        </defs>
        <WebtoonNara x={732} y={1155} scale={1.38} mood="sad" pose="bust" mouthOpen={naraMouth} frame={frame} />
      </g>
      {[60, 290, 560, 790, 1020].map((cx) => (
        <circle key={cx} cx={cx} cy={1245} r={42} fill="#464E59" stroke="#231F20" strokeWidth={5} />
      ))}
    </g>
    <rect x={95} y={240} width={28} height={1060} fill="#2D3542" stroke="#231F20" strokeWidth={4} />
    <rect x={957} y={240} width={28} height={1060} fill="#2D3542" stroke="#231F20" strokeWidth={4} />
    <rect x={0} y={1285} width={1080} height={635} fill="#4E5664" />
    <rect x={0} y={1285} width={1080} height={22} fill="#F4C542" stroke="#231F20" strokeWidth={3} />
  </svg>
);

export const WebtoonItWillRain: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, naraMouth } = getSpeechState(frame);

  const s1 = win(frame, 0, 420);
  const s2 = win(frame, 420, 780);
  const s3 = win(frame, 780, 1200);
  const s4 = win(frame, 1200, 1620);
  const s5 = win(frame, 1620, 2040);
  const s6 = win(frame, 2040, 2460);
  const s7 = win(frame, 2460, 3060);

  const trainOffset = interpolate(frame, [1420, 1620], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const camScale = 1 + Math.sin(frame * 0.012) * 0.015;
  const noteProg = interpolate(frame, [2595, 2650], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(frame, [2975, 3055], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const timePill1 =
    interpolate(frame, [16, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [180, 200], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const timePill3 =
    interpolate(frame, [795, 810], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [950, 970], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E121B", overflow: "hidden" }}>
      {/* Bruno Mars - It Will Rain with Smart Auto-Ducking during Character Dialogue! */}
      <Audio
        src={staticFile("assets/chibi-rain/it-will-rain.mp3")}
        volume={(f) => {
          const base =
            0.86 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [2930, 3055], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.68);
        }}
      />

      {/* Seamless Rain SFX under rainy scenes */}
      <Sequence from={1620} durationInFrames={840}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-rain-long.wav")} volume={0.18} />
      </Sequence>

      {/* All 10 Acoustically Verified Character Voice Cues (Raka = Puck, Nara = Sulafat) */}
      {WEBTOON_RAIN_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio
            src={staticFile(`assets/webtoon-rain/audio/${c.file}`)}
            startFrom={c.srcStart}
            endAt={c.srcEnd + 2}
            volume={1.0}
          />
        </Sequence>
      ))}

      {/* SCENE 1 (0..420): HALTE SENJA — WEBTOON RAKA & NARA DI BAWAH PAYUNG KUNING */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgBusStopRain frame={frame} mood="sunset" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <YellowUmbrella x={540} y={922} scale={1.48} />
            <WebtoonNara x={430} y={1185} scale={1.25} mood="warm" pose="sit" lookX={5} mouthOpen={naraMouth} frame={frame} />
            <WebtoonRaka x={645} y={1170} scale={1.28} mood="shy" pose="sit" lookX={-5} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <TimePill text="Dua tahun lalu." opacity={timePill1} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2 (420..780): KELAS PAGI CERAH */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgClassroomMorning frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonNara x={400} y={1175} scale={1.32} mood="wave" pose="wave" lookX={5} mouthOpen={naraMouth} frame={frame} />
            <WebtoonRaka x={675} y={1160} scale={1.34} mood="warm" pose="sit" lookX={-5} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 3 (780..1200): HALTE SORE MENDUNG — KABAR PINDAH */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgBusStopRain frame={frame} mood="storm" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonNara x={415} y={1175} scale={1.28} mood="sad" pose="holdPaper" lookX={5} mouthOpen={naraMouth} frame={frame} />
            <WebtoonRaka
              x={660}
              y={1160}
              scale={1.3}
              mood={frame > 980 ? "sad" : "neutral"}
              pose="idle"
              lookX={-5}
              mouthOpen={rakaMouth}
              frame={frame}
            />
          </svg>
          <TimePill text="Satu tahun kemudian." opacity={timePill3} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4 (1200..1620): PERON KERETA — PERPISAHAN & PAYUNG KUNING */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4 }}>
          <WebtoonTrainStation frame={frame} trainOffset={trainOffset} naraMouth={naraMouth} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRaka
              x={270}
              y={1210}
              scale={1.34}
              mood={frame > 1420 ? "sad" : "neutral"}
              pose="holdUmbrella"
              lookX={6}
              mouthOpen={rakaMouth}
              frame={frame}
            />
          </svg>
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 5 (1620..2040): CHORUS DROP — KAMAR MALAM HUJAN */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5, transform: `scale(${camScale})` }}>
          <BgBedroomRain frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRaka x={455} y={1180} scale={1.36} mood="sad" pose="sit" lookX={3} frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 6 (2040..2460): CLIMAX — HALTE HUJAN BADAI, MEMELUK PAYUNG KUNING */}
      {s6 > 0.001 && (
        <AbsoluteFill style={{ opacity: s6, transform: `scale(${camScale})` }}>
          <BgBusStopRain frame={frame} mood="storm" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRaka x={540} y={1175} scale={1.38} mood="crying" pose="hugUmbrella" frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 7 (2460..3060): MALAM BERBINTANG + SURAT LIPAT TERBUKA */}
      {s7 > 0.001 && (
        <AbsoluteFill style={{ opacity: s7 }}>
          <BgBusStopRain frame={frame} mood="starry" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRaka x={540} y={1180} scale={1.28} mood="sad" pose="sit" frame={frame} />
            <YellowUmbrella x={685} y={1255} scale={0.96} rotate={18} folded />
          </svg>
          <FoldedNoteCard progress={noteProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES MATCHING REAL VOICE CUES */}
      {cue && cue.text && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "nara" ? (frame >= 1200 && frame < 1620 ? 600 : 475) : 565}
          y={frame >= 1200 && frame < 1620 ? 745 : 795}
          tailDir={cue.thought ? "center" : cue.speaker === "nara" ? "left" : "right"}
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
