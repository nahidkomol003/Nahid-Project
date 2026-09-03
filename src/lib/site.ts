// Single source of truth for site-wide constants.
// Change NEXT_PUBLIC_SITE_URL in .env.local (local) and in the host's env vars (production).
export const siteConfig = {
  name: "Site Name",
  // Short line used as the default meta description and OG description.
  description: "One-line description of the site.",
  // No trailing slash. Falls back to localhost so local dev never emits absolute prod URLs.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
