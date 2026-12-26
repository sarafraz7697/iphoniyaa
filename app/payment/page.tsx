import { PaymentView } from "@/components/checkout/payment-view";
import { Breadcrumbs } from "@/components/ui/misc";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "انتخاب روش پرداخت",
  description: "انتخاب روش پرداخت سفارش.",
  path: "/payment",
  index: false,
});

export default function PaymentPage() {
  return (
    <div className="shell">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "انتخاب روش پرداخت" }]} />
      <h1 className="mb-6 text-2xl font-black">انتخاب روش پرداخت</h1>
      <PaymentView />
    </div>
  );
}
