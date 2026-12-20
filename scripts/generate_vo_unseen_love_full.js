const https = require("https");
const fs = require("fs");
const path = require("path");

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) throw new Error("Set GEMINI_API_KEY before generating the voiceover.");

const models = [
  "gemini-2.5-flash-preview-tts",
  "gemini-2.5-pro-preview-tts"
];

const FPS = 30;

const segments = [
  // =========================================================================
  // ACT 1 — KORIDOR PAGI & "SAHABAT"
  // =========================================================================
  {
    id: "a1-01-nar",
    act: 1,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 18,
    direction: "Speak in a warm, intimate, cinematic Indonesian storytelling voice with natural breathing pauses, calm and slightly reflective",
    text: "Pagi di koridor sekolah selalu punya ritme yang sama bagi Ian. Di antara ratusan siswa yang berlalu-lalang, dia hanyalah bayangan yang nyaris tak terhitung—kacamata agak melorot, rambut sedikit berantakan, dan ujung kemeja seragam yang sering kali keluar sebelah. Dia sadar betul siapa dirinya. Dan dia jauh lebih sadar lagi siapa Gracee."
  },
  {
    id: "a1-02-gra",
    act: 1,
    speaker: "gracee",
    voice: "Sulafat",
    mode: "dialog",
    gapAfter: 14,
    direction: "Speak as a bright, cheerful Indonesian high school girl enthusiastically calling her best friend from across a busy hallway, lively and warm",
    text: "Iaaan!"
  },
  {
    id: "a1-03-nar",
    act: 1,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 16,
    direction: "Speak in a warm, vivid Indonesian storytelling voice, gentle and fond",
    text: "Teriakan itu selalu berhasil membelah keramaian. Gracee berlari kecil menghampirinya, senyumnya merekah begitu cerah sampai beberapa siswa laki-laki di sekitar koridor otomatis menoleh. Gracee memang secantik itu—cantik yang tidak perlu usaha keras, dengan pembawaan hangat yang membuat siapa pun mudah jatuh hati."
  },
  {
    id: "a1-04-ian",
    act: 1,
    speaker: "ian",
    voice: "Puck",
    mode: "dialog",
    gapAfter: 12,
    direction: "Speak as a shy, soft-spoken Indonesian high school boy playfully grumbling to his close friend, casual and natural",
    text: "Apaan sih? Masih pagi udah teriak-teriak aja."
  },
  {
    id: "a1-05-gra",
    act: 1,
    speaker: "gracee",
    voice: "Sulafat",
    mode: "dialog",
    gapAfter: 12,
    direction: "Speak as a cheerful Indonesian high school girl grinning wide and pleading cutely to her best friend, light playful laugh in her voice",
    text: "Lo udah ngerjain tugas matematika belum? Tolongin gue dong, please..."
  },
  {
    id: "a1-06-ian",
    act: 1,
    speaker: "ian",
    voice: "Puck",
    mode: "dialog",
    gapAfter: 12,
    direction: "Speak as a gentle Indonesian teenage boy mildly scolding his friend with a faint fond sigh, casual everyday tone",
    text: "Kemarin kan udah gue bilang jangan ditunda."
  },
  {
    id: "a1-07-gra",
    act: 1,
    speaker: "gracee",
    voice: "Sulafat",
    mode: "dialog",
    gapAfter: 18,
    direction: "Speak as a playful Indonesian high school girl pouting teasingly at her best friend, lighthearted and effortless",
    text: "Ih, pelit banget jadi sahabat."
  },
  {
    id: "a1-08-nar",
    act: 1,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 14,
    direction: "Speak in a gentle, wistful Indonesian storytelling voice, soft and tender",
    text: "Kata sahabat itu meluncur begitu ringan dari bibir Gracee, tanpa beban, tanpa maksud tersembunyi. Bagi Gracee, Ian adalah tempat paling aman untuk berkeluh kesah, orang yang paling sabar menemaninya berkeliling toko buku berjam-jam, sekaligus orang terakhir yang dia kirimi pesan sebelum tidur."
  },
  {
    id: "a1-09-nar",
    act: 1,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 26,
    direction: "Speak in a soft, quietly aching Indonesian storytelling voice, unhurried and empathetic",
    text: "Sementara bagi Ian, setiap perhatian kecil dari Gracee adalah alasan untuk tetap bertahan di tempat yang sama—meski di sudut terdalam kepalanya, dia tahu jurang di antara mereka terlalu lebar. Penampilannya yang biasa saja membuat Ian tidak pernah berani bermimpi lebih. Bisa berjalan di samping Gracee saja sudah terasa seperti keberuntungan yang terlalu mewah."
  },

  // =========================================================================
  // ACT 2 — NAMA ITU: RANDY (KANTIN)
  // =========================================================================
  {
    id: "a2-01-nar",
    act: 2,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 18,
    direction: "Speak in a slightly hushed, poignant Indonesian storytelling voice, pausing meaningfully before saying the name Randy",
    text: "Sampai akhirnya, nama itu mulai muncul di sela-sela obrolan mereka... Randy."
  },
  {
    id: "a2-02-nar",
    act: 2,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 16,
    direction: "Speak in a calm, clear, grounded Indonesian storytelling voice",
    text: "Awalnya hanya sekadar cerita sepintas saat jam istirahat di kantin. Randy adalah siswa pindahan dari kelas sebelah—tinggi, rapi, pembawaannya tenang, dan punya senyum yang mudah mencairkan suasana. Secara fisik maupun aura, Randy adalah definisi nyata dari kata sepadan untuk bersanding dengan Gracee."
  },
  {
    id: "a2-03-gra",
    act: 2,
    speaker: "gracee",
    voice: "Sulafat",
    mode: "dialog",
    gapAfter: 16,
    direction: "Speak as a teenage Indonesian girl with sparkling eyes, excitedly gushing about a boy she just met, warm and expressive",
    text: "Ian, lo kenal Randy anak IPA dua nggak? Tadi dia bantuin gue bawain tumpukan buku ke ruang guru. Baik banget orangnya, sopan lagi."
  },
  {
    id: "a2-04-nar",
    act: 2,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 16,
    direction: "Speak softly and slowly in Indonesian, conveying a quiet cold chill in the chest",
    text: "Ian yang sedang mengaduk es tehnya terdiam sepersekian detik. Ada rasa dingin yang perlahan merayap di dadanya."
  },
  {
    id: "a2-05-ian",
    act: 2,
    speaker: "ian",
    voice: "Puck",
    mode: "dialog",
    gapAfter: 14,
    direction: "Speak as a teenage Indonesian boy trying to sound casual while hiding a sudden quiet sting in his chest, brief and slightly flat",
    text: "Oh... kenal sekilas."
  },
  {
    id: "a2-06-gra",
    act: 2,
    speaker: "gracee",
    voice: "Sulafat",
    mode: "dialog",
    gapAfter: 16,
    direction: "Speak as a teenage Indonesian girl smiling warmly, genuinely charmed and upbeat",
    text: "Gue kira dia anaknya cuek gitu, ternyata asik diajak ngobrol."
  },
  {
    id: "a2-07-nar",
    act: 2,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 26,
    direction: "Speak in a melancholic, perceptive Indonesian storytelling voice, gentle sadness",
    text: "Sejak hari itu, topik pembicaraan Gracee perlahan berubah arah. Bukan lagi soal tugas matematika yang lupa dikerjakan atau kejadian konyol di kelas, melainkan tentang Randy. Setiap kali Gracee bercerita tentang cowok itu, binar di matanya terlihat berbeda—binar yang tidak pernah muncul saat dia menatap Ian."
  },

  // =========================================================================
  // ACT 3 — SORE MENDUNG DI KELAS (HEARTBREAK)
  // =========================================================================
  {
    id: "a3-01-nar",
    act: 3,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 16,
    direction: "Speak in an atmospheric, quiet Indonesian storytelling voice setting a cloudy afternoon mood",
    text: "Puncaknya datang di suatu sore yang mendung, beberapa bulan kemudian. Ian baru saja merapikan tasnya ketika Gracee berlari masuk ke kelas yang sudah sepi, wajahnya memerah dengan senyum yang tak bisa disembunyikan."
  },
  {
    id: "a3-02-gra",
    act: 3,
    speaker: "gracee",
    voice: "Sulafat",
    mode: "dialog",
    gapAfter: 12,
    direction: "Speak as a breathless, super excited Indonesian teenage girl rushing in with big happy news",
    text: "Ian! Gue mau cerita!"
  },
  {
    id: "a3-03-ian",
    act: 3,
    speaker: "ian",
    voice: "Puck",
    mode: "dialog",
    gapAfter: 12,
    direction: "Speak as a relaxed Indonesian teenage boy teasing his friend gently",
    text: "Kenapa lagi? Tugas lo ketinggalan?"
  },
  {
    id: "a3-04-gra",
    act: 3,
    speaker: "gracee",
    voice: "Sulafat",
    mode: "dialog",
    gapAfter: 22,
    direction: "Speak as an overjoyed, blushing Indonesian teenage girl holding her best friend's hands, bursting with happiness with a tiny bashful beat before saying gue terima",
    text: "Randy nembak gue barusan. Dan... gue terima!"
  },
  {
    id: "a3-05-nar",
    act: 3,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 22,
    direction: "Speak very softly, slowly, and emotionally in Indonesian, conveying frozen time, distant rain, and silent heartbreak",
    text: "Waktu di sekitar Ian seolah berhenti berdetak. Suara hujan rintik di luar jendela mendadak terdengar sangat jauh. Ian menatap tangan Gracee yang menggenggam tangannya, lalu beralih menatap wajah gadis itu yang tampak begitu bahagia. Ada sesuatu yang patah di dalam dadanya, sunyi namun menyakitkan. Namun, dengan sisa tenaga yang dia punya, Ian memaksakan sudut bibirnya terangkat."
  },
  {
    id: "a3-06-ian",
    act: 3,
    speaker: "ian",
    voice: "Puck",
    mode: "dialog",
    gapAfter: 14,
    direction: "Speak as a heartbroken Indonesian teenage boy swallowing his pain and forcing a gentle, supportive smile; voice slightly soft and unsteady with a fragile pause after Wah",
    text: "Serius? Wah... selamat ya, Gracee. Akhirnya."
  },
  {
    id: "a3-07-gra",
    act: 3,
    speaker: "gracee",
    voice: "Sulafat",
    mode: "dialog",
    gapAfter: 28,
    direction: "Speak as a deeply happy, grateful Indonesian teenage girl beaming warmly at her best friend",
    text: "Makasih, Ian! Lo emang sahabat terbaik gue!"
  },

  // =========================================================================
  // ACT 4 — SIKSAAN SUNYI & CERMIN MALAM
  // =========================================================================
  {
    id: "a4-01-nar",
    act: 4,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 16,
    direction: "Speak in a quiet, aching, deeply melancholic Indonesian storytelling voice",
    text: "Hari-hari setelahnya berubah menjadi siksaan paling sunyi bagi Ian. Kursi di sebelahnya saat jam istirahat kini lebih sering kosong karena Gracee makan siang bersama Randy. Perjalanan pulang menuju toko buku berganti menjadi langkah kaki Ian yang sendirian menyusuri trotoar, sementara dari kejauhan dia sempat melihat Gracee tertawa lepas di samping motor Randy. Pesan-pesan malam dari Gracee pun perlahan menghilang, tergantikan kesibukan barunya."
  },
  {
    id: "a4-02-nar",
    act: 4,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 20,
    direction: "Speak in an intimate, raw, quietly weary Indonesian storytelling voice, full of quiet honesty",
    text: "Ian tidak pernah membenci Randy. Itu yang membuatnya semakin sakit. Randy memperlakukan Gracee dengan sangat baik—jauh lebih pantas daripada apa yang bisa Ian berikan saat itu. Setiap malam sebelum tidur, Ian menatap pantulan dirinya di cermin kamar, dan untuk pertama kalinya dia merasa lelah. Lelah karena terus-terusan kalah sebelum bertanding. Lelah karena hanya bisa berdiri di pinggir lapangan sambil bertepuk tangan untuk kebahagiaan orang lain."
  },
  {
    id: "a4-03-ian-mono",
    act: 4,
    speaker: "ian",
    voice: "Puck",
    mode: "monolog",
    gapAfter: 24,
    direction: "Speak as a quiet, soft inner monologue of an Indonesian teenage boy staring at himself in the mirror at midnight—tired, honest, and quietly resolute",
    text: "Kalau gue terus di sini, gue nggak cuma bakal kehilangan dia... Gue juga bakal kehilangan diri gue sendiri."
  },
  {
    id: "a4-04-nar",
    act: 4,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 28,
    direction: "Speak in a steady, calm, resolved Indonesian storytelling voice",
    text: "Menjelang kelulusan sekolah, Ian mengambil keputusan yang tidak pernah dia ceritakan pada siapa pun. Dia berhenti memulai percakapan. Saat Gracee sesekali menghubunginya karena rindu bercerita, Ian tetap membalas dengan ramah, namun singkat—tidak lagi membuka pintu untuk harapan-harapan lama. Dan begitu kelulusan tiba, Ian memilih melanjutkan kuliah di luar kota, memutus jarak secara fisik sekaligus emosional."
  },

  // =========================================================================
  // ACT 5 — TIGA TAHUN BERLALU: MEMBANGUN DIRI
  // =========================================================================
  {
    id: "a5-01-nar",
    act: 5,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 16,
    direction: "Speak in a warm, gradually hopeful Indonesian storytelling voice, pausing gently after Tiga tahun berlalu",
    text: "Tiga tahun berlalu. Jauh dari bayang-bayang Gracee, Ian mulai membangun ulang hidupnya dari nol. Awalnya berat; malam-malam sepi di kamar kos sering kali masih membawa ingatan lama. Namun alih-alih tenggelam dalam rasa kasihan pada diri sendiri, Ian memilih bergerak."
  },
  {
    id: "a5-02-nar",
    act: 5,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 16,
    direction: "Speak in an uplifting, steady, grounded Indonesian storytelling voice with quiet momentum",
    text: "Dia mulai memperhatikan hal-hal yang dulu selalu dia abaikan. Kacamata berbingkai tebal yang dulu selalu melorot digantinya dengan model yang lebih pas dengan bentuk wajahnya. Rambutnya yang dulu berantakan kini selalu tertata rapi. Dia mulai rutin berolahraga setiap pagi, menjaga pola makan, belajar cara berpakaian yang bersih dan proporsional, serta menenggelamkan diri dalam dunia perkuliahan dan proyek-proyek kreatif yang mengasah kepercayaan dirinya."
  },
  {
    id: "a5-03-nar",
    act: 5,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 28,
    direction: "Speak in a deeply peaceful, warm, healing Indonesian storytelling voice, serene and unhurried",
    text: "Perubahan itu tidak terjadi dalam semalam, dan tidak pernah didasari rasa dendam untuk membuktikan apa pun kepada Gracee. Semuanya murni lahir dari kesadaran bahwa dirinya sendiri layak untuk diperjuangkan. Semakin Ian mencintai dan menghargai dirinya sendiri, semakin pudar bayangan Gracee di kepalanya. Hingga suatu pagi, saat melihat foto lama mereka di galeri ponselnya, Ian sadar tidak ada lagi rasa sesak di dadanya. Luka itu sudah mengering sepenuhnya."
  },

  // =========================================================================
  // ACT 6 — EMPAT TAHUN KEMUDIAN: KAFE PUSAT KOTA
  // =========================================================================
  {
    id: "a6-01-nar",
    act: 6,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 16,
    direction: "Speak in a cinematic, composed, warm Indonesian storytelling voice setting a mature modern cafe scene",
    text: "Empat tahun setelah kelulusan SMA, sebuah pertemuan tak terduga terjadi di sudut sebuah kafe di pusat kota. Ian baru saja selesai bertemu klien. Mengenakan kemeja kasual berwarna gelap dengan lengan tergulung rapi hingga siku, posturnya tegap, pembawaannya tenang dan matang. Saat hendak melangkah keluar, seseorang memanggil namanya dengan nada ragu."
  },
  {
    id: "a6-02-gra",
    act: 6,
    speaker: "gracee",
    voice: "Sulafat",
    mode: "dialog",
    gapAfter: 16,
    direction: "Speak as a young Indonesian woman in her early twenties calling a familiar name softly and hesitantly in disbelief",
    text: "Ian...?"
  },
  {
    id: "a6-03-nar",
    act: 6,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 16,
    direction: "Speak in a gentle, observant Indonesian storytelling voice",
    text: "Ian menoleh. Gracee berdiri beberapa langkah di depannya. Dia masih cantik seperti dulu, meski sorot matanya kini terlihat lebih dewasa dan sedikit lelah. Tatapan Gracee terpaku cukup lama pada sosok Ian di hadapannya—seolah sedang mencocokkan pria berkarisma di depannya dengan remaja kucel yang dulu selalu mengekor di belakangnya."
  },
  {
    id: "a6-04-ian",
    act: 6,
    speaker: "ian",
    voice: "Puck",
    mode: "dialog-adult",
    gapAfter: 14,
    direction: "Speak as a calm, warm, mature Indonesian man in his early twenties greeting an old friend with genuine ease and composure, slightly deeper and steady",
    text: "Hei, Gracee. Lama nggak ketemu. Apa kabar?"
  },
  {
    id: "a6-05-gra",
    act: 6,
    speaker: "gracee",
    voice: "Sulafat",
    mode: "dialog",
    gapAfter: 14,
    direction: "Speak as a young Indonesian woman genuinely stunned and amazed, slight stammer at the start, warm impressed smile",
    text: "I-Ian... sumpah, gue pangling banget. Lo beda banget sekarang."
  },
  {
    id: "a6-06-ian",
    act: 6,
    speaker: "ian",
    voice: "Puck",
    mode: "dialog-adult",
    gapAfter: 18,
    direction: "Speak as a relaxed, humble, confident young Indonesian man with a soft warm chuckle, completely unbothered",
    text: "Masa sih? Perasaan sama aja."
  },
  {
    id: "a6-07-nar",
    act: 6,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 16,
    direction: "Speak in a calm, reflective Indonesian storytelling voice",
    text: "Mereka duduk sebentar untuk berbincang singkat. Gracee bercerita tentang pekerjaannya, dan secara tersirat menyinggung bahwa hubungannya dengan Randy sudah lama kandas karena perbedaan jalan hidup. Di sela-sela obrolan, nada bicara Gracee perlahan kembali ke kebiasaan lamanya—hangat, manja, seolah mencoba merajut kembali kedekatan yang dulu pernah ada."
  },
  {
    id: "a6-08-gra",
    act: 6,
    speaker: "gracee",
    voice: "Sulafat",
    mode: "dialog",
    gapAfter: 20,
    direction: "Speak as a young Indonesian woman smiling softly with gentle nostalgia and quiet longing, warm and slightly wistful",
    text: "Kapan-kapan jalan bareng lagi yuk, Ian. Gue kangen cerita-cerita kayak dulu. Rasanya udah lama banget nggak punya tempat cerita yang senyaman lo."
  },
  {
    id: "a6-09-nar",
    act: 6,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 18,
    direction: "Speak in a deeply serene, dignified, peaceful Indonesian storytelling voice",
    text: "Ian menatap Gracee dengan tenang. Tidak ada amarah, tidak ada dendam, dan tidak ada lagi debar jantung yang dulu selalu menyiksanya. Yang ada hanyalah ketenangan seorang pria yang sudah berdamai dengan masa lalunya."
  },
  {
    id: "a6-10-ian",
    act: 6,
    speaker: "ian",
    voice: "Puck",
    mode: "dialog-adult",
    gapAfter: 22,
    direction: "Speak as a composed, polite, genuinely warm young Indonesian man setting a calm respectful boundary, completely at peace and zero bitterness",
    text: "Boleh, nanti dikabarin kalau jadwal gue lagi kosong ya. Senang ketemu lo lagi, Gracee. Gue duluan, ada urusan setelah ini."
  },

  // =========================================================================
  // ACT 7 — PINTU KACA & PENUTUP
  // =========================================================================
  {
    id: "a7-01-nar",
    act: 7,
    speaker: "narrator",
    voice: "Charon",
    mode: "narration",
    gapAfter: 45,
    direction: "Speak in a slow, lingering, poetic Indonesian storytelling voice that gently brings the film to an unforgettable emotional close",
    text: "Ian bangkit, mengangguk sopan, lalu melangkah keluar dari kafe dengan langkah mantap. Di dalam kafe, Gracee masih terdiam menatap punggung Ian yang menjauh di balik pintu kaca—baru menyadari bahwa laki-laki yang dulu selalu tinggal di belakangnya, kini telah berjalan jauh di depan dan tidak lagi menoleh ke belakang."
  }
];

