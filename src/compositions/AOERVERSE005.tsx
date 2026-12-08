import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile } from "remotion";

import { Scene01NightSky } from "../scenes/aoerverse005/Scene01NightSky";
import { Scene02LightJourney } from "../scenes/aoerverse005/Scene02LightJourney";
import { Scene03ClosestStar } from "../scenes/aoerverse005/Scene03ClosestStar";
import { Scene04DistanceStars } from "../scenes/aoerverse005/Scene04DistanceStars";
import { Scene05AncientGalaxies } from "../scenes/aoerverse005/Scene05AncientGalaxies";
import { Scene06LookingBack } from "../scenes/aoerverse005/Scene06LookingBack";
import { Scene07FinalThought } from "../scenes/aoerverse005/Scene07FinalThought";
import { Scene08QuoteOutro } from "../scenes/aoerverse005/Scene08QuoteOutro";
import { THEME_005 } from "../scenes/aoerverse005/theme";

export const AOERVERSE005: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: THEME_005.colors.spaceDark }}>
      {/* =========================================================================
          1. CINEMATIC INSTRUMENTAL BGM: Scott Buckley - The Distant Sun
          Ducked under Charon's voice (0.09 - 0.12) so narration remains crystal crisp.
          Crescendo during deep field & quote outro (0.22) with smooth final fade.
          ========================================================================= */}
      <Audio
        src={staticFile("assets/aoerverse005/audio/bgm-distant-sun.mp3")}
        volume={(f) => {
          return interpolate(
            f,
            [0, 60, 500, 3240, 3320, 3450, 3680, 3750],
            [0, 0.12, 0.1, 0.1, 0.15, 0.22, 0.22, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
        }}
      />

      {/* =========================================================================
          2. SCENE SEQUENCES WITH SYNCED CHARON VOICE-OVER
          ========================================================================= */}

      {/* Scene 01: The Night Sky - 17.0s (510 frames) */}
      <Sequence durationInFrames={510}>
        <Scene01NightSky />
        <Sequence from={25}>
          <Audio src={staticFile("assets/aoerverse005/audio/vo-scene01.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 02: Light Has a Journey - 17.0s (510 frames) */}
      <Sequence from={510} durationInFrames={510}>
        <Scene02LightJourney />
        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse005/audio/vo-scene02.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 03: Our Closest Star - 16.0s (480 frames) */}
      <Sequence from={1020} durationInFrames={480}>
        <Scene03ClosestStar />
        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse005/audio/vo-scene03.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 04: The Distance of Stars - 18.0s (540 frames) */}
      <Sequence from={1500} durationInFrames={540}>
        <Scene04DistanceStars />
        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse005/audio/vo-scene04.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 05: Ancient Galaxies - 20.0s (600 frames) */}
      <Sequence from={2040} durationInFrames={600}>
        <Scene05AncientGalaxies />
        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse005/audio/vo-scene05.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 06: Looking Back in Time - 20.0s (600 frames) */}
      <Sequence from={2640} durationInFrames={600}>
        <Scene06LookingBack />
        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse005/audio/vo-scene06.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 07: The Final Thought - 7.0s (210 frames) */}
      <Sequence from={3240} durationInFrames={210}>
        <Scene07FinalThought />
        <Sequence from={15}>
          <Audio src={staticFile("assets/aoerverse005/audio/vo-scene07.wav")} />
        </Sequence>
      </Sequence>

      {/* Scene 08: Cinematic Quote Outro - 10.0s (300 frames) */}
      <Sequence from={3450} durationInFrames={300}>
        <Scene08QuoteOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
