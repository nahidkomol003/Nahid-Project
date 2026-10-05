"use client";

import { useEffect, useRef, useState } from "react";
import { priorResults, results, resultSource } from "@/lib/results";

/**
 * The three verified Search Console results, as cards.
 *
 * Every figure carries its baseline ("up from 30") because a click count with
 * no starting point proves nothing, and the source is named on each card. The
 * numbers are his, from the console; none are estimated here.
 */
export function GrowthResults() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {results.map((result, i) => (
        <ResultCard key={result.slug} result={result} delay={i * 110} />
      ))}
    </div>
  );
}

function ResultCard({
  result,
  delay,
}: {
  result: (typeof results)[number];
  delay: number;
}) {
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`group relative overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--lift)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[var(--lift-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      }`}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-[0.14] blur-3xl transition-all duration-700 ease-out group-hover:-translate-x-6 group-hover:translate-y-4 group-hover:scale-150 group-hover:opacity-[0.26] motion-reduce:transition-none motion-reduce:group-hover:transform-none"
        style={{ background: result.hue }}
      />

      <div className="relative p-6 sm:p-7">
        <div
          className="inline-flex items-center gap-2 rounded-md px-2.5 py-1 text-[12px] font-semibold"
          style={{ background: `color-mix(in srgb, ${result.hue} 12%, transparent)`, color: result.hue }}
        >
          {result.method}
          <span aria-hidden="true" className="opacity-50">
            &middot;
          </span>
          {result.window}
        </div>

        <h3 className="font-display mt-4 text-[27px] font-extrabold leading-none tracking-[-0.03em]">
          {result.brand}
        </h3>
        <p className="mt-2 text-[14px] text-muted">
          {result.kind} <span aria-hidden="true">&middot;</span> {result.context}
        </p>

        <dl className="mt-6 space-y-4 border-t border-line pt-5">
          {result.metrics.map((metric) => (
            <div key={metric.label} className="grid grid-cols-[1fr_auto] items-baseline gap-3">
              <div className="min-w-0">
                <dt className="label text-faint">{metric.label}</dt>
                <dd className="font-display mt-1 text-[30px] font-extrabold leading-none tracking-[-0.03em]">
                  {metric.value}
                </dd>
                <p className="mt-1 text-[12.5px] text-faint">up from {metric.from}</p>
              </div>
              <span
                className="shrink-0 whitespace-nowrap text-[13px] font-semibold"
                style={{ color: result.hue }}
              >
                {metric.delta}
              </span>
            </div>
          ))}
        </dl>

        <div className="mt-6 rounded-xl bg-sunk p-4">
          <p className="label text-faint">What I delivered</p>
          <ul className="mt-2.5 space-y-1.5">
            {result.delivered.map((item) => (
              <li key={item} className="grid grid-cols-[14px_1fr] gap-1.5 text-[13.5px] leading-snug">
                <span aria-hidden="true" style={{ color: result.hue }}>
                  &rarr;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-4 text-[11.5px] text-faint">Source: {resultSource}</p>
      </div>
    </article>
  );
}

/**
 * The earlier track record, shown under the console-verified three.
 *
 * Deliberately a lighter treatment: these come from his documented role history
 * rather than a Search Console export, and the page should not imply the same
 * grade of evidence for both.
 */
export function PriorResults() {
  return (
    <div className="grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {priorResults.map((item, i) => (
        <PriorCard key={item.slug} item={item} delay={i * 90} />
      ))}
    </div>
  );
}

function PriorCard({ item, delay }: { item: (typeof priorResults)[number]; delay: number }) {
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`group border-t-2 border-line pt-5 transition-all duration-700 ease-out hover:border-accent motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[15px] font-semibold tracking-tight">{item.brand}</h3>
        <span className="label shrink-0 text-faint">{item.period}</span>
      </div>
      <p className="mt-0.5 text-[12.5px] text-faint">{item.kind}</p>

      <p className="font-display mt-4 text-[34px] font-extrabold leading-none tracking-[-0.035em] text-accent">
        {item.headline}
      </p>
      <p className="mt-1.5 text-[13.5px] leading-snug text-muted">{item.detail}</p>

      <ul className="mt-4 space-y-1.5">
        {item.proof.map((line) => (
          <li key={line} className="grid grid-cols-[13px_1fr] gap-1.5 text-[13px] leading-snug text-muted">
            <span aria-hidden="true" className="text-faint">
              &rarr;
            </span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
