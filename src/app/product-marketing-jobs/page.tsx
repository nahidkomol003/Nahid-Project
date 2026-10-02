import type { Metadata } from "next";
import { JobBoard } from "@/components/job-board";
import { openJobs } from "@/lib/jobs";
import { profile } from "@/lib/career";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Product Marketing Jobs",
  description:
    "A curated board of open product marketing roles across WordPress, SaaS, eCommerce and the Bangladesh market. Every listing links straight to the employer.",
  alternates: { canonical: "/product-marketing-jobs" },
};

// Listings are read at request time so a role passing its closing date drops
// off without needing a rebuild.
export const revalidate = 3600;

const FOR_CANDIDATES = [
  "Every role links to the employer's own posting, not a reposted copy",
  "Each one was opened and checked before it went up",
  "Salary is shown only when the employer states it",
  "Global means open worldwide, so you can apply from Bangladesh",
];

export default function ProductMarketingJobsPage() {
  const roles = openJobs();

  return (
    <main className="mx-auto max-w-5xl px-5 py-14 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="label text-accent">Job board</p>
        <h1 className="font-display mt-4 text-[36px] font-extrabold leading-[1.04] tracking-[-0.035em] text-balance sm:text-[50px]">
          Product marketing jobs worth applying to
        </h1>
        <p className="mt-5 text-[16.5px] leading-relaxed text-muted sm:text-[17px]">
          Open roles across WordPress, SaaS, eCommerce and the Bangladesh
          market. I read a lot of these postings anyway, so the ones worth your
          time end up here.
        </p>
      </header>

      <Reveal>
        <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
          {FOR_CANDIDATES.map((line) => (
            <li key={line} className="grid grid-cols-[16px_1fr] gap-1.5 text-[13.5px] leading-snug text-muted">
              <span aria-hidden="true" className="text-accent">
                &rarr;
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-12">
        <JobBoard jobs={roles} email={profile.email} />
      </div>

      {/* ---------------- hiring ---------------- */}
      <section
        aria-label="Post a role"
        className="mt-20 overflow-hidden rounded-2xl border border-line bg-sunk p-6 sm:p-10"
      >
        <div className="grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-12">
          <div>
            <p className="label text-accent">Hiring?</p>
            <h2 className="font-display mt-3 text-[24px] font-extrabold leading-[1.12] tracking-[-0.03em] text-balance sm:text-[30px]">
              Send me the role and I will list it
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
              Free, for now. Product marketing, content, SEO, GTM and growth
              roles. WordPress and SaaS companies especially, and anything open
              to people working from Bangladesh.
            </p>
            <ul className="mt-5 space-y-2 text-[14.5px] text-muted">
              {[
                "Send the link to your own job posting, not a description to retype",
                "Say whether it is open to remote candidates and from where",
                "Include the salary range if you can; listings that show one get read more",
              ].map((line) => (
                <li key={line} className="grid grid-cols-[18px_1fr] gap-1">
                  <span aria-hidden="true" className="text-accent">
                    &rarr;
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
            <p className="label text-faint">Send it here</p>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent("Post a product marketing role")}`}
              className="mt-2 block break-words text-[17px] font-semibold tracking-tight text-accent underline underline-offset-4 transition-opacity hover:opacity-75 sm:text-[19px]"
            >
              {profile.email}
            </a>
            <p className="mt-4 text-[13.5px] leading-relaxed text-muted">
              Put the job title and company in the subject line. I check that the
              posting is live before it goes up.
            </p>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent("Post a product marketing role")}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[14px] font-semibold text-[color:var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Post a role
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
