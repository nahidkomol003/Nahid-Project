/**
 * Verified growth results, taken from his Google Search Console reports.
 *
 * Every number here came from a screenshot of the real console, so nothing in
 * this file is estimated, rounded up, or inferred. If a figure is not in the
 * source, it is not here.
 */

export type Metric = {
  label: string;
  /** The headline figure, already formatted the way the console shows it. */
  value: string;
  /** Where it started, so the number is never presented without its baseline. */
  from: string;
  /** The change, in his own framing. */
  delta: string;
};

export type GrowthResult = {
  slug: string;
  brand: string;
  /** What kind of product it is, and whether it was new or already running. */
  kind: string;
  context: string;
  window: string;
  method: string;
  metrics: Metric[];
  delivered: string[];
  /** Accent used for this card, so the three read as distinct wins. */
  hue: string;
};

export const results: GrowthResult[] = [
  {
    slug: "motionkit",
    brand: "MotionKit.io",
    kind: "SaaS product site",
    context: "3 month result",
    window: "3 months",
    method: "AI content workflow",
    metrics: [
      { label: "Clicks", value: "914", from: "28", delta: "+3,164%" },
      { label: "Impressions", value: "14.1K", from: "809", delta: "+1,643%" },
      { label: "Average CTR", value: "6.5%", from: "3.5%", delta: "+86%" },
    ],
    delivered: [
      "Full documentation set",
      "Blog content system",
      "Landing page copy",
      "Topical cluster map",
    ],
    hue: "#2f7df6",
  },
  {
    slug: "shopidevs",
    brand: "Shopidevs.com",
    kind: "eCommerce SaaS",
    context: "Scaled an existing site",
    window: "3 months",
    method: "AI content workflow",
    metrics: [
      { label: "Clicks", value: "792", from: "294", delta: "+169%" },
      { label: "Impressions", value: "313K", from: "106K", delta: "+195%" },
      { label: "Avg. position", value: "18.1", from: "25.8", delta: "+7.7 positions" },
    ],
    delivered: [
      "Content strategy overhaul",
      "Topic cluster restructure",
      "Landing copy",
      "Technical SEO fixes",
    ],
    hue: "#16a06a",
  },
  {
    slug: "bricksfly",
    brand: "BricksFly.com",
    kind: "WordPress product site",
    context: "Built from zero",
    window: "3 months",
    method: "AI content workflow",
    metrics: [
      { label: "Clicks", value: "689", from: "0", delta: "From zero" },
      { label: "Impressions", value: "9.57K", from: "7", delta: "+136,000%" },
      { label: "Average CTR", value: "7.2%", from: "0%", delta: "Top-tier CTR" },
    ],
    delivered: [
      "Launch content strategy",
      "Product documentation",
      "Landing page copy",
      "Blog architecture",
    ],
    hue: "#f0791f",
  },
];

/**
 * Shown in the reading rail, where there is only room for one line per proof.
 *
 * Six of them, drawn from both sets, so a reader mid-article sees the range
 * rather than only the three most recent.
 */
export const railProof = [
  { slug: "motionkit", brand: "MotionKit.io", hue: "#2f7df6", headline: "+3,164%", detail: "clicks, June to September", context: "SaaS product site" },
  { slug: "shopidevs", brand: "Shopidevs.com", hue: "#16a06a", headline: "+169%", detail: "clicks in 3 months", context: "Scaled an existing site" },
  { slug: "bricksfly", brand: "BricksFly.com", hue: "#f0791f", headline: "0 to 689", detail: "clicks from a standing start", context: "Built from zero" },
  { slug: "zoyeq", brand: "ZOYEQ", hue: "#8b5cf6", headline: "BDT 150K+", detail: "from one January campaign", context: "2,000+ customers in one month" },
  { slug: "arraytics", brand: "Arraytics", hue: "#e0397a", headline: "+83%", detail: "organic clicks, 4.1K to 7.5K", context: "$1K from one launch post" },
  { slug: "flywp", brand: "FlyWP", hue: "#0ea5a5", headline: "+45%", detail: "organic growth in 6 months", context: "25+ content pieces" },
];

export const resultSource = "Google Search Console";

/**
 * Earlier wins, from his own documented record rather than a console export.
 *
 * These are kept separate from the three above on purpose. Those carry a
 * Search Console screenshot behind every figure; these come from his role
 * history and proof table, so they are presented as a track record rather than
 * as verified console readings. Nothing here is rounded up or inferred, and
 * anything his files do not state is simply absent.
 */
export type PriorResult = {
  slug: string;
  brand: string;
  kind: string;
  period: string;
  headline: string;
  detail: string;
  proof: string[];
};

export const priorResults: PriorResult[] = [
  {
    slug: "zoyeq",
    brand: "ZOYEQ",
    kind: "AI eCommerce platform, consulting",
    // The engagement span, which is what every other card here shows. The
    // campaign month stays in `detail` where it belongs.
    period: "Mar 2025 to Jun 2026",
    headline: "BDT 150K+",
    detail: "in sales from one January campaign",
    proof: ["2,000+ customers engaged", "Owned positioning and messaging", "Built the AI content workflow"],
  },
  {
    slug: "arraytics",
    brand: "Arraytics",
    kind: "WordPress and SaaS, contract",
    period: "Apr 2025 to Jan 2026",
    headline: "+83%",
    detail: "organic clicks, 4.1K to 7.5K",
    proof: ["$1K direct revenue from one launch post", "20+ posts drove 100% of organic traffic", "Core Web Vitals pass for Themewinter"],
  },
  {
    slug: "wedevs",
    brand: "weDevs",
    kind: "WordPress, hybrid",
    period: "2019 to 2024",
    headline: "500+",
    detail: "articles ranked, from 700+ published",
    proof: ["20+ Featured Snippets captured", "$2K from a single piece", "Authority 36, 8.9K ranking keywords"],
  },
  {
    slug: "funnelkit",
    brand: "FunnelKit",
    kind: "WooCommerce funnels, remote",
    period: "2024 to 2025",
    headline: "+25%",
    detail: "blog traffic in 4 months",
    proof: ["Topic clusters and authority mapping", "20+ product UX issues found and fixed"],
  },
  {
    slug: "egenslab",
    brand: "Egenslab",
    kind: "WordPress plugins, consulting",
    period: "2025 to 2026",
    headline: "Positioning",
    detail: "and content direction for the plugin portfolio",
    proof: ["Content and SEO audit", "Ranking and on-page fixes implemented"],
  },
  {
    slug: "flywp",
    brand: "FlyWP",
    kind: "WordPress hosting",
    period: "2024",
    headline: "+45%",
    detail: "organic growth in 6 months",
    proof: ["25+ content pieces", "Sole ownership of FlyWP marketing"],
  },
];
