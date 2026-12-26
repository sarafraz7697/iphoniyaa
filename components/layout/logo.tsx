import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="آیفونیا، صفحه اصلی">
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-9">
        <rect width="32" height="32" rx="8" className="fill-brand" />
        <rect x="10" y="6" width="12" height="20" rx="3" fill="none" stroke="#fff" strokeWidth="2" />
        <rect x="18" y="18" width="9" height="9" rx="2" className="fill-accent" />
      </svg>
      <span className={cn("text-xl font-black", light ? "text-white" : "text-ink")}>آیفونیا</span>
    </Link>
  );
}
