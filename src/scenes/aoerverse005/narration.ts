export interface SceneNarration005 {
  id: string;
  actTitle: string;
  chapterBadge: string;
  startFrame: number;
  durationInFrames: number;
  indonesianScript: string;
  keywords: string[];
}

export const AOERVERSE005_NARRATION: Record<string, SceneNarration005> = {
  scene01: {
    id: "scene01",
    actTitle: "THE NIGHT SKY",
    chapterBadge: "01 / PERSEPSI KOSMIK",
    startFrame: 0,
    durationInFrames: 510, // 17s @ 30fps
    indonesianScript:
      "Pernahkah lu berpikir, ketika melihat langit malam, apakah yang sedang lu lihat benar-benar terjadi saat ini? Bintang-bintang itu terlihat bersinar di hadapan kita. Tapi sebenarnya, ada sesuatu yang jauh lebih menarik di balik cahaya mereka.",
    keywords: ["LANGIT MALAM", "SAAT INI", "CAHAYA BINTANG"],
  },
  scene02: {
    id: "scene02",
    actTitle: "LIGHT HAS A JOURNEY",
    chapterBadge: "02 / KECEPATAN CAHAYA",
    startFrame: 510,
    durationInFrames: 510, // 17s @ 30fps
    indonesianScript:
      "Alasannya sederhana, tetapi luar biasa. Cahaya tidak muncul begitu saja di hadapan mata kita. Ia membutuhkan waktu untuk melakukan perjalanan dari tempat asalnya hingga akhirnya mencapai Bumi.",
    keywords: ["PERJALANAN CAHAYA", "WAKTU TEMPUH", "MENCAPAI BUMI"],
  },
  scene03: {
    id: "scene03",
    actTitle: "OUR CLOSEST STAR",
    chapterBadge: "03 / MATAHARI & BUMI",
    startFrame: 1020,
    durationInFrames: 480, // 16s @ 30fps
    indonesianScript:
      "Contohnya Matahari. Cahaya yang sekarang menyentuh wajah kita sebenarnya sudah meninggalkan Matahari sekitar delapan menit dua puluh detik yang lalu. Artinya, bahkan ketika kita melihat Matahari, kita sedang melihat keadaannya dari beberapa menit di masa lalu.",
    keywords: ["MATAHARI", "8 MENIT 20 DETIK", "MASA LALU DEKAT"],
  },
  scene04: {
    id: "scene04",
    actTitle: "THE DISTANCE OF STARS",
    chapterBadge: "04 / RUANG ANTARBINTANG",
    startFrame: 1500,
    durationInFrames: 540, // 18s @ 30fps
    indonesianScript:
      "Namun, perjalanan itu menjadi jauh lebih menakjubkan ketika kita melihat bintang-bintang yang berada di luar tata surya. Cahaya dari Proxima Centauri, bintang terdekat dari Matahari, membutuhkan lebih dari empat tahun untuk mencapai kita. Jadi, saat kita melihatnya malam ini, kita sedang melihat cahaya yang berangkat lebih dari empat tahun yang lalu.",
    keywords: ["PROXIMA CENTAURI", "4.24 TAHUN CAHAYA", "JARAK KOSMIK"],
  },
  scene05: {
    id: "scene05",
    actTitle: "ANCIENT GALAXIES",
    chapterBadge: "05 / JELAJAH JUTAAN TAHUN",
    startFrame: 2040,
    durationInFrames: 600, // 20s @ 30fps
    indonesianScript:
      "Dan ketika kita melihat lebih jauh lagi, kita sebenarnya sedang melihat masa lalu yang jauh lebih tua. Galaksi Andromeda, tetangga besar galaksi kita, terlihat seperti sekitar dua setengah juta tahun yang lalu. Cahaya yang kita tangkap hari ini telah melakukan perjalanan selama jutaan tahun sebelum akhirnya sampai ke mata kita.",
    keywords: ["ANDROMEDA", "2.5 JUTA TAHUN CAHAYA", "MILIARAN KILOMETER"],
  },
  scene06: {
    id: "scene06",
    actTitle: "LOOKING BACK IN TIME",
    chapterBadge: "06 / TELESKOP JAMES WEBB",
    startFrame: 2640,
    durationInFrames: 600, // 20s @ 30fps
    indonesianScript:
      "Bahkan teleskop luar angkasa seperti James Webb mampu mengamati galaksi-galaksi yang cahayanya telah menempuh perjalanan selama miliaran tahun. Kita tidak sedang melihat alam semesta seperti keadaannya sekarang. Kita sedang menerima pesan dari masa lalu, yang baru tiba di hadapan kita hari ini.",
    keywords: ["JAMES WEBB TELESCOPE", "MILIARAN TAHUN", "PESAN DARI MASA LALU"],
  },
  scene07: {
    id: "scene07",
    actTitle: "THE FINAL THOUGHT",
    chapterBadge: "07 / REFLEKSI KOSMIK",
    startFrame: 3240,
    durationInFrames: 210, // 7s @ 30fps
    indonesianScript:
      "Dan mungkin, itulah salah satu hal paling menakjubkan tentang alam semesta. Setiap kali kita melihat ke langit, kita bukan hanya melihat ruang yang jauh. Kita sedang melihat waktu yang telah berlalu.",
    keywords: ["RUANG DAN WAKTU", "MELIHAT MASA LALU", "ALAM SEMESTA"],
  },
  scene08: {
    id: "scene08",
    actTitle: "CINEMATIC QUOTE OUTRO",
    chapterBadge: "08 / BEYOND WHAT YOU SEE",
    startFrame: 3450,
    durationInFrames: 300, // 10s @ 30fps
    indonesianScript: "",
    keywords: ["WE DONT JUST LOOK AT THE STARS", "WE LOOK INTO THE PAST", "AOERVERSE"],
  },
};
