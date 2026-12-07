"use client";

import { Keyboard } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";

export function Shortcuts() {
  const { t } = useLanguage();

  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="relative isolate overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-white sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#2f6bff]/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 left-1/4 size-72 rounded-full bg-[#7c5cff]/20 blur-3xl"
          />
          <div aria-hidden className="shortcut-grid pointer-events-none absolute inset-0" />

          <div className="relative max-w-2xl">
            <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a9c6ff]">
              <Keyboard className="size-3.5" aria-hidden />
              {t.shortcuts.eyebrow}
            </p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]">
              {t.shortcuts.title}
            </h2>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-white/55 sm:text-base">
              {t.shortcuts.lead}
            </p>
          </div>

          <div className="relative mt-10 grid gap-4 sm:grid-cols-3">
            {t.shortcuts.items.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 80}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.07]"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  {item.keys.map((key) => (
                    <kbd
                      key={key}
                      className="rounded-lg border border-white/15 bg-white/10 px-2 py-1 font-mono text-[11px] font-medium text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,.12)]"
                    >
                      {key}
                    </kbd>
                  ))}
                </div>
                <h3 className="mt-4 text-sm font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/50">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>

          <p className="relative mt-8 text-xs text-white/40">
            {t.shortcuts.footer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
