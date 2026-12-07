"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SITE } from "@/lib/site";

export function Faq() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="scroll-mt-20 border-t border-line bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            {t.faq.eyebrow}
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t.faq.title}
          </h2>
          <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted">
            {t.faq.lead}
          </p>
          <a
            href={SITE.githubUrl}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent/80"
          >
            {t.faq.moreLink}
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <p className="mt-1.5 text-xs text-muted">{t.faq.more}</p>
        </Reveal>

        <Reveal delay={80}>
          <div className="divide-y divide-line border-y border-line">
            {t.faq.items.map((item) => (
              <details key={item.q} className="faq-item group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[15px] font-medium text-ink marker:hidden">
                  {item.q}
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted transition-transform duration-300 group-open:rotate-45 group-open:border-accent/25 group-open:bg-accent-soft group-open:text-accent">
                    <Plus className="size-3.5" aria-hidden />
                  </span>
                </summary>
                <p className="max-w-[38rem] pr-10 pt-3 text-sm leading-relaxed text-muted">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
