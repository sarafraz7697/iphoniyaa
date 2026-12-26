"use client";

import { useState } from "react";
import { AddToCartButton } from "@/components/cart/add-button";
import { Price } from "@/components/product/badges";
import { QuantityStepper } from "@/components/product/quantity";
import { maxQuantity } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";
import type { Product } from "@/types";

export function PurchasePanel({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const max = Math.max(1, maxQuantity(product));
  const status =
    product.stock === 0
      ? "ناموجود"
      : product.stock <= 3
        ? `تنها ${formatNumber(product.stock)} عدد در انبار`
        : "موجود در انبار";

  return (
    <div className="space-y-4 rounded-lg border border-line bg-surface p-4 md:p-5">
      <p
        className={cn(
          "flex items-center gap-2 text-sm font-bold",
          product.stock === 0 ? "text-danger" : product.stock <= 3 ? "text-accent-strong" : "text-success",
        )}
      >
        <span aria-hidden="true" className="size-2 rounded-full bg-current" />
        {status}
      </p>
      <Price product={product} large />
      <div className="flex flex-wrap items-center gap-3">
        {product.stock > 0 && (
          <QuantityStepper value={quantity} max={max} onChange={setQuantity} label={product.title} />
        )}
        <AddToCartButton product={product} quantity={quantity} size="lg" className="min-w-52 flex-1" />
      </div>
    </div>
  );
}
