import { products } from "@/data/products";
import { toEnglishDigits, discountPercent } from "@/lib/format";
import type { Condition, Product } from "@/types";

export const conditionLabels: Record<Condition, string> = {
  new: "نو",
  stock: "استوک",
  used: "کارکرده",
};

export const sortOptions = {
  popular: "پرفروش‌ترین",
  newest: "جدیدترین",
  "price-asc": "ارزان‌ترین",
  "price-desc": "گران‌ترین",
  discount: "بیشترین تخفیف",
};

export type SortKey = keyof typeof sortOptions;

export type Filters = {
  q: string;
  sub: string;
  brands: string[];
  model: string;
  conditions: string[];
  min: string;
  max: string;
  inStock: boolean;
  sort: SortKey;
};

export function parseFilters(params: URLSearchParams): Filters {
  const sort = params.get("sort") ?? "";
  return {
    q: params.get("q") ?? "",
    sub: params.get("sub") ?? "",
    brands: params.getAll("brand"),
    model: params.get("model") ?? "",
    conditions: params.getAll("condition"),
    min: params.get("min") ?? "",
    max: params.get("max") ?? "",
    inStock: params.get("stock") === "1",
    sort: Object.hasOwn(sortOptions, sort) ? (sort as SortKey) : "popular",
  };
}

/** Unifies Arabic/Persian letter variants and digits so search matches what people type. */
export function normalizeText(value: string): string {
  return toEnglishDigits(value)
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .toLowerCase()
    .trim();
}

export function searchProducts(query: string, list: Product[] = products): Product[] {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return list;
  return list.filter((product) => {
    const text = normalizeText(
      [product.title, product.brand, ...product.models, product.slug].join(" "),
    );
    return words.every((word) => text.includes(word));
  });
}

const comparators: Record<SortKey, (a: Product, b: Product) => number> = {
  popular: (a, b) => b.sold - a.sold,
  newest: (a, b) => b.addedAt.localeCompare(a.addedAt),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  discount: (a, b) =>
    discountPercent(b.price, b.compareAt) - discountPercent(a.price, a.compareAt),
};

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  return [...list].sort(comparators[sort]);
}

function toPrice(value: string): number | undefined {
  const digits = toEnglishDigits(value).replace(/\D/g, "");
  return digits ? Number(digits) : undefined;
}

export function filterProducts(list: Product[], filters: Filters): Product[] {
  const min = toPrice(filters.min);
  const max = toPrice(filters.max);
  const matches = searchProducts(filters.q, list).filter(
    (product) =>
      (!filters.sub || product.subcategory === filters.sub) &&
      (filters.brands.length === 0 || filters.brands.includes(product.brand)) &&
      (!filters.model || product.models.includes(filters.model)) &&
      (filters.conditions.length === 0 || filters.conditions.includes(product.condition)) &&
      (min === undefined || product.price >= min) &&
      (max === undefined || product.price <= max) &&
      (!filters.inStock || product.stock > 0),
  );
  return sortProducts(matches, filters.sort);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  const score = (other: Product) =>
    (other.category === product.category ? 2 : 0) +
    (other.models.some((model) => product.models.includes(model)) ? 3 : 0);
  return products
    .filter((other) => other.id !== product.id && score(other) > 0)
    .sort((a, b) => score(b) - score(a) || b.sold - a.sold)
    .slice(0, limit);
}
