"use client";

import { useEffect, useState } from "react";
import { MousePointerClick, Pause, Play, RefreshCw } from "lucide-react";
import { MockWindow } from "@/components/mock-window";
import type { Anim } from "@/components/lyric-stage";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

function formatOffset(offset: number) {
  return `${offset >= 0 ? "+" : ""}${offset.toFixed(1)}s`;
}

export function DemoPlayer() {
  const { t } = useLanguage();
  const lines = t.demo.lyrics;
  const total = lines.length;

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [anim, setAnim] = useState<Anim>("scroll3d");
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, 2600);
    return () => window.clearInterval(id);
  }, [playing, total]);

  function step(direction: 1 | -1) {
    setIndex((current) => (current + direction + total) % total);
    setOffset((current) => current + direction * 0.5);
  }

  function reset() {
    setIndex(0);
    setOffset(0);
    setPlaying(true);
  }

  const animations: { key: Anim; label: string }[] = [
    { key: "scroll3d", label: t.demo.anims.scroll3d },
    { key: "fade", label: t.demo.anims.fade },
    { key: "kinetic", label: t.demo.anims.kinetic },
  ];

  return (
    <div className="rounded-[30px] border border-line bg-white p-3 shadow-[0_30px_70px_-40px_rgba(13,17,23,.35)] sm:p-5">
      <MockWindow
        lines={lines}
        index={index}
        anim={anim}
        track={t.demo.track}
        artist={t.demo.artist}
        offsetLabel={formatOffset(offset)}
        onSeek={(next) => setIndex(next)}
        className="aspect-[4/3] w-full sm:aspect-[16/9]"
      />

      <div className="mt-4 flex flex-col gap-4 px-1 pb-1 sm:mt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative size-10 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-[#7c9dff] via-[#2f6bff] to-[#7c5cff] shadow-inner">
              <span className="absolute inset-0 grid place-items-center text-[10px] font-bold uppercase tracking-widest text-white/90">
                NH
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                {t.demo.nowPlaying}
              </p>
              <p className="truncate text-sm font-semibold text-ink">
                {t.demo.track}
                <span className="mx-1.5 font-normal text-muted">·</span>
                <span className="font-normal text-muted">{t.demo.artist}</span>
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>
            {t.demo.liveBadge}
          </span>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label={t.demo.animation}
            className="flex items-center rounded-full border border-line bg-surface p-0.5"
          >
            {animations.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setAnim(item.key)}
                aria-pressed={anim === item.key}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors sm:text-xs",
                  anim === item.key
                    ? "bg-white text-ink shadow-sm ring-1 ring-line"
                    : "text-muted hover:text-ink",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={`${t.demo.slower} (${t.demo.animation})`}
              className="control-btn"
            >
              {t.demo.slower}
            </button>

            <button
              type="button"
              onClick={() => setPlaying((current) => !current)}
              aria-label={playing ? t.demo.pause : t.demo.play}
              className="inline-flex size-9 items-center justify-center rounded-full bg-ink text-white transition hover:bg-ink/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              {playing ? (
                <Pause className="size-4" aria-hidden />
              ) : (
                <Play className="ml-0.5 size-4" aria-hidden />
              )}
            </button>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label={`${t.demo.faster} (${t.demo.animation})`}
              className="control-btn"
            >
              {t.demo.faster}
            </button>

            <button
              type="button"
              onClick={reset}
              aria-label={t.demo.resetHint}
              className="control-btn"
            >
              <RefreshCw className="size-3.5" aria-hidden />
              {t.demo.reset}
            </button>

            <span className="ml-1 hidden min-w-14 rounded-full border border-line bg-surface px-2 py-1 text-center text-[11px] font-semibold tabular-nums text-muted sm:inline-block">
              {formatOffset(offset)}
            </span>
          </div>
        </div>

        <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
          <MousePointerClick className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {t.demo.hint}
        </p>
      </div>
    </div>
  );
}
