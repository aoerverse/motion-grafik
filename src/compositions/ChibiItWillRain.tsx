import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  BgBedroomRain,
  BgBusStopRain,
  BgClassroomMorning,
  BgTrainStation,
  ChibiBubble,
  ChibiNara,
  ChibiRaka,
  FilmGrainOverlay,
  FoldedNoteCard,
  TimePill,
  YellowUmbrella,
} from "../shared/ChibiSchool2D";

export const CHIBI_IT_WILL_RAIN_FRAMES = 3060; // 102s = 1m 42s @ 30 FPS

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
    e >= CHIBI_IT_WILL_RAIN_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function bub(frame: number, s: number, e: number): number {
  return (
    interpolate(frame, [s, s + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [e - 12, e], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
}

export const ChibiItWillRain: React.FC = () => {
  const frame = useCurrentFrame();

  // Scene windows locked to Bruno Mars - It Will Rain energy beats
  const s1 = win(frame, 0, 420);         // 0s-14s: Sunset Bus Stop + Yellow Umbrella
  const s2 = win(frame, 420, 780);       // 14s-26s: Morning Classroom
  const s3 = win(frame, 780, 1200);      // 26s-40s: Cloudy Bus Stop (Moving away news)
  const s4 = win(frame, 1200, 1620);     // 40s-54s: Train Station Goodbye (Train leaves into chorus!)
  const s5 = win(frame, 1620, 2040);     // 54s-68s: Rainy Bedroom Night (Chorus Drop!)
  const s6 = win(frame, 2040, 2460);     // 68s-82s: Heavy Rain Storm Bus Stop (Crying + hugging umbrella)
  const s7 = win(frame, 2460, 3060);     // 82s-102s: Starry Night + Folded Letter Reveal

  // Train smoothly departs from frame 1420 -> 1620 right into the chorus drop!
  const trainOffset = interpolate(frame, [1420, 1620], [0, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  // Gentle camera drift per scene
  const camScale = 1 + Math.sin(frame * 0.012) * 0.015;
  const noteProg = interpolate(frame, [2605, 2660], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(frame, [2975, 3055], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E121B", overflow: "hidden" }}>
      {/* Bruno Mars - It Will Rain (0s..102s with smooth fade-in & fade-out) */}
      <Audio
        src={staticFile("assets/chibi-rain/it-will-rain.mp3")}
        volume={(f) =>
          0.92 *
          interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
          interpolate(f, [2930, 3055], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        }
      />

      {/* SCENE 1 (0..420): HALTE SEKOLAH, HUJAN SENJA — PAYUNG KUNING */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgBusStopRain frame={frame} mood="sunset" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <YellowUmbrella x={540} y={1085} scale={1.32} />
            <ChibiNara x={445} y={1225} scale={1.22} mood="happy" seated frame={frame} />
            <ChibiRaka x={635} y={1220} scale={1.24} mood="shy" seated frame={frame} />
          </svg>
          <TimePill text="Dua tahun lalu." opacity={bub(frame, 18, 210)} />
          <ChibiBubble
            text={"Kalau hujan turun,\njangan pulang sendirian, ya!"}
            x={465}
            y={945}
            tailDir="left"
            opacity={bub(frame, 48, 222)}
          />
          <ChibiBubble
            text={"Iya... aku selalu\ntunggu kamu di sini."}
            x={600}
            y={945}
            tailDir="right"
            opacity={bub(frame, 236, 405)}
          />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2 (420..780): KELAS PAGI CERAH */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgClassroomMorning frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <ChibiNara x={410} y={1210} scale={1.28} mood="wave" seated frame={frame} />
            <ChibiRaka x={670} y={1205} scale={1.3} mood="happy" seated frame={frame} />
          </svg>
          <ChibiBubble
            text={"Besok pulang bareng\nlagi ya, Ka!"}
            x={440}
            y={945}
            tailDir="left"
            opacity={bub(frame, 455, 610)}
          />
          <ChibiBubble
            text={"Kirain hari kayak gini\nbakal ada selamanya..."}
            x={610}
            y={945}
            thought
            opacity={bub(frame, 624, 768)}
          />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 3 (780..1200): HALTE SORE MENDUNG — KABAR PINDAH */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgBusStopRain frame={frame} mood="storm" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <ChibiNara x={425} y={1230} scale={1.24} mood="sad" holdPaper frame={frame} />
            <ChibiRaka x={655} y={1225} scale={1.26} mood={frame > 980 ? "sad" : "neutral"} frame={frame} />
          </svg>
          <TimePill text="Satu tahun kemudian." opacity={bub(frame, 798, 960)} />
          <ChibiBubble
            text={"Ka, minggu depan aku\nharus pindah ikut orang tua..."}
            x={480}
            y={965}
            tailDir="left"
            opacity={bub(frame, 835, 1030)}
          />
          <ChibiBubble
            text={"Pindah... sejauh itu?"}
            x={630}
            y={965}
            tailDir="right"
            opacity={bub(frame, 1046, 1188)}
          />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4 (1200..1620): PERON KERETA — PERPISAHAN & PAYUNG KUNING */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4 }}>
          <BgTrainStation frame={frame} trainOffset={trainOffset} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <ChibiRaka x={275} y={1270} scale={1.32} mood={frame > 1420 ? "sad" : "neutral"} holdUmbrella frame={frame} />
            <YellowUmbrella x={352} y={1310} scale={0.85} rotate={10} folded />
          </svg>
          <ChibiBubble
            text={"Simpan payungnya ya,\nbiar kamu nggak kehujanan lagi."}
            x={610}
            y={770}
            tailDir="right"
            opacity={bub(frame, 1235, 1415)}
          />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 5 (1620..2040): CHORUS DROP — KAMAR MALAM HUJAN */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5, transform: `scale(${camScale})` }}>
          <BgBedroomRain frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <ChibiRaka x={465} y={1210} scale={1.38} mood="sad" seated frame={frame} />
          </svg>
          <ChibiBubble
            text={"Selama payungnya masih di sini,\nkamu belum benar-benar pergi... kan?"}
            x={510}
            y={920}
            thought
            opacity={bub(frame, 1675, 2005)}
          />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 6 (2040..2460): CLIMAX — HALTE HUJAN DERAS, MEMELUK PAYUNG KUNING */}
      {s6 > 0.001 && (
        <AbsoluteFill style={{ opacity: s6, transform: `scale(${camScale})` }}>
          <BgBusStopRain frame={frame} mood="storm" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <ChibiRaka x={540} y={1225} scale={1.36} mood="crying" hugUmbrella frame={frame} />
          </svg>
          <ChibiBubble
            text={"Hari ini hujan lagi.\nDan kamu beneran nggak di sini."}
            x={540}
            y={925}
            thought
            opacity={bub(frame, 2095, 2415)}
          />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 7 (2460..3060): MALAM BERBINTANG + SURAT LIPAT TERBUKA */}
      {s7 > 0.001 && (
        <AbsoluteFill style={{ opacity: s7 }}>
          <BgBusStopRain frame={frame} mood="starry" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <ChibiRaka x={540} y={1225} scale={1.25} mood="sad" seated frame={frame} />
            <YellowUmbrella x={665} y={1275} scale={0.92} rotate={18} folded />
          </svg>
          <ChibiBubble
            text={"Eh... ada kertas di dalam payungnya?"}
            x={540}
            y={945}
            thought
            opacity={bub(frame, 2480, 2595)}
          />
          <FoldedNoteCard progress={noteProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* Clean Fade to Black */}
      {fadeOutBlack > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#06080E", opacity: fadeOutBlack, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
