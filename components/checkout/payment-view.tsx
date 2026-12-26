"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { OrderSummary } from "@/components/cart/order-summary";
import { Button, buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { EmptyState, Skeleton } from "@/components/ui/misc";
import { formatToman } from "@/lib/format";
import { paymentGateway } from "@/services/mock";
import { useHydrated } from "@/stores/create-store";
import { useOrder } from "@/stores/order";

const outcomes = [
  { value: "success", label: "پرداخت موفق" },
  { value: "failed", label: "پرداخت ناموفق" },
  { value: "pending", label: "در انتظار تأیید" },
];

export function PaymentView() {
  const router = useRouter();
  const hydrated = useHydrated();
  const order = useOrder();
  const [outcome, setOutcome] = useState("success");
  const [busy, setBusy] = useState(false);

  if (!hydrated) return <Skeleton className="h-80" />;

  if (!order || order.status === "paid") {
    return (
      <EmptyState
        icon="lock"
        title="سفارشی در انتظار پرداخت نیست"
        description="برای پرداخت ابتدا سفارش خود را ثبت کنید."
      >
        <Link href="/cart" className={buttonClass()}>
          رفتن به سبد خرید
        </Link>
      </EmptyState>
    );
  }

  async function pay() {
    if (!order) return;
    setBusy(true);
    const { redirectUrl } = await paymentGateway.requestPayment({
      orderId: order.id,
      amount: order.total,
      mobile: order.customer.mobile,
    });
    router.push(`${redirectUrl}?status=${outcome}`);
    // Next.js keeps this page mounted while hidden, so leave it ready for a retry.
    setBusy(false);
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-4">
        <section className="rounded-lg border border-line bg-surface p-4 text-sm md:p-6">
          <h2 className="mb-2 font-extrabold">پیش‌فاکتور {order.id}</h2>
          <p>
            گیرنده: {order.customer.recipientName}
            <br />
            نشانی: {order.customer.province}، {order.customer.city}، {order.customer.address}
          </p>
          <Link href="/checkout" className="text-brand">
            ویرایش اطلاعات
          </Link>
        </section>
        <fieldset className="rounded-lg border border-line bg-surface p-4 md:p-6">
          <legend className="sr-only">روش پرداخت</legend>
          <h2 className="mb-3 font-extrabold">روش پرداخت</h2>
          <label className="flex cursor-pointer items-center gap-3 rounded-md border-2 border-brand bg-brand-tint p-4">
            <input type="radio" name="method" defaultChecked className="size-4 accent-brand" />
            <span className="flex-1">
              <span className="block font-bold text-ink">پرداخت آنلاین زرین‌پال</span>
              <span className="text-xs text-muted">با تمام کارت‌های عضو شتاب</span>
            </span>
            <Icon name="lock" className="size-6 text-brand" />
          </label>
        </fieldset>
        <fieldset className="rounded-lg border border-dashed border-muted/50 p-4 text-sm">
          <legend className="px-2 font-bold text-ink">شبیه‌ساز (نسخه نمایشی)</legend>
          <p className="mb-2 text-muted">پولی جابه‌جا نمی‌شود. نتیجه پرداخت را انتخاب کنید.</p>
          <div className="flex flex-wrap gap-4">
            {outcomes.map((item) => (
              <label key={item.value} className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="outcome"
                  className="accent-brand"
                  checked={outcome === item.value}
                  onChange={() => setOutcome(item.value)}
                />
                {item.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <OrderSummary
        items={order.items.map((item) => ({
          id: item.productId,
          title: item.title,
          quantity: item.quantity,
          total: item.unitPrice * item.quantity,
        }))}
        subtotal={order.subtotal}
        shipping={order.shipping}
      >
        <Button size="lg" className="w-full" disabled={busy} onClick={pay}>
          {busy ? "در حال اتصال به درگاه…" : `پرداخت ${formatToman(order.total)}`}
        </Button>
      </OrderSummary>
    </div>
  );
}
