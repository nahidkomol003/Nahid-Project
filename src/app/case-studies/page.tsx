import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { Reveal } from "@/components/motion";
import { PriorResults } from "@/components/growth-results";
import { caseStudies } from "@/lib/case-studies";
import { profile } from "@/lib/career";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Search Console verified growth, in full: ShopiDevs +169% organic clicks, MotionKit +2,443%, BricksFly from zero to 689. Every figure shown with its starting point.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <main>
      {/* ---------------- hero ---------------- */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-16 sm:pt-20">
          <Reveal>
            <p className="label text-accent">Case studies</p>
            <h1 className="font-display mt-5 max-w-3xl text-[36px] font-extrabold leading-[1.05] tracking-[-0.035em] text-balance sm:text-[52px]">
              The work, the numbers, and what it took
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted">
              Open any one for the full account. Every figure is a Google Search
              Console reading shown with the point it started from, because a
              click count without its baseline proves nothing.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- the list ---------------- */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <ul className="divide-y divide-line border-y border-line">
          {caseStudies.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/case-studies/${item.path}` as Route}
                className="group flex w-full items-center gap-5 py-7 sm:gap-8"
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
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------------- prior record ---------------- */}
      <section className="border-y border-line bg-surface">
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
