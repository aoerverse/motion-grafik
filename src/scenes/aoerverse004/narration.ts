export interface SceneNarration {
  id: string;
  actTitle: string;
  chapterBadge: string;
  durationInFrames: number;
  indonesianScript: string;
  keywords: string[];
}

export const AOERVERSE004_NARRATION: Record<string, SceneNarration> = {
  scene01: {
    id: "scene01",
    actTitle: "THE EXPERIENCE",
    chapterBadge: "01 / PHENOMENON",
    durationInFrames: 330, // 11s @ 30fps
    indonesianScript:
      "Pernahkah kamu melangkah ke sebuah tempat asing... tapi detik itu juga, seluruh indramu berbisik: kamu pernah berada di sini sebelumnya?",
    keywords: ["TEMPAT ASING", "DETIK ITU JUGA", "PERNAH BERADA DI SINI"],
  },
  scene02: {
    id: "scene02",
    actTitle: "WHAT IS DÉJÀ VU?",
    chapterBadge: "02 / DEFINITION",
    durationInFrames: 330, // 11s @ 30fps
    indonesianScript:
      "Sensasi misterius ini disebut Déjà Vu—bahasa Prancis untuk 'sudah pernah melihat'. Lebih dari enam puluh persen manusia pernah mengalaminya, terutama mereka dengan otak muda yang aktif.",
    keywords: ["DÉJÀ VU", "SUDAH PERNAH MELIHAT", "60%–70% POPULASI"],
  },
  scene03: {
    id: "scene03",
    actTitle: "HOW MEMORY WORKS",
    chapterBadge: "03 / DUAL-PROCESS",
    durationInFrames: 420, // 14s @ 30fps
    indonesianScript:
      "Untuk memahaminya, kita harus melihat bagaimana otak mengingat. Memori bekerja lewat dua sistem: 'Familiaritas'—rasa kenal instan... dan 'Rekoleksi'—ingatan utuh tentang kapan dan di mana peristiwa itu terjadi.",
    keywords: ["FAMILIARITAS", "REKOLEKSI", "DUA SISTEM INDEPENDEN"],
  },
  scene04: {
    id: "scene04",
    actTitle: "THE NEURAL HIGHWAY",
    chapterBadge: "04 / ANATOMY",
    durationInFrames: 390, // 13s @ 30fps
    indonesianScript:
      "Familiaritas diatur oleh Korteks Rinal di lobus temporal, sementara rekoleksi dipimpin oleh Hipokampus. Biasanya, kedua sirkuit ini bekerja dalam harmoni yang sempurna.",
    keywords: ["KORTEKS RINAL", "HIPOKAMPUS", "LOBUS TEMPORAL"],
  },
  scene05: {
    id: "scene05",
    actTitle: "THE TEMPORAL MISFIRE",
    chapterBadge: "05 / THE GLITCH",
    durationInFrames: 450, // 15s @ 30fps
    indonesianScript:
      "Namun terkadang, terjadi desinkronisasi. Korteks Rinal salah memicu sinyal: ia memberi label 'memori masa lalu' pada informasi visual yang sebenarnya baru saja kamu lihat sepersekian milidetik yang lalu.",
    keywords: ["DESINKRONISASI", "LABEL MEMORI", "SEPERSEKIAN MILIDETIK"],
  },
  scene06: {
    id: "scene06",
    actTitle: "SPATIAL RESEMBLANCE",
    chapterBadge: "06 / GESTALT",
    durationInFrames: 360, // 12s @ 30fps
    indonesianScript:
      "Teori lain menjelaskan kemiripan tata ruang. Jika geometri jendela, meja, atau pencahayaan ruangan mirip dengan tempat masa lalu, otak memicu rasa akrab tanpa kita sadari tempat aslinya.",
    keywords: ["TATA RUANG", "GEOMETRI", "KEMIRIPAN TERSEMBUNYI"],
  },
  scene07: {
    id: "scene07",
    actTitle: "THE FRONTAL FACT-CHECK",
    chapterBadge: "07 / SCIENCE",
    durationInFrames: 390, // 13s @ 30fps
    indonesianScript:
      "Para ilmuwan menemukan bahwa saat déjà vu terjadi, lobus frontal langsung aktif—bukan menciptakan halusinasi, melainkan melakukan pemeriksaan fakta untuk memvalidasi realitasmu.",
    keywords: ["LOBUS FRONTAL", "PEMERIKSAAN FAKTA", "MENJAGA REALITAS"],
  },
  scene08: {
    id: "scene08",
    actTitle: "THE CLOSING",
    chapterBadge: "08 / BEYOND WHAT YOU SEE",
    durationInFrames: 210, // 7s @ 30fps
    indonesianScript:
      "Déjà vu bukanlah ramalan mistis, melainkan bukti bahwa otakmu bekerja luar biasa keras menjaga ketepatan memorimu.",
    keywords: ["AOERVERSE", "BEYOND WHAT YOU SEE", "EPISODE 004"],
  },
};
