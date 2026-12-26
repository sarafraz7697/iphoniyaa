"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { startTransition, useOptimistic, useRef, useState } from "react";
import { FilterPanel, type Update } from "@/components/catalog/filter-panel";
import { ProductGrid } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { Icon } from "@/components/ui/icon";
import { EmptyState } from "@/components/ui/misc";
import { products } from "@/data/products";
import { cn } from "@/lib/cn";
import { filterProducts, parseFilters, sortOptions } from "@/lib/catalog";
import { formatNumber } from "@/lib/format";
import type { Category } from "@/types";

const PAGE_SIZE = 8;

export function Catalog({ category }: { category?: Category }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const drawer = useRef<HTMLDialogElement>(null);
  const [page, setPage] = useState({ key: "", size: PAGE_SIZE });

  // Controls react at once while the URL, the source of truth, catches up.
  const [query, setQuery] = useOptimistic(params.toString());
  const filters = parseFilters(new URLSearchParams(query));
  const scope = category
    ? products.filter((product) => product.category === category.slug)
    : products;
  const results = filterProducts(scope, filters);
  // Changing any filter starts again from the first page.
  const size = page.key === query ? page.size : PAGE_SIZE;
  const activeCount =
    filters.brands.length +
    filters.conditions.length +
    [filters.model, filters.min, filters.max].filter(Boolean).length +
    Number(filters.inStock);

  const navigate = (next: string) =>
    startTransition(() => {
      setQuery(next);
      router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
    });

  const update: Update = (changes) => {
    const next = new URLSearchParams(query);
    for (const [name, value] of Object.entries(changes)) {
      next.delete(name);
      for (const item of [value].flat()) if (item) next.append(name, item);
    }
    navigate(next.toString());
  };

  const reset = () => navigate("");

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[15rem_1fr]">
      <aside
        aria-label="فیلترها"
        className="sticky top-36 hidden max-h-[calc(100dvh-10rem)] overflow-y-auto rounded-lg border border-line bg-surface p-4 lg:block"
      >
        <FilterPanel scope={scope} filters={filters} update={update} />
      </aside>

      <div className="min-w-0 space-y-4">
        {category && (
          <ul className="flex gap-2 overflow-x-auto pb-1">
            {[{ slug: "", name: "همه" }, ...category.subcategories].map((sub) => (
              <li key={sub.slug}>
                <button
                  type="button"
                  aria-pressed={filters.sub === sub.slug}
                  onClick={() => update({ sub: sub.slug })}
                  className={cn(
                    "whitespace-nowrap rounded-full border px-4 py-1.5 text-sm transition-colors",
                    filters.sub === sub.slug
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-surface hover:border-ink",
                  )}
                >
                  {sub.name}
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap items-center gap-2 border-b border-line pb-3 text-sm">
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => drawer.current?.showModal()}
          >
            <Icon name="filter" className="size-4" />
            فیلترها{activeCount > 0 && ` (${formatNumber(activeCount)})`}
          </Button>
          <p role="status" className="text-muted">
            {formatNumber(results.length)} کالا
            {filters.q && ` برای «${filters.q}»`}
          </p>
          {(activeCount > 0 || filters.q) && (
            <button type="button" onClick={reset} className="font-bold text-brand">
              حذف فیلترها
            </button>
          )}
          <div className="ms-auto flex items-center gap-2">
            <span aria-hidden="true" className="hidden text-muted sm:inline">
              مرتب‌سازی
            </span>
            <Combobox
              label="مرتب‌سازی"
              hideLabel
              className="w-44"
              options={Object.entries(sortOptions).map(([value, label]) => ({ value, label }))}
              value={filters.sort}
              onChange={(sort) => update({ sort })}
            />
          </div>
        </div>

        {results.length === 0 ? (
          <EmptyState
            icon="search"
            title="کالایی با این فیلترها نیست"
            description="فیلترها را کمتر کنید یا عبارت دیگری را جست‌وجو کنید."
          >
            <Button onClick={reset}>حذف فیلترها</Button>
          </EmptyState>
        ) : (
          <>
            <ProductGrid products={results.slice(0, size)} className="lg:grid-cols-3 xl:grid-cols-4" />
            {results.length > size && (
              <div className="pt-4 text-center">
                <Button variant="outline" onClick={() => setPage({ key: query, size: size + PAGE_SIZE })}>
                  نمایش بیشتر
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      <dialog
        ref={drawer}
        aria-label="فیلترها"
        className="drawer"
        onClick={(event) => event.target === drawer.current && drawer.current.close()}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line p-4">
            <span className="font-extrabold text-ink">فیلترها</span>
            <button type="button" aria-label="بستن" onClick={() => drawer.current?.close()}>
              <Icon name="close" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <FilterPanel scope={scope} filters={filters} update={update} />
          </div>
          <div className="border-t border-line p-4">
            <Button className="w-full" onClick={() => drawer.current?.close()}>
              نمایش {formatNumber(results.length)} کالا
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
