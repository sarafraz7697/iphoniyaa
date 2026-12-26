import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Catalog } from "@/components/catalog/catalog";
import { CatalogFallback } from "@/components/catalog/catalog-fallback";
import { Breadcrumbs } from "@/components/ui/misc";
import { categories, getCategory } from "@/data/categories";
import { pageMetadata } from "@/lib/seo";
import { products } from "@/data/products";

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/category/[slug]">): Promise<Metadata> {
  const category = getCategory((await params).slug);
  if (!category) return {};
  return pageMetadata({
    title: `قیمت و خرید ${category.name} موبایل`,
    description: `خرید ${category.name} برای آیفون، سامسونگ و شیائومی. ${category.description}`,
    path: `/category/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: PageProps<"/category/[slug]">) {
  const category = getCategory((await params).slug);
  if (!category) notFound();

  return (
    <div className="shell">
      <Breadcrumbs
        items={[
          { label: "خانه", href: "/" },
          { label: "محصولات", href: "/products" },
          { label: category.name },
        ]}
      />
      <h1 className="text-2xl font-black">{category.name}</h1>
      <p className="mb-6 text-sm text-muted">{category.description}</p>
      <Suspense
        fallback={
          <CatalogFallback
            products={products.filter((product) => product.category === category.slug)}
          />
        }
      >
        <Catalog key={category.slug} category={category} />
      </Suspense>
    </div>
  );
}
