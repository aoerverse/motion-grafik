import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
} from "remotion";
import { Scene01OpeningMemories } from "../scenes/aoerverse007/Scene01OpeningMemories";
import { Scene02WhenSomeoneBecomesImportant } from "../scenes/aoerverse007/Scene02WhenSomeoneBecomesImportant";
import { Scene03WhenEverythingChanges } from "../scenes/aoerverse007/Scene03WhenEverythingChanges";
import { Scene04WhyDoWeStillRemember } from "../scenes/aoerverse007/Scene04WhyDoWeStillRemember";
import { Scene05DoYouThinkAboutMeToo } from "../scenes/aoerverse007/Scene05DoYouThinkAboutMeToo";
import { Scene06Acceptance } from "../scenes/aoerverse007/Scene06Acceptance";
import { Scene07CinematicOutro } from "../scenes/aoerverse007/Scene07CinematicOutro";

/**
 * AOERVERSE 007 Timeline Definition (30 FPS)
 * Total: 4540 frames (~151.3 seconds)
 */
export const AOERVERSE_007_TIMELINE = {
  fps: 30,
  width: 1080,
  height: 1920,
  totalFrames: 4540,
  scenes: {
    scene01: { from: 0, duration: 360 },       // 0:00 - 0:12 (Opening memory fragments)
    scene02: { from: 360, duration: 900 },     // 0:12 - 0:42 (Ordinary moments)
    scene03: { from: 1260, duration: 740 },    // 0:42 - 1:07 (Growing apart)
    scene04: { from: 2000, duration: 930 },    // 1:07 - 1:38 (Sensory memory)
    scene05: { from: 2930, duration: 830 },    // 1:38 - 2:05 (The unspoken question)
    scene06: { from: 3760, duration: 480 },    // 2:05 - 2:21 (Acceptance)
    scene07: { from: 4240, duration: 300 },    // 2:21 - 2:31 (Cinematic outro & quote)
  },
  audio: {
    vo02: { from: 370, duration: 876 },
    vo03: { from: 1270, duration: 708 },
    vo04: { from: 2010, duration: 894 },
    vo05: { from: 2940, duration: 800 },
    vo06: { from: 3770, duration: 425 },
  },
};

