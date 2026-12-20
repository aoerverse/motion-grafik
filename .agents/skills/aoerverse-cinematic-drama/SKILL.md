---
name: aoerverse-cinematic-drama
description: >-
  Creative and production runbook for AOERVERSE V3 2D Drama Series
  (School Romance, Coming-of-Age, Self-Improvement, Emotional 2D Storytelling).
  Produces 9:16 vertical mobile-first dramas (1080x1920 @ 30 FPS) using pure-SVG
  AOERVERSE V3 character rigs (IanV3, GraceeV3) with audio-driven lip-sync,
  organic blinking, pupil glances, blush, reaction icons, and side-profile walk
  cycles over pure-SVG AOERVERSE V3 school/bedroom environments, bold mobile
  subtitles, in-world WhatsApp/gallery UI popups, and distinct character voices
  (zero narrator).
---

# AOERVERSE — V3 2D Drama Series Skill (Locked 9:16 Mobile)

## 1. VISUAL FORMAT & AOERVERSE V3 DRAMA STANDARD

- **Format:** **9:16 Vertical Mobile (`1080×1920 @ 30 FPS`)** optimized for TikTok, Reels, and Shorts.
- **Zero Static Slideshow / Zero Stiff Cutouts Rule:** NEVER assemble static raster images or cutout sprite sheets. Characters and scenes MUST be 100% pure-SVG **AOERVERSE V3** rigs & architectural environments:
  - **Custom Drama Rigs (`src/shared/AOERDramaV3.tsx`):** `IanV3` and `GraceeV3` built in the iconic AOERVERSE V3 aesthetic (bold `#181C24` ink outlines, expressive face proportions, front + side-profile walk cycles).
  - **Pure-SVG Environments (`src/shared/AOERDramaEnvsV3.tsx`):** `AVSchoolCourtyardV3`, `AVClassroomV3`, `AVCafeteriaV3`, `AVBedroomMidnightV3`, `AVCorridorV3` with atmospheric lighting shafts, floating dust/fairy lights, and grounded floors/desks.
  - **Audio-Driven Lip-Sync:** 30fps `mouthCurve` RMS envelopes exported from dialog WAVs (`V3LipSyncMouth`).
  - **Living Face & Body:** organic eye blinking, dynamic pupil glances (`lookX`), blush cheeks, reaction icons (`!`, sweatdrop, music notes, heart), subtle breathing, talking head nod, and side-profile walking cycles.
- **Mobile Subtitles & In-World UI (`src/shared/StylizedDrama2D.tsx`):** `MobileSubtitleBar` (bold white centered captions with speaker badge in lower-third safe zone), `MobileWhatsAppPopup` (dark-mode chat bubbles + sticker), and `MobileGalleryPopup` (in-world photo card).

## 2. CHARACTER REFERENCES & VOICES

Locked references in [Character Models](./references/character-models.md) and `references/unseen-love/`:
- **IAN (`IanV3` — Early / Bab 1):** Messy black hair, dark rectangular glasses, white SMA shirt + loose slate tie + dark grey trousers + backpack (or dark zip hoodie with blue phone glow in midnight bedroom). Voice: **`Puck`** (distinct male teen; inner monologue uses soft warm Ian voice, zero narrator).
- **GRACEE (`GraceeV3`):** Long wavy dark-brown hair with silver hairclip, thin round glasses, warm-brown eyes, white SMA blouse + navy bow ribbon + pleated dark grey skirt + white socks/sneakers + backpack. Voice: **`Sulafat`** (distinct female teen, cheerful & warm).
- **RANDY / IAN GLOW-UP (Future Chapters):** Reserved for Bab 2+.

## 3. SHOT DIRECTION, PACING & PRODUCTION CHECKLIST (9:16)

- Use smooth speaker-focused camera framing (`scale` + `transformOrigin`) and clean crossfades between scenes.
- Keep soft piano/ambient BGM gentle (`0.09–0.13`) beneath crisp character dialogue.
- Follow all 10 story rules in [Story Bible](./references/story-bible-unseen-side-of-love.md).
- Always run ESLint (`npx eslint ...`), render & visually inspect `9:16` preview stills across every scene (verifying floor/desk grounding and zero subtitle overlap), and render final MP4 with `--gl=angle` to `output/aoerverse/`.
