"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type Beat = {
  kicker: string;
  logo: string;
  /** Text set before the number, such as "0 to ". */
  lead?: string;
  prefix?: string;
  to: number;
  suffix?: string;
  caption: string;
  detail: string;
};

const fmt = (n: number) => n.toLocaleString("en-US");

/**
 * Four results, one per screen, each number counting up as it arrives, with a
 * ribbon down the left edge that fills as you scroll. The final figure is in
 * the server-rendered HTML, so the page reads correctly with scripting off.
 */
export function Journey({ beats }: { beats: Beat[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".pv-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 55%", end: "bottom 72%", scrub: true },
          },
        );

        gsap.utils.toArray<HTMLElement>(".pv-beat").forEach((beat) => {
          const num = beat.querySelector<HTMLElement>(".pv-num");
          const counter = { n: 0 };
          const tl = gsap.timeline({ scrollTrigger: { trigger: beat, start: "top 82%", once: true } });
          tl.fromTo(beat, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out" }, 0);
          if (num) {
            const to = Number(num.dataset.to);
            tl.to(
              counter,
              { n: to, duration: 1.9, ease: "power3.out", onUpdate: () => void (num.textContent = fmt(Math.round(counter.n))) },
              0,
            );
          }
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".pv-beat", { opacity: 1 });
        gsap.set(".pv-fill", { scaleY: 1 });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative pl-14 sm:pl-24">
      <div className="absolute bottom-0 left-0 top-0 w-[22px]" aria-hidden="true">
        <div className="pv-track" />
        <div className="pv-fill" />
      </div>

      <div className="space-y-[18vh] sm:space-y-[24vh]">
        {beats.map((beat) => (
          <article key={beat.kicker} className="pv-beat pv-hide relative">
            <div className="pv-bubble absolute right-[4%] top-[8%] max-lg:hidden" style={{ ["--s" as string]: 180 }} aria-hidden="true">
              <span>
                <Image src={beat.logo} alt="" width={140} height={140} />
              </span>
            </div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-lime)]">{beat.kicker}</p>
            <p className="pv-display mt-4 text-[clamp(64px,15vw,214px)] text-white lg:whitespace-nowrap lg:text-[clamp(64px,11.2vw,190px)]">
              {beat.lead}
              {beat.prefix}
              <span className="pv-num" data-to={beat.to}>
                {fmt(beat.to)}
              </span>
              {beat.suffix}
            </p>
            <h3 className="pv-display mt-6 max-w-3xl text-[clamp(24px,3vw,46px)] !leading-[1.05]">{beat.caption}</h3>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[var(--pv-muted)]">{beat.detail}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
