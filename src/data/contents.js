export const scenarios = [
  {
    id: "kucing",
    component: "Scene1",
    dialog: `"Seekor kucing peliharaan takut untuk turun dari pohon. Kamu memiliki tangga lipat panjang yang kokoh di gudang. Apa yang akan kamu lakukan?"`,
    buttonLapor: "Lapor Petugas",
    buttonTangani: "Tangani Sendiri",
    correctAction: "tangani",
    popupLapor: {
      isSuccess: false,
      headline: "Eits, Tunggu Dulu! Kamu Pasti Bisa!",
      body: `Karena kamu memiliki peralatan yang memadai (tangga lipat) dan situasinya aman, evakuasi si Belang bisa kamu tangani secara mandiri.\n\nMari bijak menggunakan layanan darurat agar armada petugas dapat segera merespons insiden lain yang benar-benar mengancam nyawa.`,
      subHeadline: "Lalu, kapan kamu harus segera menelepon layanan darurat 112?",
    },
    popupTangani: {
      isSuccess: true,
      headline: "Tepat Sekali! Kamu Adalah Pahlawan Hari Ini!",
      body: `Keputusan yang sangat bijak! Dengan peralatan yang aman dan keberanianmu, evakuasi berhasil dilakukan secara mandiri.\n\nTindakan hebatmu ini sangat membantu menjaga kesiapsiagaan armada penyelamat, sehingga petugas dan unit mobil damkar tetap standby untuk merespons keadaan darurat yang mengancam nyawa.`,
      subHeadline: "Lalu, situasi seperti apa yang wajib dilaporkan ke petugas darurat?",
    }
  },
  {
    id: "kebakaran",
    component: "Scene2",
    dialog: `"Api besar tiba-tiba muncul dari dapur rumah tetangga! Asap hitam pekat mulai mengepul dan api merambat sangat cepat. Apa yang akan kamu lakukan?"`,
    buttonLapor: "Telepon 112",
    buttonTangani: "Siram Sendiri",
    correctAction: "lapor",
    popupLapor: {
      isSuccess: true,
      headline: "Sangat Tepat! Keselamatan Nomor Satu!",
      body: `Kamu mengambil keputusan yang sangat benar. Kebakaran besar tidak bisa ditangani dengan peralatan seadanya.\n\nMenghubungi 112 memastikan petugas pemadam kebakaran profesional datang secepatnya dengan peralatan lengkap untuk memadamkan api yang berbahaya.`,
      subHeadline: "Apakah ada situasi di mana kita bisa memadamkan api sendiri?",
    },
    popupTangani: {
      isSuccess: false,
      headline: "Bahaya! Jangan Lakukan Ini!",
      body: `Kebakaran besar yang merambat sangat berbahaya dan bisa menjebakmu!\n\nJangan pernah mencoba memadamkan api yang sudah membesar sendiri tanpa alat pelindung diri. Keselamatan nyawamu adalah yang terpenting. Segera menjauh ke tempat aman dan hubungi 112.`,
      subHeadline: "Lalu, kapan kita boleh bertindak secara mandiri?",
    }
  },
  {
    id: "ular",
    component: "Scene3",
    dialog: `"Kamu melihat seekor ular kobra masuk ke dalam ruang tamu! Ular tersebut terlihat agresif dan berdesis. Apa yang akan kamu lakukan?"`,
    buttonLapor: "Telepon Petugas",
    buttonTangani: "Tangkap Sendiri",
    correctAction: "lapor",
    popupLapor: {
      isSuccess: true,
      headline: "Tindakan Cerdas! Hindari Resiko!",
      body: `Kamu bertindak sangat bijak. Ular berbisa sangat berbahaya jika ditangani tanpa pengetahuan dan alat khusus.\n\nPetugas penyelamat atau pemadam kebakaran (Damkar) memiliki keahlian dan alat pelindung untuk mengevakuasi hewan liar dengan aman.`,
      subHeadline: "Apakah kita boleh menangani hewan liar sendiri?",
    },
    popupTangani: {
      isSuccess: false,
      headline: "Sangat Berbahaya! Jangan Dekati!",
      body: `Mencoba menangkap ular berbisa dengan tangan kosong atau alat seadanya bisa mengancam nyawamu!\n\nSatu gigitan ular kobra bisa berakibat fatal. Selalu amankan area, tutup pintu agar ular tidak menyebar, dan segera hubungi petugas profesional.`,
      subHeadline: "Lalu, hewan apa yang boleh dievakuasi mandiri?",
    }
  },
  {
    id: "kecelakaan",
    component: "Scene4",
    dialog: `"Terjadi kecelakaan mobil yang parah di jalan raya. Mobil ringsek dan ada korban yang terjepit di dalam kendaraan. Apa yang akan kamu lakukan?"`,
    buttonLapor: "Lapor 112",
    buttonTangani: "Tarik Korban",
    correctAction: "lapor",
    popupLapor: {
      isSuccess: true,
      headline: "Keputusan Tepat! Korban Butuh Bantuan Ahli!",
      body: `Memanggil 112 adalah langkah terbaik! Petugas darurat memiliki alat berat pemotong baja untuk mengeluarkan korban yang terjepit.\n\nSelain itu, paramedis akan memberikan pertolongan pertama yang tepat tanpa memperburuk cedera korban.`,
      subHeadline: "Mengapa kita tidak boleh menolongnya sendiri?",
    },
    popupTangani: {
      isSuccess: false,
      headline: "Hati-hati! Bisa Memperburuk Cedera!",
      body: `Menarik korban kecelakaan yang terjepit tanpa alat dan pengetahuan medis justru bisa mematahkan tulang atau memperparah pendarahan mereka!\n\nTindakan gegabah bisa berakibat fatal. Tunggu petugas profesional tiba dan amankan lokasi sekitarnya.`,
      subHeadline: "Lalu, kapan kita boleh langsung menolong korban?",
    }
  }
];

export const edukasiPage = {
  heroHeadline: "Kenali Skala Prioritas Kedaruratan Anda",
  heroSubheadline:
    "Pahami kapan harus bertindak mandiri dan kapan harus segera memanggil bantuan agar operasional penyelamatan berjalan maksimal.",
  dampakHeadline: "Mengapa Ini Penting?",
  dampakBody:
    "Tahukah Anda? Setiap unit yang merespons laporan non-darurat berarti ada satu area yang kehilangan perlindungan instan jika sewaktu-waktu terjadi kebakaran besar. Mari bijak melapor agar petugas bisa fokus pada keadaan yang mengancam nyawa.",
  kontakHeadline: "Hubungi Kami Jika Terjadi Keadaan Darurat Sebenarnya",
  callButton: "Call Center 112",
  appButton: "Lapor via Aplikasi JAKI",
  footerNote:
    "Untuk kejadian non-darurat terkait lingkungan (seperti pohon tumbang tanpa korban), laporan juga dapat diteruskan ke dinas terkait.",
};
