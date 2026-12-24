"use client";

import {
  AudioLines,
  FolderClosed,
  Globe,
  Maximize2,
  Music2,
  Play,
  RefreshCw,
  Settings2,
  SlidersHorizontal,
} from "lucide-react";
import { LyricStage, type Anim } from "@/components/lyric-stage";
import type { FxEffect, FxLayout, FxTheme } from "@/components/motion-fx-lyrics";
import { cn } from "@/lib/utils";

type MockWindowProps = {
  lines: string[];
  index: number;
  anim: Anim;
  fx?: FxEffect;
  fxLayout?: FxLayout;
  fxTheme?: FxTheme;
  track: string;
  artist: string;
  active?: boolean;
  onSeek?: (index: number) => void;
  offsetLabel?: string;
  className?: string;
};

export function MockWindow({
  lines,
  index,
  anim,
  fx,
  fxLayout,
  fxTheme,
  track,
  artist,
  active = true,
  onSeek,
  offsetLabel = "+0.0s",
  className,
}: MockWindowProps) {
  return (
    <div
      className={cn(
        "mock-desktop relative isolate overflow-hidden rounded-[26px] border border-white/10 bg-[#070b16] shadow-[0_50px_100px_-45px_rgba(13,17,23,.75)]",
        className,
      )}
    >
      {/* Wallpaper glows */}
      <div
        aria-hidden
        className="absolute -left-20 -top-24 size-72 rounded-full bg-[#2f6bff]/35 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-10 top-4 size-64 rounded-full bg-[#7c5cff]/30 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 left-1/3 size-64 rounded-full bg-[#14b8a6]/20 blur-3xl"
      />
      <div aria-hidden className="mock-grid absolute inset-0" />

      {/* Faux desktop icons */}
      <div
        aria-hidden
        className="absolute right-3 top-3 hidden flex-col items-center gap-3 text-white/35 sm:flex"
      >
        <FolderClosed className="size-4" strokeWidth={1.6} />
        <Globe className="size-4" strokeWidth={1.6} />
      </div>

      {/* Blurred app behind the overlay */}
      <div
        aria-hidden
        className="absolute bottom-24 left-5 hidden w-40 rounded-xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-sm sm:block"
      >
        <div className="mb-2 flex items-center gap-2">
          <div className="size-7 rounded-md bg-gradient-to-br from-[#7c5cff] to-[#2f6bff]" />
          <div className="h-1.5 w-16 rounded-full bg-white/25" />
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-white/10" />
          <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
          <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
        </div>
      </div>

      {/* The overlay window */}
      <div className="absolute inset-x-3 top-3 bottom-14 sm:inset-x-6 sm:top-6 sm:bottom-[72px]">
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#090c17]/55 shadow-[0_24px_60px_-20px_rgba(0,0,0,.8)] backdrop-blur-md">
          {/* Toolbar */}
          <div className="flex shrink-0 items-center gap-1.5 border-b border-white/[0.06] bg-gradient-to-b from-white/[0.07] to-transparent px-2.5 py-2">
            <span className="flex items-center gap-1.5">
              <span className="flex size-4 items-center justify-center rounded-[5px] bg-gradient-to-br from-[#7c9dff] to-[#2f6bff]">
                <Music2 className="size-2.5 text-white" strokeWidth={2.5} />
              </span>
              <span className="text-[10px] font-medium tracking-wide text-white/75">
                Lyricbeam
              </span>
            </span>
            <span className="ml-auto flex items-center gap-1 text-[9px] text-white/60">
              <span className="hidden rounded-[5px] bg-white/10 px-1.5 py-0.5 sm:inline">
                −0.5s
              </span>
              <span className="rounded-[5px] bg-white/10 px-1.5 py-0.5 tabular-nums">
                {offsetLabel}
              </span>
              <span className="hidden rounded-[5px] bg-white/10 p-1 sm:inline-flex">
                <RefreshCw className="size-2.5" aria-hidden />
              </span>
              <span className="rounded-[5px] bg-white/10 p-1">
                <Maximize2 className="size-2.5" aria-hidden />
              </span>
              <span className="hidden rounded-[5px] bg-white/10 p-1 sm:inline-flex">
                <SlidersHorizontal className="size-2.5" aria-hidden />
              </span>
            </span>
          </div>

          {/* Lyrics */}
          <div className="relative min-h-0 flex-1 px-3 py-2">
            <LyricStage
              lines={lines}
              index={index}
              anim={anim}
              fx={fx}
              fxLayout={fxLayout}
              fxTheme={fxTheme}
              onSeek={onSeek}
              className="h-full"
            />
          </div>

          {/* Now playing strip */}
          <div className="flex shrink-0 items-center gap-2 border-t border-white/[0.06] bg-black/20 px-3 py-2">
            <span
              className={cn("eq flex h-3 items-end gap-[2px]", !active && "eq-paused")}
              aria-hidden
            >
              <span />
              <span />
              <span />
              <span />
            </span>
            <span className="min-w-0 truncate text-[10px] font-medium text-white/80">
              {track}
              <span className="mx-1 text-white/30">·</span>
              <span className="font-normal text-white/45">{artist}</span>
            </span>
            <span className="ml-auto hidden shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-[#a9c6ff] sm:inline-flex">
              <AudioLines className="size-2.5" aria-hidden />
              SMTC
            </span>
          </div>
        </div>
      </div>

      {/* Windows taskbar */}
      <div
        aria-hidden
        className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.08] px-2.5 py-1.5 backdrop-blur-md"
      >
        <span className="mr-1 grid size-4 grid-cols-2 grid-rows-2 gap-[2px] opacity-70">
          <span className="rounded-[1px] bg-white/80" />
          <span className="rounded-[1px] bg-white/80" />
          <span className="rounded-[1px] bg-white/80" />
          <span className="rounded-[1px] bg-white/80" />
        </span>
        <span className="flex size-6 items-center justify-center rounded-md bg-white/10">
          <Globe className="size-3 text-white/70" />
        </span>
        <span className="flex size-6 items-center justify-center rounded-md bg-white/15 ring-1 ring-white/20">
          <Play className="size-3 text-white/85" />
        </span>
        <span className="flex size-6 items-center justify-center rounded-md bg-white/10">
          <FolderClosed className="size-3 text-white/70" />
        </span>
        <span className="hidden size-6 items-center justify-center rounded-md bg-white/10 sm:flex">
          <Settings2 className="size-3 text-white/70" />
        </span>
      </div>

      <span
        aria-hidden
        className="absolute bottom-3.5 right-4 hidden text-[9px] tabular-nums text-white/40 sm:block"
      >
        21:04
      </span>
    </div>
  );
}
