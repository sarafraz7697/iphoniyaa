import { CheckoutForm } from "@/components/checkout/checkout-form";
import { Breadcrumbs } from "@/components/ui/misc";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "تسویه حساب و پیش‌فاکتور",
  description: "ثبت اطلاعات و پیش‌فاکتور سفارش.",
  path: "/checkout",
  index: false,
});

export default function CheckoutPage() {
  return (
    <div className="shell">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "تسویه حساب و پیش‌فاکتور" }]} />
      <h1 className="mb-6 text-2xl font-black">تسویه حساب و پیش‌فاکتور</h1>
      <CheckoutForm />
    </div>
  );
}
