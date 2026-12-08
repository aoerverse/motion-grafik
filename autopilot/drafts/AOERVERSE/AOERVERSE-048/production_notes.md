# PRODUCTION NOTES — AOERVERSE-048
**Judul:** Kenapa Jalan Pulang Selalu Terasa Lebih Cepat daripada Jalan Pergi?  
**Target Akun:** AOERVERSE  
**Status:** Draft Siap Produksi (Belum dirender, belum di-TTS, belum dipublikasikan)

---

## 1. Arahan Visual & Pemanfaatan Aset Existing
- **Visual Route (Saat Produksi Nanti):** Dapat dikerjakan lewat komposisi hybrid V3 + diagram 2D minimalis (`Route A` atau `Route B` sesuai kebutuhan transisi *expectation bar* di Beat 4).
- **Komponen Existing yang Digunakan Kembali (Tanpa Buat Karakter/Environment Baru):**
  - Karakter: `AOERCharacter` (`character="male"`, `backpack={true}` untuk nuansa perjalanan pergi/pulang, serta `unlitPhone={true}` pada Beat 5) dari `src/shared/AOERCharacters2D.tsx`.
  - Latar & Properti: `AOERSkyBackdrop` (`"day"` → `"sunset"` → `"night"`), `AVStreetScene`, `AVHouse2Story`, `AVSpeechBubble` dari `src/shared/AOEREnvironments2D.tsx`.
  - Penutup Resmi: `AOERVERSEMinimalLockup` dari `src/shared/Surreal2D.tsx` wajib ditempatkan di atas gradien terang Dusty Powder-Blue → Cream (`#C7D3DF` → `#F2ECE2`) agar tulisan gelap `Λ O E R V E R S E` dan `BEYOND WHAT YOU SEE.` terbaca kontras penuh.
- **Elemen Visual Tambahan Minimal (Inline SVG saat Implementasi):**
  - Kartu peta rute 2D sederhana (Beat 3: Rute Pergi A→B vs Rute Baru B'→A).
  - Diagram batang perbandingan ekspektasi vs realita (Beat 4).
- **Kepatuhan Safe Zone (`src/shared/SafeZone.tsx` — TikTok 9:16):**
  - Seluruh diagram dan `AVSpeechBubble` ditempatkan di area aman: `top >= 180px`, `bottom <= 1500px` (`bottomInset 420px`), `left >= 80px`, `right <= 920px` (`rightInset 160px`).
  - Tidak memakai bar header gelap atau *subtitle dinding teks* di seluruh durasi; gunakan teks visual singkat hanya pada label diagram (`A ↔ B`, `−17%`, `Ekspektasi` vs `Kenyataan`) dan 2 gelembung singkat (`"Lho, udah nyampe?"`, `"Kok belum nyampe?"`).

---

## 2. Arahan Audio & Kepatuhan `audio_catalog.json`
- **Voice-Over (Belum Digenerate):**
  - **Voice:** Single narrator `Charon` (`id-ID`, `present` mode, `24000 Hz`, `16-bit`, `mono`, `speaking_rate: 1.0`), ~193 kata (~80–84 detik total termasuk jeda napas ~6s dan outro ~3.5s).
  - **Catatan Pengukuran Ulang Nanti:** Saat nanti tahap produksi diizinkan memanggil TTS, panjang `beat_01`–`beat_06` wajib disinkronkan ulang ke durasi aktual `.wav` dari `timing_manifest.json`.
- **Musik Latar (BGM) & SFX — Catatan Kepatuhan Lisensi Saat Ini:**
  - Sesuai `production_settings.json` AOERVERSE (`default_enable_music: false`), mode default tanpa BGM tetap berlaku agar video siap diberi audio langsung di TikTok/CapCut.
  - **Jika memilih memakai BGM internal (`enable_music: true`):** Satu-satunya aset berstatus `verified` & `autopilot_eligible: true` di `public/assets/shared/audio_catalog.json` saat ini adalah **`aoerverse004-bgm-elementary-piano`** (`public/assets/aoerverse004/audio/bgm-elementary-piano.mp3`, CC BY 4.0, volume disarankan `0.12–0.14` di bawah VO `0.96`). **Wajib menyertakan atribusi resmi di deskripsi/caption:**  
    `Music: 'Elementary' by Scott Buckley - released under CC-BY 4.0. www.scottbuckley.com.au (https://creativecommons.org/licenses/by/4.0/)`
  - **Peringatan SFX:** 4 file SFX di `public/assets/shared/sfx/` (`sfx-gentle-pluck.wav`, `sfx-silky-transition.wav`, `sfx-soft-resolve.wav`, `sfx-warm-chime.wav`) saat ini berstatus **`unverified`** di `audio_catalog.json`. **Jangan dipakai secara otomatis** sebelum provenance/lisensinya diverifikasi atau digenerasi ulang secara prosedural dengan bukti skrip.

---

## 3. Kebutuhan Praproduksi Sebelum Render (Jika Disetujui)
1. Persetujuan user terhadap naskah & storyboard EP048.
2. Penentuan apakah EP048 akan memakai BGM `Elementary` (dengan atribusi wajib CC BY 4.0) atau mode *no-BGM* (`default_enable_music: false`).
3. Jika memerlukan transisi SFX otomatis di Remotion, lakukan verifikasi/regenerasi aset SFX terverifikasi terlebih dahulu.
