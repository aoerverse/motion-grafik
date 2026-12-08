import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
} from "remotion";
import {
  Scene01MasaKecil,
  Scene02KitaTumbuh,
  Scene03SemuanyaBerubah,
  Scene04MenjelangReff,
  Scene05ReffClimax,
  Scene06Penutup,
  Scene07OutroLockup,
} from "../scenes/aoerverse008";
import { SafeZoneGuide } from "../shared/SafeZone";

/**
 * AOERVERSE 008 — SOMEWHERE ALONG THE WAY
 * Tagline: BEYOND WHAT YOU SEE.
 * Total Frames: 3420 frames (114.0 seconds @ 30 FPS)
 * Format: Vertical 9:16 (1080x1920)
 * Visual Style: Anime Cinematic Storytelling
 */
export const AOERVERSE_008_TIMELINE = {
  fps: 30,
  width: 1080,
  height: 1920,
  totalFrames: 3420,
  scenes: {
    scene01: { from: 0, duration: 360 },       // 0:00 - 0:12 (Masa Kecil)
    scene02: { from: 360, duration: 420 },     // 0:12 - 0:26 (Kita Tumbuh)
    scene03: { from: 780, duration: 480 },     // 0:26 - 0:42 (Semuanya Berubah)
    scene04: { from: 1260, duration: 420 },    // 0:42 - 0:56 (Menjelang Reff)
    scene05: { from: 1680, duration: 780 },    // 0:56 - 1:22 (Reff Climax)
    scene06: { from: 2460, duration: 660 },    // 1:22 - 1:44 (Penutup)
    scene07: { from: 3120, duration: 300 },    // 1:44 - 1:54 (Outro Lockup)
  },
  audio: {
    vo01: { from: 25, duration: 115 },
    vo02: { from: 385, duration: 185 },
    vo03: { from: 805, duration: 335 },
    vo04: { from: 1285, duration: 170 },
    vo05: { from: 1705, duration: 375 },
    vo06: { from: 2490, duration: 335 },
  },
};

export interface AOERVERSE008Props {
  showSafeZoneGuide?: boolean;
}

