"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EASE = "power3.out";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Fades a block up as it scrolls into view. Children are server-rendered and
 * simply passed through, so content stays in the HTML for search engines.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(scope.current, {
        opacity: 0,
        y: 26,
        duration: 0.75,
        delay,
        ease: EASE,
        scrollTrigger: {
          trigger: scope.current,
          start: "top 88%",
          once: true,
        },
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}

/** Staggers direct children into view — for card grids and lists. */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !scope.current) return;

      gsap.from(scope.current.children, {
        opacity: 0,
        y: 22,
        duration: 0.65,
        stagger,
        ease: EASE,
        scrollTrigger: {
          trigger: scope.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}

/** The opening sequence: eyebrow, headline, paragraph, buttons in order. */
export function HeroSequence({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !scope.current) return;

      gsap
        .timeline({ defaults: { ease: EASE } })
        .from(scope.current.children, {
          opacity: 0,
          y: 30,
          duration: 0.85,
          stagger: 0.11,
        });
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}

/** Counts a number up when it first scrolls into view. */
export function Counter({
  value,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const el = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const node = el.current;
      if (!node) return;

      if (prefersReducedMotion()) {
        node.textContent = `${prefix}${value}${suffix}`;
        return;
      }

      const counter = { n: 0 };

      gsap.to(counter, {
        n: value,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: () => {
          node.textContent = `${prefix}${Math.round(counter.n)}${suffix}`;
        },
        scrollTrigger: { trigger: node, start: "top 92%", once: true },
      });
    },
    { scope: el },
  );

  return (
    <span ref={el} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
