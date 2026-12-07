/**
 * Konfigurasi global website.
 * File .exe di-host di Google Drive (lihat folder mirror di bawah).
 */
export const SITE = {
  name: "Lyricbeam",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lyricbeam-site.vercel.app",
  downloadUrl:
    "https://drive.usercontent.google.com/download?id=1ez1GSth9F6t4M9Gw_Amkax3OotS6orMq&export=download&confirm=t",
  downloadFolderUrl:
    "https://drive.google.com/drive/folders/1wP4OdusZCmzTcPmfk69XsA6dOLIVWiUb",
  downloadSize: "71 MB",
  githubUrl: "https://github.com/muhammadrisqisofyan9-droid/lyricbeam-site",
  version: "1.0.0",
} as const;
