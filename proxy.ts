import { NextResponse, type NextRequest } from "next/server";
import { categories } from "@/data/categories";
import { phoneModels } from "@/data/models";
import { blogCategories, posts } from "@/data/posts";
import { products } from "@/data/products";

const known = new Set(
  [
    ...products.map(({ slug }) => `/product/${slug}`),
    ...categories.map(({ slug }) => `/category/${slug}`),
    ...phoneModels.map(({ slug }) => `/model/${slug}`),
    ...posts.map(({ slug }) => `/blog/${slug}`),
    ...blogCategories.map(({ slug }) => `/blog/category/${slug}`),
  ],
);

/**
 * Unknown addresses must answer 404. Pages alone cannot, because the response
 * has started streaming before `notFound()` runs.
 */
export function proxy(request: NextRequest) {
  if (known.has(request.nextUrl.pathname)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
}

export const config = {
  matcher: ["/product/:path+", "/category/:path+", "/model/:path+", "/blog/:path+"],
};
