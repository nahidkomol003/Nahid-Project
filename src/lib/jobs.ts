/**
 * The curated product marketing job board.
 *
 * Rule for this file: every entry must be a real, open role that someone has
 * actually seen, with a working `applyUrl` pointing at the employer's own
 * posting. No invented listings, no placeholder companies, no roles kept on
 * after they close. A job board that sends people to dead links is worse than
 * no job board.
 *
 * To add a role, append an object below and run `stage`. To retire one, either
 * delete it or set `closesOn` to a past date, which hides it automatically.
 */

export type JobTag =
  | "WordPress"
  | "SaaS"
  | "eCommerce"
  | "Agency"
  | "Bangladesh"
  | "Remote"
  | "Global"
  | "Content"
  | "SEO"
  | "GTM"
  | "Paid";

export type JobType = "Full time" | "Contract" | "Part time" | "Internship" | "Freelance";

export type Job = {
  /** Stable id, used as the React key and the anchor. */
  id: string;
  title: string;
  company: string;
  /** Plain location text: "Dhaka, Bangladesh", "Remote, worldwide". */
  location: string;
  type: JobType;
  /** Left out entirely when the employer does not state one. Never estimated. */
  salary?: string;
  /** Two or three lines on the role, in plain language. */
  summary: string;
  tags: JobTag[];
  /** The employer's own posting. This is the only link the page sends people to. */
  applyUrl: string;
  /** ISO date the role was added here. */
  postedOn: string;
  /** ISO date after which the listing hides itself. */
  closesOn?: string;
};

/**
 * Live roles.
 *
 * Every entry below was opened in a browser on 2026-10-02 and confirmed to be a
 * real posting that still loads, does not redirect to a job board's home page,
 * and carries no "no longer accepting applications" notice. Summaries are
 * written from the actual posting text, not from the title.
 *
 * Salary appears only where the employer states a figure.
 */
