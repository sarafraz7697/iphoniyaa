import { resolveCart, setLine } from "@/lib/cart";
import { createStore } from "@/stores/create-store";
import type { CartLine } from "@/types";

const store = createStore<CartLine[]>(
  "iphoniyaa.cart",
  [],
  (value) =>
    Array.isArray(value) &&
    value.every(
      (line) => typeof line?.productId === "string" && Number.isInteger(line?.quantity),
    ),
);

export function useCart() {
  return resolveCart(store.useStore());
}

export function setQuantity(productId: string, quantity: number) {
  store.set(setLine(store.get(), productId, quantity));
}

export function addToCart(productId: string, quantity = 1) {
  const current = store.get().find((line) => line.productId === productId)?.quantity ?? 0;
  setQuantity(productId, current + quantity);
}

export function clearCart() {
  store.set([]);
}
