/**
 * Nahid's career, one stop per step of the scroll walk on the home page.
 *
 * Source: inputs/nahid/profile.md (verified 2026-12-05 against LinkedIn and his
 * CV), plus the figures already published in results.ts and the case studies.
 *
 * Rule for this file: a number appears only where the profile and the site
 * agree. Where they disagree (MotionKit and BricksFly exact figures, the FlyWP
 * growth rate, the ShopiDevs figure) the stop says what was done and links the
 * case study instead of printing a figure that one source contradicts.
 */

export type Win = { value: string; label: string };

export type Stop = {
  id: string;
  year: string;
  period: string;
  org: string;
  role: string;
  /** One line, visible before the stop is opened. */
  lead: string;
  /** What he did, shown when the stop is opened. */
  did: string[];
  wins?: Win[];
  /** A page on this site that goes deeper. */
  more?: { label: string; href: string };
  /** The last stop: what he is doing right now. */
  now?: boolean;
};

export const stops: Stop[] = [
  {
    id: "2014",
    year: "2014",
    period: "2014, part-time",
    org: "Digital Marketing Solution",
    role: "Graphic Designer",
    lead: "The start was design, not marketing.",
    did: [
      "Graphic design for a digital marketing company.",
      "Studying for a BSc (Science) at Dhaka College, 2014 to 2018, alongside the work.",
    ],
  },
  {
    id: "2015",
    year: "2015",
    period: "Jan to Dec 2015",
    org: "Uttara Infotech",
    role: "SEO and Graphic Executive",
    lead: "First SEO job, after a customer service internship at Grameenphone.",
    did: [
      "Started with a customer service internship at Grameenphone, January to April.",
      "From May, SEO and graphic work for agency clients at Uttara Infotech, part-time.",
      "Short videos, infographics and banners for agency clients.",
    ],
  },
  {
    id: "2016",
    year: "2016",
    period: "Jan 2016 to Jul 2019",
    org: "Uttara Infotech",
    role: "Content and SEO Specialist",
    lead: "Full-time, running technical SEO for an agency's clients.",
    did: [
      "Managed technical SEO across 15+ client websites at the same time.",
      "Ran Facebook Ads for clients. In one month they brought in about a quarter of the agency's revenue.",
    ],
    wins: [
      { value: "15+", label: "client sites managed at once" },
      { value: "~25%", label: "of agency revenue from Facebook Ads in one month" },
    ],
  },
  {
    id: "2019",
    year: "2019",
    period: "Jul 2019 to Jun 2024",
    org: "weDevs",
    role: "WordPress writer, then Senior Content Marketer and Strategist",
    lead: "Five years inside one of the biggest WordPress product companies.",
    did: [
      "Joined as a content and technical writer for WordPress products including WP ERP.",
      "Grew into the senior content and strategy role, writing and editing for the product portfolio.",
      "Built the video practice: scripting, screencasting, editing and YouTube SEO.",
      "Named Employee of the Year.",
    ],
    wins: [
      { value: "700+", label: "technical articles published" },
      { value: "500+", label: "ranked on Google" },
      { value: "20+", label: "Featured Snippets captured" },
      { value: "200+", label: "videos, with 50K+ views" },
    ],
  },
  {
    id: "2024-flywp",
    year: "2024",
    period: "Jan to Jun 2024",
    org: "FlyWP",
    role: "Product Marketer, sole owner",
    lead: "Owned the marketing of a new product on his own.",
    did: [
      "Sole ownership of FlyWP's marketing, from a standing start.",
      "25+ content pieces and 20+ docs written to build organic traffic from scratch.",
      "Product videos for FlyWP, including the launch explainer.",
    ],
    wins: [{ value: "25+", label: "content pieces from scratch" }],
  },
  {
    id: "2024-funnelkit",
    year: "2024",
    period: "Jun 2024 to Mar 2025",
    org: "FunnelKit",
    role: "Senior Content Marketer and Strategist",
    lead: "SEO content for WooCommerce funnels, remote.",
    did: [
      "Grew blog traffic 25% in 4 months through SEO content on automation, funnels, WooCommerce and WordPress.",
      "Built topic clusters and topical authority maps that unlocked new long-tail rankings.",
      "Spotted and helped resolve 20+ product UX issues found during content reviews.",
    ],
    wins: [
      { value: "+25%", label: "blog traffic in 4 months" },
      { value: "20+", label: "product UX issues resolved" },
    ],
  },
  {
    id: "2025-wealcoder",
    year: "2025",
    period: "Mar 2025 to Oct 2026",
    org: "Wealcoder",
    role: "Senior Marketing Manager",
    lead: "Marketing for three WordPress products, and the team behind it.",
    did: [
      "Owned full marketing strategy across Animation Addons, BricksFly and MotionKit: SEO, content, social, email and paid.",
      "Led and grew the marketing team, setting OKRs and task structures.",
      "Ran roadmap marketing: launch timelines, feature messaging and GTM plans.",
      "Oversaw Meta and Google Ads, tracking ROAS and optimizing on performance data.",
    ],
    wins: [
      { value: "~30x", label: "MotionKit organic clicks in 3 months" },
      { value: "From zero", label: "BricksFly, launched July 2026" },
    ],
    more: { label: "Read the MotionKit case study", href: "/case-studies/motionkit-organic-clicks-increased-3164" },
  },
  {
    id: "2025-consulting",
    year: "2025",
    period: "2025 to 2026, alongside the full-time role",
    org: "Consulting",
    role: "Arraytics, ZOYEQ, ShopiDevs and Egenslab",
    lead: "Four clients, taken on while holding a full-time job.",
    did: [
      "Arraytics (Apr 2025 to Jan 2026): technical SEO, a full blog refresh and new evergreen content. Organic clicks from 4.1K to 7.5K.",
      "ZOYEQ (Mar 2025 to Jun 2026): positioning, website copy and a January campaign worth BDT 150K+ in sales, with 2,000+ customers in one month.",
      "ShopiDevs (2026): a content strategy overhaul and technical SEO, run with Claude connected to Search Console.",
      "Egenslab (2025 to 2026): positioning, a content and SEO audit, and the fixes that followed.",
    ],
    wins: [
      { value: "+83%", label: "Arraytics organic clicks" },
      { value: "BDT 150K+", label: "ZOYEQ campaign sales" },
    ],
    more: { label: "Read the ShopiDevs case study", href: "/case-studies/shopidevs-organic-growth-increased-169" },
  },
  {
    id: "2026",
    year: "2026",
    period: "Nov 2026, now",
    org: "Gain Solutions",
    role: "Marketing Lead",
    lead: "Leading marketing for three B2B SaaS products.",
    did: [
      "Owns content and marketing delivery end to end for Gain.io (CRM), Payrun (HRM) and Signal Braid (business data).",
      "Runs an agentic content operation: agents handle research, drafting and distribution prep, while strategy, voice and final judgment stay human.",
      "Designs and writes landing pages, built directly with Claude Code in Astro and Next.js.",
      "Built the content pipeline from planning to distribution, and automated weekly performance and KPI reporting.",
      "Also makes the video: motion, ads, UGC and video agents.",
    ],
    now: true,
  },
];