const outputDir = path.join(process.cwd(), "public", "assets", "unseen-love-full", "audio");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function requestTTS(model, promptText, voiceName) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      contents: [{ parts: [{ text: promptText }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName }
          }
        }
      }
    });

    const options = {
      hostname: "generativelanguage.googleapis.com",
      port: 443,
      path: `/v1beta/models/${model}:generateContent?key=${apiKey}`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(postData)
      }
    };

    const req = https.request(options, (res) => {
      let responseBody = "";
      res.on("data", (chunk) => {
        responseBody += chunk;
      });
      res.on("end", () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            const parsed = JSON.parse(responseBody);
            const candidate = parsed.candidates && parsed.candidates[0];
            const part = candidate && candidate.content && candidate.content.parts && candidate.content.parts[0];
            if (part && part.inlineData && part.inlineData.data) {
              resolve(Buffer.from(part.inlineData.data, "base64"));
            } else {
              reject(new Error(`Unexpected response: ${responseBody.slice(0, 260)}`));
            }
          } catch (e) {
            reject(new Error(`JSON parse error: ${e.message}`));
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${responseBody.slice(0, 900)}`));
        }
      });
    });

    req.on("error", (e) => reject(e));
    req.write(postData);
    req.end();
  });
}

function cleanWavBuffer(rawBuf, isMonolog) {
  let innerBuf = rawBuf;
  if (innerBuf.slice(0, 4).toString("ascii") === "RIFF" && innerBuf.slice(44, 48).toString("ascii") === "RIFF") {
    innerBuf = innerBuf.slice(44);
  }

  let pos = 12;
  let pcmData = null;
  let sampleRate = 24000;
  let numChannels = 1;
  let bitsPerSample = 16;

  if (innerBuf.slice(0, 4).toString("ascii") === "RIFF") {
    while (pos < innerBuf.length - 8) {
      const chunkId = innerBuf.slice(pos, pos + 4).toString("ascii");
      const chunkSize = innerBuf.readUInt32LE(pos + 4);
      pos += 8;

      if (chunkId === "fmt ") {
        numChannels = innerBuf.readUInt16LE(pos + 2);
        sampleRate = innerBuf.readUInt32LE(pos + 4);
        bitsPerSample = innerBuf.readUInt16LE(pos + 14);
        pos += chunkSize;
      } else if (chunkId === "data") {
        pcmData = innerBuf.slice(pos, pos + chunkSize);
        pos += chunkSize;
      } else {
        pos += chunkSize;
      }
      if (chunkSize % 2 !== 0) pos++;
    }
  }

  if (!pcmData) pcmData = rawBuf;

  const bytesPerSample = bitsPerSample / 8;
  let numSamples = Math.floor(pcmData.length / (bytesPerSample * numChannels));

  // Preserve natural emotional breathing pauses (up to 0.56s) while trimming dead air at edges
  const winSamples = Math.floor(sampleRate * 0.02);
  const maxPauseWins = 28;
  const windows = [];
  for (let i = 0; i + winSamples <= numSamples; i += winSamples) {
    let sumSq = 0;
    for (let j = 0; j < winSamples; j++) {
      const s = pcmData.readInt16LE((i + j) * 2);
      sumSq += s * s;
    }
    const rms = Math.sqrt(sumSq / winSamples);
    windows.push({ offset: i * 2, byteLen: winSamples * 2, isSilent: rms < 140 });
  }

  let startIdx = 0;
  while (startIdx < windows.length && windows[startIdx].isSilent) startIdx++;
  startIdx = Math.max(0, startIdx - 2);
  let endIdx = windows.length - 1;
  while (endIdx > startIdx && windows[endIdx].isSilent) endIdx--;
  endIdx = Math.min(windows.length - 1, endIdx + 3);

  const keptChunks = [];
  let silentStreak = 0;
  for (let w = startIdx; w <= endIdx; w++) {
    if (windows[w].isSilent) {
      silentStreak++;
      if (silentStreak <= maxPauseWins) {
        keptChunks.push(pcmData.slice(windows[w].offset, windows[w].offset + windows[w].byteLen));
      }
    } else {
      silentStreak = 0;
      keptChunks.push(pcmData.slice(windows[w].offset, windows[w].offset + windows[w].byteLen));
    }
  }
  if (keptChunks.length > 0) {
    pcmData = Buffer.concat(keptChunks);
    numSamples = Math.floor(pcmData.length / (bytesPerSample * numChannels));
  }

  // Gentle soft warmth for inner monologue
  if (isMonolog && numSamples > 2) {
    let prev = pcmData.readInt16LE(0);
    for (let i = 1; i < numSamples; i++) {
      const cur = pcmData.readInt16LE(i * 2);
      const filtered = Math.round(prev * 0.32 + cur * 0.68);
      pcmData.writeInt16LE(filtered, i * 2);
      prev = filtered;
    }
  }

  const fadeOutSamples = Math.min(numSamples, Math.floor(sampleRate * 0.03));
  const fadeInSamples = Math.min(numSamples, Math.floor(sampleRate * 0.01));

  for (let i = 0; i < fadeInSamples; i++) {
    const gain = i / fadeInSamples;
    const offset = i * 2;
    pcmData.writeInt16LE(Math.round(pcmData.readInt16LE(offset) * gain), offset);
  }
  for (let i = 0; i < fadeOutSamples; i++) {
    const gain = 1 - i / fadeOutSamples;
    const offset = (numSamples - fadeOutSamples + i) * 2;
    pcmData.writeInt16LE(Math.round(pcmData.readInt16LE(offset) * gain), offset);
  }

  const header = Buffer.alloc(44);
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcmData.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcmData.length, 40);

  return {
    wav: Buffer.concat([header, pcmData]),
    durationSeconds: Number((numSamples / sampleRate).toFixed(3)),
    sampleRate,
    pcmData,
    numSamples
  };
}

function readWavMetrics(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 12;
  let sampleRate = 24000;
  let pcmData = null;
  while (pos < buf.length - 8) {
    const chunkId = buf.slice(pos, pos + 4).toString("ascii");
    const chunkSize = buf.readUInt32LE(pos + 4);
    pos += 8;
    if (chunkId === "fmt ") {
      sampleRate = buf.readUInt32LE(pos + 4);
    } else if (chunkId === "data") {
      pcmData = buf.slice(pos, pos + chunkSize);
    }
    pos += chunkSize + (chunkSize % 2);
  }
  const numSamples = Math.floor(pcmData.length / 2);
  const durationSeconds = Number((numSamples / sampleRate).toFixed(3));
  const durationFrames = Math.max(1, Math.ceil(durationSeconds * FPS));
  const samplesPerFrame = Math.floor(sampleRate / FPS);
  const mouthCurve = [];
  for (let f = 0; f < durationFrames; f++) {
    const s0 = f * samplesPerFrame;
    const s1 = Math.min(numSamples, s0 + samplesPerFrame);
    if (s0 >= s1) {
      mouthCurve.push(0);
      continue;
    }
    let sumSq = 0;
    for (let s = s0; s < s1; s++) {
      const v = pcmData.readInt16LE(s * 2) / 32768;
      sumSq += v * v;
    }
    const rms = Math.sqrt(sumSq / (s1 - s0));
    const norm = Math.min(1, Math.max(0, (rms - 0.014) / 0.14));
    mouthCurve.push(Number(norm.toFixed(2)));
  }
  return { durationSeconds, durationFrames, mouthCurve };
}

async function generateOne(seg) {
  const outPath = path.join(outputDir, `${seg.id}.wav`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 2000) {
    const metrics = readWavMetrics(outPath);
    console.log(`[SKIP] ${seg.id}.wav (${metrics.durationSeconds}s)`);
    return { ...seg, file: `${seg.id}.wav`, ...metrics };
  }

  const promptText = `${seg.direction}:\n"${seg.text}"`;
  let lastErr = null;
  for (const model of models) {
    for (let attempt = 1; attempt <= 4; attempt++) {
      try {
        const raw = await requestTTS(model, promptText, seg.voice);
        const cleaned = cleanWavBuffer(raw, seg.mode === "monolog");
        fs.writeFileSync(outPath, cleaned.wav);
        const metrics = readWavMetrics(outPath);
        console.log(`[OK] ${seg.id}.wav via ${model} (${seg.voice}) -> ${metrics.durationSeconds}s`);
        return { ...seg, file: `${seg.id}.wav`, model, ...metrics };
      } catch (err) {
        lastErr = err;
        const msg = err.message || "";
        console.warn(`[WARN] ${seg.id} (${model} attempt ${attempt}): ${msg}`);
        if (msg.includes("PerDay") || msg.toLowerCase().includes("per day") || msg.includes("limit: 0")) {
          break; // Daily quota exhausted or unavailable on this model; try next model
        }
        const waitMs = msg.includes("429") ? 22000 * attempt : 2500;
        await new Promise((r) => setTimeout(r, waitMs));
      }
    }
  }
  throw new Error(`Failed to generate ${seg.id}: ${lastErr && lastErr.message}`);
}

async function main() {
  const manifestItems = [];
  let cursorFrame = 30; // 1.0s gentle opening fade-in

  for (const seg of segments) {
    const existed = fs.existsSync(path.join(outputDir, `${seg.id}.wav`));
    const result = await generateOne(seg);
    const startFrame = cursorFrame;
    const endFrame = startFrame + result.durationFrames;
    cursorFrame = endFrame + (seg.gapAfter || 16);

    manifestItems.push({
      id: result.id,
      act: result.act,
      speaker: result.speaker,
      voice: result.voice,
      mode: result.mode,
      file: result.file,
      text: result.text,
      startFrame,
      endFrame,
      durationFrames: result.durationFrames,
      durationSeconds: result.durationSeconds,
      mouthCurve: result.mouthCurve
    });
    if (!existed) {
      await new Promise((r) => setTimeout(r, 3500));
    }
  }

  const totalFrames = cursorFrame + 75; // +2.5s closing hold & AOERVERSE lockup
  const manifest = {
    fps: FPS,
    totalFrames,
    totalDurationSeconds: Number((totalFrames / FPS).toFixed(2)),
    segments: manifestItems
  };

  fs.writeFileSync(
    path.join(outputDir, "timing_manifest.json"),
    JSON.stringify(manifest, null, 2)
  );

  // Export clean TypeScript module for Remotion
  const tsOutPath = path.join(process.cwd(), "src", "shared", "unseenLoveFullTiming.ts");
  const tsContent = `// Auto-generated by scripts/generate_vo_unseen_love_full.js
export interface UnseenLoveFullClip {
  id: string;
  act: number;
  speaker: "narrator" | "ian" | "gracee";
  voice: string;
  mode: string;
  file: string;
  text: string;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  durationSeconds: number;
  mouthCurve: number[];
}

export const UNSEEN_LOVE_FULL_FPS = ${FPS};
export const UNSEEN_LOVE_FULL_TOTAL_FRAMES = ${totalFrames};
export const UNSEEN_LOVE_FULL_CLIPS: UnseenLoveFullClip[] = ${JSON.stringify(manifestItems, null, 2)};
`;
  fs.writeFileSync(tsOutPath, tsContent);

  console.log(`\nDONE! Generated ${manifestItems.length} clips.`);
  console.log(`Total frames: ${totalFrames} (${(totalFrames / FPS).toFixed(2)}s @ ${FPS} FPS)`);
}

main().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
