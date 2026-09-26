"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { TocItem } from "@/lib/article";

/**
 * The reading furniture that sits alongside a post: progress, contents,
 * the results card and the share row.
 *
 * All of it is one client component because the pieces share scroll state and
 * splitting them would mean three scroll listeners instead of one.
 */

/* ------------------------------------------------------------- progress */

export function ReadingProgress({ targetId }: { targetId: string }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const article = document.getElementById(targetId);
    if (!article) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const start = article.offsetTop;
      // How far through the article body the viewport bottom has travelled.
      const travelled = window.scrollY + window.innerHeight - start;
      const total = article.offsetHeight;
      setPct(Math.min(100, Math.max(0, (travelled / total) * 100)));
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
  }, [targetId]);

  return (
    <div
      className="fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full bg-accent transition-[width] duration-150 ease-out motion-reduce:transition-none"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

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

  const list = (
    <ol
      ref={listRef}
      className="max-h-[min(54vh,420px)] space-y-1 overflow-y-auto pr-1 lg:max-h-[min(52vh,460px)]"
    >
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
      <div>
        <p className="label mb-3">Contents</p>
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

/* --------------------------------------------------------------- results */

type Stat = { value: number; prefix?: string; suffix?: string; label: string };

export function ResultsCard({ stats }: { stats: Stat[] }) {
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Slides in once the reader is into the article, not on first paint, so it
  // reads as a note that appears rather than another header block.
  useEffect(() => {
    const reveal = () => {
      if (window.scrollY > 500) {
        setShown(true);
        window.removeEventListener("scroll", reveal);
      }
    };
    reveal();
    window.addEventListener("scroll", reveal, { passive: true });
    return () => window.removeEventListener("scroll", reveal);
  }, []);

  return (
    <div
      ref={ref}
      className={`rounded-lg border border-line bg-sunk p-4 transition-all duration-500 ease-out motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
    >
      <p className="label text-accent">Track record</p>
      <dl className="mt-3 space-y-3">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt className="font-display text-[22px] font-extrabold leading-none tracking-[-0.02em]">
              {stat.prefix}
              {stat.value}
              {stat.suffix}
            </dt>
            <dd className="mt-1 text-[12.5px] leading-snug text-muted">{stat.label}</dd>
          </div>
        ))}
      </dl>
      <Link
        href="/portfolio"
        className="mt-4 inline-block text-[13px] font-medium text-accent transition-opacity hover:opacity-75"
      >
        See the work &rarr;
      </Link>
    </div>
  );
}
