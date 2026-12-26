import { Suspense } from "react";
import { Catalog } from "@/components/catalog/catalog";
import { CatalogFallback } from "@/components/catalog/catalog-fallback";
import { Breadcrumbs } from "@/components/ui/misc";
import { pageMetadata } from "@/lib/seo";
import { products } from "@/data/products";

export const metadata = pageMetadata({
  title: "همه محصولات",
  description: "خرید آنلاین قطعات موبایل نو، استوک و کارکرده با فیلتر برند، مدل گوشی و قیمت.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="shell">
      <Breadcrumbs items={[{ label: "خانه", href: "/" }, { label: "محصولات" }]} />
      <h1 className="mb-6 text-2xl font-black">همه محصولات</h1>
      <Suspense fallback={<CatalogFallback products={products} />}>
        <Catalog />
      </Suspense>
    </div>
  );
}
