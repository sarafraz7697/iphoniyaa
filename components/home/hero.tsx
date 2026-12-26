"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PartArt } from "@/components/product/part-art";
import { Button, buttonClass } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { products } from "@/data/products";

const brands = [...new Set(products.filter((p) => p.models.length).map((p) => p.brand))];

/** Hero with the fastest path to a compatible part: brand, then model. */
export function Hero() {
  const router = useRouter();
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const models = [
    ...new Set(products.filter((p) => p.brand === brand).flatMap((p) => p.models)),
  ].sort((a, b) => a.localeCompare(b, "fa", { numeric: true }));

  return (
    <section className="bg-ink text-white">
      <div className="shell grid items-center gap-8 py-10 lg:grid-cols-[1.15fr_1fr] lg:py-16">
        <div className="relative z-20 animate-rise space-y-5">
          <h1 className="space-y-4 text-3xl font-black text-white md:text-5xl md:leading-[1.4]">
            <span className="flex items-center gap-2 text-sm font-bold text-accent">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              خرید قطعات موبایل نو، استوک و کارکرده
            </span>
            <span className="block">قطعه‌ای که دقیقاً به گوشی شما می‌خورد</span>
          </h1>
          <p className="max-w-lg text-white/70">
            وضعیت هر قطعه و مدل‌های سازگار آن پیش از خرید مشخص است. مدل گوشی را انتخاب کنید.
          </p>
          <form
            className="grid gap-2 rounded-lg bg-canvas p-3 text-text sm:grid-cols-[1fr_1fr_auto]"
            onSubmit={(event) => {
              event.preventDefault();
              router.push(`/products?${new URLSearchParams({ brand, model })}`);
            }}
          >
            <Combobox
              label="برند گوشی"
              hideLabel
              placeholder="برند گوشی"
              options={brands.map((name) => ({ value: name, label: name }))}
              value={brand}
              onChange={(next) => {
                setBrand(next);
                setModel("");
              }}
            />
            <Combobox
              label="مدل گوشی"
              hideLabel
              placeholder="مدل گوشی"
              options={models.map((name) => ({ value: name, label: name }))}
              value={model}
              disabled={!brand}
              onChange={setModel}
            />
            <Button type="submit" disabled={!model}>
              نمایش قطعات
            </Button>
          </form>
        </div>
        <div className="relative mx-auto hidden aspect-[5/4] w-full max-w-md sm:block">
          <div className="absolute end-0 top-0 h-[88%] w-[62%] overflow-hidden rounded-xl">
            <PartArt kind="screen" />
          </div>
          <div className="absolute bottom-0 start-0 h-[48%] w-[42%] overflow-hidden rounded-xl shadow-overlay">
            <PartArt kind="camera" />
          </div>
          <Link
            href="/category/screen"
            className={`${buttonClass({ variant: "accent", size: "sm" })} absolute bottom-6 end-4`}
          >
            تاچ و ال‌سی‌دی
          </Link>
        </div>
      </div>
    </section>
  );
}
