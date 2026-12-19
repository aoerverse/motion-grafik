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
import { WEBTOON_SISA_RASA_CUES } from "../shared/webtoonSisaRasaTiming";

export const WEBTOON_SISA_RASA_FRAMES = 3630; // 121s = 2m 01s @ 30 FPS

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
    e >= WEBTOON_SISA_RASA_FRAMES - 10
      ? 1
      : interpolate(frame, [e - 4, e + fade], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return fi * fo;
}

function getSpeechState(frame: number) {
  for (const cue of WEBTOON_SISA_RASA_CUES) {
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
  for (const cue of WEBTOON_SISA_RASA_CUES) {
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

// ============================================================================
// PINNED CHAT / UNPIN CHAT / TYPING-DELETE PHONE UI CARD
// ============================================================================
const PinnedChatCard: React.FC<{
  mode: "pinned_warm" | "cold_reply" | "ghosted_story" | "typing_delete" | "unpin";
  localFrame: number;
  opacity: number;
}> = ({ mode, localFrame, opacity }) => {
  if (opacity <= 0.01) return null;
  const fullDraft = "Sebenernya kita masih bisa kayak dulu nggak sih?";
  const typedLen =
    localFrame < 95
      ? Math.min(fullDraft.length, Math.floor(localFrame * 0.65))
      : localFrame < 140
        ? fullDraft.length
        : Math.max(0, fullDraft.length - Math.floor((localFrame - 140) * 1.1));
  const draftText = fullDraft.slice(0, typedLen);
  const unpinned = mode === "unpin" && localFrame >= 85;

  return (
    <div
      style={{
        position: "absolute",
        top: 185,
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
          width: 740,
          backgroundColor: "rgba(18, 24, 34, 0.94)",
          border: "2.5px solid rgba(255, 255, 255, 0.16)",
          borderRadius: 30,
          padding: "26px 32px",
          boxShadow: "0 20px 52px rgba(0,0,0,0.52)",
          fontFamily: "'Segoe UI', 'Inter', sans-serif",
          color: "#F5F7FA",
        }}
      >
        {/* Header Row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 99,
                backgroundColor: "#9E3B4A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: 26,
              }}
            >
              N
            </div>
            <div>
              <div style={{ fontSize: 30, fontWeight: 800 }}>Nara</div>
              <div style={{ fontSize: 20, color: mode === "pinned_warm" ? "#8EE0A7" : "#9AA5B8" }}>
                {mode === "pinned_warm"
                  ? "Online"
                  : mode === "ghosted_story"
                    ? "Baru saja mengunggah Story · 12m"
                    : "Terakhir dilihat 4 jam lalu"}
              </div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: unpinned ? "rgba(180,75,85,0.25)" : "rgba(244,197,66,0.22)",
              color: unpinned ? "#F09098" : "#F4C542",
              padding: "8px 18px",
              borderRadius: 99,
              fontSize: 21,
              fontWeight: 800,
            }}
          >
            {unpinned ? "Sematan dilepas" : "📌 Disematkan"}
          </div>
        </div>

        {/* Chat Body */}
        {mode === "pinned_warm" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ alignSelf: "flex-start", backgroundColor: "#293548", padding: "14px 20px", borderRadius: 18, fontSize: 25 }}>
              Udah sampai rumah belum?
            </div>
            <div style={{ alignSelf: "flex-end", backgroundColor: "#2C5E4F", padding: "14px 20px", borderRadius: 18, fontSize: 25 }}>
              Baru nyampe! Hari ini seru banget hehe ✓✓
            </div>
          </div>
        )}

        {mode === "cold_reply" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ alignSelf: "flex-end", backgroundColor: "#2B3C4E", padding: "14px 20px", borderRadius: 18, fontSize: 24 }}>
              Hari ini pulang bareng nggak? <span style={{ fontSize: 18, opacity: 0.65 }}>16:05</span>
            </div>
            <div style={{ alignSelf: "flex-start", backgroundColor: "#293548", padding: "14px 20px", borderRadius: 18, fontSize: 24 }}>
              Maaf baru baca, lagi sibuk nih. Oh iya duluan aja. <span style={{ fontSize: 18, opacity: 0.65 }}>21:42</span>
            </div>
          </div>
        )}

        {mode === "ghosted_story" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ alignSelf: "flex-end", backgroundColor: "#2B3C4E", padding: "14px 20px", borderRadius: 18, fontSize: 24 }}>
              Lagi sibuk banget ya akhir-akhir ini? <span style={{ fontSize: 18, opacity: 0.6 }}>18:20 ✓✓</span>
            </div>
            <div style={{ fontSize: 21, color: "#9AA5B8", textAlign: "right" }}>Belum dibaca · 4 jam lalu</div>
          </div>
        )}

        {mode === "typing_delete" && (
          <div
            style={{
              backgroundColor: "#111722",
              border: "2px solid #39465C",
              borderRadius: 18,
              padding: "16px 22px",
              fontSize: 25,
              minHeight: 64,
              color: draftText ? "#FAF7F0" : "#6E7B91",
            }}
          >
            {draftText || "Ketik pesan..."}
            <span style={{ opacity: localFrame % 16 < 8 ? 1 : 0 }}>|</span>
          </div>
        )}

        {mode === "unpin" && (
          <div style={{ display: "flex", justifyContent: "center", paddingTop: 6 }}>
            <div
              style={{
                backgroundColor: unpinned ? "#363E4D" : "#B84A58",
                color: "#FFFFFF",
                padding: "16px 34px",
                borderRadius: 16,
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              {unpinned ? "✓ Chat tidak lagi disematkan" : "Lepas Sematan Chat Nara?"}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const SisaRasaEndCard: React.FC<{ progress: number }> = ({ progress }) => {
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
            fontSize: 42,
            lineHeight: 1.62,
            color: "#2C251F",
            textAlign: "center",
          }}
        >
          <div>Ternyata kehilangan paling sepi itu...</div>
          <div style={{ marginTop: 14 }}>pas orangnya masih ada,</div>
          <div>tapi udah bukan buat kita lagi.</div>
        </div>
      </div>
    </div>
  );
};

export const WebtoonSisaRasa: React.FC = () => {
  const frame = useCurrentFrame();
  const { cue, opacity: bubOp, rakaMouth, naraMouth, bagasMouth } = getSpeechState(frame);

  const s1 = win(frame, 0, 810);         // 0:00-0:27: Dulu Paling Akrab + Pinned Chat
  const s2 = win(frame, 810, 1800);      // 0:27-1:00: Halte Sore + Cold Reply + Bagas & Raka
  const s3 = win(frame, 1800, 2650);     // 1:00-1:28: Night Bedroom + Ghosted 4h + Nara Story
  const s4 = win(frame, 2650, 3025);     // 1:28-1:41: Typing & Deleting draft (Chorus!)
  const s5 = win(frame, 3025, 3630);     // 1:41-2:01: REFF CLIMAX! Unpin Chat + Crying + End Note

  const camScale = 1 + Math.sin(frame * 0.012) * 0.015;
  const endCardProg = interpolate(frame, [3430, 3495], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutBlack = interpolate(frame, [3550, 3625], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tp1 =
    interpolate(frame, [10, 25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tp2 =
    interpolate(frame, [820, 835], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [950, 970], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D111A", overflow: "hidden" }}>
      {/* Mahalini - Sisa Rasa (0s..121s: Chorus hits 1:20..1:56 right across Story -> Typing-Delete -> Unpin!) */}
      <Audio
        src={staticFile("assets/webtoon-sisa-rasa/sisa-rasa.mp3")}
        volume={(f) => {
          const base =
            0.88 *
            interpolate(f, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
            interpolate(f, [3510, 3625], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const duck = isVoiceActive(f);
          return base * (1 - duck * 0.66);
        }}
      />

      {/* Seamless Rain SFX during night scenes */}
      <Sequence from={1800} durationInFrames={1800}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-rain-long.wav")} volume={0.18} />
      </Sequence>

      {/* Typing & Heart-drop SFX */}
      <Sequence from={2665} durationInFrames={48}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-typing-burst.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={3110} durationInFrames={55}>
        <Audio src={staticFile("assets/unseen-love-extended/sfx/sfx-heart-drop.wav")} volume={0.55} />
      </Sequence>

      {/* All 16 Acoustically Verified Character Voice & Narration Cues */}
      {WEBTOON_SISA_RASA_CUES.map((c) => (
        <Sequence key={c.id} from={c.startFrame} durationInFrames={c.durationFrames + 3}>
          <Audio
            src={staticFile(`assets/webtoon-sisa-rasa/audio-v2/${c.file}`)}
            startFrom={c.srcStart}
            endAt={c.srcEnd + 2}
            volume={1.0}
          />
        </Sequence>
      ))}

      {/* SCENE 1 (0..810): DULU PALING AKRAB + PINNED CHAT */}
      {s1 > 0.001 && (
        <AbsoluteFill style={{ opacity: s1, transform: `scale(${camScale})` }}>
          <BgClassroomMorning frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagas x={170} y={1185} scale={1.12} lookX={5} frame={frame} />
            <WebtoonNara x={420} y={1190} scale={1.22} mood="warm" pose="sit" lookX={5} mouthOpen={naraMouth} frame={frame} />
            <WebtoonRaka x={665} y={1175} scale={1.24} mood="warm" pose="sit" lookX={-5} mouthOpen={rakaMouth} frame={frame} />
            <WebtoonSinta x={910} y={1195} scale={1.12} lookX={-5} frame={frame} />
          </svg>
          <TimePill text="Dulu, sebelum semuanya berubah." opacity={tp1} />
          <PinnedChatCard
            mode="pinned_warm"
            localFrame={Math.max(0, frame - 645)}
            opacity={interpolate(frame, [640, 660], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
          <FilmGrainOverlay frame={frame} warm />
        </AbsoluteFill>
      )}

      {/* SCENE 2 (810..1800): HALTE SORE MENDUNG — COLD REPLY + BAGAS & RAKA */}
      {s2 > 0.001 && (
        <AbsoluteFill style={{ opacity: s2, transform: `scale(${camScale})` }}>
          <BgBusStopRain frame={frame} mood="storm" />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonBagas x={390} y={1180} scale={1.26} lookX={5} mouthOpen={bagasMouth} frame={frame} />
            <WebtoonRaka x={675} y={1175} scale={1.28} mood="sad" pose="sit" lookX={-4} mouthOpen={rakaMouth} frame={frame} />
          </svg>
          <TimePill text="Beberapa bulan kemudian." opacity={tp2} />
          <PinnedChatCard
            mode="cold_reply"
            localFrame={Math.max(0, frame - 975)}
            opacity={
              interpolate(frame, [970, 990], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
              interpolate(frame, [1295, 1315], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
            }
          />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 3 (1800..2650): MALAM GELAP — CENTANG DUA 4 JAM LALU + STORY NARA */}
      {s3 > 0.001 && (
        <AbsoluteFill style={{ opacity: s3, transform: `scale(${camScale})` }}>
          <BgBedroomRain frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRaka x={475} y={1185} scale={1.36} mood="sad" pose="sit" frame={frame} />
          </svg>
          <PinnedChatCard
            mode="ghosted_story"
            localFrame={Math.max(0, frame - 2060)}
            opacity={interpolate(frame, [2055, 2080], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 4 (2650..3025): NGETIK PANJANG LALU DIHAPUS */}
      {s4 > 0.001 && (
        <AbsoluteFill style={{ opacity: s4, transform: `scale(${camScale})` }}>
          <BgBedroomRain frame={frame} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRaka x={475} y={1185} scale={1.36} mood="sad" pose="sit" frame={frame} />
          </svg>
          <PinnedChatCard
            mode="typing_delete"
            localFrame={Math.max(0, frame - 2660)}
            opacity={interpolate(frame, [2655, 2675], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SCENE 5 (3025..3630): REFF CLIMAX! UNPIN CHAT + MENANGIS + KARTU PENUTUP */}
      {s5 > 0.001 && (
        <AbsoluteFill style={{ opacity: s5, transform: `scale(${camScale * 1.03})` }}>
          <BgBedroomRain frame={frame} />
          <AbsoluteFill style={{ backgroundColor: "rgba(8, 12, 24, 0.34)", pointerEvents: "none" }} />
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <WebtoonRaka x={490} y={1190} scale={1.4} mood="crying" pose="sit" frame={frame} />
          </svg>
          <PinnedChatCard
            mode="unpin"
            localFrame={Math.max(0, frame - 3035)}
            opacity={
              interpolate(frame, [3035, 3055], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
              interpolate(frame, [3410, 3435], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
            }
          />
          <SisaRasaEndCard progress={endCardProg} />
          <FilmGrainOverlay frame={frame} />
        </AbsoluteFill>
      )}

      {/* SYNCED SPEECH / THOUGHT BUBBLES */}
      {cue && frame < 3430 && (
        <ChibiBubble
          text={cue.text}
          x={cue.speaker === "nara" ? 445 : cue.speaker === "bagas" ? 415 : 540}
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
