export type Language = "id" | "en";

export type FeatureIcon =
  | "detect"
  | "lyrics"
  | "wand"
  | "fullscreen"
  | "palette"
  | "clickthrough";

export type Feature = {
  icon: FeatureIcon;
  title: string;
  body: string;
};

export type Step = {
  title: string;
  body: string;
};

export type Shortcut = {
  keys: string[];
  title: string;
  body: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    features: string;
    demo: string;
    how: string;
    faq: string;
    download: string;
    language: string;
  };
  hero: {
    badge: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    note: string;
    floatSync: string;
    floatAnim: string;
    floatKaraoke: string;
  };
  trust: {
    label: string;
    items: string[];
  };
  features: {
    eyebrow: string;
    title: string;
    lead: string;
    items: Feature[];
  };
  demo: {
    eyebrow: string;
    title: string;
    lead: string;
    nowPlaying: string;
    track: string;
    artist: string;
    animation: string;
    anims: {
      scroll3d: string;
      fade: string;
      kinetic: string;
      motionfx: string;
    };
    fxLabel: string;
    fxLayoutLabel: string;
    fxThemeLabel: string;
    play: string;
    pause: string;
    slower: string;
    faster: string;
    reset: string;
    resetHint: string;
    liveBadge: string;
    pausedBadge: string;
    hint: string;
    seek: string;
    audioNote: string;
    lyrics: string[];
  };
  steps: {
    eyebrow: string;
    title: string;
    lead: string;
    items: Step[];
    note: string;
  };
  shortcuts: {
    eyebrow: string;
    title: string;
    lead: string;
    items: Shortcut[];
    footer: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    lead: string;
    items: FaqItem[];
    more: string;
    moreLink: string;
  };
  cta: {
    title: string;
    lead: string;
    button: string;
    note: string;
    mirror: string;
  };
  footer: {
    tagline: string;
    product: string;
    features: string;
    demo: string;
    faq: string;
    source: string;
    rights: string;
    madeFor: string;
  };
};

