import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { blogCategories, posts } from "@/data/posts";
import { products } from "@/data/products";
import { site } from "@/lib/site";
import { phoneModels } from "@/data/models";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/products",
    "/blog",
    ...categories.map(({ slug }) => `/category/${slug}`),
    ...phoneModels.map(({ slug }) => `/model/${slug}`),
    ...blogCategories.map(({ slug }) => `/blog/category/${slug}`),
  ];
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...products.map((product) => ({
      url: `${site.url}/product/${product.slug}`,
      lastModified: product.addedAt,
    })),
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post.publishedIso,
    })),
  ];
}
