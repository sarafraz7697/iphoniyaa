import Link from "next/link";
import { AddToCartButton } from "@/components/cart/add-button";
import { ConditionBadge, Price } from "@/components/product/badges";
import { PartArt } from "@/components/product/part-art";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition-shadow duration-300 hover:shadow-raised">
      <div className="relative aspect-square overflow-hidden">
        <PartArt
          kind={product.kind}
          condition={product.condition}
          className={cn(
            "transition-transform duration-500 ease-out-soft group-hover:scale-105",
            product.stock === 0 && "opacity-50",
          )}
        />
        <div className="absolute start-2 top-2">
          <ConditionBadge condition={product.condition} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <h3 className="line-clamp-2 min-h-[3.2em] text-sm font-bold leading-[1.6]">
          {/* The stretched link makes the whole card clickable without nesting controls. */}
          <Link href={`/product/${product.slug}`} className="after:absolute after:inset-0">
            {product.title}
          </Link>
        </h3>
        <p className="flex items-center gap-1 text-xs text-muted">
          <Icon name="star" className="size-3.5 fill-accent text-accent" />
          {formatNumber(product.rating)}
          <span aria-hidden="true">·</span>
          {product.brand}
        </p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-2">
          <Price product={product} />
          <AddToCartButton product={product} compact className="relative z-10 ms-auto w-9 px-0" />
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4", className)}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