const id: Dictionary = {
  meta: {
    title: "Lyricbeam — Lirik sinkron di layar Windows",
    description:
      "Overlay lirik sinkron untuk Windows. Deteksi lagu otomatis dari Spotify, YouTube, dan browser, dengan empat animasi termasuk Motion FX. Gratis, tanpa akun, langsung jalan.",
  },
  nav: {
    features: "Fitur",
    demo: "Demo",
    how: "Cara pakai",
    faq: "FAQ",
    download: "Download",
    language: "Bahasa",
  },
  hero: {
    badge: "Untuk Windows 10 & 11",
    titleBefore: "Lirik yang nempel ke",
    titleAccent: "lagunya,",
    titleAfter: "bukan ke tab lain.",
    subtitle:
      "Lyricbeam membaca lagu yang sedang diputar di Windows, lalu menampilkan liriknya sebagai overlay transparan di atas semua aplikasi. Tanpa pindah tab, tanpa copy-paste.",
    ctaPrimary: "Download untuk Windows",
    ctaSecondary: "Lihat demo",
    note: "Portable .exe · Gratis · Tanpa akun",
    floatSync: "Sinkron otomatis",
    floatAnim: "4 animasi",
    floatKaraoke: "Mode karaoke",
  },
  trust: {
    label: "Bekerja dengan",
    items: ["Spotify", "YouTube", "Browser", "Media player Windows"],
  },
  features: {
    eyebrow: "Fitur",
    title: "Semua yang lu butuh buat nyanyi.",
    lead: "Bukan sekadar lirik di layar. Lyricbeam ngikutin lagu, gaya, dan cara lu menikmatinya.",
    items: [
      {
        icon: "detect",
        title: "Deteksi otomatis",
        body: "Baca lagu dari Spotify, YouTube, atau app apa pun yang lewat media control Windows. Lagu ganti, lirik ikut ganti.",
      },
      {
        icon: "lyrics",
        title: "Lirik benar-benar sinkron",
        body: "Sumber LRCLIB yang gratis, plus cache lokal. Sekali lagu dimuat, liriknya langsung halus tanpa nunggu.",
      },
      {
        icon: "wand",
        title: "Empat mode animasi",
        body: "3D Scroll, Fade, Kinetic, dan Motion FX dengan 32 efek, 4 layout, serta tema komik & scrapbook. Ganti kapan aja di tengah lagu.",
      },
      {
        icon: "fullscreen",
        title: "Mode karaoke",
        body: "Ctrl+Alt+K bikin lirik fullscreen dengan efek isi karaoke. Tekan Esc kapan aja buat balik.",
      },
      {
        icon: "palette",
        title: "Kustomisasi penuh",
        body: "Warna, opacity, ukuran, font, alignment, glow, sampai warna acak per baris atau per kata. Atur sampai pas di mata dan di layar lu.",
      },
      {
        icon: "clickthrough",
        title: "Nggak ganggu kerja",
        body: "Click-through, always-on-top, system tray, dan hotkey global. Overlay-nya ada, tapi nggak ngerebut klik.",
      },
    ],
  },
  demo: {
    eyebrow: "Coba langsung",
    title: "Ini yang bakal lu lihat di layar.",
    lead: "Pencet play, dengar lagu asli, dan lihat liriknya ngikutin. Ganti animasi — termasuk Motion FX — atau geser offset kayak di app aslinya.",
    nowPlaying: "Sedang diputar",
    track: "Neon Hours",
    artist: "Demo Session",
    animation: "Animasi",
    anims: {
      scroll3d: "3D Scroll",
      fade: "Fade",
      kinetic: "Kinetic",
      motionfx: "Motion FX",
    },
    fxLabel: "Efek",
    fxLayoutLabel: "Layout",
    fxThemeLabel: "Tema",
    play: "Mainkan",
    pause: "Jeda",
    slower: "−0.5s",
    faster: "+0.5s",
    reset: "Resync",
    resetHint: "Reset offset & mulai dari awal lirik",
    liveBadge: "Live sync",
    pausedBadge: "Jeda",
    hint: "Klik baris lirik buat lompat ke bagian itu — sama kayak di app.",
    seek: "Geser waktu lagu",
    audioNote:
      "Lagu demo: “End of Beginning” — Djo. Lirik tersinkron dari LRCLIB.",
    lyrics: [
      "Lampu kota mulai redup",
      "Kita masih di sini",
      "Suara kamu jadi lagu",
      "Yang nggak mau berhenti",
      "Putar ulang malam ini",
    ],
  },
  steps: {
    eyebrow: "Cara pakai",
    title: "Tiga langkah, satu lagu.",
    lead: "Nggak ada installer ribet, nggak ada akun yang harus dibikin.",
    items: [
      {
        title: "Download & buka",
        body: "Ambil file portable .exe, lalu jalankan. Langsung jalan — nggak perlu setup apa pun.",
      },
      {
        title: "Putar musik",
        body: "Buka Spotify, YouTube, atau player favorit. Lyricbeam otomatis mencari lagunya lewat Windows.",
      },
      {
        title: "Atur sesuai selera",
        body: "Geser, resync, ganti animasi atau tema Motion FX, lalu masuk mode karaoke. Pengaturan tersimpan otomatis.",
      },
    ],
    note: "Butuh Windows 10 atau 11. File portable, jadi nggak ninggalin sisa instalasi.",
  },
  shortcuts: {
    eyebrow: "Hotkey",
    title: "Kontrol tanpa nyari mouse.",
    lead: "Tiga shortcut global yang bisa dipakai dari aplikasi apa pun.",
    items: [
      {
        keys: ["Ctrl", "Alt", "K"],
        title: "Mode karaoke",
        body: "Lirik fullscreen dengan efek isi karaoke. Esc buat keluar.",
      },
      {
        keys: ["Ctrl", "Alt", "L"],
        title: "Click-through",
        body: "Overlay jadi tembus klik, jadi kerja tetap jalan di belakangnya.",
      },
      {
        keys: ["Ctrl", "Alt", "H"],
        title: "Sembunyikan",
        body: "Sembunyikan overlay ke system tray, panggil lagi kapan aja.",
      },
    ],
    footer: "Hotkey bisa dipakai walaupun Lyricbeam lagi nggak fokus.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Pertanyaan yang sering muncul.",
    lead: "Belum nemu jawabannya? Buka issue di GitHub, nanti gw bales.",
    items: [
      {
        q: "Kenapa Windows SmartScreen muncul?",
        a: "Karena file .exe portable ini belum ditandatangani secara digital. Klik “More info” lalu “Run anyway”. Kode sumbernya bisa lu cek sendiri di GitHub.",
      },
      {
        q: "Perlu Spotify Premium?",
        a: "Nggak. Lyricbeam cuma membaca judul dan artis dari media control Windows, jadi akun gratis juga jalan.",
      },
      {
        q: "Bisa dipakai offline?",
        a: "Bisa. Lagu yang liriknya sudah pernah dimuat tersimpan di cache lokal, jadi tetap tampil tanpa internet.",
      },
      {
        q: "Player apa saja yang didukung?",
        a: "Semua yang muncul di media control Windows: Spotify, YouTube di browser, VLC, Groove, dan lainnya.",
      },
      {
        q: "Liriknya nggak pas. Gimana?",
        a: "Pakai tombol ±0.5s buat geser timing, atau klik baris lirik buat resync langsung. Offset-nya diingat selama sesi.",
      },
      {
        q: "Apakah ini gratis?",
        a: "Iya. Gratis, tanpa iklan, dan tanpa akun. Kalau mau traktir kopi, link-nya ada di GitHub.",
      },
    ],
    more: "Masih ada pertanyaan?",
    moreLink: "Buka issue di GitHub",
  },
  cta: {
    title: "Siap nyanyi di layar sendiri?",
    lead: "Download Lyricbeam, buka file-nya, dan putar lagu pertama lu. Sisa malam jadi lebih seru.",
    button: "Download Lyricbeam",
    note: "Windows 10/11 · Portable .exe · Gratis",
    mirror: "Buka folder Google Drive",
  },
  footer: {
    tagline: "Overlay lirik sinkron untuk Windows.",
    product: "Produk",
    features: "Fitur",
    demo: "Demo",
    faq: "FAQ",
    source: "Kode sumber",
    rights: "© 2026 Lyricbeam. Dibuat untuk Windows.",
    madeFor: "Dibuat untuk Windows 10 & 11",
  },
};

