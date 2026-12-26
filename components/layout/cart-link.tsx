"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { formatNumber } from "@/lib/format";
import { useCart } from "@/stores/cart";

export function CartLink() {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      aria-label={`سبد خرید، ${formatNumber(count)} کالا`}
      className="relative flex h-11 items-center gap-2 rounded-md border border-line px-3 text-sm font-bold text-ink hover:border-ink"
    >
      <Icon name="cart" />
      <span className="hidden whitespace-nowrap lg:inline">سبد خرید</span>
      {count > 0 && (
        <span
          key={count}
          className="absolute -top-2 -end-2 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-accent px-1 text-xs text-ink"
        >
          {formatNumber(count)}
        </span>
      )}
    </Link>
  );
}
