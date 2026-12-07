"use client";

import { DemoPlayer } from "@/components/demo-player";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function DemoSection() {
  const { t } = useLanguage();

  return (
    <section
      id="demo"
      className="relative scroll-mt-20 overflow-hidden border-y border-line bg-surface py-20 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 size-80 rounded-full bg-accent/[0.07] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 size-72 rounded-full bg-[#7c5cff]/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t.demo.eyebrow}
            title={t.demo.title}
            lead={t.demo.lead}
          />
        </Reveal>

        <Reveal delay={100} className="mt-12">
          <DemoPlayer />
        </Reveal>
      </div>
    </section>
  );
}
