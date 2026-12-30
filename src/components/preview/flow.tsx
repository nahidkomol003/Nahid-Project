"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * A row of numbered steps joined by a line. The steps arrive one after another
 * as the row scrolls into view, so a pipeline reads in the order it runs.
 */
export function Flow({ steps, large = false }: { steps: string[]; large?: boolean }) {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".pv-step",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "expo.out",
            stagger: 0.13,
            scrollTrigger: { trigger: root.current, start: "top 90%", once: true },
          },
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".pv-step", { opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <ol ref={root} className={`pv-flow ${large ? "pv-flow-lg" : ""}`}>
      {steps.map((step, i) => (
        <li key={step} className="pv-step pv-hide">
          <span className="pv-step-n">{i + 1}</span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}
