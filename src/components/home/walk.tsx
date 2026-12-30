"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Stop } from "@/lib/timeline";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The career, walked through by scrolling.
 *
 * A ribbon fills as you scroll and his portrait rides its leading edge. Each
 * stop lights up when the portrait reaches it, and any stop can be opened to
 * read what he did there. The current role is open by default.
 *
 * Everything is in the server-rendered HTML, so the page reads correctly with
 * scripting off. Animation only adds the motion.
 */
export function Walk({ stops }: { stops: Stop[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Set<string>>(() => new Set(stops.filter((s) => s.now).map((s) => s.id)));

  const toggle = (id: string) => {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    // Opening a stop makes the walk taller. Once the panel has finished
    // sliding, re-measure so the ribbon and the portrait agree again.
    window.setTimeout(() => ScrollTrigger.refresh(), 560);
  };

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const track = el.querySelector<HTMLElement>(".pv-walk-track")!;
      const fill = el.querySelector<HTMLElement>(".pv-walk-fill")!;
      const avatar = el.querySelector<HTMLElement>(".pv-walk-avatar")!;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stopEls = gsap.utils.toArray<HTMLElement>(".pv-stop");

        // One source of truth: how far he has walked. The portrait, the filled
        // ribbon and the lit stops are all read from it, so they cannot drift.
        const walkTo = (progress: number) => {
          const travel = track.clientHeight - avatar.clientHeight;
          const y = progress * travel;
          fill.style.transform = `scaleY(${progress})`;
          avatar.style.transform = `translateY(${y}px)`;
          const feet = y + avatar.clientHeight / 2;
          stopEls.forEach((stop) => stop.classList.toggle("is-on", feet >= stop.offsetTop + 36));
        };

        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 62%",
          scrub: true,
          onUpdate: (self) => walkTo(self.progress),
          onRefresh: (self) => walkTo(self.progress),
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        fill.style.transform = "scaleY(1)";
        el.querySelectorAll(".pv-stop").forEach((stop) => stop.classList.add("is-on"));
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="pv-walk">
      <div className="pv-walk-track" aria-hidden="true">
        <div className="pv-walk-fill" />
      </div>
      <div className="pv-walk-avatar" aria-hidden="true">
        <Image src="/me/avatar.jpg" alt="" width={140} height={140} />
      </div>

      {stops.map((stop) => {
        const isOpen = open.has(stop.id);
        const panel = `stop-${stop.id}`;
        return (
          <article key={stop.id} className="pv-stop">
            <span className="pv-dot" aria-hidden="true" />
            <p className="pv-year pv-display">{stop.year}</p>

            <div className="pv-stop-card">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="pv-display text-[clamp(26px,3vw,44px)] !leading-[1.04]">{stop.org}</h3>
                {stop.now && <span className="pv-now">Now</span>}
              </div>
              <p className="mt-2 text-[16px] font-semibold text-[var(--pv-lime)]">{stop.role}</p>
              <p className="mt-1 text-[13.5px] text-[var(--pv-muted)]">{stop.period}</p>
              <p className="mt-4 max-w-xl text-[16px] leading-relaxed">{stop.lead}</p>

              <button
                type="button"
                onClick={() => toggle(stop.id)}
                aria-expanded={isOpen}
                aria-controls={panel}
                className="pv-btn pv-btn-ghost mt-6 !px-5 !py-3 !text-[14px]"
              >
                {isOpen ? "Hide details" : "What I did here"}
                <span aria-hidden="true" className={`inline-block transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                  &#8595;
                </span>
              </button>

              <div id={panel} className="pv-more" data-open={isOpen} inert={!isOpen}>
                <div>
                  <ul className="mt-7 space-y-3">
                    {stop.did.map((line) => (
                      <li key={line} className="grid grid-cols-[22px_1fr] gap-1 text-[15.5px] leading-relaxed text-[var(--pv-muted)]">
                        <span aria-hidden="true" className="text-[var(--pv-lime)]">&rarr;</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  {stop.wins && (
                    <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                      {stop.wins.map((win) => (
                        <li key={win.label} className="rounded-2xl bg-[var(--pv-surface-2)] p-4">
                          <p className="pv-display text-[28px] text-[var(--pv-lime)]">{win.value}</p>
                          <p className="mt-1 text-[13px] leading-snug text-[var(--pv-muted)]">{win.label}</p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {stop.more && (
                    <Link href={stop.more.href as Route} className="mt-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-[var(--pv-lime)] transition-transform hover:translate-x-1">
                      {stop.more.label} <span aria-hidden="true">&rarr;</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
