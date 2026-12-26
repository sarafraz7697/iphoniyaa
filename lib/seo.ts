import type { Metadata } from "next";
import { site } from "@/lib/site";

export const shareImage = { url: "/og.png", width: 1200, height: 630, alt: site.title };

/**
 * Metadata for one page. Next.js replaces nested objects such as `openGraph`
 * instead of merging them, so every page gets the complete set from here.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  index = true,
}: {
  title?: string;
  description: string;
  path: string;
  type?: "website" | "article";
  index?: boolean;
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : site.title;
  return {
    title: title ?? { absolute: site.title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "fa_IR",
      type,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
