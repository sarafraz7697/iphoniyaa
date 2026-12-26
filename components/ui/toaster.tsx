"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { useToast } from "@/stores/toast";

export function Toaster() {
  const toast = useToast();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-4 z-50">
      {toast && (
        <div
          key={toast.id}
          className="pointer-events-auto mx-auto flex w-fit max-w-full animate-rise items-center gap-3 rounded-lg bg-ink py-3 pe-4 ps-3 text-sm text-white shadow-overlay"
        >
          <span className="grid size-7 shrink-0 animate-pop place-items-center rounded-full bg-success">
            <Icon name="check" className="size-4" />
          </span>
          {toast.message}
          <Link href="/cart" className="shrink-0 font-bold text-accent">
            دیدن سبد
          </Link>
        </div>
      )}
    </div>
  );
}
