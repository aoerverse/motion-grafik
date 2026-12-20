const fs = require("fs");
const path = require("path");

const WEBTOON_DIR = path.resolve(__dirname, "..", "output", "aoerverse", "Webtoon");

const EPISODES = [
  {
    base: "WEBTOON-IT-WILL-RAIN-PAYUNG-KUNING-9x16",
    title: "Payung Kuning Ini Masih Aku Simpan, Untuk Orang yang Nggak Pernah Balik",
    hook_cover: "Katanya bakal balik sebelum hujan reda...",
    caption:
      "Lucu ya, dulu hujan cuma alasan biar kita bisa jalan pelan-pelan di bawah satu payung kuning. Sekarang, tiap hujan turun di halte yang sama... cuma sisa kenangannya yang masih tinggal.",
    hashtags: [
      "#itwillrain",
      "#brunomars",
      "#ceritasedih",
      "#galau",
      "#webtoonindonesia",
      "#animasiindonesia",
      "#relatable",
      "#fyp",
    ],
    pin_comment: "Kalau hari ini hujan turun di kota kalian, siapa orang pertama yang kepikiran? 🌧️",
    song: "Bruno Mars – It Will Rain",
  },
  {
    base: "WEBTOON-JIWA-YANG-BERSEDIH-9x16",
    title: "Pura-Pura Kuat Seharian, Akhirnya Pecah Pas Ditelepon Ibu",
    hook_cover: "Di depan temen bilang aman, pas Ibu nelpon langsung runtuh...",
    caption:
      "Kita sering jago banget pasang muka 'nggak apa-apa' di depan semua orang. Tapi anehnya, begitu denger suara Ibu nanya 'kamu udah makan belum?', semua pertahanan langsung runtuh.",
    hashtags: [
      "#jiwayangbersedih",
      "#gheaindrawari",
      "#anakrantau",
      "#ibu",
      "#ceritasedih",
      "#webtoonindonesia",
      "#relatable",
      "#fyp",
    ],
    pin_comment: "Peluk jauh buat kalian yang hari ini lagi nahan capek sendirian 🤍",
    song: "Ghea Indrawari – Jiwa Yang Bersedih",
  },
  {
    base: "WEBTOON-SISA-RASA-JADI-ASING-9x16",
    title: "Dari yang Paling Dekat, Pelan-Pelan Jadi Asing Sampai Harus Unpin Chat",
    hook_cover: "Pernah sedekat itu, sekarang cuma jadi kontak yang di-archive...",
    caption:
      "Nggak ada pertengkaran besar, nggak ada kata pisah yang dramatis. Cuma balasan chat yang makin singkat, obrolan yang makin jarang, sampai akhirnya sadar... kita udah jadi orang asing.",
    hashtags: [
      "#sisarasa",
      "#mahalini",
      "#jadiasing",
      "#unpinchat",
      "#galau",
      "#webtoonindonesia",
      "#relatable",
      "#fyp",
    ],
    pin_comment: "Pernah nggak ngerasain momen paling berat pas akhirnya pencet tombol unpin chat seseorang? 💔",
    song: "Mahalini – Sisa Rasa",
  },
  {
    base: "WEBTOON-ANOTHER-LOVE-MASA-LALU-9x16",
    title: "Mencintai Seseorang yang Hatinya Ternyata Masih di Masa Lalu",
    hook_cover: "Dia ada di depan mata, tapi pikirannya masih di orang lama...",
    caption:
      "Capeknya berjuang sendirian buat nyembuhin hati seseorang, cuma buat sadar kalau satu pesan dari masa lalunya tetap bisa ngubah semuanya dalam hitungan detik.",
    hashtags: [
      "#anotherlove",
      "#tomodell",
      "#masalalu",
      "#ceritasedih",
      "#galau",
      "#webtoonindonesia",
      "#relatable",
      "#fyp",
    ],
    pin_comment: "Jangan pernah jadi tempat persinggahan buat orang yang belum selesai sama masa lalunya 🌧️",
    song: "Tom Odell – Another Love",
  },
  {
    base: "WEBTOON-GALA-PULANG-KE-RUMAH-9x16",
    title: "Pulang ke Rumah yang Sama, Tapi Meja Makannya Nggak Pernah Sama Lagi",
    hook_cover: "Rumahnya masih sama, tapi orang tua kita pelan-pelan menua...",
    caption:
      "Dulu pengen cepet-cepet merantau biar bebas. Pas akhirnya pulang, baru sadar meja makan makin sepi dan rambut Ibu sama Ayah udah makin banyak putihnya.",
    hashtags: [
      "#galabungamatahari",
      "#salpriadi",
      "#pulangkerumah",
      "#anakrantau",
      "#orangtua",
      "#webtoonindonesia",
      "#relatable",
      "#fyp",
    ],
    pin_comment: "Kapan terakhir kali kalian telepon atau pulang ketemu orang tua? Jangan tunggu sibuk selesai ya 🌻",
    song: "Sal Priadi – Gala Bunga Matahari",
  },
  {
    base: "WEBTOON-ABOUT-YOU-TIDAK-PERNAH-LUPA-9x16",
    title: "Kita Nggak Berakhir Bareng, Tapi Aku Nggak Pernah Benar-Benar Lupa",
    hook_cover: "Lagi serius galau di halte, eh belakang malah ada yang pose About You...",
    caption:
      "Kita memang nggak berakhir bersama, tapi tiap lagu ini keputer pas sore hujan di halte... selalu ada satu nama yang otomatis kebayang lagi. (Tonton sampai momen di halte belakang wkwk!)",
    hashtags: [
      "#aboutyou",
      "#the1975",
      "#ceritasedih",
      "#plottwist",
      "#galau",
      "#webtoonindonesia",
      "#relatable",
      "#fyp",
    ],
    pin_comment: "Fokus kalian ke cerita sedihnya atau ke abang-abang di atas atap mobil belakang halte? 😭🚗",
    song: "The 1975 – About You",
  },
  {
    base: "WEBTOON-RUNTUH-PURA-PURA-KUAT-9x16",
    title: "Capek Pura-Pura Kuat Seharian, Padahal Lagi Runtuh",
    hook_cover: "Lembur jam 11 malam, bilang 'aman kok' padahal kepala mau pecah...",
    caption:
      "Makin capek, makin jago juga kita bilang 'aman kok, cuma kurang tidur dikit' sambil ketawa di depan orang lain. Padahal ujungnya tempat paling jujur buat bengong cuma teras minimarket jam satu pagi bareng kucing oren.",
    hashtags: [
      "#runtuh",
      "#febyputri",
      "#fiersabesari",
      "#burnout",
      "#capek",
      "#webtoonindonesia",
      "#relatable",
      "#fyp",
    ],
    pin_comment: "Nggak apa-apa kalau hari ini lo cuma mau istirahat dan jujur lagi capek 🤍🐈",
    song: "Feby Putri feat. Fiersa Besari – Runtuh",
  },
  {
    base: "WEBTOON-BERTAUT-KERAS-KEPALA-MAMA-9x16",
    title: "Dulu Sering Berantem Sama Mama, Ternyata Sifatku Sama Persis Kaya Dia",
    hook_cover: "Mulutnya suka ngomel, tapi tangannya tetap paling peduli...",
    caption:
      "Dulu paling kesel tiap diomelin Mama soal makan dan pulang malam. Pas udah jauh di kosan, baru sadar... ternyata keras kepalaku, caraku marah, sampai caraku peduli ke orang lain tuh persis banget sama Mama.",
    hashtags: [
      "#bertaut",
      "#nadinamizah",
      "#mama",
      "#anakrantau",
      "#keluarga",
      "#webtoonindonesia",
      "#relatable",
      "#fyp",
    ],
    pin_comment: "Sifat apa dari Mama atau Ibu kalian yang tanpa sadar nurun persis ke kalian? 🏠🤍",
    song: "Nadin Amizah – Bertaut",
  },
  {
    base: "WEBTOON-HATI-DI-JALAN-STASIUN-9x16",
    title: "Kita Pernah Sejalan, Sampai Akhirnya Harus Turun di Stasiun yang Beda",
    hook_cover: "Nggak ada yang salah atau jahat, cuma arahnya aja yang beda...",
    caption:
      "Kukira selama kita punya banyak kesamaan, tujuan akhir kita juga pasti sama. Ternyata perpisahan paling berat itu bukan yang penuh amarah — tapi yang selesai baik-baik sambil masih saling doain dari dua kereta beda arah.",
    hashtags: [
      "#hatihatidijalan",
      "#tulus",
      "#perpisahan",
      "#stasiun",
      "#ceritasedih",
      "#webtoonindonesia",
      "#relatable",
      "#fyp",
    ],
    pin_comment: "Semoga tujuan baru kalian masing-masing selalu baik-baik ya 🚆🌅",
    song: "Tulus – Hati-Hati di Jalan",
  },
  {
    base: "WEBTOON-UNTUNGNYA-HIDUP-TETAP-BERJALAN-9x16",
    title: "Sempat Mikir Dunia Berhenti, Untungnya Hidup Tetap Jalan",
    hook_cover: "Sembuh itu kadang sesimpel semangkuk bubur pagi & temen yang ngajak gerak...",
    caption:
      "Sempat mikir hari-hari ke depan nggak bakal pernah terasa ringan lagi. Ternyata sembuh datang dari hal sederhana: udara pagi, bapak-bapak senam di taman, debat bubur diaduk vs nggak diaduk, dan temen yang nggak capek nemenin.",
    hashtags: [
      "#untungnyahidupharustetapberjalan",
      "#bernadya",
      "#healing",
      "#buburayam",
      "#webtoonindonesia",
      "#relatable",
      "#fyp",
    ],
    pin_comment: "Kalian tim bubur diaduk apa nggak diaduk nih? Awas salah jawab 😄🥣",
    song: "Bernadya – Untungnya, Hidup Harus Tetap Berjalan",
  },
];

