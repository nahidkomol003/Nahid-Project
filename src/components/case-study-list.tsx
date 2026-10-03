"use client";

import { useEffect, useState } from "react";
import type { CaseStudy } from "@/lib/case-studies";

/**
 * The case studies, as a list that opens in place.
 *
 * Every panel stays in the HTML whether it is open or shut, collapsed with a
 * grid row rather than unmounted, so the full write-up is crawlable and a
 * shared link to #shopidevs lands on real content. `inert` keeps the links
 * inside a shut panel out of the tab order.
 *
 * One open at a time: these run long, and two expanded panels make the list
 * impossible to scan.
 */
export function CaseStudyList({ items, email }: { items: CaseStudy[]; email: string }) {
  const [open, setOpen] = useState<string | null>(null);

  // A link to /case-studies#shopidevs should arrive with that one already open.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    if (!items.some((item) => item.slug === hash)) return;
    setOpen(hash);
    // After the panel has had a frame to expand, bring it to the top.
    const id = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => window.clearTimeout(id);
  }, [items]);

  const toggle = (slug: string) => {
    const next = open === slug ? null : slug;
    setOpen(next);
    // Keep the address bar in step, without pushing history entries.
    if (typeof window !== "undefined") {
      const url = next ? `#${next}` : window.location.pathname;
      window.history.replaceState(null, "", url);
    }
  };

  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li key={item.slug} id={item.slug} className="scroll-mt-20">
          <Row item={item} open={open === item.slug} onToggle={() => toggle(item.slug)} email={email} />
        </li>
      ))}
    </ul>
  );
}

