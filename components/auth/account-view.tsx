"use client";

import Link from "next/link";
import { Button, buttonClass } from "@/components/ui/button";
import { EmptyState, Skeleton } from "@/components/ui/misc";
import { formatNumber, formatToman, toPersianDigits } from "@/lib/format";
import { useHydrated } from "@/stores/create-store";
import { useOrder } from "@/stores/order";
import { saveSession, useSession } from "@/stores/session";

const statusLabels = {
  "awaiting-payment": "در انتظار پرداخت",
  paid: "پرداخت‌شده",
  failed: "پرداخت ناموفق",
};

export function AccountView() {
  const hydrated = useHydrated();
  const session = useSession();
  const order = useOrder();

  if (!hydrated) return <Skeleton className="h-64" />;

  return (
    <div className="grid items-start gap-6 md:grid-cols-[1fr_1.5fr]">
      {session?.verified ? (
        <section className="space-y-3 rounded-lg border border-line bg-surface p-5">
          <h2 className="font-extrabold">{session.name || "کاربر آیفونیا"}</h2>
          <p className="text-sm text-muted">
            <bdi>{toPersianDigits(session.mobile)}</bdi>
          </p>
          <Button variant="outline" size="sm" onClick={() => saveSession(null)}>
            خروج از حساب
          </Button>
        </section>
      ) : (
        <EmptyState
          icon="user"
          title="وارد حساب نشده‌اید"
          description="خرید بدون حساب هم ممکن است."
        >
          <Link href="/login" className={buttonClass()}>
            ورود یا ثبت‌نام
          </Link>
        </EmptyState>
      )}
      <section className="rounded-lg border border-line bg-surface p-5">
        <h2 className="mb-3 font-extrabold">آخرین سفارش این مرورگر</h2>
        {order ? (
          <div className="space-y-3 text-sm">
            <p className="flex flex-wrap justify-between gap-2">
              <span className="font-bold">{order.id}</span>
              <span className="rounded-sm bg-sunken px-2">{statusLabels[order.status]}</span>
            </p>
            <ul className="list-inside list-disc text-muted">
              {order.items.map((item) => (
                <li key={item.productId}>
                  {item.title} × {formatNumber(item.quantity)}
                </li>
              ))}
            </ul>
            <p className="font-extrabold text-ink">{formatToman(order.total)}</p>
            {order.status !== "paid" && (
              <Link href="/payment" className={buttonClass({ size: "sm" })}>
                پرداخت سفارش
              </Link>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted">هنوز سفارشی ثبت نشده است.</p>
        )}
      </section>
    </div>
  );
}
