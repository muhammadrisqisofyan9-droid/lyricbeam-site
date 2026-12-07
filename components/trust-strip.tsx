"use client";

import { Globe, MonitorPlay, Music2, Play } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const icons = [Music2, Play, Globe, MonitorPlay];

export function TrustStrip() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-8 sm:flex-row sm:justify-between sm:px-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/80">
          {t.trust.label}
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {t.trust.items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li
                key={item}
                className="flex items-center gap-2 text-[13px] font-medium text-muted"
              >
                <Icon className="size-4 text-ink/45" strokeWidth={1.8} aria-hidden />
                {item}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