export const jobs: Job[] = [
  {
    id: "storyblok-director-product-marketing",
    title: "Director of Product Marketing",
    company: "Storyblok",
    location: "Remote, anywhere in the world",
    type: "Full time",
    summary:
      "Lead product marketing at a headless CMS used by Virgin Media O2, Oatly and TomTom. US focused role on a distributed team.",
    tags: ["SaaS", "GTM", "Remote", "Global"],
    applyUrl: "https://weworkremotely.com/remote-jobs/storyblok-director-of-product-marketing-usa",
    postedOn: "2026-10-02",
  },
  {
    id: "onthegosystems-head-of-marketing",
    title: "Head of Marketing",
    company: "OnTheGoSystems",
    location: "Remote, anywhere in the world",
    type: "Full time",
    salary: "$75,000 to $99,999",
    summary:
      "The company behind WPML and Toolset wants a hands-on, AI-native marketer to own marketing outright. Technical role: their analytics, newsletter and automation systems are built in house, and they expect you to work comfortably inside them.",
    tags: ["WordPress", "SaaS", "GTM", "Remote", "Global"],
    applyUrl: "https://weworkremotely.com/remote-jobs/onthegosystems-head-of-marketing-1",
    postedOn: "2026-10-02",
  },
  {
    id: "automattic-vip-demand-generation",
    title: "Senior Manager, Demand Generation, WordPress VIP",
    company: "Automattic",
    location: "Remote, distributed company",
    type: "Full time",
    summary:
      "Build demand generation for the enterprise WordPress platform behind NASA, Salesforce and Disney. Covers lead creation through closed won, across media, public sector and corporate.",
    tags: ["WordPress", "SaaS", "GTM", "Remote", "Global"],
    applyUrl: "https://automattic.com/work-with-us/job/senior-manager-demand-generation-wordpress-vip/",
    postedOn: "2026-10-02",
  },
  {
    id: "automattic-woo-revenue-operations",
    title: "Senior Revenue Operations Manager",
    company: "WooCommerce, Automattic",
    location: "Remote, distributed company",
    type: "Full time",
    summary:
      "Build WooCommerce's revenue operations function close to from scratch, supporting B2B merchant acquisition. Senior individual contributor working with sales and customer success leadership.",
    tags: ["WordPress", "eCommerce", "GTM", "Remote", "Global"],
    applyUrl: "https://automattic.com/work-with-us/job/senior-revenue-operations-manager/",
    postedOn: "2026-10-02",
  },
  {
    id: "testgorilla-demand-generation",
    title: "Senior Demand Generation Manager",
    company: "TestGorilla",
    location: "Remote, anywhere in the world",
    type: "Full time",
    summary:
      "Own the largest acquisition lever at a hiring assessment SaaS: a multi six figure monthly Google Ads budget, plus the lifecycle, enrichment and website systems that turn that spend into pipeline.",
    tags: ["SaaS", "Paid", "GTM", "Remote", "Global"],
    applyUrl: "https://weworkremotely.com/remote-jobs/testgorilla-senior-demand-generation-manager",
    postedOn: "2026-10-02",
  },
  {
    id: "manaferra-seo-geo-specialist",
    title: "Senior SEO and GEO Specialist",
    company: "Manaferra",
    location: "Remote, anywhere in the world",
    type: "Contract",
    salary: "$25,000 to $48,999",
    summary:
      "Strategic lead on university accounts: SEO and AI visibility audits, technical and on-page work, content, links, and visibility inside large language models. Ownership role, not execution only.",
    tags: ["Agency", "SEO", "Content", "Remote", "Global"],
    applyUrl: "https://weworkremotely.com/remote-jobs/manaferra-senior-seo-geo-specialist",
    postedOn: "2026-10-02",
  },
  {
    id: "oportun-lifecycle-marketing",
    title: "Manager, Lifecycle Marketing",
    company: "Oportun",
    location: "Remote, anywhere in the world",
    type: "Full time",
    summary:
      "Lead lifecycle strategy and execution across the product ecosystem at a Nasdaq listed financial services company. Suits a data-driven lifecycle marketer with technical depth.",
    tags: ["SaaS", "GTM", "Remote", "Global"],
    applyUrl: "https://weworkremotely.com/remote-jobs/oportun-manager-lifecycle-marketing-r13983",
    postedOn: "2026-10-02",
  },
  {
    id: "c4media-demand-generation",
    title: "Demand Generation Specialist",
    company: "C4Media, InfoQ and QCon",
    location: "Remote, global team",
    type: "Contract",
    summary:
      "Own end to end campaigns driving QCon and InfoQ registrations. Copy, email sequences, paid advertising and performance analysis, written for an audience of senior engineers and architects.",
    tags: ["SaaS", "Paid", "Content", "Remote", "Global"],
    applyUrl: "https://weworkremotely.com/remote-jobs/c4media-inc-demand-generation-specialist",
    postedOn: "2026-10-02",
  },
  {
    id: "forager-growth-lead",
    title: "Growth Lead",
    company: "Forager",
    location: "Remote, anywhere in the world",
    type: "Full time",
    summary:
      "Own the free to paid conversion funnel on a new web app. Conversion points, A/B testing, lifecycle email and in-app messaging, measured on subscription revenue.",
    tags: ["SaaS", "GTM", "Remote", "Global"],
    applyUrl: "https://weworkremotely.com/remote-jobs/forager-growth-lead",
    postedOn: "2026-10-02",
  },
  {
    id: "headway-content-community-marketing",
    title: "Senior Manager, Content and Community Marketing",
    company: "Headway",
    location: "Remote, United States",
    type: "Full time",
    salary: "$100,000 or more",
    summary:
      "Content and community marketing at a Series D mental healthcare platform with $325M+ raised, used by 75,000+ providers across all 50 states.",
    tags: ["SaaS", "Content", "Remote"],
    applyUrl: "https://weworkremotely.com/remote-jobs/headway-senior-manager-content-community-marketing",
    postedOn: "2026-10-02",
  },
  {
    id: "designfiles-content-marketing-coordinator",
    title: "Content Marketing Coordinator",
    company: "DesignFiles",
    location: "Remote, anywhere in the world",
    type: "Contract",
    summary:
      "Turn ideas into finished campaigns: writing, creative coordination, and shipping email, social, landing pages and product announcements. They are explicit that they want plain human writing, not flashy copy.",
    tags: ["SaaS", "Content", "Remote", "Global"],
    applyUrl: "https://weworkremotely.com/remote-jobs/designfiles-content-marketing-coordinator",
    postedOn: "2026-10-02",
  },
  {
    id: "animalz-developmental-content-editor",
    title: "Developmental Content Editor",
    company: "Animalz",
    location: "Remote, anywhere in the world",
    type: "Freelance",
    summary:
      "Edit long-form B2B SaaS content for substance rather than line level polish, spanning SEO, AEO and GEO work through to thought leadership, at a content agency known for the craft.",
    tags: ["Agency", "Content", "SEO", "Remote", "Global"],
    applyUrl: "https://weworkremotely.com/remote-jobs/animalz-developmental-content-editor",
    postedOn: "2026-10-02",
  },
  {
    id: "card-conduit-digital-marketing-manager",
    title: "Digital Marketing Manager",
    company: "Card Conduit",
    location: "Remote, United States",
    type: "Full time",
    salary: "$75,000 to $99,999",
    summary:
      "Own paid, email and social across two brands: planning, copywriting, budget allocation and reporting, plus oversight of external paid media agencies. Google, Meta and Reddit now, TikTok and Bing next.",
    tags: ["Paid", "Content", "Remote"],
    applyUrl: "https://weworkremotely.com/remote-jobs/card-conduit-digital-marketing-manager",
    postedOn: "2026-10-02",
  },
  {
    id: "rove-concepts-ai-lifecycle-marketing",
    title: "Marketing Manager, AI and Lifecycle",
    company: "Rove Concepts",
    location: "Remote, Americas and Europe",
    type: "Contract",
    summary:
      "Build the marketing function for a new premium furniture line from the ground up, starting with email and lifecycle. Explicitly meant to scale through AI and systems rather than headcount.",
    tags: ["eCommerce", "GTM", "Remote"],
    applyUrl: "https://weworkremotely.com/remote-jobs/rove-concepts-marketing-manager-ai-and-lifecycle",
    postedOn: "2026-10-02",
  },
  {
    id: "uttr-performance-marketing-manager",
    title: "Senior Performance Marketing Manager",
    company: "UTTR",
    location: "Remote, anywhere in the world",
    type: "Part time",
    summary:
      "Part time B2B performance marketing across a range of industries, owning client strategy and pipeline targets. Goal based engagements, so results are the measure.",
    tags: ["Agency", "Paid", "Remote", "Global"],
    applyUrl: "https://weworkremotely.com/remote-jobs/uttr-senior-performance-marketing-manager-part-time",
    postedOn: "2026-10-02",
  },
  {
    id: "hello-there-affiliate-marketing-manager",
    title: "Affiliate Marketing Manager",
    company: "Hello There Collective",
    location: "Remote, outside the United States only",
    type: "Full time",
    summary:
      "Own and scale the affiliate channel through Commission Junction: publisher recruitment, partner relationships and revenue, ROAS and CPA targets. Open only to candidates outside the US.",
    tags: ["eCommerce", "Paid", "Remote", "Global"],
    applyUrl: "https://weworkremotely.com/remote-jobs/hello-there-collective-affiliate-marketing-manager",
    postedOn: "2026-10-02",
  },
];

/** Chips on the board, in the order they should read. */
export const jobFilters: JobTag[] = [
  "WordPress",
  "SaaS",
  "eCommerce",
  "Agency",
  "Bangladesh",
  "Remote",
  "Global",
  "Content",
  "SEO",
  "GTM",
  "Paid",
];

/** Hides anything past its closing date, newest first. */
export function openJobs(now = new Date()): Job[] {
  return jobs
    .filter((job) => !job.closesOn || new Date(job.closesOn) >= now)
    .sort((a, b) => new Date(b.postedOn).getTime() - new Date(a.postedOn).getTime());
}
