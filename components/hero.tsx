"use client";

import { ArrowRight, Maximize2, Play, Sparkles, Wand2 } from "lucide-react";
import { DownloadButton } from "@/components/download-button";
import { HeroPlayer } from "@/components/hero-player";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.02fr_1fr] lg:gap-12 lg:pb-28 lg:pt-24">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-muted shadow-sm backdrop-blur">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
              </span>
              {t.hero.badge}
            </span>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="mt-6 text-pretty text-[38px] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[62px]">
              {t.hero.titleBefore}{" "}
              <span className="relative inline-block text-accent">
                {t.hero.titleAccent}
                <svg
                  aria-hidden
                  viewBox="0 0 120 10"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full text-accent/35"
                >
                  <path
                    d="M2 7.5C28 2.5 68 2 118 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              {t.hero.titleAfter}
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-5 max-w-[34rem] text-pretty text-[15px] leading-relaxed text-muted sm:text-[17px]">
              {t.hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <DownloadButton label={t.hero.ctaPrimary} />
              <a
                href="#demo"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink/20 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <Play className="size-3.5 fill-current" aria-hidden />
                {t.hero.ctaSecondary}
                <ArrowRight
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
            </div>
            <p className="mt-4 text-xs text-muted/90">{t.hero.note}</p>
          </Reveal>
        </div>

        <Reveal delay={160} className="relative">
          <HeroPlayer />

          <div className="animate-float absolute -left-6 top-24 hidden items-center gap-2 rounded-full border border-line bg-white/95 px-3 py-2 text-[11px] font-semibold text-ink shadow-[0_14px_30px_-14px_rgba(13,17,23,.4)] backdrop-blur lg:flex">
            <span className="flex size-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <Wand2 className="size-3" aria-hidden />
            </span>
            {t.hero.floatSync}
          </div>

          <div className="animate-float-slow absolute -right-4 top-20 hidden items-center gap-2 rounded-full border border-line bg-white/95 px-3 py-2 text-[11px] font-semibold text-ink shadow-[0_14px_30px_-14px_rgba(13,17,23,.4)] backdrop-blur lg:flex">
            <span className="flex size-6 items-center justify-center rounded-full bg-accent-soft text-accent">
              <Sparkles className="size-3" aria-hidden />
            </span>
            {t.hero.floatAnim}
          </div>

          <div className="animate-float absolute -bottom-5 left-8 hidden items-center gap-2 rounded-2xl border border-line bg-white/95 px-3 py-2 text-[11px] font-semibold text-ink shadow-[0_14px_30px_-14px_rgba(13,17,23,.4)] backdrop-blur lg:flex">
            <span className="flex size-6 items-center justify-center rounded-full bg-[#f3efff] text-[#6d4aff]">
              <Maximize2 className="size-3" aria-hidden />
            </span>
            {t.hero.floatKaraoke}
            <kbd className="ml-1 rounded-md border border-line bg-surface px-1.5 py-0.5 font-mono text-[9px] font-medium text-muted">
              Ctrl+Alt+K
            </kbd>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
