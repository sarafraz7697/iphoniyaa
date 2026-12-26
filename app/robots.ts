import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Private pages stay crawlable so that their `noindex` tag can be read.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
