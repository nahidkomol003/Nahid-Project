/**
 * Full case studies, for the expandable list on /case-studies.
 *
 * Rules for this file:
 *  - Every number traces to a source Nahid holds: a Search Console export, an
 *    audit sheet, or one of the fortnightly blog impact reports. Where a figure
 *    does not exist yet (app installs), the line is absent rather than implied.
 *  - `narrative` is only filled in for engagements where the working record
 *    supports it. The other entries render as the numbers and the deliverables,
 *    which is all their evidence covers.
 *  - A flat CTR is reported as a flat CTR. A case study that hides the metric
 *    that did not move is an advert.
 */

export type GlanceRow = { label: string; value: string };
export type BigNumber = { value: string; label: string; detail: string };
export type TableRow = { metric: string; before: string; after: string; change: string };
export type Phase = { title: string; body: string; items: string[] };
export type Finding = { title: string; body: string };

export type CaseStudy = {
  slug: string;
  /** The URL segment, written so the result is readable in the link itself. */
  path: string;
  brand: string;
  kind: string;
  /** The card colour, matched to the result card on the portfolio page. */
  hue: string;
  /** The one figure the row leads with when collapsed. */
  headline: string;
  headlineLabel: string;
  /** One line, read before anyone expands the row. */
  summary: string;
  source: string;

  glance?: GlanceRow[];
  bigNumbers: BigNumber[];
  client?: string;
  challenge?: string[];
  diagnosis?: Finding[];
  phases?: Phase[];
  table?: TableRow[];
  /** Month level reading, where one adds something the window does not show. */
  monthly?: { label: string; rows: TableRow[] };
  topPages?: { page: string; before: string; after: string; change: string }[];
  delivered?: string[];
  takeaways?: Finding[];
  /** An honest note about what is not on the page yet. */
  pending?: string;
};