function Row({
  item,
  open,
  onToggle,
  email,
}: {
  item: CaseStudy;
  open: boolean;
  onToggle: () => void;
  email: string;
}) {
  return (
    <>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`panel-${item.slug}`}
          className="group flex w-full items-center gap-5 py-7 text-left transition-colors sm:gap-8"
        >
          <span
            aria-hidden="true"
            className="hidden h-11 w-1 shrink-0 rounded-full transition-all duration-300 group-hover:h-14 sm:block"
            style={{ background: item.hue }}
          />

          <span className="min-w-0 flex-1">
            <span className="label block text-faint">{item.kind}</span>
            <span className="mt-1.5 block text-[20px] font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-[23px]">
              {item.brand}
            </span>
            <span className="mt-2 block max-w-xl text-[14.5px] leading-snug text-muted">
              {item.summary}
            </span>
          </span>

          <span className="shrink-0 text-right">
            <span
              className="font-display block text-[26px] font-extrabold leading-none tracking-[-0.035em] sm:text-[34px]"
              style={{ color: item.hue }}
            >
              {item.headline}
            </span>
            <span className="mt-1.5 block text-[11.5px] text-faint">{item.headlineLabel}</span>
          </span>

          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-accent group-hover:text-accent"
          >
            <svg
              viewBox="0 0 24 24"
              className={`h-4 w-4 transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-45" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </button>
      </h3>

      <div
        id={`panel-${item.slug}`}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <Detail item={item} email={email} />
        </div>
      </div>
    </>
  );
}

function SectionHeading({ n, children, hue }: { n: string; children: React.ReactNode; hue: string }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="font-display text-[12px] font-extrabold tracking-[0.1em]" style={{ color: hue }}>
        {n}
      </span>
      <h4 className="text-[19px] font-semibold tracking-[-0.02em] sm:text-[22px]">{children}</h4>
    </div>
  );
}

function Detail({ item, email }: { item: CaseStudy; email: string }) {
  const { hue } = item;

  return (
    <div className="pb-16 pt-2">
      {/* -------- at a glance + the three numbers -------- */}
      <div className="grid gap-8 lg:grid-cols-[1fr_300px] lg:gap-12">
        <div className="order-2 lg:order-1">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {item.bigNumbers.map((big) => (
              <div key={big.label} className="bg-surface p-5">
                <p className="label text-faint">{big.label}</p>
                <p
                  className="font-display mt-3 text-[32px] font-extrabold leading-none tracking-[-0.035em]"
                  style={{ color: hue }}
                >
                  {big.value}
                </p>
                <p className="mt-2.5 text-[12.5px] leading-snug text-muted">{big.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11.5px] text-faint">Source: {item.source}</p>

          {item.client && (
            <div className="mt-10">
              <SectionHeading n="01" hue={hue}>
                The client
              </SectionHeading>
              <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-muted">{item.client}</p>
            </div>
          )}

          {item.challenge && (
            <div className="mt-10">
              <SectionHeading n="02" hue={hue}>
                The challenge
              </SectionHeading>
              <ul className="mt-4 max-w-2xl space-y-2.5">
                {item.challenge.map((line) => (
                  <li
                    key={line}
                    className="grid grid-cols-[18px_1fr] gap-1 text-[15px] leading-snug text-muted"
                  >
                    <span aria-hidden="true" style={{ color: hue }}>
                      &rarr;
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* The glance box. Sits first on a phone, beside the numbers above it. */}
        {item.glance && (
          <aside className="order-1 lg:order-2">
            <div className="rounded-2xl border border-line bg-sunk p-5">
              <p className="label" style={{ color: hue }}>
                At a glance
              </p>
              <dl className="mt-4 space-y-3.5">
                {item.glance.map((row) => (
                  <div key={row.label}>
                    <dt className="text-[11px] uppercase tracking-[0.1em] text-faint">{row.label}</dt>
                    <dd className="mt-1 text-[13.5px] leading-snug">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        )}
      </div>

      {/* -------- diagnosis -------- */}
      {item.diagnosis && (
        <div className="mt-12">
          <SectionHeading n="03" hue={hue}>
            The diagnosis
          </SectionHeading>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {item.diagnosis.map((finding, i) => (
              <div key={finding.title} className="rounded-2xl border border-line bg-surface p-5">
                <span
                  className="font-display text-[13px] font-extrabold tracking-[0.08em]"
                  style={{ color: hue }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-[15.5px] font-semibold leading-snug tracking-tight text-balance">
                  {finding.title}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{finding.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* -------- approach -------- */}
      {item.phases && (
        <div className="mt-12">
          <SectionHeading n="04" hue={hue}>
            The approach
          </SectionHeading>
          <ol className="mt-6 space-y-5">
            {item.phases.map((phase, i) => (
              <li key={phase.title} className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                <div className="grid gap-5 sm:grid-cols-[1fr_1fr] sm:gap-8">
                  <div>
                    <span
                      className="inline-block rounded-full px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em]"
                      style={{ background: `color-mix(in srgb, ${hue} 12%, transparent)`, color: hue }}
                    >
                      Phase {i + 1}
                    </span>
                    <p className="mt-3 text-[17px] font-semibold tracking-[-0.02em]">{phase.title}</p>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{phase.body}</p>
                  </div>
                  <ul className="space-y-2 sm:border-l sm:border-line sm:pl-8">
                    {phase.items.map((line) => (
                      <li
                        key={line}
                        className="grid grid-cols-[16px_1fr] gap-1 text-[13.5px] leading-snug text-muted"
                      >
                        <span aria-hidden="true" style={{ color: hue }}>
                          &rarr;
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* -------- what was shipped, for the shorter entries -------- */}
      {item.delivered && (
        <div className="mt-12">
          <SectionHeading n="02" hue={hue}>
            What I shipped
          </SectionHeading>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {item.delivered.map((line) => (
              <li
                key={line}
                className="grid grid-cols-[18px_1fr] gap-1 text-[14.5px] leading-snug text-muted"
              >
                <span aria-hidden="true" style={{ color: hue }}>
                  &rarr;
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* -------- results -------- */}
      {item.table && (
        <div className="mt-12">
          <SectionHeading n={item.phases ? "05" : "03"} hue={hue}>
            The results
          </SectionHeading>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <thead>
                <tr className="bg-sunk">
                  <th className="label px-5 py-3 font-medium text-faint">Metric</th>
                  <th className="label px-5 py-3 font-medium text-faint">Before</th>
                  <th className="label px-5 py-3 font-medium text-faint">After</th>
                  <th className="label px-5 py-3 font-medium text-faint">Change</th>
                </tr>
              </thead>
              <tbody>
                {item.table.map((row) => (
                  <tr key={row.metric} className="border-t border-line">
                    <td className="px-5 py-3.5 text-[14.5px] font-medium">{row.metric}</td>
                    <td className="px-5 py-3.5 text-[14.5px] text-muted">{row.before}</td>
                    <td className="px-5 py-3.5 text-[14.5px] font-semibold">{row.after}</td>
                    <td className="px-5 py-3.5 text-[14.5px] font-semibold" style={{ color: hue }}>
                      {row.change}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {item.monthly && (
            <div className="mt-8">
              <p className="label text-faint">{item.monthly.label}</p>
              <div className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
                {item.monthly.rows.map((row) => (
                  <div key={row.metric} className="bg-surface p-5">
                    <p className="label text-faint">{row.metric}</p>
                    <p className="mt-2.5 text-[15px]">
                      <span className="text-muted">{row.before}</span>
                      <span aria-hidden="true" className="mx-2 text-faint">
                        &rarr;
                      </span>
                      <span className="font-display text-[22px] font-extrabold tracking-[-0.03em]">
                        {row.after}
                      </span>
                    </p>
                    <p className="mt-1.5 text-[13px] font-semibold" style={{ color: hue }}>
                      {row.change}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {item.topPages && (
            <div className="mt-8">
              <p className="label text-faint">Biggest individual gains, clicks</p>
              <ul className="mt-4 space-y-2">
                {item.topPages.map((page) => (
                  <li
                    key={page.page}
                    className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line pb-2 text-[14px] last:border-0"
                  >
                    <span className="font-mono text-[12.5px] text-muted">{page.page}</span>
                    <span className="ml-auto text-muted">
                      {page.before}
                      <span aria-hidden="true" className="mx-1.5 text-faint">
                        &rarr;
                      </span>
                      <span className="font-semibold text-ink">{page.after}</span>
                    </span>
                    <span className="w-[5.5rem] text-right font-semibold" style={{ color: hue }}>
                      {page.change}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* The metric that did not move, stated rather than buried. */}
          {item.pending && (
            <p className="mt-7 max-w-2xl border-l-2 border-line pl-4 text-[14px] leading-relaxed text-muted">
              {item.pending}
            </p>
          )}
        </div>
      )}

      {/* -------- takeaways -------- */}
      {item.takeaways && (
        <div className="mt-12">
          <SectionHeading n="06" hue={hue}>
            What made it work
          </SectionHeading>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {item.takeaways.map((take) => (
              <div key={take.title} className="rounded-2xl border border-line bg-sunk p-5">
                <p className="text-[15.5px] font-semibold leading-snug tracking-tight text-balance">
                  {take.title}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{take.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* -------- cta -------- */}
      <div
        className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-2xl p-6 sm:p-7"
        style={{ background: `color-mix(in srgb, ${hue} 9%, transparent)` }}
      >
        <p className="max-w-md text-[17px] font-semibold leading-snug tracking-[-0.02em] text-balance">
          Want an intent-led content system for your SaaS?
        </p>
        <a
          href={`mailto:${email}?subject=${encodeURIComponent(`Growth help, after reading the ${item.brand} case study`)}`}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          style={{ background: hue }}
        >
          Book a call
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </div>
  );
}
