"use client";

import Image from "next/image";
import { DownloadButton } from "@/components/download-button";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SITE } from "@/lib/site";

export function Cta() {
  const { t } = useLanguage();

  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-28">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] border border-accent/10 bg-gradient-to-b from-[#eef3ff] via-[#f5f8ff] to-white px-6 py-16 text-center sm:px-12 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_center,rgba(47,107,255,.16),transparent_70%)]"
        />
        <div aria-hidden className="cta-grid pointer-events-none absolute inset-0" />

        <div className="relative mx-auto flex max-w-2xl flex-col items-center">
          <span className="flex size-14 items-center justify-center overflow-hidden rounded-2xl shadow-[0_16px_35px_-16px_rgba(47,107,255,.9)] ring-1 ring-black/5">
            <Image
              src="/icon.png"
              alt="Ikon Lyricbeam"
              width={56}
              height={56}
              className="size-14 object-cover"
            />
          </span>

          <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[42px]">
            {t.cta.title}
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-[15px] leading-relaxed text-muted sm:text-base">
            {t.cta.lead}
          </p>

          <div className="mt-8">
            <DownloadButton label={t.cta.button} className="px-7 py-4" />
          </div>

          <p className="mt-4 text-xs text-muted">
            {t.cta.note} · {SITE.downloadSize}
          </p>
          <a
            href={SITE.downloadFolderUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 text-[11px] font-medium text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink"
          >
            {t.cta.mirror}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
