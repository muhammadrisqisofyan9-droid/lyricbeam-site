"use client";

import {
  Fragment,
  useLayoutEffect,
  useMemo,
  useRef,
  type CSSProperties,
} from "react";
import { cn } from "@/lib/utils";

/**
 * Port mode Motion FX dari app Electron (`renderer/fx.js` + `renderer/style.css`).
 * Efek berlaku per huruf, dengan pilihan efek, layout, dan tema.
 */

const FX_TYPES = [
  "neon",
  "glitch",
  "wave",
  "gradient",
  "blur",
  "flip",
  "type",
  "bounce",
  "rise",
  "drop",
  "slideleft",
  "slideright",
  "zoomin",
  "zoomout",
  "rotate",
  "flipY",
  "elastic",
  "swing",
  "float",
  "pulse",
  "shake",
  "jelly",
  "stretch",
  "squeeze",
  "spiral",
  "skew",
  "cascade",
  "shimmer",
  "rainbow",
  "echo",
  "focus",
  "orbit",
] as const;

const FX_LAYOUTS = ["compact", "poster", "stack", "editorial"] as const;

const FX_THEMES = [
  "comic",
  "manga",
  "vintage",
  "action",
  "scrapbook",
  "polaroid",
  "journal",
  "washi",
  "newspaper",
  "sticker",
  "popsticker",
] as const;

export type FxEffect = (typeof FX_TYPES)[number] | "random";
export type FxLayout = (typeof FX_LAYOUTS)[number] | "random";
export type FxTheme = (typeof FX_THEMES)[number] | "off" | "random";

type ResolvedFx = (typeof FX_TYPES)[number];
type ResolvedLayout = (typeof FX_LAYOUTS)[number];
type ResolvedTheme = (typeof FX_THEMES)[number] | "off";

export const FX_EFFECT_OPTIONS: { value: FxEffect; label: string }[] = [
  { value: "random", label: "Random" },
  { value: "neon", label: "Neon Glow" },
  { value: "glitch", label: "Glitch" },
  { value: "wave", label: "Wave" },
  { value: "gradient", label: "Gradient Flow" },
  { value: "blur", label: "Blur Reveal" },
  { value: "flip", label: "3D Flip" },
  { value: "type", label: "Typewriter" },
  { value: "bounce", label: "Bounce" },
  { value: "rise", label: "Rise Up" },
  { value: "drop", label: "Drop In" },
  { value: "slideleft", label: "Slide Left" },
  { value: "slideright", label: "Slide Right" },
  { value: "zoomin", label: "Zoom In" },
  { value: "zoomout", label: "Zoom Out" },
  { value: "rotate", label: "Rotate In" },
  { value: "flipY", label: "Flip Y" },
  { value: "elastic", label: "Elastic" },
  { value: "swing", label: "Swing" },
  { value: "float", label: "Float" },
  { value: "pulse", label: "Pulse" },
  { value: "shake", label: "Shake" },
  { value: "jelly", label: "Jelly" },
  { value: "stretch", label: "Stretch" },
  { value: "squeeze", label: "Squeeze" },
  { value: "spiral", label: "Spiral" },
  { value: "skew", label: "Skew" },
  { value: "cascade", label: "Cascade" },
  { value: "shimmer", label: "Shimmer" },
  { value: "rainbow", label: "Rainbow" },
  { value: "echo", label: "Echo" },
  { value: "focus", label: "Focus" },
  { value: "orbit", label: "Orbit" },
];

export const FX_LAYOUT_OPTIONS: { value: FxLayout; label: string }[] = [
  { value: "compact", label: "Compact" },
  { value: "poster", label: "Poster Tipografi" },
  { value: "stack", label: "Stack" },
  { value: "editorial", label: "Editorial" },
  { value: "random", label: "Random Layout" },
];

export const FX_THEME_OPTIONS: { value: FxTheme; label: string }[] = [
  { value: "off", label: "Original" },
  { value: "comic", label: "Comic Pop" },
  { value: "manga", label: "Manga" },
  { value: "vintage", label: "Vintage Comic" },
  { value: "action", label: "Action Panel" },
  { value: "scrapbook", label: "Scrapbook" },
  { value: "polaroid", label: "Polaroid" },
  { value: "journal", label: "Journal" },
  { value: "washi", label: "Washi Tape" },
  { value: "newspaper", label: "Newspaper" },
  { value: "sticker", label: "Sticker" },
  { value: "popsticker", label: "Pop Sticker" },
  { value: "random", label: "Random Tema" },
];

