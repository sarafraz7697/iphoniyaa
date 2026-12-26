"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { OrderSummary } from "@/components/cart/order-summary";
import { Button, buttonClass } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { TextArea, TextField } from "@/components/ui/field";
import { EmptyState, Skeleton } from "@/components/ui/misc";
import { citiesOf, provinces } from "@/data/locations";
import { shippingCost } from "@/lib/cart";
import {
  normalizeMobile,
  validateMobile,
  validatePostalCode,
  validateRequired,
} from "@/lib/validation";
import { createOrder } from "@/services/orders";
import { useCart } from "@/stores/cart";
import { useHydrated } from "@/stores/create-store";
import { saveOrder } from "@/stores/order";
import type { Customer } from "@/types";

const toOption = (name: string) => ({ value: name, label: name });
const provinceOptions = provinces.map(toOption);

type Errors = Partial<Record<keyof Customer, string>>;

function validate(customer: Customer): Errors {
  const errors: Errors = {
    buyerName: validateRequired(customer.buyerName, "نام و نام خانوادگی", 3),
    mobile: validateMobile(customer.mobile),
    recipientName: validateRequired(customer.recipientName, "نام گیرنده", 3),
    province: provinces.includes(customer.province) ? undefined : "استان را انتخاب کنید.",
    city: citiesOf(customer.province).includes(customer.city)
      ? undefined
      : "شهر را انتخاب کنید.",
    address: validateRequired(customer.address, "نشانی", 10),
    postalCode: validatePostalCode(customer.postalCode),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
}

export function CheckoutForm() {
  const router = useRouter();
  const hydrated = useHydrated();
  const { items, subtotal, savings } = useCart();
  const [errors, setErrors] = useState<Errors>({});
  const [place, setPlace] = useState({ province: "", city: "" });

  if (!hydrated) return <Skeleton className="h-96" />;

  if (items.length === 0) {
    return (
      <EmptyState
        icon="cart"
        title="چیزی برای تسویه وجود ندارد"
        description="ابتدا قطعه‌ای به سبد خرید اضافه کنید."
      >
        <Link href="/products" className={buttonClass()}>
          دیدن محصولات
        </Link>
      </EmptyState>
    );
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: keyof Customer) => String(data.get(name) ?? "").trim();
    const customer: Customer = {
      buyerName: read("buyerName"),
      recipientName: read("recipientName"),
      mobile: normalizeMobile(read("mobile")),
      province: place.province,
      city: place.city,
      address: read("address"),
      postalCode: read("postalCode"),
      note: read("note"),
    };
    const next = validate(customer);
    setErrors(next);
    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    saveOrder(createOrder(customer, items));
    router.push("/payment");
  }

  const section = "grid gap-4 rounded-lg border border-line bg-surface p-4 md:grid-cols-2 md:p-6";

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
      <form id="checkout" noValidate onSubmit={submit} className="space-y-4">
        <p className="rounded-md bg-brand-tint px-4 py-3 text-sm text-brand-strong">
          خرید مهمان: بدون ثبت‌نام سفارش دهید.
        </p>
        <fieldset className={section}>
          <legend className="sr-only">اطلاعات خریدار</legend>
          <h2 className="font-extrabold md:col-span-2">اطلاعات خریدار</h2>
          <TextField label="نام و نام خانوادگی" name="buyerName" autoComplete="name" error={errors.buyerName} />
          <TextField
            label="شماره موبایل"
            name="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="۰۹۱۲۰۰۰۰۰۰۰"
            error={errors.mobile}
          />
        </fieldset>
        <fieldset className={section}>
          <legend className="sr-only">نشانی ارسال</legend>
          <h2 className="font-extrabold md:col-span-2">نشانی ارسال</h2>
          <TextField label="نام گیرنده" name="recipientName" error={errors.recipientName} />
          <TextField label="کد پستی" name="postalCode" inputMode="numeric" error={errors.postalCode} />
          <Combobox
            label="استان"
            name="province"
            placeholder="نام استان را بنویسید"
            options={provinceOptions}
            value={place.province}
            error={errors.province}
            onChange={(province) => {
              setPlace({ province, city: "" });
              setErrors((current) => ({ ...current, province: undefined }));
            }}
          />
          <Combobox
            label="شهر"
            name="city"
            placeholder={place.province ? "نام شهر را بنویسید" : "ابتدا استان را انتخاب کنید"}
            options={citiesOf(place.province).map(toOption)}
            value={place.city}
            disabled={!place.province}
            error={errors.city}
            onChange={(city) => {
              setPlace((current) => ({ ...current, city }));
              setErrors((current) => ({ ...current, city: undefined }));
            }}
          />
          <TextArea label="نشانی کامل" name="address" className="md:col-span-2" error={errors.address} />
          <TextArea label="توضیح سفارش (اختیاری)" name="note" className="md:col-span-2" />
        </fieldset>
      </form>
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
        <Button type="submit" form="checkout" size="lg" className="w-full">
          تأیید سفارش و انتخاب پرداخت
        </Button>
      </OrderSummary>
    </div>
  );
}
