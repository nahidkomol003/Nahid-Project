import type { CaseStudy } from "@/lib/case-studies";
import { VideoReel } from "@/components/video-reel";

/**
 * The body of one case study. A server component: nothing here is interactive,
 * so none of it needs to ship as JavaScript.
 */
export function CaseStudyDetail({ item, email }: { item: CaseStudy; email: string }) {
  return <Detail item={item} email={email} />;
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
          <div className="grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-3">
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

          {/* The walkthrough sits directly under the figures it explains, so
              anyone who would rather be shown the console than read about it
              does not have to scroll the whole study first. */}
          {item.video && (
            <figure className="mt-10">
              <VideoReel id={item.video.id} title={item.video.title} playLabel="Play the walkthrough" />
              <figcaption className="mt-3 text-[13px] leading-relaxed text-faint">
                A walkthrough of the Search Console data behind this case study.
              </figcaption>
            </figure>
          )}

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
            <div className="rounded-2xl bg-sunk p-5">
              <p className="label" style={{ color: hue }}>
                At a glance
              </p>
              <dl className="mt-4 space-y-3.5">
                {item.glance.map((row) => (
                  <div key={row.label}>
                    <dt className="text-[12px] font-medium text-faint">{row.label}</dt>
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
              <div key={finding.title} className="rounded-2xl bg-surface shadow-[var(--lift)] p-5">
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
              <li key={phase.title} className="rounded-2xl bg-surface shadow-[var(--lift)] p-5 sm:p-6">
                <div className="grid gap-5 sm:grid-cols-[1fr_1fr] sm:gap-8">
                  <div>
                    <span
                      className="inline-block rounded-md px-2.5 py-1 text-[12px] font-semibold"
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

          <div className="mt-6 overflow-x-auto rounded-2xl ">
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
              <div className="mt-4 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-3">
                {item.monthly.rows.map((row) => (
                  <div key={row.metric} className="bg-surface p-5">
                    <p className="label text-faint">{row.metric}</p>
                    <p className="mt-2.5 text-[15px]">
                      {row.before && (
                        <>
                          <span className="text-muted">{row.before}</span>
                          <span aria-hidden="true" className="mx-2 text-faint">
                            &rarr;
                          </span>
                        </>
                      )}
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
              <p className="label text-faint">{item.topPagesLabel}</p>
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
                        {item.topPagesArrow ? "\u2192" : "\u00b7"}
                      </span>
                      <span className="font-semibold text-ink">{page.after}</span>
                      {!item.topPagesArrow && <span className="ml-1">clicks</span>}
                    </span>
                    <span className="w-[5.5rem] text-right font-semibold" style={{ color: hue }}>
                      {page.change}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.product && (
            <div className="mt-8">
              <p className="label text-faint">{item.product.label}</p>
              <div className="mt-4 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-4">
                {item.product.rows.map((row) => (
                  <div key={row.label} className="bg-surface p-5">
                    <p
                      className="font-display text-[28px] font-extrabold leading-none tracking-[-0.035em]"
                      style={{ color: hue }}
                    >
                      {row.value}
                    </p>
                    <p className="mt-2.5 text-[13.5px] font-medium">{row.label}</p>
                    <p className="mt-1 text-[12.5px] leading-snug text-faint">{row.detail}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 max-w-2xl text-[12px] leading-relaxed text-faint">{item.product.note}</p>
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
              <div key={take.title} className="rounded-2xl bg-sunk p-5">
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
          className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[14px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          style={{ background: hue }}
        >
          Let&apos;s look at yours
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </div>
  );
}
