import { Suspense } from "react";
import { PaymentResult } from "@/components/checkout/payment-result";
import { Skeleton } from "@/components/ui/misc";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "نتیجه پرداخت",
  description: "نتیجه پرداخت سفارش.",
  path: "/payment/result",
  index: false,
});

export default function PaymentResultPage() {
  return (
    <div className="shell py-12">
      <Suspense fallback={<Skeleton className="h-72" />}>
        <PaymentResult />
      </Suspense>
    </div>
  );
}