export const caseStudies: CaseStudy[] = [
  /* ------------------------------------------------------------ shopidevs */
  {
    slug: "shopidevs",
    path: "shopidevs-organic-growth-increased-169",
    brand: "ShopiDevs",
    kind: "eCommerce SaaS, Shopify apps",
    hue: "#16a06a",
    headline: "+169%",
    headlineLabel: "organic clicks",
    summary:
      "A Shopify app company with 10,000+ customers, 1.54K unindexed URLs and a blog that collected impressions without earning clicks.",
    source: "Google Search Console, compare mode, 92 day windows",

    glance: [
      { label: "Client", value: "ShopiDevs" },
      { label: "Industry", value: "eCommerce SaaS, Shopify apps and themes" },
      { label: "Audience", value: "Shopify merchants, DTC founders and small teams" },
      { label: "Engagement", value: "Content and SEO consulting" },
      { label: "Timeframe", value: "May 2026, ongoing" },
      {
        label: "Services",
        value: "Technical SEO, content strategy, blog rebuild, schema, internal linking, publishing system",
      },
      {
        label: "Tools",
        value: "Search Console through an MCP connector, GA4, Semrush, Screaming Frog, a Claude agent workflow",
      },
    ],

    bigNumbers: [
      { value: "+169%", label: "Organic clicks", detail: "294 to 792 in the same 92 day window" },
      { value: "+195%", label: "Impressions", detail: "106K to 313K" },
      { value: "7.7", label: "Positions gained", detail: "average position 25.8 to 18.1" },
    ],

    client:
      "ShopiDevs builds premium apps and themes for Shopify merchants, six apps and two themes, used by more than 10,000 stores. The portfolio splits into a visual cluster, Slider Revolution, Essential Grid Gallery and EasyBoost, and an operational cluster, Syncora backup, Sidekick AI Studio and a file manager. The established apps hold 4.9 and 5.0 star ratings. The products were never the problem. The marketing around them was: strong builds with 207 and 171 reviews behind them, sitting underneath a site that search engines could barely read.",

    challenge: [
      "Organic traffic was not producing qualified visits or app installs, despite a product line with 10,000+ customers behind it",
      "1.54K URLs sat unindexed against 256 indexed, across 11 separate reasons",
      "The blog had no cluster structure, so pages competed with each other instead of covering a topic between them",
      "High demand pages collected impressions and almost no clicks",
      "No consistent publishing rhythm, and no way to tell which post was worth updating next",
    ],

    diagnosis: [
      {
        title: "The demand was already there. The pages were not earning the click.",
        body: "/best-image-size-for-shopify/ was pulling 6,048 impressions at 0.10% CTR from position 7.0. Ranking was not the constraint. The page was not written to answer the query in the shape Google would surface, so the visibility converted to nothing.",
      },
      {
        title: "Crawl budget was going to pages that should never have been indexable.",
        body: "Checkout and utility URLs sat in the sitemap. Legal pages for discontinued apps were still live and indexable, alongside a config page. 1.54K URLs unindexed against 256 indexed is not a content volume problem, it is an index hygiene problem.",
      },
      {
        title: "The site was competing with itself on its most commercial term.",
        body: "A duplicate pricing page, /slider-revolution-pricing-2/, sat against the canonical one. Two pages split the signal on the query most likely to produce a paid install.",
      },
    ],

    phases: [
      {
        title: "Technical cleanup",
        body: "Shipped with the ShopiDevs dev team before any new content went up, so the content work was not published into a site search engines could not crawl properly.",
        items: [
          "Checkout and utility URLs removed from the sitemap",
          "301 redirect on the duplicate pricing page, ending the cannibalization",
          "Organization and WebSite schema added to the homepage",
          "Discontinued app legal pages and the config page set to noindex",
          "SoftwareApplication schema added across the app pages",
        ],
      },
      {
        title: "Diagnosis at scale",
        body: "Claude was connected to Search Console through an MCP connector, so every blog post could be read with its real impressions, CTR and position attached. That turned the update list from a judgement call into a ranked queue: pages with proven demand and no clicks went first.",
        items: [
          "Every post pulled with live GSC data rather than sampled",
          "Pages ranked by impressions against CTR, so the biggest gaps surfaced first",
          "A tracker carrying the GSC signal, the fix and the app conversion target for each post",
        ],
      },
      {
        title: "Content rebuild",
        body: "A writing format was defined first, then an agent built to run it, so 30 rewrites came out consistent instead of 30 separate judgement calls. Nine in June, eleven in July, ten in August.",
        items: [
          "Quick Answer block at the top of every post",
          "Key Takeaways before the contents",
          "FAQPage and HowTo schema on each rewrite",
          "Expanded FAQs drawn from the queries the page already ranked for",
          "Fresh internal links from each post into the relevant app",
          "Current figures replacing stale ones",
        ],
      },
      {
        title: "Publishing system",
        body: "The engagement was built to keep working after the rewrites. New posts are planned against commercial intent per app rather than by topic interest, and the whole thing is measured on a fixed cycle.",
        items: [
          "Topic clusters mapped per app, from pillar to spoke",
          "New posts planned against buyer intent and the app each one should convert to",
          "A fortnightly impact report checking whether each fix actually worked",
          "Underperformers flagged by name with the specific next fix",
        ],
      },
    ],

    table: [
      { metric: "Clicks", before: "294", after: "792", change: "+169%" },
      { metric: "Impressions", before: "106K", after: "313K", change: "+195%" },
      { metric: "Average position", before: "25.8", after: "18.1", change: "7.7 positions" },
      { metric: "CTR", before: "0.3%", after: "0.3%", change: "Flat, see below" },
    ],

    monthly: {
      label: "June against September, month on month",
      rows: [
        { metric: "Clicks", before: "107", after: "254", change: "+137%" },
        { metric: "Impressions", before: "33.9K", after: "86.9K", change: "+156%" },
        { metric: "Average position", before: "24.9", after: "11.3", change: "13.6 positions" },
      ],
    },

    topPages: [
      { page: "/shopify-order-numbers/", before: "18", after: "77", change: "+328%" },
      { page: "/ (homepage)", before: "65", after: "121", change: "+86%" },
      { page: "/add-image-carousel-on-shopify/", before: "2", after: "36", change: "+1,700%" },
      { page: "/how-to-add-animation-to-shopify-theme/", before: "1", after: "35", change: "+3,400%" },
      { page: "/shopify-product-slider/", before: "5", after: "29", change: "+480%" },
      { page: "/find-shopify-product-id/", before: "1", after: "23", change: "+2,200%" },
      { page: "/shopify-product-banner/", before: "3", after: "23", change: "+667%" },
    ],

    takeaways: [
      {
        title: "Pull the data before writing the plan",
        body: "Connecting the console straight into the agent meant the update queue was ranked by real impressions and CTR, not by which posts looked oldest. Every one of the biggest movers was a page that already had demand sitting unconverted.",
      },
      {
        title: "Rewrite what already ranks before writing anything new",
        body: "The pages that moved most were not new. They had impressions and were losing the click. That is the cheapest growth available on most sites, and almost nobody does it first.",
      },
      {
        title: "Fix the index before scaling the content",
        body: "Publishing into a site with 1.54K unindexed URLs would have buried the new work next to the old. The technical phase was unglamorous and it came first for a reason.",
      },
    ],

    pending:
      "CTR held flat at 0.3% across both windows. The growth came from ranking for more queries and appearing far more often, not yet from a higher click-through rate. Titles and meta descriptions are the next lever, and one page, /countdown-banner-on-shopify/, still converts nothing from a page one adjacent position.",
  },

  /* ------------------------------------------------------------ motionkit */
  {
    slug: "motionkit",
    path: "motionkit-organic-clicks-increased-2443",
    brand: "MotionKit.io",
    kind: "SaaS product site",
    hue: "#2f7df6",
    headline: "+2,443%",
    headlineLabel: "clicks in 3 months",
    summary: "A SaaS product site taken from 30 clicks a month to 763, with CTR held as volume scaled.",
    source: "Google Search Console",
    bigNumbers: [
      { value: "763", label: "Clicks", detail: "up from 30" },
      { value: "12.3K", label: "Impressions", detail: "up from 523" },
      { value: "6.2%", label: "Average CTR", detail: "up from 5.7%, held at scale" },
    ],
    table: [
      { metric: "Clicks", before: "30", after: "763", change: "+2,443%" },
      { metric: "Impressions", before: "523", after: "12.3K", change: "+2,252%" },
      { metric: "Average CTR", before: "5.7%", after: "6.2%", change: "Held at scale" },
    ],
    delivered: [
      "Full documentation set",
      "Blog content system",
      "Landing page copy",
      "Topical cluster map",
    ],
  },

  /* ------------------------------------------------------------ bricksfly */
  {
    slug: "bricksfly",
    path: "bricksfly-organic-growth-from-zero-to-689",
    brand: "BricksFly.com",
    kind: "WordPress product site",
    hue: "#f0791f",
    headline: "0 to 689",
    headlineLabel: "clicks from a standing start",
    summary: "A WordPress product site launched from zero to 689 clicks and a 7.2% CTR in three months.",
    source: "Google Search Console",
    bigNumbers: [
      { value: "689", label: "Clicks", detail: "from zero" },
      { value: "9.57K", label: "Impressions", detail: "up from 7" },
      { value: "7.2%", label: "Average CTR", detail: "from a standing start" },
    ],
    table: [
      { metric: "Clicks", before: "0", after: "689", change: "From zero" },
      { metric: "Impressions", before: "7", after: "9.57K", change: "+136,000%" },
      { metric: "Average CTR", before: "0%", after: "7.2%", change: "Top tier CTR" },
    ],
    delivered: [
      "Launch content strategy",
      "Product documentation",
      "Landing page copy",
      "Blog architecture",
    ],
  },
];
