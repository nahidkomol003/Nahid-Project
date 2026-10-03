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
  /** Heading over the top pages list, since the columns differ per study. */
  topPagesLabel?: string;
  /** False when `before` and `after` are two separate measures, not a change. */
  topPagesArrow?: boolean;
  delivered?: string[];
  takeaways?: Finding[];
  /** Product side numbers, where the client shares a dashboard. */
  product?: {
    label: string;
    note: string;
    rows: { value: string; label: string; detail: string }[];
  };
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
    topPagesLabel: "Biggest individual gains, clicks",
    topPagesArrow: true,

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
    path: "motionkit-organic-clicks-increased-3164",
    brand: "MotionKit.io",
    kind: "SaaS, GSAP animation for WordPress",
    hue: "#2f7df6",
    headline: "+3,164%",
    headlineLabel: "organic clicks",
    summary:
      "A new SaaS product site taken from 28 clicks a month at average position 38 to 914 clicks at position 10, with CTR nearly doubling as volume grew.",
    source: "Google Search Console, June 2026 against September 2026",

    glance: [
      { label: "Client", value: "MotionKit" },
      { label: "Industry", value: "SaaS, GSAP animation platform for WordPress" },
      {
        label: "Audience",
        value: "WordPress designers, agencies and builder users across Elementor, Bricks, Gutenberg and more",
      },
      { label: "Engagement", value: "Content, SEO, documentation and landing page copy" },
      { label: "Timeframe", value: "June 2026, ongoing" },
      {
        label: "Services",
        value: "Topical cluster map, blog content system, full documentation set, comparison pages, per builder landing pages",
      },
      { label: "Tools", value: "Search Console, GA4, Semrush, a Claude agent workflow" },
    ],

    bigNumbers: [
      { value: "+3,164%", label: "Organic clicks", detail: "28 in June to 914 in September" },
      { value: "28.2", label: "Positions gained", detail: "average position 38.4 to 10.2" },
      { value: "6.5%", label: "Average CTR", detail: "up from 3.5%, on 17x the impressions" },
    ],

    client:
      "MotionKit is a no-code GSAP animation platform for WordPress. It lets designers build scroll and timeline animations inside whatever page builder they already use, Elementor, Bricks, Gutenberg, Beaver Builder, Brizy and others, without writing JavaScript. It launched into a category with established competitors and no search presence of its own: in June the site averaged position 38.4, which is page four.",

    challenge: [
      "A new product site with effectively no organic presence: 28 clicks from 809 impressions in June",
      "Average position 38.4, meaning almost nothing ranked where anyone would see it",
      "An established competitor set already holding the commercial queries",
      "A technical product that buyers evaluate by builder compatibility, which no single page could answer",
      "Documentation did not exist yet, so neither buyers nor Google had anything to read",
    ],

    diagnosis: [
      {
        title: "The category is searched by example, not by product name.",
        body: "Nobody searches for a GSAP plugin before they have seen what one does. The highest intent entry point is someone looking at animated sites for inspiration, which is a top of funnel query that most SaaS teams skip because it does not convert on the first visit.",
      },
      {
        title: "The buying decision is settled on comparison queries.",
        body: "In a category with named incumbents, the last search before a purchase is a comparison. Those pages did not exist, so the comparison was happening on competitor sites and in third party roundups.",
      },
      {
        title: "Compatibility is the objection, and it is builder specific.",
        body: "An Elementor user and a Bricks user are asking the same question about different software. One page saying it works everywhere answers neither of them in search.",
      },
    ],

    phases: [
      {
        title: "Inspiration cluster, top of funnel",
        body: "Built the entry point first: the pages people search before they know a product like this exists. This cluster now carries the largest share of non brand traffic on the site.",
        items: [
          "/blog/cool-website-animation-examples, 144 clicks from 4,378 impressions",
          "/blog/best-animated-websites-to-inspire-you, 77 clicks at position 10.3",
          "/blog/stunning-gsap-website-examples, 4.85% CTR at position 8.19",
          "/blog/animated-wordpress-website-examples, 9.52% CTR",
        ],
      },
      {
        title: "Comparison pages, bottom of funnel",
        body: "Owned the queries that decide the purchase, naming competitors directly rather than leaving the comparison to someone else's page.",
        items: [
          "MotionKit against Motion Page, EaseKit and Animation Addons for Elementor",
          "Best GSAP alternatives, 547 impressions at position 8.18",
          "Best Motion Page alternatives, 4.95 average position",
          "An owned review page for the main competitor",
        ],
      },
      {
        title: "A landing page per page builder",
        body: "Rather than one compatibility page, a dedicated page for each builder, so the compatibility question is answered in the search result itself.",
        items: [
          "Astra, Beaver Builder, Brizy, Gutenberg, Breakdance, GutenKit, SeedProd, PostX, Royal Addons, Avada, Bricksfly",
          "Brizy page converting at 40% CTR, Beaver Builder at 25%",
          "Each one targets the builder name plus the job, not the product name",
        ],
      },
      {
        title: "Documentation as a ranking asset",
        body: "The docs were written to be found, not filed. They rank in their own right and carry the queries that come after someone has already installed the product.",
        items: [
          "Full documentation set, from getting started to individual effects",
          "/docs ranking at position 4.81 and earning clicks",
          "Effect level pages ranking individually, several inside the top five",
          "An FAQ page pulling a 6.06% CTR",
        ],
      },
    ],

    table: [
      { metric: "Clicks", before: "28", after: "914", change: "+3,164%" },
      { metric: "Impressions", before: "809", after: "14.1K", change: "+1,643%" },
      { metric: "Average CTR", before: "3.5%", after: "6.5%", change: "+86%" },
      { metric: "Average position", before: "38.4", after: "10.2", change: "28.2 positions" },
    ],

    monthly: {
      label: "The full three month window, 30 June to 28 September",
      rows: [
        { metric: "Clicks", before: "", after: "1.4K", change: "across the window" },
        { metric: "Impressions", before: "", after: "21.5K", change: "across the window" },
        { metric: "Average CTR", before: "", after: "6.5%", change: "position 22.1 overall" },
      ],
    },

    topPages: [
      { page: "/ (homepage)", before: "1,360 imp", after: "504", change: "37.1% CTR" },
      { page: "/blog/cool-website-animation-examples", before: "4,378 imp", after: "144", change: "pos 11.7" },
      { page: "/blog/best-animated-websites-to-inspire-you", before: "1,969 imp", after: "77", change: "pos 10.3" },
      { page: "/blog/stunning-gsap-website-examples", before: "371 imp", after: "18", change: "4.9% CTR" },
      { page: "/blog/gsap-scroll-animation-examples-wordpress", before: "296 imp", after: "14", change: "pos 7.6" },
      { page: "/blog/how-apple-uses-animation", before: "481 imp", after: "11", change: "pos 6.2" },
      { page: "/blog/best-gsap-alternatives", before: "547 imp", after: "9", change: "pos 8.2" },
      { page: "/docs", before: "354 imp", after: "8", change: "pos 4.8" },
    ],
    topPagesLabel: "Top earning pages in the window",
    topPagesArrow: false,

    product: {
      label: "On the product side",
      note: "A platform reading taken on 3 October 2026. Organic is one of several channels feeding it, so these are shown as where the product stands, not as numbers attributed to search alone.",
      rows: [
        { value: "450", label: "Registered users", detail: "164 active this month, 23 joined that week" },
        { value: "157", label: "Sites", detail: "80 connected" },
        { value: "243", label: "Pages tracked", detail: "75 animations published" },
        { value: "213", label: "Workspaces", detail: "across 32 projects" },
      ],
    },

    takeaways: [
      {
        title: "Enter the category where people actually start",
        body: "The biggest non brand page on the site is an inspiration listicle, the kind of post most SaaS teams dismiss as traffic that never converts. It is the first place someone looks before they know the product category exists, and it feeds everything underneath it.",
      },
      {
        title: "Name your competitors on your own pages",
        body: "The comparison happens whether you publish it or not. The only question is whose page it happens on. Every comparison page here ranks inside the top ten.",
      },
      {
        title: "Split the compatibility question by integration",
        body: "One page saying it works with everything ranks for nothing. Eleven pages each naming one builder answer the exact question a buyer types, and the two best convert at 40% and 25%.",
      },
    ],

    pending:
      "The homepage carries 504 of the window's clicks at a 37.1% CTR, which is largely brand and direct intent. The honest read is that roughly two thirds of the clicks come from content built during the engagement and one third from the brand itself. A long tail of blog and docs pages still sits at zero clicks with impressions already accruing, which is the next batch to work on rather than a finished picture.",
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
