import { getProductById } from "@/lib/catalog";
import type { CartLine, Product } from "@/types";

export const MAX_PER_LINE = 10;

export function maxQuantity(product: Product): number {
  return Math.min(product.stock, MAX_PER_LINE);
}

/** Sets a line's quantity, clamped to stock. A quantity of zero removes the line. */
export function setLine(lines: CartLine[], productId: string, quantity: number): CartLine[] {
  const product = getProductById(productId);
  const next = product ? Math.max(0, Math.min(quantity, maxQuantity(product))) : 0;
  if (next === 0) return lines.filter((line) => line.productId !== productId);
  if (!lines.some((line) => line.productId === productId)) {
    return [...lines, { productId, quantity: next }];
  }
  return lines.map((line) => (line.productId === productId ? { ...line, quantity: next } : line));
}

export type CartItem = { product: Product; quantity: number; lineTotal: number };

export function resolveCart(lines: CartLine[]) {
  const items: CartItem[] = lines.flatMap(({ productId, quantity }) => {
    const product = getProductById(productId);
    if (!product || product.stock === 0) return [];
    const count = Math.min(quantity, maxQuantity(product));
    return [{ product, quantity: count, lineTotal: product.price * count }];
  });
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const savings = items.reduce(
    (sum, { product, quantity }) =>
      sum + Math.max(0, (product.compareAt ?? product.price) - product.price) * quantity,
    0,
  );
  return { items, count, subtotal, savings };
}

/** Placeholder rule until a shipping service exists. */
export function shippingCost(subtotal: number): number {
  return subtotal === 0 || subtotal >= 5_000_000 ? 0 : 90_000;
}
