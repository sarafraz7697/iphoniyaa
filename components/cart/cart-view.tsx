"use client";

import Link from "next/link";
import { OrderSummary } from "@/components/cart/order-summary";
import { ConditionBadge } from "@/components/product/badges";
import { PartArt } from "@/components/product/part-art";
import { QuantityStepper } from "@/components/product/quantity";
import { buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { EmptyState, Skeleton } from "@/components/ui/misc";
import { maxQuantity, shippingCost } from "@/lib/cart";
import { formatToman } from "@/lib/format";
import { setQuantity, useCart } from "@/stores/cart";
import { useHydrated } from "@/stores/create-store";

export function CartView() {
  const hydrated = useHydrated();
  const { items, subtotal, savings } = useCart();

  if (!hydrated) return <Skeleton className="h-64" />;

  if (items.length === 0) {
    return (
      <EmptyState
        icon="cart"
        title="سبد خرید شما خالی است"
        description="قطعه موردنیاز را پیدا کنید و به سبد اضافه کنید. برای خرید نیازی به ثبت‌نام نیست."
      >
        <Link href="/products" className={buttonClass()}>
          شروع خرید
        </Link>
      </EmptyState>
    );
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
      <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
        {items.map(({ product, quantity, lineTotal }) => (
          <li key={product.id} className="flex gap-3 p-3 md:gap-4 md:p-4">
            <span className="size-20 shrink-0 overflow-hidden rounded-md md:size-28">
              <PartArt kind={product.kind} condition={product.condition} />
            </span>
            <div className="min-w-0 flex-1 space-y-2">
              <h2 className="text-sm font-bold">
                <Link href={`/product/${product.slug}`} className="hover:text-brand">
                  {product.title}
                </Link>
              </h2>
              <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
                <ConditionBadge condition={product.condition} />
                {product.brand}
                <span>قیمت واحد: {formatToman(product.price)}</span>
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <QuantityStepper
                  value={quantity}
                  max={maxQuantity(product)}
                  onChange={(value) => setQuantity(product.id, value)}
                  label={product.title}
                />
                <button
                  type="button"
                  onClick={() => setQuantity(product.id, 0)}
                  className="flex items-center gap-1 text-xs text-danger"
                >
                  <Icon name="trash" className="size-4" />
                  حذف
                </button>
                <strong className="ms-auto text-ink">{formatToman(lineTotal)}</strong>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <OrderSummary
        items={items.map((item) => ({
          id: item.product.id,
          title: item.product.title,
          quantity: item.quantity,
          total: item.lineTotal,
        }))}
        subtotal={subtotal}
        shipping={shippingCost(subtotal)}
        savings={savings}
      >
        <Link href="/checkout" className={`${buttonClass({ size: "lg" })} w-full`}>
          ادامه و ثبت اطلاعات
        </Link>
      </OrderSummary>
    </div>
  );
}
