# Lyricbeam — landing page

Landing page untuk Lyricbeam, overlay lirik sinkron untuk Windows. Dibuat dengan
Next.js (App Router), TypeScript, dan Tailwind CSS v4.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

Build produksi:

```bash
npm run build
npm run start
```

## Konfigurasi

Semua konfigurasi ada di `lib/site.ts`:

```ts
export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lyricbeam-site.vercel.app",
  downloadUrl: "https://drive.usercontent.google.com/download?id=...",
  downloadFolderUrl: "https://drive.google.com/drive/folders/...",
  downloadSize: "71 MB",
  githubUrl: "https://github.com/muhammadrisqisofyan9-droid/lyricbeam-site",
  version: "1.0.0",
};
```

- `downloadUrl` — file portable `.exe` di Google Drive. Semua tombol Download
  memakai link ini.
- `downloadFolderUrl` — folder Drive (mirror/manual), dipakai kalau link
  langsung kena limit kuota Google.
- `githubUrl` — isi setelah repo GitHub dibuat.
- `NEXT_PUBLIC_SITE_URL` — set di `.env` / dashboard hosting untuk URL OG image
  yang benar (default: `https://lyricbeam-site.vercel.app`).

Kalau upload ulang file ke Drive, ID file berubah: ambil URL baru dari
`drive.usercontent.google.com/download?id=<FILE_ID>&export=download&confirm=t`
lalu ganti `downloadUrl`.

## Bahasa

Semua copy ada di `lib/dictionary.ts` (`id` dan `en`). Toggle bahasa di navbar
menyimpan pilihan ke `localStorage` dan mengubah `<html lang>` + judul halaman.

Menambah bahasa:

1. Tambah kode ke `Language` (`"id" | "en" | "jp"`).
2. Salin objek `id`, terjemahkan, masukkan ke `dictionaries`.
3. Tambah tombolnya di `components/language-toggle.tsx`.

## Struktur

```
app/
  layout.tsx            # font, metadata, provider bahasa
  page.tsx              # urutan section
  globals.css           # token warna, animasi lirik, reveal
  opengraph-image.tsx   # gambar OG 1200x630
components/
  navbar, hero, trust-strip, features, demo-section, steps,
  shortcuts, faq, cta, footer
  mock-window.tsx       # mockup desktop + overlay lirik
  lyric-stage.tsx       # animasi 3D Scroll / Fade / Kinetic
  demo-player.tsx       # kontrol demo interaktif
  hero-player.tsx       # lirik hero yang jalan otomatis
lib/
  dictionary.ts         # copy ID + EN
  site.ts               # link download & GitHub
public/icon.png         # ikon dari app Electron
```

## Catatan desain

- Palet light: latar putih / `#f6f8fc`, ink `#0d1117`, accent `#2f6bff`.
- Font: Inter (UI) dan Bebas Neue (animasi Kinetic), via `next/font`.
- Demo lirik memakai lirik original, bukan lirik lagu asli.
- Semua animasi menghormati `prefers-reduced-motion`.
- Tanpa database, tanpa API route — halaman sepenuhnya statis.

## Deploy

Landing page sudah live di **https://lyricbeam-site.vercel.app** (project Vercel
`endriszz/lyricbeam-site`).

Untuk deploy manual:

```bash
npm run build
vercel deploy --prod
```

Set `NEXT_PUBLIC_SITE_URL` ke domain final supaya metadata OG, canonical, dan
sitemap benar.
