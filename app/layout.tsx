import type { Metadata, Viewport } from "next";
import { Bangers, Bebas_Neue, Inter } from "next/font/google";
import { LanguageProvider } from "@/components/language-provider";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const bangers = Bangers({
  variable: "--font-bangers",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Lyricbeam — Lirik sinkron di layar Windows",
  description:
    "Overlay lirik sinkron untuk Windows. Deteksi lagu otomatis dari Spotify, YouTube, dan browser, dengan empat animasi termasuk Motion FX. Gratis, tanpa akun, langsung jalan.",
  applicationName: "Lyricbeam",
  keywords: [
    "lirik",
    "overlay lirik",
    "lyrics overlay",
    "Windows",
    "Spotify",
    "YouTube",
    "karaoke",
    "LRCLIB",
  ],
  authors: [{ name: "Lyricbeam" }],
  openGraph: {
    type: "website",
    siteName: "Lyricbeam",
    title: "Lyricbeam — Lirik sinkron di layar Windows",
    description:
      "Overlay lirik transparan di atas semua aplikasi. Deteksi lagu otomatis, empat animasi termasuk Motion FX, mode karaoke.",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lyricbeam — Lirik sinkron di layar Windows",
    description:
      "Overlay lirik transparan di atas semua aplikasi. Deteksi lagu otomatis, empat animasi termasuk Motion FX, mode karaoke.",
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#f7f8fc",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${inter.variable} ${bebas.variable} ${bangers.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans text-ink">
        <div aria-hidden className="page-texture" />
        <script
          dangerouslySetInnerHTML={{
            __html: 'document.documentElement.dataset.js="true";',
          }}
        />
        <LanguageProvider>
          <a
            href="#main"
            className="sr-only rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
          >
            Lewati ke konten
          </a>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
