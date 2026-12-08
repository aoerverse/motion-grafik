import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
} from "remotion";
import { Scene01OpeningMemories } from "../scenes/aoerverse006/Scene01OpeningMemories";
import { Scene02WhenWeWereYoung } from "../scenes/aoerverse006/Scene02WhenWeWereYoung";
import { Scene03YearsDisappear } from "../scenes/aoerverse006/Scene03YearsDisappear";
import { Scene04BrainTime } from "../scenes/aoerverse006/Scene04BrainTime";
import { Scene05IllusionFastLife } from "../scenes/aoerverse006/Scene05IllusionFastLife";
import { Scene06FinalReflection } from "../scenes/aoerverse006/Scene06FinalReflection";
import { Scene07CinematicOutro } from "../scenes/aoerverse006/Scene07CinematicOutro";

/**
 * AOERVERSE 006 Timeline Definition (30 FPS)
 * Total: 3830 frames (~127.67 seconds)
 */
export const AOERVERSE_006_TIMELINE = {
  fps: 30,
  width: 1080,
  height: 1920,
  totalFrames: 3830,
  scenes: {
    scene01: { from: 0, duration: 360 },       // 0:00 - 0:12 (Opening memories fragment)
    scene02: { from: 360, duration: 910 },     // 0:12 - 0:42 (When we were young)
    scene03: { from: 1270, duration: 610 },    // 0:42 - 1:02 (The cycle of routine)
    scene04: { from: 1880, duration: 850 },    // 1:02 - 1:30 (How brain remembers time)
    scene05: { from: 2730, duration: 500 },    // 1:30 - 1:47 (The illusion of speed)
    scene06: { from: 3230, duration: 300 },    // 1:47 - 1:57 (Final reflection)
    scene07: { from: 3530, duration: 300 },    // 1:57 - 2:07 (Cinematic quote & outro)
  },
  audio: {
    // Voice-over clips (strictly non-overlapping)
    vo02: { from: 370, duration: 902 },
    vo03: { from: 1280, duration: 594 },
    vo04: { from: 1890, duration: 835 },
    vo05: { from: 2740, duration: 466 },
    vo06: { from: 3240, duration: 246 },
    // Natural subtle ambience
    clockTick: { from: 1910, duration: 240 },
  },
};

/**
 * Music License Configuration:
 * Set to true when a licensed audio file ('opening_song.mp3' & 'outro_song.mp3')
 * is placed into public/assets/aoerverse006/audio/.
 * When false, the music slots are left empty according to official production guidelines.
 */
const HAS_LICENSED_MUSIC = false;

export const AOERVERSE006: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0D0F12" }}>
      {/* ============================================================ */}
      {/* 1. VISUAL SCENE SEQUENCES                                    */}
      {/* ============================================================ */}

      {/* Scene 01: Opening - Where Did The Time Go? */}
      <Sequence
        durationInFrames={AOERVERSE_006_TIMELINE.scenes.scene01.duration}
      >
        <Scene01OpeningMemories />
      </Sequence>

      {/* Scene 02: When We Were Young */}
      <Sequence
        from={AOERVERSE_006_TIMELINE.scenes.scene02.from}
        durationInFrames={AOERVERSE_006_TIMELINE.scenes.scene02.duration}
      >
        <Scene02WhenWeWereYoung />
      </Sequence>

      {/* Scene 03: The Years Begin To Disappear */}
      <Sequence
        from={AOERVERSE_006_TIMELINE.scenes.scene03.from}
        durationInFrames={AOERVERSE_006_TIMELINE.scenes.scene03.duration}
      >
        <Scene03YearsDisappear />
      </Sequence>

      {/* Scene 04: How Our Brain Remembers Time */}
      <Sequence
        from={AOERVERSE_006_TIMELINE.scenes.scene04.from}
        durationInFrames={AOERVERSE_006_TIMELINE.scenes.scene04.duration}
      >
        <Scene04BrainTime />
      </Sequence>

      {/* Scene 05: The Illusion Of A Fast Life */}
      <Sequence
        from={AOERVERSE_006_TIMELINE.scenes.scene05.from}
        durationInFrames={AOERVERSE_006_TIMELINE.scenes.scene05.duration}
      >
        <Scene05IllusionFastLife />
      </Sequence>

      {/* Scene 06: Final Reflection */}
      <Sequence
        from={AOERVERSE_006_TIMELINE.scenes.scene06.from}
        durationInFrames={AOERVERSE_006_TIMELINE.scenes.scene06.duration}
      >
        <Scene06FinalReflection />
      </Sequence>

      {/* Scene 07: Cinematic Music Outro & Quote */}
      <Sequence
        from={AOERVERSE_006_TIMELINE.scenes.scene07.from}
        durationInFrames={AOERVERSE_006_TIMELINE.scenes.scene07.duration}
      >
        <Scene07CinematicOutro />
      </Sequence>

      {/* ============================================================ */}
      {/* 2. AUDIO ARCHITECTURE                                        */}
      {/* ============================================================ */}

      {/* A. Optional Opening Licensed Music Slot (Fades out completely before VO) */}
      {HAS_LICENSED_MUSIC && (
        <Sequence durationInFrames={360}>
          <Audio
            src={staticFile("assets/aoerverse006/audio/opening_song.mp3")}
            volume={(f) =>
              interpolate(f, [0, 45, 290, 350], [0, 0.75, 0.75, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      )}

      {/* B. Voice-Over Sequences (Non-overlapping, 100% Volume) */}
      <Sequence
        from={AOERVERSE_006_TIMELINE.audio.vo02.from}
        durationInFrames={AOERVERSE_006_TIMELINE.audio.vo02.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse006/audio/vo-scene02.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_006_TIMELINE.audio.vo03.from}
        durationInFrames={AOERVERSE_006_TIMELINE.audio.vo03.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse006/audio/vo-scene03.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_006_TIMELINE.audio.vo04.from}
        durationInFrames={AOERVERSE_006_TIMELINE.audio.vo04.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse006/audio/vo-scene04.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_006_TIMELINE.audio.vo05.from}
        durationInFrames={AOERVERSE_006_TIMELINE.audio.vo05.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse006/audio/vo-scene05.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_006_TIMELINE.audio.vo06.from}
        durationInFrames={AOERVERSE_006_TIMELINE.audio.vo06.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse006/audio/vo-scene06.wav")}
          volume={1.0}
        />
      </Sequence>

      {/* C. Natural Ambience (Clock Tick during Scene 04) */}
      <Sequence
        from={AOERVERSE_006_TIMELINE.audio.clockTick.from}
        durationInFrames={AOERVERSE_006_TIMELINE.audio.clockTick.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse006/audio/sfx-clock-tick.mp3")}
          volume={(f) =>
            interpolate(f, [0, 20, 200, 240], [0, 0.12, 0.12, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* D. Optional Outro Licensed Music Slot (Brought back after final narration) */}
      {HAS_LICENSED_MUSIC && (
        <Sequence
          from={AOERVERSE_006_TIMELINE.scenes.scene07.from}
          durationInFrames={AOERVERSE_006_TIMELINE.scenes.scene07.duration}
        >
          <Audio
            src={staticFile("assets/aoerverse006/audio/outro_song.mp3")}
            volume={(f) =>
              interpolate(f, [0, 40, 260, 295], [0, 0.8, 0.8, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
