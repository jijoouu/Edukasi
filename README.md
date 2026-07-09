# Edukasi Kedaruratan

Aplikasi web interaktif untuk edukasi kesiapsiagaan darurat. Pengguna diajak memilih tindakan yang tepat dalam 4 skenario kedaruratan sehari-hari.

## Fitur

- **4 Skenario Interaktif:** Kucing di pohon, kebakaran rumah, ular masuk rumah, kecelakaan mobil
- **Feedback Popup:** Setiap pilihan langsung ditampilkan benar/salah dengan penjelasan
- **Kartu Edukasi:** Jawaban dilengkapi 3 kartu penjelasan yang relevan
- **Halaman Edukasi:** Informasi skala prioritas kedaruratan
- **Mobile Friendly:** Background khusus portrait untuk HP + landscape untuk desktop

## Tech Stack

| Teknologi | Kegunaan |
|-----------|----------|
| React 19 | UI framework |
| Vite 8 | Build tool |
| Tailwind CSS 4 | Styling |
| Framer Motion 12 | Animasi |
| Phosphor Icons | Icon set |
| Cloudflare Pages | Hosting & deploy |

## Cara Menjalankan

### Lokal (Development)

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

### Build

```bash
npm run build
```

Hasil build ada di folder `dist/`.

### Deploy ke Cloudflare Pages

```bash
npm run deploy
```

Pastikan sudah login dengan `npx wrangler login` sebelum deploy.

## Struktur Folder

```
src/
├── components/
│   ├── scenes/       # Scene1-4 (4 skenario permainan)
│   ├── pages/        # EdukasiPage (halaman edukasi)
│   ├── popups/       # FeedbackPopup (popup feedback jawaban)
│   └── ui/           # SceneBackground, Modal, Button, Card, DialogBox
├── data/
│   ├── contents.js   # Data konten semua skenario
│   └── cardsData.js  # Data kartu prioritas darurat
├── App.jsx           # Router & state management
└── index.css         # Global styles & custom utilities
```

## Kustomisasi

Untuk menambah/mengubah konten skenario, edit `src/data/contents.js`. Format data:

```js
{
  id: "skenario-id",
  component: "Scene1",
  dialog: "...",           // Narasi skenario
  buttonLapor: "...",       // Teks tombol kiri
  buttonTangani: "...",     // Teks tombol kanan
  correctAction: "...",     // "lapor" atau "tangani"
  popupLapor: { /* data popup jika user pilih lapor */ },
  popupTangani: { /* data popup jika user pilih tangani */ },
}
```
