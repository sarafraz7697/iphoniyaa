import { ProductGrid } from "@/components/product/product-card";
import { sortProducts } from "@/lib/catalog";
import type { Product } from "@/types";

/**
 * Server-rendered product list shown until the interactive catalog loads.
 * It puts real product links in the HTML for search engines.
 */
export function CatalogFallback({ products }: { products: Product[] }) {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[15rem_1fr]">
      <div className="hidden lg:block" />
      <ProductGrid products={sortProducts(products, "popular")} className="lg:grid-cols-3 xl:grid-cols-4" />
    </div>
  );
}
