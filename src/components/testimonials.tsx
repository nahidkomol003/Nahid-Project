"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Testimonial } from "@/lib/testimonials";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .filter((p) => p.length > 1)
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
}

function Card({ item }: { item: Testimonial }) {
  return (
    <figure className="flex w-[330px] shrink-0 flex-col rounded-xl bg-paper shadow-[var(--lift)] p-6 sm:w-[380px]">
      <span aria-hidden="true" className="font-display text-[34px] leading-none text-accent">
        &ldquo;
      </span>
      <blockquote className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">
        {item.short}
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sunk font-mono text-[11px] text-muted">
          {initials(item.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[13.5px] font-semibold">{item.name}</span>
          <span className="block truncate text-[12.5px] text-faint">{item.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Two rows drifting opposite ways. Hovering a row stops it so it can be read. */
export function TestimonialWall({ items }: { items: Testimonial[] }) {
  const scope = useRef<HTMLDivElement>(null);
  const mid = Math.ceil(items.length / 2);
  const rows = [items.slice(0, mid), items.slice(mid)];

  useGSAP(
    () => {
      if (reduced() || !scope.current) return;
      const tracks = gsap.utils.toArray<HTMLElement>("[data-track]", scope.current);
      tracks.forEach((track, i) => {
        const tween = gsap.to(track, {
          xPercent: i % 2 === 0 ? -50 : 0,
          duration: 46,
          ease: "none",
          repeat: -1,
        });
        if (i % 2 !== 0) gsap.set(track, { xPercent: -50 });
        track.addEventListener("mouseenter", () => tween.pause());
        track.addEventListener("mouseleave", () => tween.resume());
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className="space-y-5 overflow-hidden">
      {rows.map((row, i) => (
        <div key={i} data-track className="flex w-max gap-5">
          {[...row, ...row].map((item, j) => (
            <Card key={`${item.name}-${j}`} item={item} />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Static grid, for pages where a moving wall would be too much. */
export function TestimonialGrid({ items }: { items: Testimonial[] }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reduced() || !scope.current) return;
      gsap.from(gsap.utils.toArray<HTMLElement>("[data-quote]", scope.current), {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: scope.current, start: "top 85%", once: true },
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className="grid gap-6 md:grid-cols-3">
      {items.map((item) => (
        <figure
          key={item.name}
          data-quote
          className="flex flex-col rounded-xl bg-surface shadow-[var(--lift)] p-7"
        >
          <blockquote className="flex-1 text-[15px] leading-relaxed">
            {item.short}
          </blockquote>
          <figcaption className="mt-6 border-t border-line pt-4">
            <span className="block text-[13.5px] font-semibold">{item.name}</span>
            <span className="block text-[12.5px] text-faint">{item.role}</span>
            <span className="label mt-2 block text-accent">
              {item.relationship} · {item.year}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** One oversized quote, used to break up a long page. */
export function PullQuote({ item }: { item: Testimonial }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reduced() || !scope.current) return;
      gsap.from(scope.current, {
        opacity: 0,
        y: 26,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: scope.current, start: "top 86%", once: true },
      });
    },
    { scope },
  );

  return (
    <figure ref={scope} className="mx-auto max-w-3xl text-center">
      <blockquote className="font-display text-[24px] font-semibold leading-[1.3] tracking-[-0.02em] text-balance sm:text-[34px]">
        <span aria-hidden="true" className="text-accent">&ldquo;</span>
        {item.short}
        <span aria-hidden="true" className="text-accent">&rdquo;</span>
      </blockquote>
      <figcaption className="label mt-7">
        {item.name} <span className="text-faint">·</span> {item.role}
      </figcaption>
    </figure>
  );
}
