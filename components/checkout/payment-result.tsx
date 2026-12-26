"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { buttonClass } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { EmptyState, Skeleton } from "@/components/ui/misc";
import { cn } from "@/lib/cn";
import { formatToman } from "@/lib/format";
import { clearCart } from "@/stores/cart";
import { useHydrated } from "@/stores/create-store";
import { setOrderStatus, useOrder } from "@/stores/order";

const results: Record<
  "success" | "failed" | "pending",
  { icon: IconName; tone: string; title: string; text: string; href: string; action: string }
> = {
  success: {
    icon: "check",
    tone: "bg-success-tint text-success",
    title: "پرداخت موفق بود",
    text: "سفارش شما ثبت شد. شماره سفارش را نزد خود نگه دارید.",
    href: "/products",
    action: "ادامه خرید",
  },
  failed: {
    icon: "close",
    tone: "bg-danger-tint text-danger",
    title: "پرداخت ناموفق بود",
    text: "مبلغی دریافت نشد و سبد خرید شما حفظ شده است.",
    href: "/payment",
    action: "تلاش دوباره",
  },
  pending: {
    icon: "lock",
    tone: "bg-accent-tint text-accent-strong",
    title: "پرداخت در انتظار تأیید است",
    text: "نتیجه هنوز از بانک دریافت نشده است. پیش از پرداخت دوباره کمی صبر کنید.",
    href: "/account",
    action: "پیگیری سفارش",
  },
};

export function PaymentResult() {
  const value = useSearchParams().get("status");
  // The query string is only a simulation. A real result must come from server-side verification.
  const status = value === "success" || value === "failed" ? value : "pending";
  const hydrated = useHydrated();
  const order = useOrder();
  const orderId = order?.id;

  useEffect(() => {
    if (!orderId || status === "pending") return;
    setOrderStatus(status === "success" ? "paid" : "failed");
    if (status === "success") clearCart();
  }, [orderId, status]);

  if (!hydrated) return <Skeleton className="h-72" />;

  if (!order) {
    return (
      <EmptyState icon="search" title="سفارشی پیدا نشد" description="هنوز سفارشی ثبت نکرده‌اید.">
        <Link href="/products" className={buttonClass()}>
          دیدن محصولات
        </Link>
      </EmptyState>
    );
  }

  const result = results[status];
  return (
    <div
      role="status"
      className="mx-auto max-w-md animate-rise space-y-4 rounded-xl border border-line bg-surface p-8 text-center"
    >
      <span className={cn("mx-auto grid size-20 animate-pop place-items-center rounded-full", result.tone)}>
        <Icon name={result.icon} className="size-10" />
      </span>
      <h1 className="text-2xl font-black">{result.title}</h1>
      <p className="text-sm text-muted">{result.text}</p>
      <dl className="space-y-1 border-y border-dashed border-line py-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">شماره سفارش</dt>
          <dd className="font-bold">{order.id}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">مبلغ</dt>
          <dd className="font-bold">{formatToman(order.total)}</dd>
        </div>
      </dl>
      <Link href={result.href} className={`${buttonClass()} w-full`}>
        {result.action}
      </Link>
    </div>
  );
}
