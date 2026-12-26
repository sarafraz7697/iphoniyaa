import Link from "next/link";
import { PostCard } from "@/components/blog/post-card";
import { Hero } from "@/components/home/hero";
import { Price } from "@/components/product/badges";
import { PartArt } from "@/components/product/part-art";
import { ProductGrid } from "@/components/product/product-card";
import { ReviewCard } from "@/components/reviews/review-card";
import { buttonClass } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/misc";
import { categories } from "@/data/categories";
import { posts } from "@/data/posts";
import { products } from "@/data/products";
import { reviews } from "@/data/reviews";
import { sortProducts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const advantages: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: "test", title: "تست پیش از ارسال", text: "عملکرد قطعه پیش از بسته‌بندی بررسی می‌شود." },
  { icon: "shield", title: "۷ روز مهلت تست", text: "در صورت ایراد فنی، امکان بازگشت کالا وجود دارد." },
  { icon: "truck", title: "ارسال به سراسر کشور", text: "بسته‌بندی ضدضربه برای قطعات حساس." },
  { icon: "chat", title: "مشاوره سازگاری", text: "پیش از خرید، مدل دستگاه خود را با ما بررسی کنید." },
];

export const metadata = pageMetadata({ description: site.description, path: "/" });

export default function Home() {
  const available = products.filter((product) => product.stock > 0);
  const popular = sortProducts(available, "popular").slice(0, 4);
  const newest = sortProducts(available, "newest").slice(0, 4);
  const discounted = sortProducts(available, "discount").slice(0, 4);
  // Recommendations: highest rated parts not already listed above.
  const shown = new Set([...popular, ...newest, ...discounted].map((product) => product.id));
  const recommended = available
    .filter((product) => !shown.has(product.id))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <>
      <Hero />

      <div className="shell space-y-16 py-12 md:space-y-20">
        <section aria-labelledby="categories-title">
          <h2 id="categories-title" className="sr-only">
            دسته‌بندی‌ها
          </h2>
          <ul className="grid grid-cols-4 gap-2 md:grid-cols-7 md:gap-3">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/category/${category.slug}`}
                  className="group flex flex-col items-center gap-2 text-center text-xs font-bold text-ink md:text-sm"
                >
                  <span className="aspect-square w-full overflow-hidden rounded-full border border-line transition group-hover:border-brand">
                    <PartArt kind={category.kind} className="scale-90" />
                  </span>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeading title="پرفروش‌ها" href="/products?sort=popular" />
          <ProductGrid products={popular} />
        </section>

        <section className="grid gap-6 rounded-xl bg-accent-tint p-4 md:p-8 lg:grid-cols-[1fr_3fr]">
          <div className="space-y-3 self-center">
            <h2 className="text-2xl font-black">تخفیف‌دارها</h2>
            <p className="text-sm text-muted">قطعاتی که هم‌اکنون با قیمت کمتر عرضه می‌شوند.</p>
            <Link href="/products?sort=discount" className={buttonClass({ variant: "dark" })}>
              همه تخفیف‌ها
            </Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {discounted.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/product/${product.slug}`}
                  className="flex h-full items-center gap-3 rounded-lg bg-surface p-3 transition hover:shadow-raised"
                >
                  <span className="size-24 shrink-0 overflow-hidden rounded-md">
                    <PartArt kind={product.kind} />
                  </span>
                  <span className="min-w-0 space-y-2">
                    <span className="line-clamp-2 text-sm font-bold text-ink">{product.title}</span>
                    <Price product={product} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeading title="تازه رسیده‌ها" href="/products?sort=newest" />
          <ProductGrid products={newest} />
        </section>

        <section className="blueprint flex flex-col items-start gap-4 rounded-xl border border-brand/20 bg-brand-tint p-6 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <h2 className="text-2xl font-black">میز تعمیر خود را کامل کنید</h2>
            <p className="text-sm text-muted">پیچ‌گوشتی دقیق و ابزار قاب‌بازکردن برای تعمیرکاران.</p>
          </div>
          <Link href="/category/tool" className={buttonClass({ size: "lg" })}>
            دیدن ابزارها
          </Link>
        </section>

        <section>
          <SectionHeading title="پیشنهاد ما" description="قطعاتی با امتیاز بالا" />
          <ProductGrid products={recommended} />
        </section>

        <section aria-labelledby="advantages-title">
          <h2 id="advantages-title" className="sr-only">
            چرا آیفونیا
          </h2>
          <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item) => (
              <li key={item.title} className="bg-surface p-5">
                <Icon name={item.icon} className="mb-3 size-7 text-brand" />
                <h3 className="font-bold">{item.title}</h3>
                <p className="text-sm text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeading
            title="نظر خریداران"
            description="متن‌های زیر نمونه آزمایشی هستند و بازخورد واقعی مشتری نیستند."
          />
          <ul className="grid gap-6 md:grid-cols-3">
            {[reviews[0], reviews[2], reviews[4]].map((review) => (
              <li key={review.id}>
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeading title="از مجله" href="/blog" />
          <ul className="grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <li key={post.slug}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
