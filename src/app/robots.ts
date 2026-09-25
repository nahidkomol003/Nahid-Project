import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

/**
 * Pages that must stay out of search even after the site itself goes indexable.
 * Without this they would be exposed the moment NEXT_PUBLIC_SITE_INDEXABLE flips
 * to "true". Each page here also sets its own noindex meta tag as a second layer.
 */
const ALWAYS_PRIVATE = ["/digital-services"];

export default function robots(): MetadataRoute.Robots {
  const indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";

  return {
    rules: indexable
      ? { userAgent: "*", allow: "/", disallow: ALWAYS_PRIVATE }
      : { userAgent: "*", disallow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
