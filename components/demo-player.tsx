"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  MousePointerClick,
  Music2,
  Pause,
  Play,
  RefreshCw,
} from "lucide-react";
import { DEMO_TRACK, findLyricIndex } from "@/lib/demo-track";
import { MockWindow } from "@/components/mock-window";
import type { Anim } from "@/components/lyric-stage";
import {
  FX_EFFECT_OPTIONS,
  FX_LAYOUT_OPTIONS,
  FX_THEME_OPTIONS,
  type FxEffect,
  type FxLayout,
  type FxTheme,
} from "@/components/motion-fx-lyrics";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

const LINES = DEMO_TRACK.lyrics.map((line) => line.text);

function formatOffset(offset: number) {
  return `${offset >= 0 ? "+" : ""}${offset.toFixed(1)}s`;
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60);
  return `${minutes}:${String(rest).padStart(2, "0")}`;
}

export function DemoPlayer() {
  const { t } = useLanguage();

  const audioRef = useRef<HTMLAudioElement>(null);
  const offsetRef = useRef(0);

  const [index, setIndex] = useState(0);
  const [anim, setAnim] = useState<Anim>("scroll3d");
  const [fx, setFx] = useState<FxEffect>("random");
  const [fxLayout, setFxLayout] = useState<FxLayout>("poster");
  const [fxTheme, setFxTheme] = useState<FxTheme>("off");
  const [offset, setOffset] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState<number>(DEMO_TRACK.startAt);
  const [duration, setDuration] = useState<number>(DEMO_TRACK.duration);

  useEffect(() => {
    if (!playing) return;

    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      const audio = audioRef.current;
      if (audio) {
        if (now - last > 80) {
          last = now;
          setTime(audio.currentTime);
          setIndex(
            findLyricIndex(DEMO_TRACK.lyrics, audio.currentTime + offsetRef.current),
          );
        }
        if (audio.ended) {
          setPlaying(false);
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    if (audio.ended || audio.currentTime < 0.2) {
      audio.currentTime = DEMO_TRACK.startAt;
    }

    try {
      await audio.play();
    } catch {
      // Browser bisa nolak play; state tetap mengikuti event audio.
    }
  }

  function seekTo(next: number) {
    const audio = audioRef.current;
    if (!audio) return;

    const max = Number.isFinite(audio.duration) ? audio.duration : duration;
    const clamped = Math.min(Math.max(next, 0), max);
    audio.currentTime = clamped;
    setTime(clamped);
    setIndex(findLyricIndex(DEMO_TRACK.lyrics, clamped + offsetRef.current));
  }

  function shiftOffset(delta: number) {
    const next = offset + delta;
    setOffset(next);
    offsetRef.current = next;

    const audio = audioRef.current;
    const at = audio?.currentTime ?? time;
    setIndex(findLyricIndex(DEMO_TRACK.lyrics, at + next));
  }

  function reset() {
    setOffset(0);
    offsetRef.current = 0;
    seekTo(DEMO_TRACK.startAt);
  }

  function jumpToLine(next: number) {
    seekTo(DEMO_TRACK.lyrics[next].t - offsetRef.current + 0.01);
  }

  const animations: { key: Anim; label: string }[] = [
    { key: "scroll3d", label: t.demo.anims.scroll3d },
    { key: "fade", label: t.demo.anims.fade },
    { key: "kinetic", label: t.demo.anims.kinetic },
    { key: "motionfx", label: t.demo.anims.motionfx },
  ];

  const progress = duration > 0 ? Math.min(100, (time / duration) * 100) : 0;

  return (
    <div className="rounded-[30px] border border-line bg-white p-3 shadow-[0_30px_70px_-40px_rgba(13,17,23,.35)] sm:p-5">
      <audio
        ref={audioRef}
        src={DEMO_TRACK.src}
        preload="metadata"
        onLoadedMetadata={(event) => {
          const value = event.currentTarget.duration;
          if (Number.isFinite(value) && value > 0) setDuration(value);
        }}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          setTime(audio.currentTime);
          setIndex(
            findLyricIndex(DEMO_TRACK.lyrics, audio.currentTime + offsetRef.current),
          );
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={(event) => {
          setPlaying(false);
          setTime(event.currentTarget.duration);
        }}
      />

      <MockWindow
        lines={LINES}
        index={index}
        anim={anim}
        fx={fx}
        fxLayout={fxLayout}
        fxTheme={fxTheme}
        active={playing}
        track={DEMO_TRACK.title}
        artist={DEMO_TRACK.artist}
        offsetLabel={formatOffset(offset)}
        onSeek={jumpToLine}
        className="aspect-[4/3] w-full sm:aspect-[16/9]"
      />

      <div className="mt-4 flex flex-col gap-4 px-1 pb-1 sm:mt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-[#7c9dff] via-[#2f6bff] to-[#7c5cff] shadow-inner">
              <Music2 className="size-4 text-white/90" aria-hidden />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                {t.demo.nowPlaying}
              </p>
              <p className="truncate text-sm font-semibold text-ink">
                {DEMO_TRACK.title}
                <span className="mx-1.5 font-normal text-muted">·</span>
                <span className="font-normal text-muted">{DEMO_TRACK.artist}</span>
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
            <span className="relative flex size-1.5">
              {playing && (
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              )}
              <span
                className={cn(
                  "relative inline-flex size-1.5 rounded-full",
                  playing ? "bg-emerald-500" : "bg-muted/50",
                )}
              />
            </span>
            {playing ? t.demo.liveBadge : t.demo.pausedBadge}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="w-9 shrink-0 text-right text-[11px] font-semibold tabular-nums text-muted">
            {formatTime(time)}
          </span>
          <input
            type="range"
            min={0}
            max={duration || DEMO_TRACK.duration}
            step={0.1}
            value={Math.min(time, duration || DEMO_TRACK.duration)}
            onChange={(event) => seekTo(Number(event.target.value))}
            aria-label={t.demo.seek}
            className="player-range h-4 w-full flex-1"
            style={{ "--progress": `${progress}%` } as CSSProperties}
          />
          <span className="w-9 shrink-0 text-[11px] font-semibold tabular-nums text-muted">
            {formatTime(duration)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
          <div
            role="group"
            aria-label={t.demo.animation}
            className="flex max-w-full items-center rounded-full border border-line bg-surface p-0.5"
          >
            {animations.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setAnim(item.key)}
                aria-pressed={anim === item.key}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs",
                  anim === item.key
                    ? "bg-white text-ink shadow-sm ring-1 ring-line"
                    : "text-muted hover:text-ink",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => shiftOffset(-0.5)}
              aria-label={t.demo.slower}
              className="control-btn"
            >
              {t.demo.slower}
            </button>

            <button
              type="button"
              onClick={togglePlay}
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
              onClick={() => shiftOffset(0.5)}
              aria-label={t.demo.faster}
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

        {anim === "motionfx" && (
          <div className="grid gap-2.5 rounded-2xl border border-line bg-surface p-3 sm:grid-cols-3">
            <label className="flex flex-col gap-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                {t.demo.fxLabel}
              </span>
              <select
                value={fx}
                onChange={(event) => setFx(event.target.value as FxEffect)}
                className="demo-select"
              >
                {FX_EFFECT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                {t.demo.fxLayoutLabel}
              </span>
              <select
                value={fxLayout}
                onChange={(event) =>
                  setFxLayout(event.target.value as FxLayout)
                }
                className="demo-select"
              >
                {FX_LAYOUT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                {t.demo.fxThemeLabel}
              </span>
              <select
                value={fxTheme}
                onChange={(event) => setFxTheme(event.target.value as FxTheme)}
                className="demo-select"
              >
                {FX_THEME_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}

        <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
          <MousePointerClick className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {t.demo.hint}
        </p>

        <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted/90">
          <Music2 className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {t.demo.audioNote}
        </p>
      </div>
    </div>
  );
}
