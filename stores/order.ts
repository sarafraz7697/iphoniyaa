import { createStore } from "@/stores/create-store";
import type { Order } from "@/types";

const store = createStore<Order | null>("iphoniyaa.order", null, (value) => {
  const order = value as Order | null;
  return Boolean(order && typeof order.id === "string" && Array.isArray(order.items));
});

export const useOrder = store.useStore;
export const saveOrder = store.set;

export function setOrderStatus(status: Order["status"]) {
  const order = store.get();
  if (order) store.set({ ...order, status });
}
