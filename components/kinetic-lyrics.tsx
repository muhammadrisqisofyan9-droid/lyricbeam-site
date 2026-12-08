"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type Size = "s" | "m" | "b" | "x";

type Row = {
  text: string;
  size: Size;
  indent: number;
  emphasis: boolean;
};

const KANIM = ["pop", "up", "left", "flip", "zoom"] as const;

const SIZE_UNITS: Record<Size, number> = {
  s: 0.5,
  m: 0.85,
  b: 1.3,
  x: 1.9,
};

/** Deterministic pseudo-random, port langsung dari `rnd()` di app Electron. */
const rnd = (n: number) => {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

/**
 * Port `kinBlock()` dari `renderer/app.js`:
 * - 5 pilihan layout (stack, tengah, tangga diagonal, kata kunci raksasa)
 * - kata terpanjang jadi emphasis
 * - tiap span punya animasi masuk yang beda
 */
function buildBlock(text: string, n: number) {
  const layout = Math.floor(rnd(n) * 5);
  const anim = KANIM[Math.floor(rnd(n + 7) * KANIM.length)];
  const tilt = `${((rnd(n + 3) - 0.5) * 8).toFixed(1)}deg`;
  const words = text.split(/\s+/).filter(Boolean);

  let emphasisIndex = 0;
  words.forEach((word, i) => {
    if (word.length > words[emphasisIndex].length) emphasisIndex = i;
  });

  const rows: Row[] = [];

  if (words.length === 1) {
    rows.push({ text: words[0], size: "x", indent: 0, emphasis: true });
  } else if (layout === 0 || layout === 1) {
    // Baris kecil berpasangan, lalu kata terakhir dibikin besar.
    for (let i = 0; i < words.length - 1; i += 2) {
      rows.push({
        text: words.slice(i, Math.min(i + 2, words.length - 1)).join(" "),
        size: "s",
        indent: 0,
        emphasis: false,
      });
    }
    const last = words[words.length - 1];
    rows.push({
      text: last,
      size: "b",
      indent: 0,
      emphasis: last.length >= 4,
    });
  } else if (layout === 2) {
    // Tiap kata satu baris, kata terpanjang raksasa.
    words.forEach((word, i) => {
      rows.push({
        text: word,
        size: i === emphasisIndex ? "x" : "m",
        indent: 0,
        emphasis: i === emphasisIndex,
      });
    });
  } else if (layout === 3) {
    // Tangga diagonal.
    words.forEach((word, i) => {
      rows.push({
        text: word,
        size: i % 2 ? "m" : "b",
        indent: i * 0.5,
        emphasis: i === emphasisIndex,
      });
    });
  } else {
    // Kata kunci raksasa, sisanya kecil di atas/bawah.
    const pre = words.slice(0, emphasisIndex).join(" ");
    const post = words.slice(emphasisIndex + 1).join(" ");
    if (pre) rows.push({ text: pre, size: "s", indent: 0, emphasis: false });
    rows.push({
      text: words[emphasisIndex],
      size: "x",
      indent: 0,
      emphasis: true,
    });
    if (post) rows.push({ text: post, size: "s", indent: 0.4, emphasis: false });
  }

  // Baris kinetic bisa sangat tinggi (mis. satu kata per baris). `units`
  // dipakai CSS untuk mengecilkan blok lewat cqh supaya tetap muat.
  const units = rows.reduce((sum, row) => sum + SIZE_UNITS[row.size], 0) * 0.92;
  const fit = Math.round(Math.max(0.56, Math.min(1, 9 / units)) * 1000) / 1000;

  return { anim, fit, layout: layout === 4 ? 0 : layout, rows, tilt, units };
}
type KineticLyricsProps = {
  lines: string[];
  index: number;
};

export function KineticLyrics({ lines, index }: KineticLyricsProps) {
  const current = Math.max(0, index);
  const previous = current - 1;
  const hasCurrent = Boolean(lines[current]);
  const hasPrevious = previous >= 0 && Boolean(lines[previous]);

  return (
    <div className="kinetic-stage" aria-hidden>
      {hasPrevious && (
        <KineticBlock key={`prev-${previous}`} text={lines[previous]} index={previous} state="prev" />
      )}
      {hasCurrent && (
        <KineticBlock key={`cur-${current}`} text={lines[current]} index={current} state="cur" />
      )}
    </div>
  );
}

function KineticBlock({
  text,
  index,
  state,
}: {
  text: string;
  index: number;
  state: "cur" | "prev";
}) {
  const block = buildBlock(text, index);

  return (
    <div
      className={cn("kin-block", `kin-l${block.layout}`, `kin-${state}`)}
      style={
        {
          "--tilt": block.tilt,
          "--fit": block.fit,
          "--units": block.units,
        } as CSSProperties
      }
    >
      {block.rows.map((row, i) => (
        <span
          key={`${row.text}-${i}`}
          className={cn(
            `kin-${row.size}`,
            `kin-a-${block.anim}`,
            row.emphasis && "kin-e",
          )}
          style={{
            animationDelay: `${i * 90}ms`,
            marginLeft: row.indent ? `${row.indent}em` : undefined,
          }}
        >
          {row.text}
        </span>
      ))}
    </div>
  );
}