/** Deterministic pseudo-random, sama seperti `rnd()` di app. */
const rnd = (n: number) => {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

type CharNode = {
  ch: string;
  delay: string;
};

type WordNode = {
  text: string;
  chars: CharNode[];
  hero: boolean;
  accent: boolean;
};

type BuiltFx = {
  fx: ResolvedFx;
  layout: ResolvedLayout;
  theme: ResolvedTheme;
  pop: boolean;
  art: boolean;
  rows: WordNode[][];
};

function buildFx(
  text: string,
  index: number,
  fxOption: FxEffect,
  layoutOption: FxLayout,
  themeOption: FxTheme,
): BuiltFx {
  const fx: ResolvedFx =
    fxOption === "random"
      ? FX_TYPES[Math.floor(rnd(index * 3.1 + 17) * FX_TYPES.length)]
      : fxOption;

  const theme: ResolvedTheme =
    themeOption === "random"
      ? FX_THEMES[Math.floor(rnd(index * 7.3 + 5) * FX_THEMES.length)]
      : themeOption;

  const pop = theme === "popsticker";

  let layout: ResolvedLayout =
    layoutOption === "random"
      ? FX_LAYOUTS[Math.floor(rnd(index * 5.7 + 3) * FX_LAYOUTS.length)]
      : layoutOption;

  if (pop) layout = rnd(index * 2.3 + 9) < 0.5 ? "compact" : "poster";

  const words = text.split(/\s+/).filter(Boolean);
  let hero = 0;
  for (let i = 1; i < words.length; i++) {
    if (words[i].length >= words[hero].length) hero = i;
  }

  let count = 0;
  const allWords: WordNode[] = words.map((word, wi) => {
    const chars: CharNode[] = Array.from(word).map((ch) => {
      const delay =
        fx === "type"
          ? Math.min(count * 0.035, 1.5)
          : Math.min(count * 0.035, 0.8);
      count++;
      return { ch, delay: `${delay}s` };
    });
    return {
      text: word,
      chars,
      hero: layout !== "compact" && words.length > 1 && wi === hero,
      accent: layout !== "compact" && words.length > 2 && wi === hero,
    };
  });

  let rows: WordNode[][];
  if (layout === "compact") {
    rows = [allWords];
  } else {
    rows = [];
    const total = words.reduce((sum, word) => sum + word.length + 1, 0);
    const limit =
      layout === "stack"
        ? 12
        : Math.max(6, Math.min(18, Math.ceil(total / 3)));
    let current: WordNode[] = [];
    let length = 0;
    allWords.forEach((word) => {
      const n = word.text.length;
      if (current.length && length + n + 1 > limit) {
        rows.push(current);
        current = [];
        length = 0;
      }
      current.push(word);
      length += n + 1;
    });
    if (current.length) rows.push(current);
  }

  return { fx, layout, theme, pop, art: layout !== "compact", rows };
}

function FxWordSpan({ word }: { word: WordNode }) {
  return (
    <span
      className={cn(
        "fx-word",
        word.hero && "fx-art-hero",
        word.accent && "fx-art-accent",
      )}
    >
      {word.chars.map((char, i) => (
        <span
          key={i}
          className="fx-char"
          style={{ "--delay": char.delay } as CSSProperties}
        >
          {char.ch}
        </span>
      ))}
    </span>
  );
}

type MotionFxLyricsProps = {
  lines: string[];
  index: number;
  fx: FxEffect;
  fxLayout: FxLayout;
  fxTheme: FxTheme;
};

export function MotionFxLyrics({
  lines,
  index,
  fx,
  fxLayout,
  fxTheme,
}: MotionFxLyricsProps) {
  const text = index >= 0 ? (lines[index] ?? "") : "";

  const built = useMemo(
    () =>
      text
        ? buildFx(text, Math.max(0, index), fx, fxLayout, fxTheme)
        : null,
    [text, index, fx, fxLayout, fxTheme],
  );

  const boxRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  // Samakan dengan `fitMotionText()` di app: kecilkan font sampai teks muat.
  useLayoutEffect(() => {
    const box = boxRef.current;
    const line = lineRef.current;
    if (!box || !line || !built) return;

    const fit = () => {
      line.style.fontSize = "";
      const width = box.clientWidth;
      const height =
        box.clientHeight -
        (built.theme === "popsticker" ? Math.min(70, box.clientHeight * 0.4) : 0);
      if (!width || height <= 0) return;

      // Cocokkan dengan max-width `.ps-wrap` di CSS: 82% atau minimal 76px
      // lebih sempit dari kotak supaya stiker kiri/kanan tidak terpotong.
      const maxWidth = built.pop
        ? Math.min(width * 0.82, width - 76)
        : width;
      const computed = parseFloat(getComputedStyle(line).fontSize);
      if (!computed) return;

      let size = computed;
      for (let i = 0; i < 40; i++) {
        // Toleransi 2px: skew/rotate layout kadang bikin scrollWidth 1px lebih
        // besar dari kotak dan tanpa toleransi font menyusut sampai minimum.
        if (
          line.scrollWidth <= maxWidth + 2 &&
          line.offsetHeight <= height
        ) {
          break;
        }
        size *= 0.92;
        line.style.fontSize = `${Math.max(7, size)}px`;
        if (size <= 7) break;
      }
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [built]);

  if (!built) {
    return <div ref={boxRef} className="motionfx" aria-hidden />;
  }

  const fitKey = `${index}-${built.fx}-${built.layout}-${built.theme}`;

  const line = built.art ? (
    <div
      key={fitKey}
      ref={lineRef}
      className={cn(
        "fx-line",
        `fx-${built.fx}`,
        "fx-layout-art",
        `fx-layout-${built.layout}`,
      )}
    >
      {built.rows.map((row, ri) => (
        <div key={ri} className="fx-art-row">
          {row.map((word, wi) => (
            <FxWordSpan key={wi} word={word} />
          ))}
        </div>
      ))}
    </div>
  ) : (
    <div
      key={fitKey}
      ref={lineRef}
      className={cn("fx-line", `fx-${built.fx}`)}
    >
      {built.rows[0].map((word, wi) => (
        <Fragment key={wi}>
          {wi > 0 && " "}
          <FxWordSpan word={word} />
        </Fragment>
      ))}
    </div>
  );

  const content = built.pop ? (
    <div key={fitKey} className="ps-wrap">
      <span className="ps-burst">DUAR!</span>
      <span className="ps-tag">NOW SINGING</span>
      {line}
      <span className="ps-note">SEMENTARA ITU…</span>
      <span className="ps-cloud" />
    </div>
  ) : (
    line
  );

  return (
    <div
      ref={boxRef}
      className={cn(
        "motionfx",
        built.theme !== "off" && `theme-${built.theme}`,
      )}
      aria-hidden
    >
      {content}
    </div>
  );
}
