"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { MockWindow } from "@/components/mock-window";

export function HeroPlayer() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const total = t.demo.lyrics.length;

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, 2600);
    return () => window.clearInterval(id);
  }, [total]);

  return (
    <MockWindow
      lines={t.demo.lyrics}
      index={index}
      anim="scroll3d"
      track={t.demo.track}
      artist={t.demo.artist}
      className="aspect-[4/3] w-full sm:aspect-[5/4]"
    />
  );
}
