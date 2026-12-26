import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/misc";

export default function NotFound() {
  return (
    <div className="shell py-12">
      <EmptyState
        icon="search"
        title="این صفحه پیدا نشد"
        description="نشانی را بررسی کنید یا از فهرست محصولات قطعه موردنظر را پیدا کنید."
      >
        <Link href="/products" className={buttonClass()}>
          دیدن محصولات
        </Link>
      </EmptyState>
    </div>
  );
}
