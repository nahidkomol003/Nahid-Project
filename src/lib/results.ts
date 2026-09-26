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
      { label: "Clicks", value: "763", from: "30", delta: "+2,443%" },
      { label: "Impressions", value: "12.3K", from: "523", delta: "+2,252%" },
      { label: "Average CTR", value: "6.2%", from: "5.7%", delta: "Held at scale" },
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
      { label: "Clicks", value: "706", from: "293", delta: "+141%" },
      { label: "Impressions", value: "290K", from: "112K", delta: "+159%" },
      { label: "Avg. position", value: "19.7", from: "26.1", delta: "+6.4 positions" },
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

/** Shown in the reading rail, where there is only room for one line per proof. */
export const railProof = results.map((result) => ({
  slug: result.slug,
  brand: result.brand,
  hue: result.hue,
  headline: result.metrics[0].delta === "From zero" ? "0 to 689 clicks" : result.metrics[0].delta,
  detail: `${result.metrics[0].label.toLowerCase()} in ${result.window}`,
  context: result.context,
}));

export const resultSource = "Google Search Console";
