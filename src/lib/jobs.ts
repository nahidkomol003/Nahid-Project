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
 * Empty at launch on purpose. Listings are added as real openings are found
 * and checked, rather than seeded with examples that would read as genuine
 * vacancies at named companies.
 */
export const jobs: Job[] = [];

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
