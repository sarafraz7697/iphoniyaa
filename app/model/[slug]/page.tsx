import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product/product-card";
import { Breadcrumbs } from "@/components/ui/misc";
import { phoneModels } from "@/data/models";
import { products } from "@/data/products";
import { sortProducts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

const find = (slug: string) => phoneModels.find((model) => model.slug === slug);

export function generateStaticParams() {
  return phoneModels.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/model/[slug]">): Promise<Metadata> {
  const model = find((await params).slug);
  if (!model) return {};
  return pageMetadata({
    title: `قطعات ${model.name}؛ قیمت و خرید`,
    description: `خرید قطعات ${model.name}: نمایشگر، باتری، دوربین و سایر قطعات نو، استوک و کارکرده.`,
    path: `/model/${model.slug}`,
  });
}

export default async function ModelPage({ params }: PageProps<"/model/[slug]">) {
  const model = find((await params).slug);
  if (!model) notFound();
  const list = sortProducts(
    products.filter((product) => product.models.includes(model.name)),
    "popular",
  );

  return (
    <div className="shell">
      <Breadcrumbs
        items={[
          { label: "خانه", href: "/" },
          { label: "محصولات", href: "/products" },
          { label: `قطعات ${model.name}` },
        ]}
      />
      <h1 className="text-2xl font-black">قطعات {model.name}</h1>
      <p className="mb-6 text-sm text-muted">
        قطعات سازگار با {model.name} همراه با وضعیت و قیمت هر کالا.
      </p>
      <ProductGrid products={list} />
    </div>
  );
}
