"use client";

import {
  Maximize,
  MousePointerClick,
  Music2,
  Radio,
  SlidersHorizontal,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import type { FeatureIcon } from "@/lib/dictionary";

const iconMap: Record<FeatureIcon, LucideIcon> = {
  detect: Radio,
  lyrics: Music2,
  wand: Sparkles,
  fullscreen: Maximize,
  palette: SlidersHorizontal,
  clickthrough: MousePointerClick,
};

export function Features() {
  const { t } = useLanguage();

  return (
    <section id="features" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t.features.eyebrow}
            title={t.features.title}
            lead={t.features.lead}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <Reveal
                key={feature.title}
                delay={i * 60}
                className="group relative overflow-hidden rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_24px_50px_-30px_rgba(47,107,255,.45)]"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-accent/[0.06] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-accent-soft text-accent ring-1 ring-inset ring-accent/10">
                  <Icon className="size-5" strokeWidth={1.9} aria-hidden />
                </span>
                <h3 className="mt-5 text-[15px] font-semibold tracking-tight text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.body}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
