import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile } from "remotion";

import { Scene01Hook } from "../scenes/aoerverse004/Scene01Hook";
import { Scene02Definition } from "../scenes/aoerverse004/Scene02Definition";
import { Scene03DualProcess } from "../scenes/aoerverse004/Scene03DualProcess";
import { Scene04NeuralMap } from "../scenes/aoerverse004/Scene04NeuralMap";
import { Scene05Mismatch } from "../scenes/aoerverse004/Scene05Mismatch";
import { Scene06Gestalt } from "../scenes/aoerverse004/Scene06Gestalt";
import { Scene07FactCheck } from "../scenes/aoerverse004/Scene07FactCheck";
import { Scene08Closing } from "../scenes/aoerverse004/Scene08Closing";
import { THEME } from "../scenes/aoerverse004/theme";

export const AOERVERSE004: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: THEME.colors.bgDark }}>
      {/* =========================================================================
          1. CINEMATIC INSTRUMENTAL BGM: Scott Buckley - Elementary (Piano Solo)
          Ducked under Charon's voice (0.10 - 0.14) so narration remains crisp.
          Volume swells gently at the outro resolution and fades smoothly at end.
          ========================================================================= */}
      <Audio
        src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")}
        volume={(f) => {
          return interpolate(
            f,
            [0, 60, 115, 145, 180, 1700, 1760, 1920, 3280, 3360, 3430, 3470],
            [0, 0.12, 0.12, 0.07, 0.11, 0.11, 0.08, 0.11, 0.11, 0.16, 0.16, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
        }}
      />

      {/* =========================================================================
          2. SCENE SEQUENCES WITH SYNCED CHARON VOICE-OVER & SUBTLE SFX ACCENTS
          ========================================================================= */}

      {/* Scene 01: The Experience (Hook) - 11.0s (330 frames) */}
      <Sequence durationInFrames={330}>
        <Scene01Hook />

        {/* SFX: Subtle mechanical pocket watch ticking, stops as time freezes at frame 130 */}
        <Audio
          src={staticFile("assets/aoerverse004/audio/sfx-clock-tick.mp3")}
          volume={(f) =>
            interpolate(f, [0, 20, 100, 130], [0, 0.14, 0.14, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />

        {/* Charon Narration */}
        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse004/audio/vo-scene01.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 02: What is Déjà Vu? (Definition) - 14.67s (440 frames) */}
      <Sequence from={330} durationInFrames={440}>
        <Scene02Definition />
        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse004/audio/vo-scene02.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 03: Dual-Process of Memory - 17.33s (520 frames) */}
      <Sequence from={770} durationInFrames={520}>
        <Scene03DualProcess />

        {/* SFX: Subtle archival shutter click when recollection card locks in at frame 130 */}
        <Sequence from={130} durationInFrames={35}>
          <Audio
            src={staticFile("assets/aoerverse004/audio/sfx-shutter-click.mp3")}
            volume={0.12}
          />
        </Sequence>

        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse004/audio/vo-scene03.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 04: The Neural Anatomy (Brain Map) - 13.67s (410 frames) */}
      <Sequence from={1290} durationInFrames={410}>
        <Scene04NeuralMap />
        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse004/audio/vo-scene04.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 05: The Temporal Misfire (The Glitch) - 15.67s (470 frames) */}
      <Sequence from={1700} durationInFrames={470}>
        <Scene05Mismatch />

        {/* SFX: Subtle camera shutter accent as the false past memory stamp locks in */}
        <Sequence from={180} durationInFrames={35}>
          <Audio
            src={staticFile("assets/aoerverse004/audio/sfx-shutter-click.mp3")}
            volume={0.14}
          />
        </Sequence>

        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse004/audio/vo-scene05.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 06: Spatial Resemblance (Gestalt) - 16.0s (480 frames) */}
      <Sequence from={2170} durationInFrames={480}>
        <Scene06Gestalt />
        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse004/audio/vo-scene06.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 07: The Frontal Fact-Check - 14.67s (440 frames) */}
      <Sequence from={2650} durationInFrames={440}>
        <Scene07FactCheck />
        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse004/audio/vo-scene07.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 08: Closing & Official AOERVERSE Outro - 12.67s (380 frames) */}
      <Sequence from={3090} durationInFrames={380}>
        <Scene08Closing />
        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse004/audio/vo-scene08.wav")} />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
