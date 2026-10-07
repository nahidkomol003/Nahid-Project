import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getPostSummaries } from "@/lib/wordpress";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/portfolio`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/product-thinking`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/product-marketing-jobs`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
  ];

  // /services is deliberately absent: it stays noindex and is listed in
  // ALWAYS_PRIVATE in robots.ts, even though it appears in the nav. The
  // /services/<slug> pages are absent until each one has scope and pricing.

  const posts = await getPostSummaries();

  return [
    ...staticRoutes,
    ...posts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
