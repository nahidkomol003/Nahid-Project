"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/**
 * The stage: the name set huge, the portrait standing in front of it, a ribbon
 * running behind him, and glass bubbles holding the products he has worked on.
 *
 * Layering, back to front: name, ribbon, portrait, bubbles, copy. The portrait
 * overlapping the name is the whole effect, so the order matters.
 */

type Bubble = {
  src: string;
  alt: string;
  size: number;
  pos: React.CSSProperties;
  depth: number;
  delay: string;
  /** Hidden on phones, where five bubbles would sit on top of the copy. */
  desktopOnly?: boolean;
  /** Where it sits on a phone, if it shows there at all. */
  mobile?: string;
};

const bubbles: Bubble[] = [
  { src: "/brands/motionkit.webp", alt: "MotionKit", size: 122, pos: { left: "27%", top: "42%" }, depth: 26, delay: "0s", mobile: "max-sm:!left-[5%] max-sm:!top-[36%]" },
  { src: "/brands/flywp.svg", alt: "FlyWP", size: 104, pos: { right: "25%", top: "47%" }, depth: 30, delay: "-4s", mobile: "max-sm:!right-[5%] max-sm:!top-[43%]" },
  { src: "/brands/wedevs.png", alt: "weDevs", size: 96, pos: { left: "5%", top: "30%" }, depth: 34, delay: "-5s", mobile: "max-sm:!left-[5%] max-sm:!top-[53%]" },
  { src: "/brands/happyaddons.png", alt: "Happy Addons", size: 104, pos: { left: "15%", top: "43%" }, depth: 22, delay: "-2.5s", mobile: "max-sm:!left-auto max-sm:!right-[5%] max-sm:!top-[56%]" },
  { src: "/brands/bricksfly.png", alt: "BricksFly", size: 124, pos: { right: "8%", top: "33%" }, depth: 20, delay: "-1s", desktopOnly: true },
  { src: "/brands/shopidevs.svg", alt: "ShopiDevs", size: 90, pos: { right: "21%", top: "27%" }, depth: 18, delay: "-3.5s", desktopOnly: true },
  { src: "/brands/dokan.svg", alt: "Dokan", size: 94, pos: { right: "2%", top: "52%" }, depth: 36, delay: "-6s", desktopOnly: true },
  { src: "/brands/zoyeq.svg", alt: "ZOYEQ", size: 98, pos: { right: "14%", top: "62%" }, depth: 28, delay: "-1.5s", desktopOnly: true },
  { src: "/brands/wperp.png", alt: "WP ERP", size: 84, pos: { right: "29%", top: "66%" }, depth: 46, delay: "-7s", desktopOnly: true },
  { src: "/brands/funnelkit.svg", alt: "FunnelKit", size: 92, pos: { left: "39%", top: "75%" }, depth: 38, delay: "-2s", desktopOnly: true },
  { src: "/brands/eventin.webp", alt: "Eventin", size: 84, pos: { right: "37%", top: "77%" }, depth: 44, delay: "-3s", desktopOnly: true },
];

// Wide stage: out from behind his head, a hook to the right, and off the bottom.
const RIBBON = "M720 -60 L720 250 C720 470 1170 390 1185 565 C1198 720 1010 790 800 810 L740 980";
// Tall stage (phones): the same idea, thinner, kept inside the width.
const RIBBON_M = "M195 -40 L195 420 C195 540 335 520 345 640 C353 730 270 780 150 800 L100 960";

export type ProofItem = { value: string; label: string };

