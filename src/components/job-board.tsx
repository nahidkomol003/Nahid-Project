"use client";

import { useMemo, useState } from "react";
import { jobFilters, type Job, type JobTag } from "@/lib/jobs";
import { formatDate } from "@/lib/format";

/**
 * Filter chips plus the listings.
 *
 * Only tags that actually appear on a live role are offered, so the board never
 * shows a filter that leads to an empty list.
 */

const ALL = "__all__";

export function JobBoard({ jobs, email }: { jobs: Job[]; email: string }) {
  const [active, setActive] = useState<string>(ALL);

  const counts = useMemo(() => {
    const map = new Map<JobTag, number>();
    for (const job of jobs) {
      for (const tag of job.tags) map.set(tag, (map.get(tag) ?? 0) + 1);
    }
    return jobFilters
      .filter((tag) => map.has(tag))
      .map((tag) => ({ tag, count: map.get(tag) as number }));
  }, [jobs]);

  const shown = useMemo(
    () => (active === ALL ? jobs : jobs.filter((job) => job.tags.includes(active as JobTag))),
    [jobs, active],
  );

  if (jobs.length === 0) return <EmptyBoard email={email} />;

  return (
    <>
      {counts.length > 0 && (
        <div className="border-t border-line pt-6">
          <p className="label text-faint">Filter</p>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {[{ tag: "All" as const, count: jobs.length }, ...counts].map((chip) => {
              const value = chip.tag === "All" ? ALL : chip.tag;
              const current = value === active;
              return (
                <button
                  key={chip.tag}
                  type="button"
                  onClick={() => setActive(value)}
                  aria-pressed={current}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 motion-reduce:transition-none ${
                    current
                      ? "border-accent bg-accent text-[color:var(--accent-ink)]"
                      : "border-line text-muted hover:-translate-y-0.5 hover:border-accent hover:text-accent motion-reduce:hover:translate-y-0"
                  }`}
                >
                  {chip.tag}
                  <span className={current ? "opacity-70" : "text-faint"}>{chip.count}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <p className="label mt-8 text-faint" aria-live="polite">
        {shown.length} {shown.length === 1 ? "role" : "roles"}
        {active !== ALL && ` tagged ${active}`}
      </p>

      <ul className="mt-5 space-y-4">
        {shown.map((job) => (
          <li key={job.id}>
            <JobCard job={job} />
          </li>
        ))}
      </ul>
    </>
  );
}

function JobCard({ job }: { job: Job }) {
  return (
    <article
      id={job.id}
      className="group scroll-mt-24 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent sm:p-6"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="label flex flex-wrap items-center gap-x-2 gap-y-1 text-faint">
            <span className="text-accent">{job.company}</span>
            <span aria-hidden="true">/</span>
            <span>{job.location}</span>
            <span aria-hidden="true">/</span>
            <span>{job.type}</span>
          </div>

          <h3 className="mt-2.5 text-[19px] font-semibold leading-snug tracking-tight text-balance sm:text-[21px]">
            {job.title}
          </h3>

          <p className="mt-2.5 max-w-2xl text-[14.5px] leading-relaxed text-muted">{job.summary}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2">
            {job.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line px-2.5 py-1 text-[12px] text-muted"
              >
                {tag}
              </span>
            ))}
            {/* Only shown when the employer states one. Never estimated. */}
            {job.salary && (
              <span className="rounded-full bg-sunk px-2.5 py-1 text-[12px] font-medium">
                {job.salary}
              </span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-[14px] font-semibold text-[color:var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            Apply
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
            <span className="sr-only">
              for {job.title} at {job.company}, opens the employer&apos;s site
            </span>
          </a>
          <p className="label text-faint">Added {formatDate(job.postedOn)}</p>
        </div>
      </div>
    </article>
  );
}

/**
 * What the board shows before the first role is listed.
 *
 * Deliberately says the board is new rather than pretending something went
 * wrong, and gives both sides of the market something to do.
 */
function EmptyBoard({ email }: { email: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-sunk p-7 text-center sm:p-12">
      <p className="label text-accent">No roles listed yet</p>
      <h2 className="font-display mx-auto mt-4 max-w-[22ch] text-[22px] font-extrabold leading-[1.2] tracking-[-0.025em] text-balance sm:text-[28px]">
        This board is new. The first roles go up shortly.
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
        Every listing here will be a real, open role with a link straight to the
        employer&apos;s own posting. Nothing invented to fill space.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <a
          href={`mailto:${email}?subject=${encodeURIComponent("Post a product marketing role")}`}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[14px] font-semibold text-[color:var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          Post a role
        </a>
        <a
          href={`mailto:${email}?subject=${encodeURIComponent("Tell me when roles are posted")}`}
          className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-[14px] font-medium transition-colors hover:border-accent hover:text-accent"
        >
          Tell me when roles go up
        </a>
      </div>
    </div>
  );
}