const en: Dictionary = {
  meta: {
    title: "Lyricbeam — Synced lyrics on your Windows screen",
    description:
      "A synced lyric overlay for Windows. Automatically detects songs from Spotify, YouTube, and browsers, with four animation modes including Motion FX. Free, no account, ready to play.",
  },
  nav: {
    features: "Features",
    demo: "Demo",
    how: "How it works",
    faq: "FAQ",
    download: "Download",
    language: "Language",
  },
  hero: {
    badge: "For Windows 10 & 11",
    titleBefore: "Lyrics that follow the",
    titleAccent: "song,",
    titleAfter: "not another tab.",
    subtitle:
      "Lyricbeam reads whatever is playing on Windows and paints the lyrics as a transparent overlay above every app. No tab switching. No copy-paste.",
    ctaPrimary: "Download for Windows",
    ctaSecondary: "See the demo",
    note: "Portable .exe · Free · No account",
    floatSync: "Auto-synced",
    floatAnim: "4 animations",
    floatKaraoke: "Karaoke mode",
  },
  trust: {
    label: "Works with",
    items: ["Spotify", "YouTube", "Browsers", "Windows media players"],
  },
  features: {
    eyebrow: "Features",
    title: "Everything you need to sing along.",
    lead: "Not just lyrics on screen. Lyricbeam follows the track, the vibe, and the way you listen.",
    items: [
      {
        icon: "detect",
        title: "Automatic detection",
        body: "Reads the current song from Spotify, YouTube, or anything that shows up in Windows media controls. Track changes, lyrics follow.",
      },
      {
        icon: "lyrics",
        title: "Truly synced lyrics",
        body: "Powered by the free LRCLIB catalog with local caching. Once a track loads, the lyrics stay smooth with no waiting.",
      },
      {
        icon: "wand",
        title: "Four animation modes",
        body: "3D Scroll, Fade, Kinetic, and Motion FX with 32 effects, 4 layouts, plus comic & scrapbook themes. Swap them mid-track.",
      },
      {
        icon: "fullscreen",
        title: "Karaoke mode",
        body: "Ctrl+Alt+K turns the lyrics fullscreen with a karaoke fill effect. Hit Esc whenever you're done.",
      },
      {
        icon: "palette",
        title: "Fully customizable",
        body: "Colors, opacity, size, font, alignment, glow, even random colors per line or per word. Tune it until it looks right on your screen.",
      },
      {
        icon: "clickthrough",
        title: "Never in the way",
        body: "Click-through, always-on-top, system tray, and global hotkeys. The overlay is there without stealing clicks.",
      },
    ],
  },
  demo: {
    eyebrow: "Try it now",
    title: "This is what you'll see on screen.",
    lead: "Hit play, hear the real track, and watch the lyrics follow. Switch animations — including Motion FX — or nudge the offset just like the app.",
    nowPlaying: "Now playing",
    track: "Neon Hours",
    artist: "Demo Session",
    animation: "Animation",
    anims: {
      scroll3d: "3D Scroll",
      fade: "Fade",
      kinetic: "Kinetic",
      motionfx: "Motion FX",
    },
    fxLabel: "Effect",
    fxLayoutLabel: "Layout",
    fxThemeLabel: "Theme",
    play: "Play",
    pause: "Pause",
    slower: "−0.5s",
    faster: "+0.5s",
    reset: "Resync",
    resetHint: "Reset the offset and jump back to the first line",
    liveBadge: "Live sync",
    pausedBadge: "Paused",
    hint: "Click a lyric line to jump to that part — just like in the app.",
    seek: "Seek through the track",
    audioNote:
      "Demo track: “End of Beginning” — Djo. Synced lyrics from LRCLIB.",
    lyrics: [
      "City lights are fading slow",
      "We are still right here",
      "Your voice turns into a song",
      "That I don't want to end",
      "Play this night again",
    ],
  },
  steps: {
    eyebrow: "How it works",
    title: "Three steps, one song.",
    lead: "No complicated installer, no account to create.",
    items: [
      {
        title: "Download & open",
        body: "Grab the portable .exe and run it. It just works — no setup required.",
      },
      {
        title: "Play some music",
        body: "Open Spotify, YouTube, or your favorite player. Lyricbeam finds the track through Windows.",
      },
      {
        title: "Make it yours",
        body: "Drag, resync, switch animations or Motion FX themes, or go karaoke. Your settings are saved automatically.",
      },
    ],
    note: "Requires Windows 10 or 11. It's portable, so it leaves nothing behind.",
  },
  shortcuts: {
    eyebrow: "Hotkeys",
    title: "Control it without the mouse.",
    lead: "Three global shortcuts that work from any app.",
    items: [
      {
        keys: ["Ctrl", "Alt", "K"],
        title: "Karaoke mode",
        body: "Fullscreen lyrics with a karaoke fill. Esc to exit.",
      },
      {
        keys: ["Ctrl", "Alt", "L"],
        title: "Click-through",
        body: "The overlay lets clicks pass through, so you can keep working behind it.",
      },
      {
        keys: ["Ctrl", "Alt", "H"],
        title: "Hide",
        body: "Tuck the overlay into the system tray and bring it back anytime.",
      },
    ],
    footer: "Hotkeys work even when Lyricbeam isn't focused.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions people usually ask.",
    lead: "Didn't find your answer? Open an issue on GitHub and I'll get back to you.",
    items: [
      {
        q: "Why does Windows SmartScreen warn me?",
        a: "Because this portable .exe isn't digitally signed yet. Click “More info”, then “Run anyway”. The source code is available on GitHub if you want to check it.",
      },
      {
        q: "Do I need Spotify Premium?",
        a: "No. Lyricbeam only reads the title and artist from Windows media controls, so a free account works fine.",
      },
      {
        q: "Does it work offline?",
        a: "Yes. Lyrics for tracks you've already loaded are cached locally, so they keep showing without internet.",
      },
      {
        q: "Which players are supported?",
        a: "Anything that appears in Windows media controls: Spotify, YouTube in a browser, VLC, Groove, and more.",
      },
      {
        q: "The lyrics are out of sync. What now?",
        a: "Use the ±0.5s buttons to nudge the timing, or click a lyric line to resync instantly. The offset is remembered for the session.",
      },
      {
        q: "Is it free?",
        a: "Yes. Free, no ads, no account. If you'd like to buy me a coffee, the link is on GitHub.",
      },
    ],
    more: "Still have a question?",
    moreLink: "Open an issue on GitHub",
  },
  cta: {
    title: "Ready to sing on your own screen?",
    lead: "Download Lyricbeam, open the file, and play your first track. The rest of the night gets better.",
    button: "Download Lyricbeam",
    note: "Windows 10/11 · Portable .exe · Free",
    mirror: "Open the Google Drive folder",
  },
  footer: {
    tagline: "A synced lyric overlay for Windows.",
    product: "Product",
    features: "Features",
    demo: "Demo",
    faq: "FAQ",
    source: "Source code",
    rights: "© 2026 Lyricbeam. Built for Windows.",
    madeFor: "Built for Windows 10 & 11",
  },
};

export const dictionaries: Record<Language, Dictionary> = { id, en };
