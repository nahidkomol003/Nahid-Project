// Single source of truth for site-wide constants.
export const siteConfig = {
  name: "Nahid Komol",
  // Short line used as the default meta description and OG description.
  description: "Product Marketer and GTM Strategist — 10+ years in SaaS and WordPress.",
  url: resolveSiteUrl(),
  locale: "en_US",
} as const;

/**
 * Works out the site's base URL with no configuration required.
 *
 * Order of preference:
 *   1. NEXT_PUBLIC_SITE_URL      — set this by hand once a real domain is attached
 *   2. Vercel's production URL   — provided automatically on Vercel
 *   3. Vercel's deployment URL   — the per-deployment preview address
 *   4. localhost                 — local development
 *
 * Every value is trimmed and checked for emptiness: an env var that exists but is
 * blank (easy to do in a dashboard form) must fall through, not produce "".
 */
function resolveSiteUrl(): string {
  const explicit = clean(process.env.NEXT_PUBLIC_SITE_URL);
  if (explicit) return withProtocol(explicit);

  const vercelProd = clean(process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL);
  if (vercelProd) return withProtocol(vercelProd);

  const vercelDeployment = clean(process.env.NEXT_PUBLIC_VERCEL_URL);
  if (vercelDeployment) return withProtocol(vercelDeployment);

  return "http://localhost:3000";
}

function clean(value: string | undefined): string | null {
  const trimmed = value?.trim().replace(/\/+$/, "");
  return trimmed ? trimmed : null;
}

// Vercel supplies bare hostnames ("my-site.vercel.app"), which are not valid URLs on their own.
function withProtocol(value: string): string {
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