function main() {
  if (!fs.existsSync(WEBTOON_DIR)) {
    console.error(`Directory not found: ${WEBTOON_DIR}`);
    process.exit(1);
  }

  const now = new Date().toISOString();
  let created = 0;

  for (const ep of EPISODES) {
    const mp4Name = `${ep.base}.mp4`;
    const mp4Path = path.join(WEBTOON_DIR, mp4Name);
    if (!fs.existsSync(mp4Path)) {
      console.warn(`SKIP missing MP4: ${mp4Path}`);
      continue;
    }

    const fullPostText = `${ep.caption}\n\n${ep.hashtags.join(" ")}`;
    const payload = {
      schema_version: "1.0",
      brand: "AOERVERSE",
      series: "Webtoon 2D Drama",
      video_file: mp4Name,
      status: "pending",
      platforms: ["tiktok", "instagram_reels", "youtube_shorts"],
      title: ep.title,
      hook_cover: ep.hook_cover,
      caption: ep.caption,
      hashtags: ep.hashtags,
      full_post_text: fullPostText,
      pin_comment: ep.pin_comment,
      song: ep.song,
      aspect_ratio: "9:16",
      created_at: now,
    };

    const jsonPath = path.join(WEBTOON_DIR, `${ep.base}.json`);
    fs.writeFileSync(jsonPath, JSON.stringify(payload, null, 2) + "\n", "utf8");
    created += 1;
    console.log(`Wrote ${ep.base}.json`);
  }

  console.log(`Generated ${created} metadata sidecar JSON files in ${WEBTOON_DIR}`);
}

main();
