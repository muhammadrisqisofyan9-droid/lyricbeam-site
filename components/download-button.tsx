import { Download } from "lucide-react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

type DownloadButtonProps = {
  label: string;
  className?: string;
  variant?: "solid" | "ghost";
};

export function DownloadButton({
  label,
  className,
  variant = "solid",
}: DownloadButtonProps) {
  return (
    <a
      href={SITE.downloadUrl}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
        variant === "solid"
          ? "bg-accent px-6 py-3.5 text-white shadow-[0_14px_34px_-14px_rgba(47,107,255,.9)] hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-[0_18px_40px_-14px_rgba(47,107,255,.85)]"
          : "border border-line bg-white px-5 py-2.5 text-ink hover:border-ink/20 hover:bg-surface",
        className,
      )}
    >
      <Download
        className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
        aria-hidden
      />
      {label}
    </a>
  );
}