export const AOERVERSE008: React.FC<AOERVERSE008Props> = ({
  showSafeZoneGuide = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0D14" }}>
      {/* ============================================================ */}
      {/* 1. VISUAL SCENE SEQUENCES                                    */}
      {/* ============================================================ */}

      {/* Scene 01: Masa Kecil */}
      <Sequence
        durationInFrames={AOERVERSE_008_TIMELINE.scenes.scene01.duration}
      >
        <Scene01MasaKecil />
      </Sequence>

      {/* Scene 02: Kita Tumbuh */}
      <Sequence
        from={AOERVERSE_008_TIMELINE.scenes.scene02.from}
        durationInFrames={AOERVERSE_008_TIMELINE.scenes.scene02.duration}
      >
        <Scene02KitaTumbuh />
      </Sequence>

      {/* Scene 03: Semuanya Berubah */}
      <Sequence
        from={AOERVERSE_008_TIMELINE.scenes.scene03.from}
        durationInFrames={AOERVERSE_008_TIMELINE.scenes.scene03.duration}
      >
        <Scene03SemuanyaBerubah />
      </Sequence>

      {/* Scene 04: Menjelang Reff */}
      <Sequence
        from={AOERVERSE_008_TIMELINE.scenes.scene04.from}
        durationInFrames={AOERVERSE_008_TIMELINE.scenes.scene04.duration}
      >
        <Scene04MenjelangReff />
      </Sequence>

      {/* Scene 05: Reff Climax */}
      <Sequence
        from={AOERVERSE_008_TIMELINE.scenes.scene05.from}
        durationInFrames={AOERVERSE_008_TIMELINE.scenes.scene05.duration}
      >
        <Scene05ReffClimax />
      </Sequence>

      {/* Scene 06: Penutup */}
      <Sequence
        from={AOERVERSE_008_TIMELINE.scenes.scene06.from}
        durationInFrames={AOERVERSE_008_TIMELINE.scenes.scene06.duration}
      >
        <Scene06Penutup />
      </Sequence>

      {/* Scene 07: Outro Lockup */}
      <Sequence
        from={AOERVERSE_008_TIMELINE.scenes.scene07.from}
        durationInFrames={AOERVERSE_008_TIMELINE.scenes.scene07.duration}
      >
        <Scene07OutroLockup />
      </Sequence>

      {/* ============================================================ */}
      {/* 2. AUDIO ARCHITECTURE — VO & ORGANIC AMBIENCE ONLY           */}
      {/* (NO COPYRIGHTED MUSIC EMBEDDED: Left for final manual edit)  */}
      {/* ============================================================ */}

      {/* A. Voice-Over Sequences (Charon, 100% volume, zero overlap) */}
      <Sequence
        from={AOERVERSE_008_TIMELINE.audio.vo01.from}
        durationInFrames={AOERVERSE_008_TIMELINE.audio.vo01.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse008/audio/vo-scene01.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_008_TIMELINE.audio.vo02.from}
        durationInFrames={AOERVERSE_008_TIMELINE.audio.vo02.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse008/audio/vo-scene02.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_008_TIMELINE.audio.vo03.from}
        durationInFrames={AOERVERSE_008_TIMELINE.audio.vo03.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse008/audio/vo-scene03.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_008_TIMELINE.audio.vo04.from}
        durationInFrames={AOERVERSE_008_TIMELINE.audio.vo04.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse008/audio/vo-scene04.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_008_TIMELINE.audio.vo05.from}
        durationInFrames={AOERVERSE_008_TIMELINE.audio.vo05.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse008/audio/vo-scene05.wav")}
          volume={1.0}
        />
      </Sequence>

      <Sequence
        from={AOERVERSE_008_TIMELINE.audio.vo06.from}
        durationInFrames={AOERVERSE_008_TIMELINE.audio.vo06.duration}
      >
        <Audio
          src={staticFile("assets/aoerverse008/audio/vo-scene06.wav")}
          volume={1.0}
        />
      </Sequence>

      {/* B. Organic Environmental Ambience Tracks */}
      {/* Scene 01 gentle breeze */}
      <Sequence durationInFrames={360}>
        <Audio
          src={staticFile("assets/aoerverse008/audio/ambience-gentle-wind.wav")}
          volume={(f) =>
            interpolate(f, [0, 30, 320, 360], [0, 0.12, 0.12, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* Scene 04 tactile photo handling SFX */}
      <Sequence
        from={AOERVERSE_008_TIMELINE.scenes.scene04.from + 10}
        durationInFrames={60}
      >
        <Audio
          src={staticFile("assets/aoerverse008/audio/sfx-photo-handle.mp3")}
          volume={0.35}
        />
      </Sequence>

      {/* Scene 04 quiet clock ticking SFX */}
      <Sequence
        from={AOERVERSE_008_TIMELINE.scenes.scene04.from + 50}
        durationInFrames={320}
      >
        <Audio
          src={staticFile("assets/aoerverse008/audio/sfx-clock-tick.mp3")}
          volume={0.12}
        />
      </Sequence>

      {/* Scene 06 & 07 peaceful field wind ambience */}
      <Sequence
        from={AOERVERSE_008_TIMELINE.scenes.scene06.from}
        durationInFrames={850}
      >
        <Audio
          src={staticFile("assets/aoerverse008/audio/ambience-gentle-wind.wav")}
          volume={(f) =>
            interpolate(f, [0, 45, 780, 850], [0, 0.14, 0.14, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* Safe Zone Visual Guide Overlay (Optional for editing QA) */}
      {showSafeZoneGuide && <SafeZoneGuide platform="universal" />}
    </AbsoluteFill>
  );
};
