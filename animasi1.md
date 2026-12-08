# PANDUAN LENGKAP PRODUKSI KONTEN AOERVERSE (V2.0 LOCKED STANDARD)
> **Master Workflow & Blueprint:** Story-First, Continuous 2D Motion Storytelling, Audio-First Synchronization, dan Estetika Minimalist Surrealist.

Dokumen ini adalah rangkuman menyeluruh dari metode, standar kualitas, pipeline teknis, dan filosofi kreatif yang digunakan dalam memproduksi episode resmi **AOERVERSE** (EP009 – EP017). Gunakan panduan ini setiap kali membuat video baru dari nol.

---

## DAFTAR ISI
1. [Filosofi & Karakter Brand AOERVERSE](#1-filosofi--karakter-brand-aoerverse)
2. [Formula Naskah & Hook Psikologis](#2-formula-naskah--hook-psikologis)
3. [Standar Identitas Visual (Locked Palette & Canvas)](#3-standar-identitas-visual-locked-palette--canvas)
4. [Audio-First Pipeline (Zero-Kresek Guarantee)](#4-audio-first-pipeline-zero-kresek-guarantee)
5. [Arsitektur Animasi Kontinu di Remotion](#5-arsitektur-animasi-kontinu-di-remotion)
6. [Teknik Visual "Lebih Ramai & Dinamis"](#6-teknik-visual-lebih-ramai--dinamis)
7. [Aturan Subtitle & Safe Zone](#7-aturan-subtitle--safe-zone)
8. [Workflow Produksi End-to-End (Langkah demi Langkah)](#8-workflow-produksi-end-to-end-langkah-demi-langkah)
9. [Template Kode Skrip TTS & Sanitasi Audio](#9-template-kode-skrip-tts--sanitasi-audio)
10. [Template Komposisi Remotion](#10-template-komposisi-remotion)

---

## 1. FILOSOFI & KARAKTER BRAND AOERVERSE

* **Brand:** AOERVERSE
* **Tagline Resmi:** *BEYOND WHAT YOU SEE.*
* **Inti Konten:** Mengangkat fenomena kehidupan sehari-hari, psikologi manusia, ilusi sosial, dan rasa batin yang sering luput dari perhatian.
* **Bukan Konten Khotbah/Tutorial:**
  - JANGAN menggurui penonton ("kamu harus begini, jangan begitu").
  - JANGAN menggunakan gaya motivasi generik atau kumpulan kutipan filosofis klise.
  - GUNAKAN pendekatan **validasi eksistensial**: jelaskan *mengapa* manusia merasakan hal tersebut secara biologis/psikologis, lalu berikan kesimpulan pembebasan (*liberating reframe*).
* **Format Wajib:** **Continuous 2D Motion Storytelling**. Video adalah satu kanvas utuh yang berevolusi mengalir tanpa jeda potongan scene kaku (*no rigid 10-scene cuts*).

---

## 2. FORMULA NASKAH & HOOK PSIKOLOGIS

Setiap naskah dibangun dengan **7 segmen narasi** berdurasi total **75 – 120 detik** (~2.200 – 3.600 frames pada 30 FPS):

| Segmen | Fungsi Cerita | Karakteristik Narasi |
| :--- | :--- | :--- |
| **Segmen 1** | **Hook Percakapan** | Wajib dimulai dengan kalimat relatable: *"Pernah nggak..."* atau *"Pernahkah kamu..."*. Mengangkat paradoks sehari-hari yang langsung menyentil penonton di 3 detik pertama. |
| **Segmen 2** | **The Irony / Trap** | Menunjukkan kontradiksi: logika kita mengira X, padahal kenyataan batin kita justru mengalami Y. Memperkenalkan konsep psikologisnya. |
| **Segmen 3** | **The Root Cause** | Mengupas akar masalah: ekspektasi berlebih, rasa takut salah, kelelahan sosial, atau ilusi perbandingan. |
| **Segmen 4** | **The Hidden Fear** | Menyentuh sisi emosional terdalam penonton (*fear of regret, fear of vulnerability, loss of control*). |
| **Segmen 5** | **The Self-Defense** | Menjelaskan bahwa reaksi penonton selama ini (menunda, begadang, membatalkan pilihan) adalah mekanisme alam bawah sadar untuk melindungi diri. |
| **Segmen 6** | **The Liberating Truth** | Reframe yang membebaskan: tidak ada yang sempurna, hidup bukan lomba lari, komitmen lebih berharga daripada mencari pilihan tanpa cela. |
| **Segmen 7** | **Closing Payoff** | Ajakan lembut untuk bernapas lega, melangkah santai, dan mengambil satu keputusan dengan damai. |

---

## 3. STANDAR IDENTITAS VISUAL (LOCKED PALETTE & CANVAS)

Estetika AOERVERSE adalah **Minimalist Surreal 2D Editorial Look** (tekstur kertas matte bernuansa majalah seni Eropa kontemporer, bukan neon gelap generik).

### Palet Warna Resmi (`SURREAL_PALETTE`)
```typescript
export const SURREAL_PALETTE = {
  // Langit Atas: Dusty Powder-Blue (Airy & Matte)
  skyTop: "#7793AA",
  skyMid: "#94AFC3",
  skyHorizon: "#A6BFCE",

  // Bidang Panggung Bawah (Di bawah Y = 1040): Muted Slate-Blue
  groundTop: "#526C83",
  groundBottom: "#3B5166",

  // Siluet Karakter & Elemen Gelap: Ink Charcoal
  charcoal: "#14181E",
  charcoalSoft: "#222B36", // Untuk siluet kerumunan sekunder

  // Elemen Terang, Garis Panggung & Subtitle: Soft Ivory
  ivory: "#F7F2E8",
  ivoryMuted: "#D8D3C8",
  ivoryLine: "rgba(247, 242, 232, 0.72)", // Garis horizon Y = 1040

  // Aksen Metafora & Kata Kunci Subtitle: Terracotta-Amber
  amber: "#D97F3E",
  amberBright: "#F5BE7C",
  amberText: "#F8C98E", // Warna wajib kata kunci italic-serif
  amberSoft: "rgba(235, 152, 78, 0.34)",
};
```

### Aturan Komposisi Kanvas
1. **Rasio:** Vertical 9:16 (`1080 × 1920` @ 30 FPS).
2. **Garis Horizon Panggung (`stageY = 1040`):**
   - Membagi kanvas menjadi 2 dunia: Langit Dusty-Blue di atas (`Y < 1040`) dan Bidang Slate-Blue di bawah (`Y > 1040`).
   - Bidang bawah memberikan kontras tinggi untuk keterbacaan teks subtitle.
3. **Karakter Siluet (`HumanSilhouette`):**
   - Menggunakan siluet tubuh proporsional alami manusia tanpa wajah detail.
   - Ekspresi batin disampaikan lewat postur: `armPose` (`look_up`, `awkward_neck`, `look_shoes`, `cross_arms`, `hands_pocket`), `hunch` (membungkuk), `headTilt`, dan `lieDown` (berbaring).
4. **Logo Penutup Resmi (`AOERVERSEMinimalLockup`):**
   - **WAJIB Vektor SVG Transparan** (DILARANG menempel PNG/JPG kotak mentah).
   - Terdiri dari: Huruf **A** arsitektural tanpa garis tengah, cincin orbit elips emas meruncing di belakang dan depan, kilau bintang 4 sudut, busur celestial, tipografi `Λ O E R V E R S E`, dan tagline `BEYOND WHAT YOU SEE.`.

---

## 4. AUDIO-FIRST PIPELINE (ZERO-KRESEK GUARANTEE)

> **ATURAN MUTLAK:** Voice-Over HARUS digenerate dan diukur durasi aslinya DAHULU sebelum mengunci animasi dan subtitle di Remotion.

### Masalah Suara Kresek & Solusi Solutif:
Gemini TTS sering menyertakan header chunk RIFF yang tidak seragam dan boundary sample mentah yang menyebabkan suara *pop/klik/kresek* di awal atau akhir audio.
* **Solusi Wajib:** Lewatkan seluruh buffer audio mentah melalui fungsi `sanitizeToCleanWav()`:
  1. Ekstrak data PCM mentah murni dari chunk data WAV.
  2. Terapkan **12ms micro-fade in** pada awal audio dan **12ms micro-fade out** pada akhir audio.
  3. Bungkus ulang dengan header standar RIFF 44-byte (16-bit Mono 24.000 Hz).
  4. Hasilnya: Suara VO 100% mulus, jernih, dan tanpa bunyi kresek sama sekali.

### Parameter Audio:
* **Voice Name:** `Charon` (suara hangat, dalam, reflektif, dan tenang).
* **Sample Rate:** 24.000 Hz linear PCM.
* **BGM (Background Music):** Piano akustik lembut (misal: `bgm-elementary-piano.mp3`) atau strings orkestra emosional (`bgm-distant-sun.mp3`).
  - Volume di-ducking pada rentang `0.12 – 0.16` saat narasi berbicara.
* **SFX (Sound Effects):** Menggunakan efek suara musikal-harmonik (bukan noise/gesekan kasar):
  - `sfx-silky-transition.wav` (transisi antar ide)
  - `sfx-gentle-pluck.wav` (munculnya elemen baru)
  - `sfx-warm-chime.wav` (momen pencerahan/klimaks)
  - `sfx-soft-resolve.wav` (penutup dan logo brand)

---

## 5. ARSITEKTUR ANIMASI KONTINU DI REMOTION

### Aturan Determinisme Remotion (Zero Non-Pure Warnings):
1. **DILARANG memakai CSS `transition`** (misal: `transition: "transform 0.2s"`). Remotion merender frame-by-frame; animasi transisi CSS browser akan menghasilkan visual glitch dan warning.
2. **Gunakan fungsi `interpolate()` bawaan Remotion** dengan konfigurasi clamp:
   ```typescript
   const clamp = {
     extrapolateLeft: "clamp" as const,
     extrapolateRight: "clamp" as const,
   };

   const heroX = interpolate(frame, [0, 300, 600], [540, 500, 560], clamp);
   ```
3. **Gunakan Kurva Easing Alami:** Gunakan `Easing.bezier(0.25, 0.1, 0.25, 1.0)` untuk transisi gerakan tubuh atau munculnya elemen penting.

---

## 6. TEKNIK VISUAL & RUMUS INTERAKSI KARAKTER (PELAJARAN UTAMA EP018)

> [!CAUTION] JANGAN PERNAH MENGGUNAKAN FORMAT KARTU UI / ANGKA GENERIK SAJA
> Format "kotak UI + angka persen / grafik RAM" terasa steril, kaku, dan membosankan. Penonton tidak bisa membayangkan diri mereka atau merasakan emosinya jika hanya disajikan data dashboard.

### Rumus Wajib: Karakter / Siluet Sebagai Jangkar Emosional
Karakter siluet manusia (`HumanSilhouette` / stickman ekspresif) **harus selalu menjadi pusat interaksi fisik dan batin**. Penonton harus langsung mengenali kebiasaan mereka sendiri di layar:

1. **Interaksi Fisik Nyata (Relatable Everyday Scene):**
   - Contoh bahasan rebahan: Karakter benar-benar digambarkan berbaring di atas kasur minimalis dengan bantal & selimut, memegang smartphone dengan pancaran cahaya layar menyinari wajahnya di kegelapan kamar temaram.
   - Contoh overthinking / kelelahan: Karakter duduk lemas di tepi kasur dengan bahu membungkuk lesu.
   - Contoh ketenangan: Karakter menaruh HP di meja, duduk tegak rileks, dan menarik napas panjang.

2. **Visualisasi Metafora Batin (Surreal Psychological Duality):**
   - **Kontras Fisik vs. Batin:** Tubuh fisik diam di kasur, tapi di atasnya muncul siluet transparan (*ghost runner*) yang sedang sprint maraton 42 km dengan deru angin dan keringat.
   - **Beban Pikiran Tak Kasat Mata:** Beban mental divisualisasikan sebagai batu langit / batuan angkasa bercincin gravitasi yang menindih bahu karakter secara nyata.
   - **Kabel Pikiran (Overthinking Yarn):** Benang-benang kusut bercahaya yang menghubungkan kepala karakter langsung ke jendela-jendela kecemasan (*hari esok, omongan kemarin, tugas tertunda*).
   - **Pelepasan Melalui Napas (*Acoustic Breath Ripples*):** Ketika karakter menarik dan membuang napas, gelombang konsentris bercahaya meluas dari dada, menyapu dan memecah seluruh jendela kekhawatiran menjadi debu bintang (*stardust*).

3. **Teknik Visual "Lebih Ramai & Dinamis" (Saat Membahas Banyak Opsi/Overwhelm):**
   - **Parallax Media Cards:** 6–10 kartu melayang di latar depan dan belakang dengan osilasi vertikal berbeda.
   - **Ground Circuit / Transit Lines:** Garis panggung Y=1040 membelah menjadi 5–7 cabang rute bercahaya.
   - **Crowd Silhouettes:** Siluet sekunder yang melangkah cepat berlawanan arah membawa ritme kesibukan dunia luar.
   - **Directional Signposts:** Plang panah rute bercahaya (`ROUTE A ↗`, `↖ OPTION B`).
   - **Interactive Clockwork:** Roda gigi mekanik yang bertautan di atas kepala karakter.
   - **Radiant Single Pathway:** Keramaian visual meluruh menjadi satu jalur emas Terracotta-Amber menuju gerbang pembebasan.

---

## 7. ATURAN SUBTITLE & SAFE ZONE

* **Posisi Vertikal:** Tepat di bawah garis panggung pada `Y = 1215` (masuk sempurna ke dalam *Universal Safe Zone* untuk platform TikTok, Instagram Reels, dan YouTube Shorts).
* **Maksimal Baris:** 2 baris teks per cue agar mudah dibaca sekilas.
* **Hierarki Tipografi Subtitle:**
  - Teks umum: Soft Ivory (`#F7F2E8`), font sans-serif bersih, bobot sedang.
  - **Kata Kunci Penekanan:** Terracotta-Amber (`#F8C98E`), *italic serif*, bobot tebal.
* **Timing Subtitle:**
  - Berikan fade-in 8–10 frame dan fade-out 8–10 frame.
  - Gunakan `translateY` halus (6px -> 0px) saat kata muncul.

---

## 8. WORKFLOW PRODUKSI END-TO-END (LANGKAH DEMI LANGKAH)

```
[1. Buat Naskah 7 Segmen]
         │
         ▼
[2. Jalankan Skrip TTS (Charon + Sanitize WAV)]
         │
         ▼
[3. Catat Frame Duration tiap Segmen]
         │
         ▼
[4. Hitung Timeline & Breathing Gap (35 frames antar segmen)]
         │
         ▼
[5. Tulis Komposisi src/compositions/AOERVERSE0XX.tsx]
         │
         ▼
[6. Daftarkan di src/Composition.tsx]
         │
         ▼
[7. Jalankan ESLint (Wajib 0 Error & 0 Warning)]
         │
         ▼
[8. Render Still Frame untuk QA Visual (Frame 150, 500, 1000)]
         │
         ▼
[9. Render Video MP4 Final (concurrency=4, BypassSandbox: true)]
```

---

## 9. TEMPLATE KODE SKRIP TTS & SANITASI AUDIO

Simpan sebagai `scratch/generate_vo_template.js` dan jalankan via Node.js:

```javascript
const https = require("https");
const fs = require("fs");
const path = require("path");

const apiKey = "YOUR_GEMINI_API_KEY";
const models = [
  "gemini-2.5-flash-preview-tts",
  "gemini-3.8-flash-tts",
  "gemini-3.1-flash-tts-preview",
  "gemini-2.5-pro-preview-tts"
];

const segments = [
  { id: "vo-01-hook", text: "Pernah nggak, kamu..." },
  { id: "vo-02-point", text: "Kalimat kedua..." },
  // Isi 7 segmen
];

const outputDir = path.join(__dirname, "..", "public", "assets", "aoerverse0XX", "audio");
fs.mkdirSync(outputDir, { recursive: true });

function createWavHeader(dataLength, sampleRate = 24000, numChannels = 1, bitsPerSample = 16) {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const buffer = Buffer.alloc(44);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataLength, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataLength, 40);
  return buffer;
}

function sanitizeToCleanWav(rawBuf) {
  let sampleRate = 24000;
  let channels = 1;
  let bits = 16;
  let pcm = rawBuf;

  if (rawBuf.length > 44 && rawBuf.subarray(0, 4).toString("ascii") === "RIFF") {
    let offset = 12;
    while (offset + 8 <= rawBuf.length) {
      const chunkId = rawBuf.subarray(offset, offset + 4).toString("ascii");
      const chunkSize = rawBuf.readUInt32LE(offset + 4);
      const dataStart = offset + 8;
      if (chunkId === "fmt " && dataStart + 16 <= rawBuf.length) {
        channels = rawBuf.readUInt16LE(dataStart + 2);
        sampleRate = rawBuf.readUInt32LE(dataStart + 4);
        bits = rawBuf.readUInt16LE(dataStart + 14);
      } else if (chunkId === "data") {
        pcm = Buffer.from(rawBuf.subarray(dataStart, Math.min(rawBuf.length, dataStart + chunkSize)));
        break;
      }
      offset = dataStart + chunkSize + (chunkSize % 2);
    }
  } else {
    pcm = Buffer.from(rawBuf);
  }

  // 12ms micro-fade in & out to eliminate pops/static
  const numSamples = Math.floor(pcm.length / 2);
  const fadeSamples = Math.min(Math.floor((sampleRate * 12) / 1000), Math.floor(numSamples / 4));
  for (let i = 0; i < fadeSamples; i++) {
    const g = i / fadeSamples;
    pcm.writeInt16LE(Math.round(pcm.readInt16LE(i * 2) * g), i * 2);
    const eIdx = numSamples - 1 - i;
    pcm.writeInt16LE(Math.round(pcm.readInt16LE(eIdx * 2) * g), eIdx * 2);
  }

  const cleanWav = Buffer.concat([createWavHeader(pcm.length, sampleRate, channels, bits), pcm]);
  const durationSec = numSamples / sampleRate;
  return { cleanWav, durationSec, frames30: Math.ceil(durationSec * 30) };
}

function synthesize(seg, model) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      contents: [{ parts: [{ text: seg.text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Charon" }
          }
        }
      }
    });

    const req = https.request(
      {
        hostname: "generativelanguage.googleapis.com",
        path: `/v1beta/models/${model}:generateContent?key=${apiKey}`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload)
        }
      },
      (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          if (res.statusCode !== 200) return reject(new Error(`API Error ${res.statusCode}: ${body.slice(0, 180)}`));
          try {
            const data = JSON.parse(body);
            const part = data.candidates?.[0]?.content?.parts?.[0];
            if (!part?.inlineData) return reject(new Error("No audio payload"));
            const rawBuf = Buffer.from(part.inlineData.data, "base64");
            const { cleanWav, durationSec, frames30 } = sanitizeToCleanWav(rawBuf);
            fs.writeFileSync(path.join(outputDir, `${seg.id}.wav`), cleanWav);
            console.log(`OK ${seg.id}.wav | ${durationSec.toFixed(2)}s | ${frames30} frames`);
            resolve({ id: seg.id, durationSec, frames30 });
          } catch (e) {
            reject(e);
          }
        });
      }
    );
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

async function run() {
  const results = [];
  for (const seg of segments) {
    let ok = false;
    for (let attempt = 0; attempt < 3 && !ok; attempt++) {
      if (attempt > 0) await new Promise((r) => setTimeout(r, 6000));
      for (const model of models) {
        try {
          const res = await synthesize(seg, model);
          results.push(res);
          ok = true;
          break;
        } catch (e) {
          console.error(`Failed ${seg.id} on ${model}: ${e.message}`);
        }
      }
    }
    await new Promise((r) => setTimeout(r, 2200));
  }
  console.log("\n=== TIMELINE SUMMARY ===");
  console.log(JSON.stringify(results, null, 2));
}

run();
```

---

## 10. TEMPLATE KOMPOSISI REMOTION

Kerangka dasar komponen komposisi baru di `src/compositions/AOERVERSE0XX.tsx`:

```tsx
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SafeZoneGuide } from "../shared/SafeZone";
import {
  AOERVERSEMinimalLockup,
  HumanSilhouette,
  MinimalSubtitle,
  SubtitlePart,
  SURREAL_PALETTE,
  SurrealBlueCanvas,
} from "../shared/Surreal2D";

export const AOERVERSE_CONFIG = {
  id: "AOERVERSE-0XX",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 3400,
  stageY: 1040,
};

interface SubtitleCue {
  start: number;
  end: number;
  parts: SubtitlePart[];
}

const SUBTITLE_CUES: SubtitleCue[] = [
  {
    start: 20,
    end: 200,
    parts: [
      { text: "Pernah nggak, saat " },
      { text: "kamu merasa lelah", accent: true },
      { text: " tapi pikiranmu terus berputar?" },
    ],
  },
];

export const AOERVERSE0XX: React.FC<{ showSubtitles?: boolean; enableMusic?: boolean }> = ({
  showSubtitles = true,
  enableMusic = true,
}) => {
  const frame = useCurrentFrame();
  const totalFrames = AOERVERSE_CONFIG.durationInFrames;
  const stageY = AOERVERSE_CONFIG.stageY;
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  const heroX = interpolate(frame, [0, 500], [540, 520], clamp);
  const outroOpacity = interpolate(frame, [totalFrames - 180, totalFrames - 140], [0, 1], clamp);

  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame <= c.end);
  const subtitleOpacity = activeCue
    ? Math.min(
        interpolate(frame - activeCue.start, [0, 10], [0, 1], clamp),
        interpolate(activeCue.end - frame, [0, 10], [0, 1], clamp)
      )
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: SURREAL_PALETTE.charcoal }}>
      {/* 1. Canvas Langit Dua Warna */}
      <SurrealBlueCanvas frame={frame} stageY={stageY} />

      {/* 2. Visual 2D Metaphor SVG */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          {/* Garis Horizon Panggung */}
          <line x1={80} y1={stageY} x2={1000} y2={stageY} stroke={SURREAL_PALETTE.ivoryLine} strokeWidth={3} />

          {/* Karakter Siluet Utama */}
          <HumanSilhouette x={heroX} y={stageY} scale={1.05} />
        </svg>
      </AbsoluteFill>

      {/* 3. Subtitle di Bawah Horizon (Y = 1215) */}
      {showSubtitles && activeCue && (
        <MinimalSubtitle parts={activeCue.parts} opacity={subtitleOpacity} />
      )}

      {/* 4. Logo Penutup Resmi Vektor */}
      {outroOpacity > 0.001 && (
        <AOERVERSEMinimalLockup frame={frame - (totalFrames - 180)} opacity={outroOpacity} />
      )}

      {/* 5. Audio Stack */}
      <Sequence from={20} durationInFrames={320}>
        <Audio src={staticFile("assets/aoerverse0XX/audio/vo-01-hook.wav")} volume={1.0} />
      </Sequence>

      {enableMusic && (
        <Sequence durationInFrames={totalFrames}>
          <Audio src={staticFile("assets/aoerverse004/audio/bgm-elementary-piano.mp3")} loop volume={0.14} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
```

---

## 11. CHECKLIST QUALITY CONTROL SEBELUM RENDER FINAL

- [ ] Naskah dimulai dengan hook pertanyaan relatable (*"Pernah nggak..."*).
- [ ] Semua file audio disanitasi penuh dengan 12ms micro-fades (0% bunyi klik/kresek).
- [ ] Jeda napas ~30–35 frame diberikan antar baris narasi disertai SFX transisi harmonik.
- [ ] Subtitle berada di bawah panggung pada Safe Zone (`Y = 1215`) dengan kata kunci beraksen *italic serif amber*.
- [ ] Nol penggunaan CSS `transition` (semua animasi murni matematis via `interpolate`).
- [ ] Linting bebas error: `npx eslint src/compositions/AOERVERSE0XX.tsx` lolos dengan kode exit 0.
- [ ] Ditutup dengan logo vektor resmi `AOERVERSEMinimalLockup` (orbit emas dan bintang 4 sudut).

---
*Dokumen ini dibuat otomatis sebagai standar baku operasional produksi konten AOERVERSE.*
