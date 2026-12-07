"use client";

import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn(
        "flex items-center rounded-full border border-line bg-white p-0.5",
        className,
      )}
    >
      {(["id", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          aria-label={code === "id" ? "Bahasa Indonesia" : "English"}
          className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors",
            lang === code
              ? "bg-ink text-white"
              : "text-muted hover:text-ink",
          )}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
