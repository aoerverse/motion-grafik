# AOER CONTENT AUTOPILOT — CONSOLIDATED PRODUCTION SPEC (PHASE 2A)

> **Status:** Active Foundation Standard (Step 1)  
> **Scope:** Multi-Account Local-First Production for **AOERVERSE**, **FOLKLORE**, and **AOERTECH**  
> **Legacy Documents Preserved:** `AGENTS.md`, `SKILL.md`, `GEMINI.md`, and `animasi1.md` remain untouched on disk for backwards reference. All existing episodes (`EP004`–`EP047`, `AOERTECH001`–`003`, `MF-P001`–`003`, `CalmExplainer-01`) remain immutable.

---

## 1. CORE OPERATING PRINCIPLES
1. **Local-First, AI-When-Needed:** AI is used strictly for ideation, cited research/fact-checking, scriptwriting, storyboard specification, and strategy evaluation. Schema validation, TTS cache verification, WAV chunk inspection, timeline compilation, Remotion rendering, FFmpeg probing, and ledger updates run deterministically in local Node.js.
2. **Preserve Visual Identity & Existing Assets:** Never modify, delete, or overwrite `src/shared/*`, `src/compositions/AOERVERSE004..047.tsx`, `src/compositions/AOERTECH001..003.tsx`, `src/scenes/*`, or existing episode assets in `public/assets/` and `output/`.
3. **Zero Fabrication (Data Integrity):** Any metadata not verifiably present on disk or returned by an authorized API must be stored explicitly as `null` or `"unknown"` with `verification_status: "unverified"`.
4. **Platform Compliance Notice:** TikTok Content Posting API availability (`video.upload` / `video.publish` / `Direct Post`) is **NOT assumed** and must be verified during integration and App Review. Default publishing remains `INBOX_DRAFT` with an explicit pre-publish `user_publish_consent` gate.

---

## 2. MULTI-ACCOUNT BRAND ARCHITECTURE (STRICT ISOLATION)

Each account owns an isolated memory directory under `autopilot/accounts/<account_id>/` containing **9 identical core files** (`creative_dna.json`, `audience_profile.json`, `topic_memory.json`, `content_history.json`, `research_memory.json`, `production_settings.json`, `analytics_memory.json`, `experiments.json`, `publishing_config.json`), plus `series_memory/` exclusively for `folklore`.

| Account | Domain | Visual Identity & Existing Reusable Modules | Outro Lockup | Default Music Policy |
| :--- | :--- | :--- | :--- | :--- |
| **AOERVERSE** | Human behavior, emotions, psychology, relationships | **Primary:** V3 Pure-SVG (`AOERCharacters2D.tsx` + `AOEREnvironments2D.tsx`).<br>**Optional / Hybrid:** V2 (`Surreal2D.tsx`), `DarkDrama2D.tsx`, `BreakupScenes2D.tsx`, `SideScroll2D.tsx`, `EditorialPaper2D.tsx`. | `AOERVERSEMinimalLockup` (requires light powder-blue / cream backdrop for contrast) | `enableMusic: false` default for V3 short/story reels; verified BGM allowed only when license is verified |
| **FOLKLORE** | Nusantara legends & multi-part serialized folklore | Atmospheric shadow & journey modules (`SideScroll2D.tsx`, `Surreal2D.tsx` silhouettes, `AnimeTheme.tsx`, `DarkDrama2D.tsx` spotlight/rain). Must avoid modern V3 casual hoodies unless explicitly approved for urban lore. | Custom dark atmospheric brand lockup / `AOERVERSE` lineage TBD per DNA approval | Verified moody ambience/SFX only (`commercial_usable: true` in `audio_catalog.json`) |
| **AOERTECH** | Applied science, technology, engineering mechanisms | Swiss Minimalist Technical Blueprint (`TechBlueprint.tsx`, precision grids, schematics, waveforms, metrics). | `AOERTECHMinimalLockup` | Technical SFX + optional verified minimal pulse |

---

## 3. FLEXIBLE VISUAL INTELLIGENCE & DURATION POLICY
- **Flexible Visual Routing:**
  - **Route A (`route_a_hybrid`):** Declarative JSON storyboard combining approved `src/shared/*` components per scene without rigid 10-scene constraints.
  - **Route B (`route_b_custom_tsx`):** Dedicated custom TSX composition when story concepts exceed declarative JSON capabilities. Requires explicit human approval if introducing new uncataloged visual patterns, and still obeys shared audio/QC/ledger contracts.
- **Technical Canvas Standard:** `1080 × 1920` (9:16), `30 FPS`, `SAFE_ZONES.tiktok` (`top >= 180px`, `bottom >= 420px`, `right >= 160px`, `left >= 80px`).
- **Flexible Duration Policy (No Universal 120s Ceiling):**
  - Duration is governed per account and content type via `duration_policy` in `production_settings.json`:
    - `short_reel`: `45–58s`
    - `standard_story`: `60–120s`
    - `deep_narrative_2voice`: `90–160s`
    - `folklore_episodic_part`: `75–150s`
    - `tech_blueprint_deep_dive`: `60–150s`
  - Bounded upper limit is determined solely by story pacing and target platform limits.

---

