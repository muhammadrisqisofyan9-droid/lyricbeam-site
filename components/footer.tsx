"use client";

import { Code2 } from "lucide-react";
import { Logo } from "@/components/logo";
import { useLanguage } from "@/components/language-provider";
import { SITE } from "@/lib/site";

export function Footer() {
  const { t } = useLanguage();

  const links = [
    { href: "#features", label: t.footer.features },
    { href: "#demo", label: t.footer.demo },
    { href: "#faq", label: t.footer.faq },
  ];

  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {t.footer.tagline}
            </p>
            <p className="mt-2 text-xs text-muted/80">{t.footer.madeFor}</p>
          </div>

          <div className="flex gap-14">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/50">
                {t.footer.product}
              </p>
              <ul className="mt-3 space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/50">
                GitHub
              </p>
              <ul className="mt-3 space-y-2.5">
                <li>
                  <a
                    href={SITE.githubUrl}
                    className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
                  >
                    <Code2 className="size-3.5" aria-hidden />
                    {t.footer.source}
                  </a>
                </li>
                <li className="text-sm text-muted/70">v{SITE.version}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted/80 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.rights}</p>
          <p className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
            Windows 10 / 11
          </p>
        </div>
      </div>
    </footer>
  );
}