export function Hero({ proof, email }: { proof: ProofItem[]; email: string }) {
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo(".pv-letter", { yPercent: 118, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.15, stagger: 0.05 }, 0)
          .fromTo(".pv-rib", { strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: 1.7, ease: "power3.inOut" }, 0.25)
          .fromTo(".pv-rise", { y: 90, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 1.3 }, 0.4)
          .fromTo(".pv-pop", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: "back.out(1.8)", stagger: 0.12 }, 0.95)
          .fromTo(".pv-line", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.09 }, 0.9);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".pv-hide", { opacity: 1 });
        gsap.set(".pv-rib", { strokeDashoffset: 0 });
      });

      return () => mm.revert();
    },
    { scope: stage },
  );

  // The mouse nudges every layer by a different amount, which is what makes the
  // stage read as depth. Touch and pen are ignored on purpose.
  const nudge = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--px", String((event.clientX - box.left) / box.width - 0.5));
    event.currentTarget.style.setProperty("--py", String((event.clientY - box.top) / box.height - 0.5));
  };

  const word = (text: string) => (
    <span className="pv-word" aria-hidden="true">
      {[...text].map((letter, i) => (
        <span key={i} className="pv-letter pv-hide">
          {letter}
        </span>
      ))}
    </span>
  );

  return (
    <section id="top" ref={stage} onPointerMove={nudge} className="pv-hero">
      <h1 className="pv-words pv-display">
        <span className="sr-only">Nahid Komol</span>
        {word("NAHID")}
        {word("KOMOL")}
      </h1>

      <div className="pv-par" style={{ inset: 0, zIndex: 1, ["--d" as string]: 6 }}>
        <svg className="pv-ribbon pv-ribbon-wide" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g transform="translate(16 20)">
            <path className="pv-rib pv-hide" d={RIBBON} pathLength={1} strokeDasharray={1} fill="none" stroke="#4d6c0a" strokeWidth="118" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <path className="pv-rib pv-hide" d={RIBBON} pathLength={1} strokeDasharray={1} fill="none" stroke="#bef23b" strokeWidth="118" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg className="pv-ribbon pv-ribbon-tall" viewBox="0 0 390 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g transform="translate(8 10)">
            <path className="pv-rib pv-hide" d={RIBBON_M} pathLength={1} strokeDasharray={1} fill="none" stroke="#4d6c0a" strokeWidth="58" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <path className="pv-rib pv-hide" d={RIBBON_M} pathLength={1} strokeDasharray={1} fill="none" stroke="#bef23b" strokeWidth="58" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="pv-par pv-portrait-par" style={{ inset: 0, ["--d" as string]: 10, zIndex: 3, pointerEvents: "none" }}>
        <div className="pv-portrait pv-rise pv-hide">
          <Image src="/preview/nahid-cutout.webp" alt="Nahid Komol" width={525} height={764} priority sizes="(max-width: 760px) 70vw, 520px" />
        </div>
      </div>

      {bubbles.map((b) => (
        <div
          key={b.alt}
          className={`pv-par ${b.desktopOnly ? "max-sm:hidden" : (b.mobile ?? "")}`}
          style={{ ...b.pos, ["--d" as string]: b.depth }}
        >
          <div className="pv-pop pv-hide">
            <div className="pv-bubble" style={{ ["--s" as string]: b.size, ["--delay" as string]: b.delay }}>
              <span>
                <Image src={b.src} alt={b.alt} width={120} height={120} />
              </span>
            </div>
          </div>
        </div>
      ))}

      <div className="pv-copy">
        <p className="pv-line pv-hide text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-lime)]">Product marketer and GTM strategist</p>
        <p className="pv-line pv-hide pv-display mt-3 text-[clamp(26px,2.5vw,42px)] !leading-[1.04] tracking-tight">
          I build content systems that compound into pipeline.
        </p>
        <p className="pv-line pv-hide mt-4 text-[15px] leading-relaxed text-[var(--pv-muted)]">
          Ten years marketing SaaS and WordPress products. I own positioning, run the SEO and content engine, and ship the fixes that unblock it.
        </p>
        <div className="pv-line pv-hide mt-6 flex flex-wrap gap-3">
          <a className="pv-btn pv-btn-lime" href={`mailto:${email}?subject=${encodeURIComponent("A look at my growth")}`}>
            Let&apos;s look at your growth
          </a>
          <a className="pv-btn pv-btn-ghost" href="#work">
            See the work
          </a>
        </div>
      </div>

      <div className="pv-proof pv-line pv-hide rounded-3xl bg-[var(--pv-surface)]/80 p-5 backdrop-blur">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">The short version</p>
        <ul className="space-y-3">
          {proof.map((item) => (
            <li key={item.label} className="flex items-baseline gap-3">
              <span className="pv-display text-[26px] text-[var(--pv-lime)]">{item.value}</span>
              <span className="text-[13px] text-[var(--pv-muted)]">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
