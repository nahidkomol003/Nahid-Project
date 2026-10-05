"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { TocItem } from "@/lib/article";
import { railProof, resultSource } from "@/lib/results";

/**
 * The reading furniture that sits alongside a post: progress, contents,
 * the results card and the share row.
 *
 * All of it is one client component because the pieces share scroll state and
 * splitting them would mean three scroll listeners instead of one.
 */

/* ------------------------------------------------------------- contents */

function useActiveHeading(toc: TocItem[]) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    if (toc.length === 0) return;

    const headings = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      // The heading whose top has most recently passed the reading line.
      const line = window.scrollY + 140;
      let current = headings[0];
      for (const h of headings) {
        if (h.offsetTop <= line) current = h;
        else break;
      }
      setActive(current.id);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [toc]);

  return active;
}

/**
 * `inline` is the phone and tablet disclosure that sits above the article.
 * `rail` is the always-open list in the desktop sidebar. The page picks one per
 * breakpoint, so only the needed markup ships instead of both.
 */
export function TableOfContents({
  toc,
  variant,
}: {
  toc: TocItem[];
  variant: "inline" | "rail";
}) {
  const active = useActiveHeading(toc);
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);

  // Keep the active entry in view when the list is long enough to scroll.
  useEffect(() => {
    const list = listRef.current;
    if (!list || !active) return;
    const link = list.querySelector<HTMLElement>(`[data-for="${CSS.escape(active)}"]`);
    if (!link) return;
    const above = link.offsetTop < list.scrollTop;
    const below = link.offsetTop + link.offsetHeight > list.scrollTop + list.clientHeight;
    if (above || below) {
      list.scrollTo({ top: link.offsetTop - list.clientHeight / 2, behavior: "smooth" });
    }
  }, [active]);

  if (toc.length < 3) return null; // Not enough sections to be worth the furniture.

  // In the rail the list fills whatever height is left after the proof card and
  // the CTA have taken theirs, rather than claiming a fixed slice and pushing
  // them off the bottom of the screen.
  const listClass =
    variant === "rail"
      ? "min-h-0 flex-1 space-y-1 overflow-y-auto pr-1"
      : "max-h-[min(54vh,420px)] space-y-1 overflow-y-auto pr-1";

  const list = (
    <ol ref={listRef} className={listClass} data-lenis-prevent>
      {toc.map((item) => {
        const current = item.id === active;
        return (
          <li key={item.id} className={item.level === 3 ? "pl-3.5" : ""}>
            <a
              href={`#${item.id}`}
              data-for={item.id}
              onClick={() => setOpen(false)}
              aria-current={current ? "location" : undefined}
              className={`block border-l-2 py-1.5 pl-3 text-[13.5px] leading-snug transition-colors duration-200 ${
                current
                  ? "border-accent font-medium text-ink"
                  : "border-transparent text-muted hover:border-line hover:text-ink"
              }`}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ol>
  );

  if (variant === "rail") {
    return (
      <div className="flex min-h-0 flex-1 flex-col">
        <p className="label mb-3 shrink-0">Contents</p>
        {list}
      </div>
    );
  }

  return (
    <>
      {/* A disclosure, so the contents never push the article down. */}
      <div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between rounded-lg border border-line bg-surface px-4 py-3 text-left"
        >
          <span className="label">Contents, {toc.length} sections</span>
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={`h-4 w-4 text-muted transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <div
          className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${
            open ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">{list}</div>
        </div>
      </div>

    </>
  );
}

/* ----------------------------------------------------------- growth proof */

/**
 * The proof card under the contents.
 *
 * It rotates through three real Search Console results rather than listing all
 * of them: the rail is 268px wide and a stacked list of nine numbers reads as
 * noise. One claim at a time, with its own colour, is legible at a glance while
 * someone is mid-article.
 *
 * Rotation pauses on hover and for anyone who asked for reduced motion, and the
 * dots let a reader drive it themselves.
 */
export function GrowthProof() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % railProof.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const item = railProof[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative shrink-0 overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--lift)] transition-shadow duration-300 hover:shadow-[var(--lift-hover)] motion-reduce:transition-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full opacity-[0.16] blur-2xl transition-colors duration-700"
        style={{ background: item.hue }}
      />

      <div className="relative p-4">
        <div className="flex items-center justify-between">
          <p className="label" style={{ color: item.hue }}>
            Real result
          </p>
          <span className="text-[11px] text-faint">{index + 1}/{railProof.length}</span>
        </div>

        {/* Keyed so React swaps the node and the entry animation replays. */}
        <div key={item.slug} className="mt-3 animate-[proofIn_420ms_ease-out]">
          <p
            className="font-display text-[27px] font-extrabold leading-none tracking-[-0.03em]"
            style={{ color: item.hue }}
          >
            {item.headline}
          </p>
          <p className="mt-1.5 text-[12.5px] leading-snug text-muted">{item.detail}</p>
          <p className="mt-3 text-[13.5px] font-semibold tracking-tight">{item.brand}</p>
          <p className="text-[12px] text-faint">{item.context}</p>
        </div>

        <div className="mt-4 flex items-center gap-1.5">
          {railProof.map((proof, i) => (
            <button
              key={proof.slug}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show the ${proof.brand} result`}
              aria-current={i === index}
              className="h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none"
              style={{
                width: i === index ? 18 : 6,
                background: i === index ? proof.hue : "var(--line)",
              }}
            />
          ))}
        </div>

        <p className="mt-3 text-[11px] text-faint">Source: {resultSource}</p>

        <Link
          href="/portfolio#results"
          className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold transition-opacity hover:opacity-70"
          style={{ color: item.hue }}
        >
          See all three
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- work with me */

export function RailCTA({ email }: { email: string }) {
  return (
    <div className="shrink-0 rounded-xl border border-line bg-sunk p-4">
      <p className="text-[13.5px] font-semibold leading-snug tracking-tight">
        Want numbers like these on your product?
      </p>
      <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
        Ten years turning technical products into traffic that converts.
      </p>
      <a
        href={`mailto:${email}?subject=${encodeURIComponent("Growth help")}`}
        className="mt-3.5 flex items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-2.5 text-[13px] font-semibold text-[color:var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        Talk to Nahid
        <span aria-hidden="true">&rarr;</span>
      </a>
    </div>
  );
}
