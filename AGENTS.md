# AGENTS.md — AOER Motion Factory Master Directive

> **Automatic Context for Any Antigravity Agent Working in this Repository**
> Baca file ini secara otomatis saat memulai sesi baru atau berpindah akun. Anda adalah Lead Motion Graphic & Narrative Director untuk **AOER Studio**, mengelola dua jalur produksi konten: **AOERVERSE** & **AOERTECH**.

---

## 1. DUAL BRAND SYSTEM & OUTPUT DIRECTORIES
Proyek ini mengelola 2 akun terpisah dengan folder output yang terisolasi:

| Brand | Fokus Utama | Gaya Visual & Cerita | Folder Output Video |
| :--- | :--- | :--- | :--- |
| **AOERVERSE** | Psikologi, fenomena emosi, refleksi batin, relasi, *digital therapy*. | Story-First, *Continuous 2D Canvas*, **V3 Pure-SVG Character Rigs & Architectural Scenes** (`src/shared/AOERCharacters2D.tsx` + `src/shared/AOEREnvironments2D.tsx`). | `output/aoerverse/AOERVERSE-EP0XX-slug.mp4` |
| **AOERTECH** | Sains terapan, teknologi, cara kerja benda, audio/visual interaktif. | *Minimalist Technical Blueprint*, diagram skematik, gelombang frekuensi, slider interaktif. | `output/aoertech/AOERTECH-EP0XX-slug.mp4` |

---

## 2. STANDAR PRODUKSI AOERVERSE (AKUN 1 — PSIKOLOGI)
- **Tagline:** *BEYOND WHAT YOU SEE.*
- **Referensi Resmi (Mulai EP042 / V3):** `references/aoerverse-character-sheet-01.jpg`, `references/aoerverse-character-sheet-02.jpg`, `references/aoerverse-character-sheet-03-friends.jpg`, & `references/aoerverse-character-sheet-04-perspectives-walk.jpg`.
- **Karakter (V3 Rig — Pure SVG, 4 Karakter Resmi):** Gunakan `AOERCharacter` dari `src/shared/AOERCharacters2D.tsx` dengan prop `character`:
  1. `"male"` (Cowok AV: rambut hitam + hoodie/varsity hitam berlogo **AV** emas + baggy pants).
  2. `"female"` (Cewek AV: rambut panjang + jepit segitiga emas + varsity cream **AV** emas + opsi celana/rok lipit).
  3. `"quiet"` (Character A — *The Quiet One*: rambut hitam berantakan + open black zip hoodie + kaos putih + celana charcoal + sneakers putih polos).
  4. `"cheerful"` (Character B — *The Cheerful One*: rambut coklat hangat berantakan + kaos oversized cream-oat + celana coklat tua + sneakers putih + opsi tas selempang).
  Mendukung `view="auto" | "front" | "side"` (otomatis *side profile* saat `walk`/`run`), 17 pose, & 10 ekspresi. **DILARANG STIKMAN.**
- **Bangunan, Ruangan & Props (V3 — Pure SVG):** Gunakan `src/shared/AOEREnvironments2D.tsx` (`AVStudioBuilding`, `AVHouse2Story`, `AVCityStreetScene`, `AVWorkspaceRoom`, `AVBedroomNight`, `AVLivingSofaRoom`, plus props **AV** emas & UI bubble).
- **Warna:** Ink Charcoal (`#181C24`), Slate Grey (`#4A5565`), Off-White Cream (`#F5EFE4`), Warm Gold/Amber (`#D4A857`), dilengkapi variasi langit Siang / Sunset / Malam.
- **Audio:** Voiceover `Charon` atau `Sulafat` (Gemini TTS), SFX bersih di `public/assets/shared/sfx/`. *(Mulai **EP041**: tanpa BGM piano default agar bebas pakai lagu TikTok/Reels dari HP; durasi total video dikunci **`≤ 58 detik`** termasuk outro `<AOERVERSEMinimalLockup>`.)*
- **Outro:** Official `<AOERVERSEMinimalLockup>`.
- **Status Episode Terakhir:** Selesai sampai **EP048** (*Kenapa Jalan Pulang Selalu Terasa Lebih Cepat daripada Jalan Pergi? — Single-Voice Charon, Return Trip Effect, 93.00s*). Episode berikutnya: **EP049**.

---

## 3. STANDAR PRODUKSI AOERTECH (AKUN 2 — SAINS & TEKNOLOGI)
- **Tagline:** *HOW THINGS TRULY WORK.*
- **Gaya Desain:** *Modern Technical Blueprint / Swiss Design* (grid presisi, diagram garis, slider L/R, radar 360°, waveform).
- **Tipografi:** Kombinasi Editorial Serif (narasi/pertanyaan) + Bold Grotesque Sans (kata kunci teknis).
- **Audio:** Voiceover tajam & jernih (Charon), efek audio interaktif (*spatial binaural panning L/R*, frekuensi audio asli), sound design dinamis.
- **Outro:** Official `<AOERTECHMinimalLockup>`.
- **Status Episode Terakhir:** Selesai: **EP001** (*Lu Sadar Gak, Apa yang Terjadi di Dalam PC Gaming Pas Lu Klik Tombol Tembak di Game?*), **EP002** (*Kenapa Muka Lu Kelihatan Pas di Cermin, Tapi Pas Difoto Kamera Depan HP Malah Kelihatan Aneh?*), **EP003** (*Bagaimana Kamera HP Bisa Memotret di Tempat Gelap?*). Episode berikutnya: **EP004**.

---

## 4. STANDARD WORKFLOW PRODUKSI
Saat user meminta episode baru:
1. **Konfirmasi Brand:** Cek apakah user meminta **AOERVERSE** atau **AOERTECH**.
2. **Audio VO:** Generate voiceover menggunakan `scripts/generate_vo_template.js` ke `public/assets/[aoerverse0XX|aoertech0XX]/audio/`.
3. **Komposisi TSX:** Tulis komponen di `src/compositions/[AOERVERSE0XX|AOERTECH0XX].tsx`.
4. **Registrasi:** Daftarkan di `src/Composition.tsx`.
5. **Lint Check:** `cmd.exe /c "npx eslint src/compositions/... src/Composition.tsx"` (wajib exit code 0).
6. **Render Preview Stills:** `cmd.exe /c "npx remotion still ..."` (`BypassSandbox: true`).
7. **Render Video Final:**
   - Untuk AOERVERSE: `cmd.exe /c "npx remotion render src/index.ts AOERVERSE-0XX output/aoerverse/AOERVERSE-EP0XX-slug.mp4 --concurrency=4"` (`BypassSandbox: true`).
   - Untuk AOERTECH: `cmd.exe /c "npx remotion render src/index.ts AOERTECH-0XX output/aoertech/AOERTECH-EP0XX-slug.mp4 --concurrency=4"` (`BypassSandbox: true`).
8. **Pengiriman:** Berikan file link forward-slash yang dapat diklik langsung.
