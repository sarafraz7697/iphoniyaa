"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PartArt } from "@/components/product/part-art";
import { Icon } from "@/components/ui/icon";
import { searchProducts } from "@/lib/catalog";
import { formatToman } from "@/lib/format";

export function SearchBox() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const results = query.trim().length > 1 ? searchProducts(query).slice(0, 5) : [];
  const expanded = open && query.trim().length > 1;

  return (
    <form
      role="search"
      className="relative w-full"
      onSubmit={(event) => {
        event.preventDefault();
        setOpen(false);
        router.push(`/products?q=${encodeURIComponent(query.trim())}`);
      }}
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <label className="flex h-11 items-center gap-2 rounded-md bg-canvas ps-3 pe-1 text-muted focus-within:outline-2 focus-within:outline-brand">
        <Icon name="search" />
        <span className="sr-only">جست‌وجوی قطعه</span>
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="نام قطعه یا مدل گوشی…"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none"
        />
        <button type="submit" className="h-9 rounded-sm bg-ink px-4 text-sm font-bold text-white">
          بگرد
        </button>
      </label>
      {expanded && (
        <div className="absolute inset-x-0 top-full z-40 mt-2 animate-rise overflow-hidden rounded-lg border border-line bg-surface shadow-overlay">
          {results.length === 0 ? (
            <p className="p-4 text-sm text-muted">قطعه‌ای با این عبارت پیدا نشد.</p>
          ) : (
            <ul>
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-canvas"
                  >
                    <span className="size-11 shrink-0 overflow-hidden rounded-sm">
                      <PartArt kind={product.kind} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-ink">{product.title}</span>
                      <span className="text-xs text-muted">{formatToman(product.price)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </form>
  );
}
