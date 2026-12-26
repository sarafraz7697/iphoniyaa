import { CartView } from "@/components/cart/cart-view";
import { Breadcrumbs } from "@/components/ui/misc";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "سبد خرید",
  description: "سبد خرید شما در آیفونیا.",
  path: "/cart",
  index: false,
});

export default function CartPage() {
  return (
    <div className="shell">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "سبد خرید" }]} />
      <h1 className="mb-6 text-2xl font-black">سبد خرید</h1>
      <CartView />
    </div>
  );
}