export const AOERVERSE007: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0D10" }}>
      {/* ============================================================ */}
      {/* 1. VISUAL SCENE SEQUENCES                                    */}
      {/* ============================================================ */}

      {/* Scene 01: Opening - Fragments of the Past */}
      <Sequence
        durationInFrames={AOERVERSE_007_TIMELINE.scenes.scene01.duration}
      >
        <Scene01OpeningMemories />
      </Sequence>

      {/* Scene 02: When Someone Becomes Important */}
      <Sequence
        from={AOERVERSE_007_TIMELINE.scenes.scene02.from}
        durationInFrames={AOERVERSE_007_TIMELINE.scenes.scene02.duration}
      >
        <Scene02WhenSomeoneBecomesImportant />
      </Sequence>

      {/* Scene 03: When Everything Changes */}
      <Sequence
        from={AOERVERSE_007_TIMELINE.scenes.scene03.from}
        durationInFrames={AOERVERSE_007_TIMELINE.scenes.scene03.duration}
      >
        <Scene03WhenEverythingChanges />
      </Sequence>

      {/* Scene 04: Why Do We Still Remember? */}
      <Sequence
        from={AOERVERSE_007_TIMELINE.scenes.scene04.from}
        durationInFrames={AOERVERSE_007_TIMELINE.scenes.scene04.duration}
      >
        <Scene04WhyDoWeStillRemember />
      </Sequence>

      {/* Scene 05: Do You Think About Me Too? */}
      <Sequence
        from={AOERVERSE_007_TIMELINE.scenes.scene05.from}
        durationInFrames={AOERVERSE_007_TIMELINE.scenes.scene05.duration}
      >
        <Scene05DoYouThinkAboutMeToo />
      </Sequence>

      {/* Scene 06: Acceptance */}
      <Sequence
        from={AOERVERSE_007_TIMELINE.scenes.scene06.from}
        durationInFrames={AOERVERSE_007_TIMELINE.scenes.scene06.duration}
      >
        <Scene06Acceptance />
      </Sequence>

      {/* Scene 07: Cinematic Outro */}
      <Sequence
        from={AOERVERSE_007_TIMELINE.scenes.scene07.from}
        durationInFrames={AOERVERSE_007_TIMELINE.scenes.scene07.duration}
      >
        <Scene07CinematicOutro />
      </Sequence>

      {/* ============================================================ */}
      {/* 2. AUDIO ARCHITECTURE — VO & REALISTIC AMBIENCE ONLY          */}
      {/* (NO BACKGROUND MUSIC: Left empty for manual user edit)       */}
      {/* ============================================================ */}

      {/* A. Voice-Over Sequences (Charon, 100% volume, zero overlap) */}
      <Sequence
        from={AOERVERSE_007_TIMELINE.audio.vo02.from}
        durationInFrames={AOERVERSE_007_TIMELINE.audio.vo02.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse007/audio/vo-scene02.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_007_TIMELINE.audio.vo03.from}
        durationInFrames={AOERVERSE_007_TIMELINE.audio.vo03.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse007/audio/vo-scene03.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_007_TIMELINE.audio.vo04.from}
        durationInFrames={AOERVERSE_007_TIMELINE.audio.vo04.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse007/audio/vo-scene04.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_007_TIMELINE.audio.vo05.from}
        durationInFrames={AOERVERSE_007_TIMELINE.audio.vo05.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse007/audio/vo-scene05.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_007_TIMELINE.audio.vo06.from}
        durationInFrames={AOERVERSE_007_TIMELINE.audio.vo06.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse007/audio/vo-scene06.wav")}
          volume={1.0}
        />
      </Sequence>

      {/* B. Organic Environmental Ambience Tracks */}
      {/* Opening gentle breeze */}
      <Sequence durationInFrames={360}>
        <Audio
          src={staticFile("assets/aoerverse007/audio/ambience-gentle-wind.wav")}
          volume={(f) =>
            interpolate(f, [0, 30, 320, 360], [0, 0.08, 0.08, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* Scene 03 distant city ambience */}
      <Sequence from={1260} durationInFrames={440}>
        <Audio
          src={staticFile("assets/aoerverse007/audio/ambience-night-city.wav")}
          volume={(f) =>
            interpolate(f, [0, 40, 380, 440], [0, 0.06, 0.06, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* Scene 04 rain against window */}
      <Sequence from={2000} durationInFrames={500}>
        <Audio
          src={staticFile("assets/aoerverse007/audio/ambience-rain-glass.wav")}
          volume={(f) =>
            interpolate(f, [0, 40, 440, 500], [0, 0.07, 0.07, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* Scene 04 subtle photograph handling sfx */}
      <Sequence from={2150} durationInFrames={60}>
        <Audio
          src={staticFile("assets/aoerverse007/audio/sfx-photo-handle.mp3")}
          volume={0.12}
        />
      </Sequence>

      {/* Scene 05 quiet night city ambience */}
      <Sequence from={2930} durationInFrames={550}>
        <Audio
          src={staticFile("assets/aoerverse007/audio/ambience-night-city.wav")}
          volume={(f) =>
            interpolate(f, [0, 40, 480, 550], [0, 0.05, 0.05, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* Scene 06 morning wind */}
      <Sequence from={3760} durationInFrames={380}>
        <Audio
          src={staticFile("assets/aoerverse007/audio/ambience-gentle-wind.wav")}
          volume={(f) =>
            interpolate(f, [0, 40, 320, 380], [0, 0.06, 0.06, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* Scene 07 outro fading air */}
      <Sequence from={4240} durationInFrames={300}>
        <Audio
          src={staticFile("assets/aoerverse007/audio/ambience-gentle-wind.wav")}
          volume={(f) =>
            interpolate(f, [0, 30, 240, 290], [0, 0.05, 0.05, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
