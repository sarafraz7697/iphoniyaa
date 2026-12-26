"use client";

import { useState } from "react";
import { PartArt } from "@/components/product/part-art";
import { cn } from "@/lib/cn";
import type { Product } from "@/types";

const views = ["نمای کامل", "جزئیات", "نمای زاویه‌دار"];

export function Gallery({ product }: { product: Product }) {
  const [view, setView] = useState(0);
  return (
    <div className="space-y-3">
      <div
        role="img"
        aria-label={`${product.title}، ${views[view]} (تصویر ترسیمی)`}
        className="aspect-square overflow-hidden rounded-xl border border-line"
      >
        <div key={view} className="h-full animate-rise">
          <PartArt kind={product.kind} condition={product.condition} view={view} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {views.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            aria-pressed={view === index}
            onClick={() => setView(index)}
            className={cn(
              "aspect-square overflow-hidden rounded-md border-2 transition-colors",
              view === index ? "border-brand" : "border-line hover:border-ink",
            )}
          >
            <PartArt kind={product.kind} condition={product.condition} view={index} />
          </button>
        ))}
      </div>
    </div>
  );
}
