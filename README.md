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
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lyricbeam.vercel.app",
  downloadUrl:
    "https://drive.usercontent.google.com/download?id=1gBU2Zjt3giYRrPfOryaZBN1wXL4sXLb5&export=download&confirm=t",
  downloadFolderUrl:
    "https://drive.google.com/drive/folders/1wP4OdusZCmzTcPmfk69XsA6dOLIVWiUb",
  downloadSize: "71 MB",
  githubUrl: "https://github.com/muhammadrisqisofyan9-droid/lyricbeam-site",
  version: "2.0.2",
};
```

- `downloadUrl` — file portable `Lyricbeam-2.0.2-portable.exe` di Google Drive.
  Semua tombol Download memakai link ini dan terbuka di tab baru.
- `downloadFolderUrl` — folder Drive (mirror/manual), dipakai kalau link
  langsung kena limit kuota Google.
- `githubUrl` — link repo GitHub.
- `NEXT_PUBLIC_SITE_URL` — set di `.env` / dashboard hosting untuk URL OG image
  yang benar (default: `https://lyricbeam.vercel.app`).

Kalau upload ulang file ke Drive, ID file berubah: ambil URL baru dari
`drive.usercontent.google.com/download?id=<FILE_ID>&export=download&confirm=t`
lalu ganti `downloadUrl` (dan `version` di footer).

## Demo audio

Section "Coba langsung" memutar lagu asli dan menyinkronkan liriknya:

- Audio: `public/audio/end-of-beginning.mp3`
- Metadata + timestamp lirik: `lib/demo-track.ts`
- Lirik tersinkron diambil dari [LRCLIB](https://lrclib.net) (sumber yang sama
  dipakai app), lalu disimpan lokal supaya tidak ada request saat runtime.
- Empat mode animasi bisa dicoba: 3D Scroll, Fade, Kinetic, dan Motion FX
  (pilihan efek, layout, dan tema). Semua di port dari renderer app Electron.

Mau ganti lagu?

1. Taruh file audionya di `public/audio/`.
2. Update `DEMO_TRACK` (`src`, `title`, `artist`, `duration`, `startAt`).
3. Ganti array `lyrics` dengan timestamp `{ t: detik, text: "..." }`.

Pastikan kamu punya izin untuk mempublikasikan file audio yang dipakai di
website publik.

## Bahasa

Semua copy ada di `lib/dictionary.ts` (`id` dan `en`). Toggle bahasa di navbar
menyimpan pilihan ke `localStorage` dan mengubah `<html lang>` + judul halaman.

Menambah bahasa:

1. Tambah kode ke `Language` (`"id" | "en" | "jp"`).
2. Salin objek `id`, terjemahkan, masukkan ke `dictionaries`.
3. Tambah tombolnya di `components/language-toggle.tsx`.

