"use client";

import { Info } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Steps() {
  const { t } = useLanguage();

  return (
    <section id="how" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t.steps.eyebrow}
            title={t.steps.title}
            lead={t.steps.lead}
          />
        </Reveal>

        <div className="relative mt-14">
          <span
            aria-hidden
            className="absolute left-[16%] right-[16%] top-6 hidden border-t border-dashed border-line sm:block"
          />
          <ol className="relative grid gap-10 sm:grid-cols-3 sm:gap-6">
            {t.steps.items.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                delay={i * 90}
                className="relative flex flex-col items-center text-center"
              >
                <span className="relative z-10 flex size-12 items-center justify-center rounded-full border border-accent/15 bg-accent-soft text-sm font-bold tabular-nums text-accent ring-4 ring-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={120} className="mt-14 flex justify-center">
          <p className="inline-flex items-start gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs text-muted sm:items-center">
            <Info className="mt-0.5 size-3.5 shrink-0 sm:mt-0" aria-hidden />
            {t.steps.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
