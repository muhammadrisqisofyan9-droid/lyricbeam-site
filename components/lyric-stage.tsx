"use client";

import type { CSSProperties } from "react";
import { KineticLyrics } from "@/components/kinetic-lyrics";
import {
  MotionFxLyrics,
  type FxEffect,
  type FxLayout,
  type FxTheme,
} from "@/components/motion-fx-lyrics";
import { cn } from "@/lib/utils";

export type Anim = "scroll3d" | "fade" | "kinetic" | "motionfx";

type LyricStageProps = {
  lines: string[];
  index: number;
  anim: Anim;
  fx?: FxEffect;
  fxLayout?: FxLayout;
  fxTheme?: FxTheme;
  onSeek?: (index: number) => void;
  className?: string;
};

export function LyricStage({
  lines,
  index,
  anim,
  fx = "random",
  fxLayout = "poster",
  fxTheme = "off",
  onSeek,
  className,
}: LyricStageProps) {
  const active = lines[index] ?? "";

  if (anim === "fade") {
    return (
      <div className={cn("lyric-stage", className)}>
        <p key={index} className="lyric-fade">
          {active}
        </p>
      </div>
    );
  }

  if (anim === "motionfx") {
    return (
      <div className={cn("lyric-stage", className)}>
        <MotionFxLyrics
          lines={lines}
          index={index}
          fx={fx}
          fxLayout={fxLayout}
          fxTheme={fxTheme}
        />
        <p className="sr-only" aria-live="polite">
          {active}
        </p>
      </div>
    );
  }

  if (anim === "kinetic") {
    return (
      <div className={cn("lyric-stage", className)}>
        <KineticLyrics lines={lines} index={index} />
        <p className="sr-only" aria-live="polite">
          {active}
        </p>
      </div>
    );
  }

  return (
    <div className={cn("lyric-stage scroll-stage", className)}>
      {lines.map((line, i) => {
        const distance = i - index;
        if (Math.abs(distance) > 3) return null;
        const isActive = distance === 0;
        const style: CSSProperties = {
          transform: `translateY(${distance * 46}px) rotateX(${distance * -16}deg) scale(${
            isActive ? 1 : Math.max(0.86, 1 - Math.abs(distance) * 0.04)
          })`,
          opacity: isActive ? 1 : Math.max(0.1, 0.52 - Math.abs(distance) * 0.14),
          filter: isActive ? "none" : `blur(${Math.abs(distance) * 0.5}px)`,
        };

        return (
          <button
            key={i}
            type="button"
            onClick={() => onSeek?.(i)}
            disabled={!onSeek}
            tabIndex={onSeek ? 0 : -1}
            aria-current={isActive ? "true" : undefined}
            className={cn("lyric-line", isActive && "lyric-fill")}
            style={style}
          >
            {line}
          </button>
        );
      })}
    </div>
  );
}
