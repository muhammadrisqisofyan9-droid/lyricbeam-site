import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="#top"
      aria-label="Lyricbeam — kembali ke atas"
      className={cn("group flex items-center gap-2.5", className)}
    >
      <span className="relative flex size-9 items-center justify-center overflow-hidden rounded-[11px] shadow-[0_6px_18px_-8px_rgba(47,107,255,.8)] ring-1 ring-black/5 transition-transform group-hover:-rotate-3">
        <Image
          src="/icon.png"
          alt=""
          width={36}
          height={36}
          className="size-9 object-cover"
          priority
        />
      </span>
      <span className="hidden text-[17px] font-semibold tracking-tight text-ink min-[380px]:inline">
        Lyricbeam
      </span>
    </Link>
  );
}
