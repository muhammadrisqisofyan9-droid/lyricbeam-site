"use client";

import { LanguageToggle } from "@/components/language-toggle";
import { DownloadButton } from "@/components/download-button";
import { Logo } from "@/components/logo";
import { useLanguage } from "@/components/language-provider";

export function Navbar() {
  const { t } = useLanguage();

  const links = [
    { href: "#features", label: t.nav.features },
    { href: "#demo", label: t.nav.demo },
    { href: "#how", label: t.nav.how },
    { href: "#faq", label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Navigasi utama" className="ml-2 hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2.5">
          <LanguageToggle />
          <DownloadButton
            label={t.nav.download}
            className="px-4 py-2 text-xs sm:px-5 sm:text-[13px]"
          />
        </div>
      </div>
    </header>
  );
}
