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
  /**
   * A walkthrough of the same engagement, on Nahid's channel. The thumbnail
   * must be saved at public/video/<id>.jpg; nothing loads from YouTube until
   * someone presses play.
   */
  video?: { id: string; title: string };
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

    video: {
      id: "CR51nZbvxwk",
      title: "SEO Analysis Walkthrough: 169% Organic Click Growth in 92 Days",
    },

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

  /* ------------------------------------------------------------ arraytics */
  {
    slug: "arraytics",
    path: "arraytics-organic-clicks-increased-83",
    brand: "Arraytics",
    kind: "WordPress products, Themewinter and Eventin",
    hue: "#e0397a",
    headline: "+83%",
    headlineLabel: "monthly organic clicks",
    summary:
      "Monthly organic clicks stuck at 4.1K, most pages failing Core Web Vitals and a blog describing a product that had moved on.",
    source: "Google Search Console, across the engagement",

    glance: [
      { label: "Client", value: "Arraytics" },
      { label: "Industry", value: "WordPress products, including Themewinter and Eventin" },
      { label: "Audience", value: "WordPress site owners, event organisers and agencies" },
      { label: "Engagement", value: "Contract, SEO and content" },
      { label: "Timeframe", value: "April 2025 to January 2026" },
      {
        label: "Services",
        value: "Technical SEO, Core Web Vitals remediation, blog refresh, evergreen content, product tutorials",
      },
      { label: "Tools", value: "Search Console, GA4, Core Web Vitals reporting, Semrush" },
    ],

    bigNumbers: [
      { value: "+83%", label: "Monthly organic clicks", detail: "4.1K to 7.5K" },
      { value: "Full pass", label: "Core Web Vitals", detail: "Themewinter, down from 2s+ load" },
      { value: "$1K", label: "From one launch post", detail: "direct revenue, attributed" },
    ],

    client:
      "Arraytics builds WordPress products, including the Themewinter theme portfolio and Eventin, their event management plugin. Real customers, real revenue, and organic traffic that had stopped moving. Monthly clicks had settled at 4.1K and were not climbing, which is the harder version of a traffic problem: nothing is obviously broken, so there is nothing obvious to fix.",

    challenge: [
      "Monthly organic clicks stuck at 4.1K and refusing to move",
      "Most pages failing Core Web Vitals, with Themewinter loading in over two seconds",
      "Landing pages out of date, describing a product that had since changed",
      "Blog posts out of date, so the pages that already ranked sent people to stale claims",
      "No case studies gathered, despite having customers worth writing about",
      "No reviews captured, so none of the social proof the product had earned was visible",
    ],

    diagnosis: [
      {
        title: "The site was failing its own technical baseline.",
        body: "Most pages did not pass Core Web Vitals and Themewinter was loading in over two seconds. Publishing more content onto a site that search engines are reluctant to rank is spending money on the wrong end of the problem.",
      },
      {
        title: "The content had aged out from under the product.",
        body: "The blog and the landing pages both described an earlier version of the product. The pages that already ranked were still working, and sending people to claims that were no longer true.",
      },
      {
        title: "The proof existed and nobody had collected it.",
        body: "No case studies gathered and no reviews captured, on a product with real customers. A business selling as though it has no evidence is a positioning problem, not a traffic one, and no amount of content fixes it.",
      },
    ],

    phases: [
      {
        title: "Fix the technical base first",
        body: "Technical remediation came before any new publishing, so the content work was not going onto a site that could not carry it.",
        items: [
          "Core Web Vitals remediation across the failing pages",
          "Full Core Web Vitals pass for Themewinter, down from 2s+ load",
          "On-page and technical SEO fixes shipped with their developers",
        ],
      },
      {
        title: "Update everything that already ranked",
        body: "The existing blog was the fastest asset available: pages with demand already attached, losing the visit to stale information.",
        items: [
          "Every existing blog post updated",
          "Claims brought back in line with the current product",
          "Internal links rebuilt as the content changed",
        ],
      },
      {
        title: "Publish evergreen content",
        body: "New posts chosen for durability rather than for news value, so the work kept earning after the month it was published in.",
        items: [
          "New evergreen posts added to the clusters that could carry them",
          "20+ posts ended up driving the entire site's organic traffic",
          "One launch post produced $1K in directly attributed revenue",
        ],
      },
      {
        title: "Write the product tutorials",
        body: "The questions a customer has after they buy are also search queries, and nobody had answered them on the product's own site.",
        items: [
          "Product tutorials created from scratch",
          "Post-purchase questions answered on the domain rather than in support",
        ],
      },
    ],

    table: [
      { metric: "Monthly organic clicks", before: "4.1K", after: "7.5K", change: "+83%" },
      { metric: "Core Web Vitals, Themewinter", before: "Failing, 2s+ load", after: "Full pass", change: "Fixed" },
      { metric: "Revenue from one launch post", before: "None tracked", after: "$1K", change: "Directly attributed" },
    ],

    takeaways: [
      {
        title: "Fix the technical base before you buy more content",
        body: "Most pages were failing Core Web Vitals. Publishing into that is paying for content that search engines are already reluctant to serve. The unglamorous fix goes first because it is what makes everything after it work.",
      },
      {
        title: "A stale page that ranks is the cheapest win on the site",
        body: "Updating what already had demand moved the number faster than anything new. Those pages had already done the hard part, which is earning the position.",
      },
      {
        title: "Traffic cannot fix missing proof",
        body: "No case studies and no reviews, on a product people were already paying for. That gap costs conversions at every traffic level, and it is the one thing more visitors make worse rather than better.",
      },
    ],

    pending:
      "The social proof gap was diagnosed rather than closed during this engagement: the case studies and reviews were identified as missing, and the outdated landing pages were flagged, but the work delivered here was technical SEO, the blog refresh, evergreen publishing and the product tutorials. The traffic figure is the result of that content and technical work, not of a conversion rebuild.",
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
    kind: "WordPress product site, launched from zero",
    hue: "#f0791f",
    headline: "0 to 689",
    headlineLabel: "organic clicks",
    summary:
      "A Bricks Builder toolkit launched into a category nobody owned, from no domain history to 689 clicks and a 7.2% CTR in three months.",
    source: "Google Search Console, plus the launch week sales report",

    glance: [
      { label: "Client", value: "BricksFly, a Wealcoder product" },
      { label: "Industry", value: "WordPress, Bricks Builder toolkit" },
      { label: "Audience", value: "Bricks Builder designers and agencies" },
      { label: "Engagement", value: "Launch GTM, content, SEO and documentation" },
      { label: "Timeframe", value: "July 2026 launch, ongoing" },
      {
        label: "Services",
        value: "Keyword and competitor strategy, foundation and comparison pages, documentation, launch distribution, partner and influencer outreach, sales attribution",
      },
      { label: "Tools", value: "Search Console, GA4, a Claude research workflow" },
    ],

    bigNumbers: [
      { value: "689", label: "Organic clicks", detail: "from a standing start, in three months" },
      { value: "9.57K", label: "Impressions", detail: "up from 7" },
      { value: "7.2%", label: "Average CTR", detail: "well above category norms" },
    ],

    client:
      "BricksFly is a toolkit for Bricks Builder: ready-made sections, full website templates, extensions and no-code GSAP animation. It launched in July 2026 into a category with at least six established competitors and no search presence of its own. The product was ready. The domain had no history, no rankings and nothing published, which is the hardest version of this job: there is no existing traffic to fix, only a launch date and a category someone else already occupies.",

    challenge: [
      "A brand new domain with no history, no backlinks and nothing ranking",
      "Six established competitors already in the category, several of them direct",
      "A fixed launch date, so the content had to exist before the product did, not after",
      "Buyers evaluate by compatibility and by comparison, which no single page can answer",
      "Attribution was unreliable from day one, so the first read of launch week was wrong",
    ],

    diagnosis: [
      {
        title: "Nobody actually owned the category head terms.",
        body: "61 targeted searches across all six competitors showed that none of them ranked for the terms that define the category. 'bricks builder addons' at 210 a month and 'bricks addons' at 170 were being won by directories, not by products. The incumbents had the market and had not claimed the search.",
      },
      {
        title: "The decision pages had to ship before launch day.",
        body: "This buyer compares before they install: which builder it works with, what it costs against the alternative, what it actually includes. Publishing those pages after launch would have meant the comparison happened on a competitor's page during the only week the product had attention.",
      },
      {
        title: "The launch data could not be trusted as it stood.",
        body: "Test transactions were counted as real sales, development and staging domains were leaking into the traffic reports, one partner appeared under three different source names, and 64 paid sessions carried no campaign tag at all. Every one of those had to be found before a single conclusion was drawn.",
      },
    ],

    phases: [
      {
        title: "Map the category before writing anything",
        body: "A keyword and competitor strategy built from a live Search Console baseline and real SERP checks rather than a tool's estimate, so the plan targeted gaps that were actually open.",
        items: [
          "137 keyword strategy, clustered by funnel stage and intent",
          "Clusters mapped per pillar: add-ons, templates, sections, animation",
          "61 targeted searches run against each competitor to find who really ranks",
          "A documented split between what was verified and what was estimated",
        ],
      },
      {
        title: "Ship the foundation and comparison pages first",
        body: "The pages a buyer needs in order to decide, live before the product launched rather than after it.",
        items: [
          "/what-is-bricksfly/ and /bricksfly-faq/",
          "/bricks-builder-addons/, /bricks-builder-templates/, /bricks-builder-sections/",
          "/gsap-animation-for-bricks/ for the animation pillar",
          "Feature comparison and pricing comparison pages against the named alternatives",
        ],
      },
      {
        title: "Documentation as a ranking asset",
        body: "Roughly 50 documentation pages written to be found, not filed, so the product answers its own post-install questions in search.",
        items: [
          "Install, import and starter template guides",
          "A page per feature, each one its own entry point",
          "Written alongside the launch rather than catching up afterwards",
        ],
      },
      {
        title: "Launch distribution and partnerships",
        body: "A fixed launch date only works if the distribution is built before it. Partner selection was done by competitive risk, not by reach.",
        items: [
          "Product Hunt assets and launch sequence",
          "Launch email plus the lifecycle automations behind it",
          "Lifetime deal landing page and affiliate content",
          "40 plugin partnership targets, scored by audience overlap and competitor risk",
          "A do-not-approach list, so direct competitors were never pitched",
          "A YouTube shortlist built from verified sponsorship evidence, not follower counts",
        ],
      },
    ],

    table: [
      { metric: "Clicks", before: "0", after: "689", change: "From zero" },
      { metric: "Impressions", before: "7", after: "9.57K", change: "+136,000%" },
      { metric: "Average CTR", before: "0%", after: "7.2%", change: "Top tier" },
    ],

    product: {
      label: "Launch week, the lifetime deal",
      note: "Seven days, 27 July to 1 August 2026, from the sales attribution report. Figures exclude three test transactions worth $17.55 that were initially counted as real sales.",
      rows: [
        { value: "$1,218", label: "Real revenue", detail: "from 8 confirmed sales in 7 days" },
        { value: "803", label: "Paid and partner sessions", detail: "which produced zero sales" },
        { value: "$895", label: "From the site's own popup", detail: "5 sales from 124 sessions" },
        { value: "4.03%", label: "Conversion, owned surface", detail: "against 0% on every rented one" },
      ],
    },

    takeaways: [
      {
        title: "Publish the category pages before the product launches",
        body: "The terms that define a category are often held by directories rather than by the products themselves. That gap closes the moment someone claims it, and launch week is the only week you have attention to spend on claiming it.",
      },
      {
        title: "Owned surfaces beat rented ones, by a lot",
        body: "803 sessions of Google Ads, partner email, affiliate networks and deal marketplaces produced zero sales that week. 124 sessions from a popup on the product's own site produced five sales and $895. Same offer, same campaign, same seven days.",
      },
      {
        title: "Fix the measurement before you buy the traffic",
        body: "Test transactions inflating sales, staging domains in the reports, one partner split across three names and 64 untagged paid sessions. Every one of those would have led to a wrong decision about where to spend next.",
      },
    ],

    pending:
      "This is a seven day window and eight sales, so the channel read is a strong signal rather than a settled conclusion. The affiliate and partner channels were still unproven at that point, and the cross-promotion from a sister product converted nothing despite 104 sessions. The organic figures are the three month console comparison and keep compounding; the sales figures are one week.",
  },
];
