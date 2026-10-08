/**
 * The service list.
 *
 * These pages are placeholders on purpose. Nahid is writing the scope and the
 * price for each one; until then every page shows the intro video and says so
 * plainly rather than padding the space with invented copy.
 *
 * To fill one in: add `summary`, `price` and `includes`. The page renders each
 * of those only when it is present, so services can go live one at a time
 * without touching the template. Once a page has real content, drop its slug
 * from `COMING_SOON` in `src/app/services/[slug]/page.tsx` so it can be
 * indexed.
 */

export type Service = {
  /** URL segment under /services. */
  slug: string;
  /** Name as it reads in the nav and on the page. */
  name: string;
  /** Shown under the name where there is one. Not invented. */
  summary?: string;
  /** Fee, once decided. Plain text: "$2,500", "From $1,800 a month". */
  price?: string;
  /** What the engagement covers. */
  includes?: string[];
  /** Named work that already proves this service. */
  proof?: string;
};

export const services: Service[] = [
  {
    slug: "growth-audit",
    name: "Growth Audit",
    summary:
      "SEO, content, funnel, and positioning audit with a prioritized 90-day plan.",
    proof: "BoomersHub, Falaq Food, WPBlog audits",
  },
  { slug: "gtm-and-positioning", name: "GTM and Positioning" },
  { slug: "content-led-seo-growth", name: "Content-Led SEO Growth" },
  { slug: "ai-search-visibility", name: "AI Search Visibility (AEO/GEO)" },
  { slug: "website-and-ux-copy", name: "Website and UX Copy" },
  { slug: "ai-content-workflow-setup", name: "AI Content Workflow Setup" },
  { slug: "fractional-head-of-marketing", name: "Fractional Head of Marketing" },
];

/**
 * Services that are linked from the nav and from other service pages.
 *
 * Only pages with a written summary qualify. A nav full of "this page is still
 * being written" pages reads as an unfinished site, so the empty ones are not
 * advertised. They still build and stay reachable by URL (and noindexed), and
 * each one joins the nav on its own the moment its `summary` is filled in.
 */
export const listedServices = services.filter((item) => Boolean(item.summary));

/** Short qualifier shown next to the name where one applies. */
export const serviceNotes: Record<string, string> = {
  "growth-audit": "Entry offer",
  "content-led-seo-growth": "Retainer",
};

export function getService(slug: string): Service | undefined {
  return services.find((item) => item.slug === slug);
}
