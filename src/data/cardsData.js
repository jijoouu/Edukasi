export const prioritasCards = [
  {
    level: "Prioritas Tinggi",
    badge: "high",
    badgeColor: "bg-gradient-to-r from-red-500 to-red-600",
    icon: "fire",
    desc: "Mengancam nyawa manusia dan harta benda secara masif. Butuh respons segera.",
    cases: "Kebakaran bangunan, kecelakaan lalu lintas dengan korban terjepit, evakuasi ruang terbatas runtuh.",
    action: "Segera hubungi 112!",
    actionColor: "text-emergency font-semibold",
  },
  {
    level: "Prioritas Sedang",
    badge: "medium",
    badgeColor: "bg-gradient-to-r from-yellow-500 to-amber-500",
    icon: "snake",
    desc: "Berpotensi membahayakan jika dibiarkan. Perlahan namun perlu penanganan profesional.",
    cases: "Ular berbisa masuk rumah, sarang tawon vespa di area padat, pohon tumbang halangi akses jalan.",
    action: "Amankan area, hubungi petugas.",
    actionColor: "text-warning font-semibold",
  },
  {
    level: "Non-Darurat / Mandiri",
    badge: "low",
    badgeColor: "bg-gradient-to-r from-slate-500 to-slate-600",
    icon: "cat",
    desc: "Kondisi aman terkendali. Tidak mengancam nyawa dan bisa diselesaikan secara mandiri.",
    cases: "Kucing tersangkut (ada alat memadai), biawak kecil di pekarangan, cincin tersangkut sebelum bengkak.",
    action: "Tangani mandiri dengan hati-hati.",
    actionColor: "text-warning font-semibold",
  },
];

export const emergencyCards = [
  {
    icon: "fire",
    title: "Kebakaran Bangunan",
    desc: "Api melahap bangunan, asap tebal, ancaman meluas ke properti tetangga.",
  },
  {
    icon: "car",
    title: "Kecelakaan Lalu Lintas",
    desc: "Korban terjepit di kendaraan, butuh alat berat untuk evakuasi.",
  },
  {
    icon: "snake",
    title: "Ancaman Hewan Berbahaya",
    desc: "Ular kobra atau hewan berbisa di dalam rumah, mengancam penghuni.",
  },
];
