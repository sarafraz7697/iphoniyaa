import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConditionBadge } from "@/components/product/badges";
import { Gallery } from "@/components/product/gallery";
import { ProductGrid } from "@/components/product/product-card";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { ProductReviews } from "@/components/reviews/product-reviews";
import { Breadcrumbs, SectionHeading } from "@/components/ui/misc";
import { Stars } from "@/components/ui/rating";
import { getCategory } from "@/data/categories";
import { products } from "@/data/products";
import { reviews } from "@/data/reviews";
import { conditionLabels, getProduct, relatedProducts } from "@/lib/catalog";
import { formatNumber } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { productData } from "@/lib/structured-data";
import { phoneModels } from "@/data/models";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return pageMetadata({
    title: `خرید ${product.title}`,
    description: `${product.title}، وضعیت ${conditionLabels[product.condition]}. ${product.summary}`,
    path: `/product/${product.slug}`,
  });
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const category = getCategory(product.category)!;

  return (
    <div className="shell space-y-14">
      <JsonLd data={productData(product)} />
      <div>
        <Breadcrumbs
          items={[
            { label: "خانه", href: "/" },
            { label: category.name, href: `/category/${category.slug}` },
            { label: product.title },
          ]}
        />
        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-10">
          <Gallery key={product.id} product={product} />
          <div className="space-y-5">
            <ConditionBadge condition={product.condition} />
            <h1 className="text-2xl font-black md:text-3xl">{product.title}</h1>
            <a href="#reviews" className="flex items-center gap-2 text-sm text-muted">
              <Stars value={product.rating} />
              {formatNumber(product.rating)} از ۵
            </a>
            <p className="text-muted">{product.summary}</p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
              <dt className="text-muted">برند</dt>
              <dd className="font-bold text-ink">{product.brand}</dd>
              <dt className="text-muted">سازگار با</dt>
              <dd className="flex flex-wrap gap-2">
                {product.models.length === 0 && <span className="font-bold text-ink">همه مدل‌ها</span>}
                {phoneModels.filter(({ name }) => product.models.includes(name)).map((model) => (
                  <Link
                    key={model.slug}
                    href={`/model/${model.slug}`}
                    className="rounded-sm border border-line bg-surface px-2 text-ink hover:border-brand"
                  >
                    {model.name}
                  </Link>
                ))}
              </dd>
            </dl>
            <PurchasePanel key={product.id} product={product} />
          </div>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="mb-4 text-xl font-extrabold">توضیحات</h2>
          <div className="space-y-3">
            {product.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-xl font-extrabold">مشخصات فنی</h2>
          <dl className="overflow-hidden rounded-lg border border-line bg-surface text-sm">
            {product.specs.map((spec) => (
              <div key={spec.label} className="grid grid-cols-[9rem_1fr] gap-3 px-4 py-2.5 odd:bg-canvas">
                <dt className="text-muted">{spec.label}</dt>
                <dd className="text-ink">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <ProductReviews
        key={product.id}
        productId={product.id}
        initial={reviews.filter((review) => review.productId === product.id)}
      />

      <section>
        <SectionHeading title="قطعات مرتبط" href={`/category/${category.slug}`} />
        <ProductGrid products={relatedProducts(product)} />
      </section>
    </div>
  );
}
