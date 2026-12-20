# AOERVERSE Google Drive Upload Queue Spec

Dokumen ini adalah kontrak standar untuk folder antrean **`AOERVERSE-UPLOAD-QUEUE`** di Google Drive (`aoerverse@gmail.com`) agar AI / bot uploader eksternal (n8n, Make, Playwright, Puppeteer, atau custom script) bisa mengambil video hasil render beserta metadata FYP-nya secara otomatis.

---

## 1. Struktur Folder di Google Drive

```text
AOERVERSE-UPLOAD-QUEUE/
├── README-QUEUE-SPEC.md       # Panduan kontrak queue ini
├── queue-manifest.json        # Indeks daftar video yang sudah di-push & Drive ID-nya
├── 01-PENDING/                # Antrean video siap upload (<slug>.mp4 + <slug>.json)
├── 02-UPLOADED/               # Video & JSON dipindahkan ke sini setelah berhasil di-post
└── 03-FAILED/                 # Video & JSON dipindahkan ke sini jika upload gagal
```

---

## 2. Format File Sidecar Metadata (`<basename>.json`)

Setiap file `<basename>.mp4` di `01-PENDING/` selalu didampingi file `<basename>.json` dengan nama file dasar (*basename*) yang sama persis.

```json
{
  "schema_version": "1.0",
  "brand": "AOERVERSE",
  "series": "Webtoon 2D Drama",
  "video_file": "WEBTOON-UNTUNGNYA-HIDUP-TETAP-BERJALAN-9x16.mp4",
  "status": "pending",
  "platforms": ["tiktok", "instagram_reels", "youtube_shorts"],
  "title": "Sempat Mikir Dunia Berhenti, Untungnya Hidup Tetap Jalan",
  "hook_cover": "Pernah nggak sih bangun dari kasur aja terasa berat?",
  "caption": "...",
  "hashtags": ["#untungnyahidupharustetapberjalan", "#bernadya", "#fyp"],
  "full_post_text": "...caption + hashtags siap tempel...",
  "pin_comment": "Komentar pancingan untuk di-pin setelah upload",
  "song": "Bernadya – Untungnya, Hidup Harus Tetap Berjalan",
  "aspect_ratio": "9:16",
  "created_at": "2026-12-16T03:30:00.000Z"
}
```

### Penjelasan Field Penting
- **`video_file`**: Nama persis file `.mp4` pasangannya di folder yang sama.
- **`title`**: Judul pendek untuk cover / YouTube Shorts title / Reels.
- **`hook_cover`**: Teks hook singkat bila uploader ingin menaruh teks sampul.
- **`full_post_text`**: Gabungan `caption` + baris kosong + `hashtags` yang sudah siap langsung ditempel ke kolom caption TikTok / Reels / Shorts.
- **`pin_comment`**: Opsional — komentar pancingan untuk diposting & di-pin oleh AI uploader setelah video terbit.
- **`status`**: `"pending"` saat masuk `01-PENDING/`, diubah ke `"uploaded"` saat dipindah ke `02-UPLOADED/`, atau `"failed"` di `03-FAILED/`.

---

## 3. Alur Kerja AI / Bot Uploader Eksternal

1. **Poll folder `01-PENDING/`** secara berkala (misal tiap 15–60 menit).
2. **Pasangkan `.json` dan `.mp4`** berdasarkan basename yang sama (atau baca `json.video_file`). Pastikan kedua file ada sebelum memproses.
3. **Download `<basename>.mp4`** dan baca `<basename>.json`.
4. **Upload ke platform target** (`tiktok`, `instagram_reels`, `youtube_shorts`):
   - Gunakan `full_post_text` untuk kolom deskripsi/caption.
   - Gunakan `title` jika platform meminta field judul terpisah (Shorts / TikTok Cover).
   - *(Opsional)* Setelah video live, posting `pin_comment` sebagai komentar pertama dan lakukan pin comment.
5. **Pindahkan hasil setelah selesai**:
   - Jika sukses: update `status` menjadi `"uploaded"` (opsional tambah `uploaded_at` & `post_url`), lalu pindahkan **`<basename>.mp4`** dan **`<basename>.json`** dari `01-PENDING/` ke `02-UPLOADED/`.
   - Jika gagal permanen: update `status` menjadi `"failed"` + `error`, lalu pindahkan keduanya ke `03-FAILED/`.

---

## 4. Perintah CLI Lokal (`scripts/drive_queue.js`)

Dari root repo `motion-factory`:

```powershell
# Inisialisasi folder queue di Google Drive
node scripts/drive_queue.js init

# Generate / refresh semua 10 sidecar JSON lokal
node scripts/generate_webtoon_metadata.js

# Upload 1 video + JSON-nya ke 01-PENDING/
node scripts/drive_queue.js push output/aoerverse/Webtoon/<nama-video>.mp4

# Upload semua video di output/aoerverse/Webtoon/ yang belum ada di Drive
node scripts/drive_queue.js push-all

# Cek isi 01-PENDING, 02-UPLOADED, dan 03-FAILED
node scripts/drive_queue.js status
```
