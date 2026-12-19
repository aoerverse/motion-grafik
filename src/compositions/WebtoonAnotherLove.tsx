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
  TimePill,
} from "../shared/ChibiSchool2D";
import { WebtoonNara, WebtoonRaka } from "../shared/WebtoonSchool2D";
import { WebtoonBagas, WebtoonSinta } from "../shared/WebtoonFriends2D";
import { WEBTOON_ANOTHER_LOVE_CUES } from "../shared/webtoonAnotherLoveTiming";

export const WEBTOON_ANOTHER_LOVE_FRAMES = 3300; // 110s = 1m 50s @ 30 FPS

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
    e >= WEBTOON_ANOTHER_LOVE_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_ANOTHER_LOVE_CUES) {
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
  for (const cue of WEBTOON_ANOTHER_LOVE_CUES) {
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

const ExTextBanner: React.FC<{ opacity: number }> = ({ opacity }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 175,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 720,
          backgroundColor: "rgba(18, 24, 34, 0.94)",
          border: "2.5px solid rgba(244, 197, 66, 0.45)",
          borderRadius: 28,
          padding: "22px 30px",
          display: "flex",
          alignItems: "center",
          gap: 20,
          boxShadow: "0 18px 46px rgba(0,0,0,0.5)",
          fontFamily: "'Segoe UI', 'Inter', sans-serif",
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 99,
            backgroundColor: "#3D4F68",
            color: "#FAF7F0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            fontWeight: 800,
          }}
        >
          D
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#FAF7F0", fontSize: 27, fontWeight: 800 }}>Mantan</span>
            <span style={{ color: "#9AA5B8", fontSize: 20 }}>Baru saja</span>
          </div>
          <div style={{ color: "#DCE4F0", fontSize: 24, marginTop: 4 }}>
            &ldquo;Ra, bisa ketemu sebentar? Aku mau ngobrol...&rdquo;
          </div>
        </div>
      </div>
    </div>
  );
};

const AnotherLoveEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
            fontSize: 41,
            lineHeight: 1.62,
            color: "#2C251F",
            textAlign: "center",
          }}
        >
          <div>Aku selalu ada untuk menyembuhkanmu...</div>
          <div style={{ marginTop: 14 }}>sampai lupa, siapa yang akan menyembuhkan aku</div>
          <div>setelah kamu kembali padanya.</div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonAnotherLove: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, naraMouth, bagasMouth } = getSpeechState(frame);

  const s1 = win(frame, 0, 840);         // 0:00-0:28: Halte Senja — Jadi Tempat Pulang Nara
  const s2 = win(frame, 840, 1745);      // 0:28-0:58: Nongkrong Ramai — Peringatan Bagas
  const s3 = win(frame, 1745, 2385);     // 0:58-1:20: Pesan Masuk Mantan -> Nara Pergi (Chorus hits 1:14!)
  const s4 = win(frame, 2385, 2960);     // 1:20-1:39: REFF CLIMAX! Kamar Hujan Gelap — Menangis
  const s5 = win(frame, 2960, 3300);     // 1:39-1:50: Kartu Refleksi Penutup + Fade to Black

  const camScale = 1 + Math.sin(frame * 0.012) * 0.015;
  const naraLeaveX = interpolate(frame, [2055, 2150], [420, -180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const exBannerOp =
    interpolate(frame, [1755, 1775], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [2050, 2075], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const endCardProg = interpolate(frame, [2975, 3040], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(frame, [3220, 3295], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tp1 =
    interpolate(frame, [10, 25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D111A", overflow: "hidden" }}>
      {/* Tom Odell - Another Love starting at 20s so CHORUS hits dead-on at 1:14 (frame 2220)! */}
      <Audio
        src={staticFile("assets/webtoon-another-love/another-love.mp3")}
        startFrom={600}
        volume={(f) => {
          const base =
            0.9 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [3185, 3295], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.65);
        }}
      />

      {/* Seamless Rain SFX under rainy scenes */}
      <Sequence from={1745} durationInFrames={1540}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-rain-long.wav")} volume={0.18} />
      </Sequence>

      {/* Notification Pop when Ex texts + Heart-drop when Nara leaves */}
      <Sequence from={1755} durationInFrames={20}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-notif-pop.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={2085} durationInFrames={55}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-heart-drop.wav")} volume={0.58} />
      </Sequence>

      {/* All 13 Acoustically Verified Voice & Narration Cues */}
      {WEBTOON_ANOTHER_LOVE_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio
            src={staticFile(`assets/webtoon-another-love/audio/${c.file}`)}
            startFrom={c.srcStart}
            endAt={c.srcEnd + 2}
            volume={1.0}
          />
        </Sequence>
      ))}

      {/* SCENE 1 (0..840): HALTE SENJA — RAKA SELALU JADI TEMPAT PULANG NARA */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgBusStopRain frame={frame} mood="sunset" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonNara
              x={420}
              y={1185}
              scale={1.26}
              mood={frame < 460 ? "sad" : "warm"}
              pose="sit"
              lookX={5}
              mouthOpen={naraMouth}
              frame={frame}
            />
            <WebtoonRaka x={655} y={1170} scale={1.28} mood="warm" pose="sit" lookX={-5} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <TimePill text="Berbulan-bulan yang lalu." opacity={tp1} />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2 (840..1745): NONGKRONG RAMAI — PERINGATAN JUJUR BAGAS */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgClassroomMorning frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagas x={200} y={1180} scale={1.18} lookX={6} mouthOpen={bagasMouth} frame={frame} />
            <WebtoonRaka x={465} y={1175} scale={1.24} mood={frame > 1300 ? "shy" : "neutral"} pose="sit" lookX={-4} mouthOpen={rakaMouth} frame={frame} />
            <WebtoonNara x={715} y={1190} scale={1.18} mood="warm" pose="sit" lookX={-4} frame={frame} />
            <WebtoonSinta x={920} y={1195} scale={1.12} lookX={-5} frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 3 (1745..2385): HALTE SORE MENDUNG — CHAT DARI MANTAN & NARA PERGI */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgBusStopRain frame={frame} mood="storm" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            {frame < 2150 && (
              <WebtoonNara
                x={naraLeaveX}
                y={1185}
                scale={1.26}
                mood="warm"
                pose={frame >= 2055 ? "idle" : "sit"}
                lookX={frame >= 2055 ? -6 : 5}
                mouthOpen={naraMouth}
                frame={frame}
              />
            )}
            <WebtoonRaka
              x={655}
              y={1175}
              scale={1.28}
              mood={frame >= 2080 ? "sad" : "warm"}
              pose="sit"
              lookX={-5}
              mouthOpen={rakaMouth}
              frame={frame}
            />
          </svg>
          <ExTextBanner opacity={exBannerOp} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4 (2385..2960): KLIMAKS REFF ANOTHER LOVE — KAMAR GELAP HUJAN */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale * 1.04})` }}>
          <BgBedroomRain frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(8, 12, 24, 0.34)", pointerEvents: "none" }} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRaka x={490} y={1190} scale={1.4} mood="crying" pose="sit" frame={frame} />
          </svg>
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 5 (2960..3300): KARTU REFLEKSI PENUTUP */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5 }}>
          <BgBedroomRain frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(8, 12, 24, 0.42)", pointerEvents: "none" }} />
          <AnotherLoveEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < 2960 && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "nara" ? 450 : cue.speaker === "bagas" ? 375 : 540}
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
