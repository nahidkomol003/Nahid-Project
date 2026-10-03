import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { Reveal, RevealGroup } from "@/components/motion";
import { PriorResults } from "@/components/growth-results";
import { results, resultSource } from "@/lib/results";
import { brands } from "@/lib/brands";
import { profile } from "@/lib/career";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Three Search Console verified growth results in full: MotionKit, Shopidevs and BricksFly. Every figure shown with its starting point.",
  alternates: { canonical: "/case-studies" },
};

/** Where a brand's own site is known, the case study links to it. */
function siteFor(slug: string): string | undefined {
  return brands.find((brand) => brand.slug === slug)?.url || undefined;
}

export default function CaseStudiesPage() {
  return (
    <main>
      {/* ---------------- hero ---------------- */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-5xl px-6 pb-16 pt-16 sm:pt-20">
          <Reveal>
            <p className="label text-accent">Case studies</p>
            <h1 className="font-display mt-5 max-w-3xl text-[36px] font-extrabold leading-[1.05] tracking-[-0.035em] text-balance sm:text-[52px]">
              Three products, three months each, and the numbers behind them
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted">
              Each figure below is a {resultSource} reading shown with the point
              it started from. A click count without its baseline proves
              nothing, so none are printed that way here.
            </p>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-3">
            {results.map((result) => (
              <a
                key={result.slug}
                href={`#${result.slug}`}
                className="group flex items-baseline gap-2.5 border-t-2 pt-3 transition-opacity hover:opacity-70"
                style={{ borderTopColor: result.hue }}
              >
                <span
                  className="font-display text-[22px] font-extrabold leading-none tracking-[-0.03em]"
                  style={{ color: result.hue }}
                >
                  {result.metrics[0].delta}
                </span>
                <span className="text-[13px] text-muted">{result.brand}</span>
              </a>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------------- the three ---------------- */}
      {results.map((result, index) => {
        const site = siteFor(result.slug);
        return (
          <section
            key={result.slug}
            id={result.slug}
            className="scroll-mt-20 border-b border-line odd:bg-surface"
          >
            <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
              <Reveal>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span
                    className="font-display text-[13px] font-extrabold tracking-[0.1em]"
                    style={{ color: result.hue }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]"
                    style={{
                      background: `color-mix(in srgb, ${result.hue} 12%, transparent)`,
                      color: result.hue,
                    }}
                  >
                    {result.context}
                  </span>
                  <span className="label text-faint">
                    {result.kind} &middot; {result.window} &middot; {result.method}
                  </span>
                </div>

                <h2 className="font-display mt-5 text-[30px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[40px]">
                  {result.brand}
                </h2>
              </Reveal>

              {/* The metric row. Every value carries its own "up from". */}
              <RevealGroup className="mt-9 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
                {result.metrics.map((metric) => (
                  <div key={metric.label} className="bg-paper p-5 sm:p-6">
                    <p className="label text-faint">{metric.label}</p>
                    <p
                      className="font-display mt-3 text-[34px] font-extrabold leading-none tracking-[-0.035em]"
                      style={{ color: result.hue }}
                    >
                      {metric.value}
                    </p>
                    <p className="mt-2.5 text-[13px] text-muted">
                      up from <span className="font-medium text-ink">{metric.from}</span>
                    </p>
                    <p className="mt-1 text-[13px] font-semibold">{metric.delta}</p>
                  </div>
                ))}
              </RevealGroup>

              <div className="mt-9 grid gap-8 sm:grid-cols-[1fr_1fr] sm:gap-12">
                <Reveal>
                  <p className="label">What I shipped</p>
                  <ul className="mt-4 space-y-2.5">
                    {result.delivered.map((item) => (
                      <li
                        key={item}
                        className="grid grid-cols-[18px_1fr] gap-1 text-[15px] leading-snug text-muted"
                      >
                        <span aria-hidden="true" style={{ color: result.hue }}>
                          &rarr;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal>
                  <p className="label">Where the numbers come from</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">
                    {resultSource}, covering {result.window} of work on{" "}
                    {result.brand}. Nothing on this page is modelled, projected
                    or rounded up.
                  </p>
                  {site && (
                    <a
                      href={site}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold transition-opacity hover:opacity-70"
                      style={{ color: result.hue }}
                    >
                      Visit {result.brand}
                      <span aria-hidden="true">&rarr;</span>
                    </a>
                  )}
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      {/* ---------------- prior record ---------------- */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <p className="label text-faint">Before that</p>
            <h2 className="font-display mt-3 max-w-3xl text-[26px] font-extrabold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[34px]">
              Ten years of the same job, at six more brands
            </h2>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-muted">
              These come from his role record rather than a console export, so
              they are a track record rather than readings taken the same way as
              the three above.
            </p>
          </Reveal>
          <div className="mt-12">
            <PriorResults />
          </div>
        </div>
      </section>

      {/* ---------------- cta ---------------- */}
      <section>
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <Reveal>
            <h2 className="font-display mx-auto max-w-2xl text-[28px] font-extrabold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[38px]">
              Want the same kind of number on your product?
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent("Growth help")}`}
                className="rounded-full bg-accent px-6 py-3 text-[14.5px] font-semibold text-[color:var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Talk to Nahid
              </a>
              <Link
                href={"/portfolio" as Route}
                className="rounded-full border border-line px-6 py-3 text-[14.5px] font-medium transition-colors hover:border-accent hover:text-accent"
              >
                See the published work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
