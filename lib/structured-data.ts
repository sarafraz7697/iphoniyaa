import { site } from "@/lib/site";
import type { Post, Product } from "@/types";

/*
 * schema.org data. Ratings and reviews are deliberately left out: the bundled
 * reviews are sample content and must never be published as real ratings.
 */
const context = "https://schema.org";
const organizationId = `${site.url}/#organization`;

export const storeData = {
  "@context": context,
  "@graph": [
    {
      "@type": "OnlineStore",
      "@id": organizationId,
      name: site.name,
      alternateName: site.latinName,
      url: site.url,
      logo: `${site.url}/apple-icon.png`,
      description: site.description,
    },
    {
      "@type": "WebSite",
      name: site.name,
      alternateName: site.latinName,
      url: site.url,
      inLanguage: "fa-IR",
      publisher: { "@id": organizationId },
    },
  ],
};

export function breadcrumbData(items: Array<{ label: string; href?: string }>) {
  return {
    "@context": context,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${site.url}${item.href === "/" ? "" : item.href}` } : {}),
    })),
  };
}

export function productData(product: Product) {
  const url = `${site.url}/product/${product.slug}`;
  return {
    "@context": context,
    "@type": "Product",
    name: product.title,
    description: `${product.summary} ${product.description.join(" ")}`,
    sku: product.specs.find((spec) => spec.label === "کد کالا")?.value ?? product.id,
    url,
    // Phone makers are not the makers of these parts, so they are listed as compatibility.
    ...(product.models.length
      ? {
          isAccessoryOrSparePartFor: product.models.map((model) => ({
            "@type": "Product",
            name: model,
          })),
        }
      : {}),
    offers: {
      "@type": "Offer",
      url,
      // ISO 4217 has no code for Toman, so search engines get the amount in Rial.
      price: product.price * 10,
      priceCurrency: "IRR",
      availability: `${context}/${product.stock > 0 ? "InStock" : "OutOfStock"}`,
      itemCondition: `${context}/${product.condition === "new" ? "NewCondition" : "UsedCondition"}`,
      seller: { "@id": organizationId },
    },
  };
}

export function articleData(post: Post) {
  return {
    "@context": context,
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedIso,
    inLanguage: "fa-IR",
    image: `${site.url}/og.png`,
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    author: { "@type": "Organization", name: post.author, url: site.url },
    publisher: { "@id": organizationId },
  };
}
