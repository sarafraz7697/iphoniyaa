"use client";

import { Button, type ButtonStyle } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { maxQuantity } from "@/lib/cart";
import { addToCart, useCart } from "@/stores/cart";
import { showToast } from "@/stores/toast";
import type { Product } from "@/types";

export function AddToCartButton({
  product,
  quantity = 1,
  compact = false,
  className,
  size,
}: {
  product: Product;
  quantity?: number;
  compact?: boolean;
  className?: string;
  size?: ButtonStyle["size"];
}) {
  const { items } = useCart();
  const inCart = items.find((item) => item.product.id === product.id)?.quantity ?? 0;
  const soldOut = product.stock === 0;
  const full = !soldOut && inCart >= maxQuantity(product);
  const label = soldOut ? "ناموجود" : full ? "حداکثر موجودی" : "افزودن به سبد";

  return (
    <Button
      size={compact ? "sm" : size}
      variant={compact ? "outline" : "primary"}
      className={className}
      disabled={soldOut || full}
      aria-label={compact ? `${label}: ${product.title}` : undefined}
      title={compact ? label : undefined}
      onClick={() => {
        addToCart(product.id, quantity);
        showToast("به سبد خرید اضافه شد.");
      }}
    >
      <Icon name={compact ? "plus" : "cart"} className="size-4" />
      {!compact && label}
    </Button>
  );
}
