import { shippingCost, type CartItem } from "@/lib/cart";
import type { Customer, Order } from "@/types";

/**
 * Builds the pre-invoice on the client.
 * A real backend must recalculate every price and stock level itself.
 */
export function createOrder(customer: Customer, items: CartItem[]): Order {
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = shippingCost(subtotal);
  return {
    id: `IP${Date.now().toString().slice(-8)}`,
    createdAt: new Date().toISOString(),
    customer,
    items: items.map(({ product, quantity }) => ({
      productId: product.id,
      title: product.title,
      unitPrice: product.price,
      quantity,
    })),
    subtotal,
    shipping,
    total: subtotal + shipping,
    status: "awaiting-payment",
  };
}