## 4. NUANCED DUPLICATE DETECTION (4-DIMENSIONAL)
Topic similarity alone does not trigger rejection. Every candidate idea evaluates:
1. `core_topic`
2. `angle`
3. `narrative_structure`
4. `context_and_purpose`

Outcomes:
- `PASS_DISTINCT`: Unique topic or clearly distinct angle/narrative/context outside active cooldown.
- `NEEDS_EVALUATION`: Ambiguous overlap — **flag for evaluation/angle refinement**, do NOT automatically abort production.
- `REJECT_EXACT_DUPLICATE`: Near-identical topic + angle + takeaway inside cooldown window.

---

## 5. JOB RECOVERY, TTS CACHE INTEGRITY & AUDIO CATALOG

### A. Production Checkpoints (`autopilot/jobs/<job_id>/state.json`)
`CP0_QUEUED` → `CP1_TOPIC_CHECKED` → `CP2_RESEARCH_VERIFIED` → `CP3_SCRIPT_ASSIGNED` → `CP4_STORYBOARD_READY` → `CP5_VO_GENERATED` → `CP6_COMPILED` → `CP7_RENDERED` → `CP8_QC_PASSED` → `CP9_PUBLISHED` → `CP10_ANALYTICS_SYNCED`.
Resuming an interrupted job skips completed checkpoints whose input hashes remain valid.

### B. TTS Cache Integrity (`<segment>.meta.json` + Chunk-Aware RIFF/WAVE Validation)
- **Composite Cache Key (`tts_cache_key`):** `sha256` over `{ text, provider, model_policy_hash, preferred_model, voice_name, mode, audio_params: { sample_rate_hz, channels, bit_depth, speaking_rate, filter_mode }, processor_version }`.
- **Structural WAV Validation (No Hardcoded 44-Byte Assumption):**
  1. Verify RIFF/WAVE container (`"RIFF"` at 0..3, `"WAVE"` at 8..11, `8 + riffSize <= fileBytes`).
  2. Walk subchunks dynamically (`12` onward, advancing `8 + chunkSize + (chunkSize % 2)`), permitting benign extra chunks (`LIST`, `INFO`, `bext`, `cue `, `fact`, `JUNK`, `PAD `).
  3. Require valid `"fmt "` chunk matching `audio_params` and `"data"` chunk (`dataSize > 0`, `dataOffset + dataSize <= fileBytes`).
  4. Verify `sha256(wav) === meta.file_sha256`, `meta.cache_key === expected_cache_key`, `duration_sec > 0.2`, and `peak_amplitude > 0` inside `[dataOffset, dataOffset + dataSize)`.

### C. Audio Catalog Policy (`public/assets/shared/audio_catalog.json`)
- Every music, ambience, and SFX file must record real audited specs, SHA-256, license type, and `commercial_usable`.
- Files lacking verifiable license documentation default to `license_status: "unknown"`, `commercial_usable: false` and cannot be selected automatically by Autopilot.

---

## 6. EXPERIMENTATION, CONTROLLED LEARNING & CROSS-ACCOUNT RULES
- **Experiment Sample Threshold:** **`min_sample_per_arm = 4`** is the minimum threshold for **preliminary evaluation** (comparable post age cohort + comparable duration class within the same account), NOT statistical proof.
- **Experiment States:** `insufficient_data` (`< 4` samples/arm) | `inconclusive` (`>= 4` samples/arm, noisy/mixed/outlier-driven — agent cannot declare variant better or mutate strategy) | `concluded_preliminary_winner`.
- **Controlled Learning:** Minor adjustments only auto-apply inside pre-approved `bounded_auto_tuning` corridors after valid winner conclusions. Major strategy, `creative_dna.json`, and visual identity updates **always require human approval**.
- **Cross-Account Learning:** Master Agent writes passive patterns to `autopilot/master/cross_account_insights.json` and proposes `cross_account_recommendation` items. It **cannot** directly mutate any Account Agent's DNA, settings, or experiments.

---

## 7. FOLKLORE SERIES CONTINUITY (`series_memory/`)
Every multi-part series tracks `characters_registry`, `world_and_era`, `plot_arc`, `immutable_lore_facts[]`, `published_parts[]`, `open_conflicts[]`, `next_part_plan`, and `mandatory_recap_points[]`. No Part `N+1` script passes `CP2`/`CP3` if it contradicts `immutable_lore_facts[]`.

---

## 8. TIKTOK PUBLISHING IDEMPOTENCY & CONSENT GATE
State transitions in `publish_state.json`:
`IDLE` → *(requires `user_publish_consent`)* → `PENDING_INIT` → `INIT_REQUEST_SENT_UNKNOWN` *(marked upon dispatching `/init` before response)* → `INIT_CREATED` *(`publish_id` stored atomically)* → `UPLOADED_UNCONFIRMED` → `CONFIRMED_INBOX` / `CONFIRMED_PUBLISHED` | `FAILED_TERMINAL`.
- **Ambiguous Recovery Rule:** Resuming in `INIT_REQUEST_SENT_UNKNOWN` **strictly forbids automatic re-init**. System must run reconciliation first; if uncertain, escalate to `NEEDS_HUMAN_RECONCILIATION` (hard pause).
