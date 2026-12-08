/**
 * Audio-First Timeline Engine for AOERVERSE
 * Ensures animation and typography are strictly synchronized to music structure, beats, and emotional cues.
 */

export interface MusicSection {
  name: "intro" | "verse" | "chorus" | "instrumental" | "bridge" | "peak" | "outro";
  label: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  emotion: string;
  energyLevel: 1 | 2 | 3 | 4 | 5; // 1 = minimal intimate, 5 = massive climax
}

export interface TextCue {
  id: string;
  text: string;
  highlightWords?: string[];
  startFrame: number;
  endFrame: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  position?: "upper" | "center" | "editorial-subtitle";
  motionStyle?: "slow-fade" | "spring-rise" | "typewriter" | "scale-reveal";
}

export interface AudioFirstTimeline {
  fps: number;
  totalDurationSec: number;
  totalFrames: number;
  musicTitle?: string;
  bpm?: number;
  sections: MusicSection[];
  textCues: TextCue[];
}

/**
 * Creates a frame-accurate audio-first timeline based on music timestamps.
 */
export function buildAudioFirstTimeline(params: {
  fps?: number;
  totalDurationSec: number;
  musicTitle?: string;
  bpm?: number;
  sections: Array<{
    name: MusicSection["name"];
    label: string;
    startSec: number;
    endSec: number;
    emotion: string;
    energyLevel: 1 | 2 | 3 | 4 | 5;
  }>;
  textCues: Array<{
    id: string;
    text: string;
    highlightWords?: string[];
    startSec: number;
    endSec: number;
    fadeInFrames?: number;
    fadeOutFrames?: number;
    position?: TextCue["position"];
    motionStyle?: TextCue["motionStyle"];
  }>;
}): AudioFirstTimeline {
  const fps = params.fps || 30;
  const totalFrames = Math.round(params.totalDurationSec * fps);

  const sections: MusicSection[] = params.sections.map((s) => ({
    ...s,
    startFrame: Math.round(s.startSec * fps),
    endFrame: Math.round(s.endSec * fps),
  }));

  const textCues: TextCue[] = params.textCues.map((t) => ({
    id: t.id,
    text: t.text,
    highlightWords: t.highlightWords,
    startFrame: Math.round(t.startSec * fps),
    endFrame: Math.round(t.endSec * fps),
    fadeInFrames: t.fadeInFrames || 15,
    fadeOutFrames: t.fadeOutFrames || 15,
    position: t.position || "editorial-subtitle",
    motionStyle: t.motionStyle || "slow-fade",
  }));

  return {
    fps,
    totalDurationSec: params.totalDurationSec,
    totalFrames,
    musicTitle: params.musicTitle,
    bpm: params.bpm,
    sections,
    textCues,
  };
}
