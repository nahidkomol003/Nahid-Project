"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const EASE = "expo.out";

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/* ------------------------------------------------------------------ *
 * Text reveals
 * ------------------------------------------------------------------ */

/**
 * Headline reveal, character by character, sliding up from behind a line mask.
 * autoSplit re-splits on resize so a reflowed headline still animates correctly.
 */
export function SplitHeading({
  children,
  className,
  as: Tag = "h2",
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  immediate?: boolean;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const target = scope.current?.firstElementChild;
      if (!target || reduced()) return;

      const split = SplitText.create(target, {
        type: "chars,lines",
        mask: "lines",
        autoSplit: true,
        linesClass: "split-line",
        onSplit: (self) =>
          gsap.from(self.chars, {
            yPercent: 115,
            scale: 1.18,
            duration: 1,
            ease: EASE,
            stagger: 0.012,
            ...(immediate
              ? { delay: 0.15 }
              : {
                  scrollTrigger: {
                    trigger: target,
                    start: "top 88%",
                    once: true,
                  },
                }),
          }),
      });

      return () => split.revert();
    },
    { scope },
  );

  return (
    <div ref={scope}>
      <Tag className={className}>{children}</Tag>
    </div>
  );
}

/** Paragraph reveal, one line at a time. */
export function SplitLines({
  children,
  className,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const target = scope.current?.firstElementChild;
      if (!target || reduced()) return;

      const split = SplitText.create(target, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 105,
            duration: 0.9,
            ease: EASE,
            stagger: 0.04,
            ...(immediate
              ? { delay: 0.35 }
              : {
                  scrollTrigger: {
                    trigger: target,
                    start: "top 90%",
                    once: true,
                  },
                }),
          }),
      });

      return () => split.revert();
    },
    { scope },
  );

  return (
    <div ref={scope}>
      <p className={className}>{children}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Block reveals
 * ------------------------------------------------------------------ */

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
      if (reduced()) return;
      gsap.from(scope.current, {
        opacity: 0,
        y: 28,
        duration: 0.9,
        delay,
        ease: EASE,
        scrollTrigger: { trigger: scope.current, start: "top 88%", once: true },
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
      if (reduced() || !scope.current) return;
      gsap.from(scope.current.children, {
        opacity: 0,
        yPercent: 12,
        duration: 0.85,
        stagger,
        ease: EASE,
        scrollTrigger: { trigger: scope.current, start: "top 85%", once: true },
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

/** Image that uncovers itself with a clip-path wipe, then settles from a slight scale. */
export function RevealImage({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reduced() || !scope.current) return;

      gsap
        .timeline({
          scrollTrigger: { trigger: scope.current, start: "top 88%", once: true },
        })
        .from(scope.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 1.1,
          ease: EASE,
        })
        .from(
          scope.current.querySelector("img"),
          { scale: 1.25, duration: 1.4, ease: EASE },
          0,
        );
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={630}
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Interaction
 * ------------------------------------------------------------------ */

/** Button that leans toward the cursor as it approaches. */
export function Magnetic({
  children,
  className,
  strength = 0.35,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const el = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const node = el.current;
      if (!node || reduced()) return;

      const move = (event: MouseEvent) => {
        const box = node.getBoundingClientRect();
        gsap.to(node, {
          x: (event.clientX - (box.left + box.width / 2)) * strength,
          y: (event.clientY - (box.top + box.height / 2)) * strength,
          duration: 0.7,
          ease: "power3.out",
        });
      };

      const reset = () =>
        gsap.to(node, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });

      node.addEventListener("mousemove", move);
      node.addEventListener("mouseleave", reset);

      return () => {
        node.removeEventListener("mousemove", move);
        node.removeEventListener("mouseleave", reset);
      };
    },
    { scope: el },
  );

  return (
    <span ref={el} className={className}>
      {children}
    </span>
  );
}

/** Edge-to-edge ticker. Duplicated content makes the loop seamless. */
export function Marquee({
  items,
  speed = 28,
}: {
  items: string[];
  speed?: number;
}) {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reduced() || !track.current) return;
      gsap.to(track.current, {
        xPercent: -50,
        duration: speed,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: track },
  );

  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden py-7">
      <div ref={track} className="flex w-max items-center gap-12 pr-12">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-12 font-display text-[26px] font-semibold tracking-tight text-muted sm:text-[34px]"
          >
            {item}
            <span aria-hidden="true" className="text-accent">
              ✳
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Counter
 * ------------------------------------------------------------------ */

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

      if (reduced()) {
        node.textContent = `${prefix}${value}${suffix}`;
        return;
      }

      const counter = { n: 0 };
      gsap.to(counter, {
        n: value,
        duration: 1.6,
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

/* ------------------------------------------------------------------ *
 * Work list with cursor-following preview
 * ------------------------------------------------------------------ */

export type HoverItem = {
  brand: string;
  title: string;
  url: string;
  image: string;
  kind: string;
};

export function HoverWorkList({ items }: { items: HoverItem[] }) {
  const scope = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      const node = preview.current;
      const container = scope.current;
      if (!node || !container || reduced()) return;

      const setX = gsap.quickTo(node, "x", { duration: 0.55, ease: "power3.out" });
      const setY = gsap.quickTo(node, "y", { duration: 0.55, ease: "power3.out" });

      const move = (event: MouseEvent) => {
        const box = container.getBoundingClientRect();
        setX(event.clientX - box.left - 170);
        setY(event.clientY - box.top - 110);
      };

      container.addEventListener("mousemove", move);
      return () => container.removeEventListener("mousemove", move);
    },
    { scope },
  );

  useGSAP(
    () => {
      if (!preview.current || reduced()) return;
      gsap.to(preview.current, {
        autoAlpha: active === null ? 0 : 1,
        scale: active === null ? 0.92 : 1,
        duration: 0.4,
        ease: "power3.out",
      });
    },
    { dependencies: [active] },
  );

  return (
    <div ref={scope} className="relative">
      {/* Cursor-following thumbnail: desktop only, decorative. */}
      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 hidden h-[220px] w-[340px] overflow-hidden rounded-lg border border-line opacity-0 shadow-2xl lg:block"
      >
        {active !== null && (
          <Image
            src={items[active].image}
            alt=""
            width={680}
            height={440}
            sizes="340px"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <ul className="relative z-10">
        {items.map((item, i) => (
          <li key={item.url}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="group flex items-baseline gap-5 border-t border-line py-7 transition-colors duration-300 last:border-b hover:border-ink"
            >
              <span className="label w-8 shrink-0 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="flex-1">
                <span className="font-display block text-[22px] font-semibold leading-tight tracking-[-0.02em] text-balance transition-transform duration-500 group-hover:translate-x-2 sm:text-[30px]">
                  {item.title}
                </span>
                <span className="label mt-2 block">
                  <span className="text-accent">{item.brand}</span> · {item.kind}
                </span>
              </span>

              <span
                aria-hidden="true"
                className="shrink-0 text-[20px] text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
              >
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Tilt card with a cursor-following spotlight
 * ------------------------------------------------------------------ */

/** Card that leans in 3D toward the cursor while a soft glow tracks it. */
export function Tilt({
  children,
  className,
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const el = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const node = el.current;
      if (!node || reduced()) return;

      const move = (event: MouseEvent) => {
        const box = node.getBoundingClientRect();
        const px = (event.clientX - box.left) / box.width;
        const py = (event.clientY - box.top) / box.height;

        gsap.to(node, {
          rotateY: (px - 0.5) * max * 2,
          rotateX: (0.5 - py) * max * 2,
          duration: 0.5,
          ease: "power2.out",
          transformPerspective: 800,
        });
        node.style.setProperty("--mx", `${px * 100}%`);
        node.style.setProperty("--my", `${py * 100}%`);
      };

      const reset = () =>
        gsap.to(node, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.9,
          ease: "elastic.out(1, 0.5)",
        });

      node.addEventListener("mousemove", move);
      node.addEventListener("mouseleave", reset);
      return () => {
        node.removeEventListener("mousemove", move);
        node.removeEventListener("mouseleave", reset);
      };
    },
    { scope: el },
  );

  return (
    <div ref={el} className={className}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Accordion
 * ------------------------------------------------------------------ */

export type AccordionItem = {
  title: string;
  sub?: string;
  body: string;
  note?: string;
  proof?: string;
};

/** Click-to-open list. Keeps long service copy readable on a phone. */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const panels = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      panels.current.forEach((panel, i) => {
        if (!panel) return;
        const isOpen = i === open;
        const to = { height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 };
        if (reduced()) {
          gsap.set(panel, to);
          return;
        }
        gsap.to(panel, { ...to, duration: 0.45, ease: "power3.inOut" });
      });
    },
    { dependencies: [open] },
  );

  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = i === open;
        return (
          <div key={item.title} className="border-b border-line">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="group flex w-full items-start gap-5 py-6 text-left"
            >
              <span className="label mt-1.5 shrink-0 text-accent tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1">
                <span className="block text-[18px] font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-[20px]">
                  {item.title}
                </span>
                {item.sub && (
                  <span className="mt-1.5 block text-[15px] text-muted">
                    {item.sub}
                  </span>
                )}
              </span>
              <span
                aria-hidden="true"
                className={`mt-1 shrink-0 text-[22px] leading-none text-faint transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>

            <div
              ref={(node) => {
                panels.current[i] = node;
              }}
              style={{ height: 0, opacity: 0, overflow: "hidden" }}
            >
              <div className="pb-7 pl-[46px] pr-8">
                <p className="max-w-2xl text-[15.5px] leading-relaxed text-muted">
                  {item.body}
                </p>
                {item.note && (
                  <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-muted">
                    {item.note}
                  </p>
                )}
                {item.proof && (
                  <p className="label mt-5 text-accent">{item.proof}</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Scroll-drawn rule
 * ------------------------------------------------------------------ */

/** Thin line that fills as the section scrolls past. */
export function DrawLine({ className }: { className?: string }) {
  const el = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const node = el.current;
      if (!node) return;
      if (reduced()) {
        gsap.set(node, { scaleX: 1 });
        return;
      }
      gsap.fromTo(
        node,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: node,
            start: "top 85%",
            end: "bottom 45%",
            scrub: 0.6,
          },
        },
      );
    },
    { scope: el },
  );

  return <div ref={el} className={className} />;
}

/* ------------------------------------------------------------------ *
 * Floating contact bar
 * ------------------------------------------------------------------ */

/** Call and WhatsApp buttons that slide in once the hero is out of view. */
export function FloatingContact({
  phoneDial,
  phoneLabel,
  whatsapp,
  callText,
  whatsappText,
}: {
  phoneDial: string;
  phoneLabel: string;
  whatsapp: string;
  callText: string;
  whatsappText: string;
}) {
  const el = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const node = el.current;
      if (!node) return;

      gsap.set(node, { yPercent: 130, opacity: 0 });
      gsap.to(node, {
        yPercent: 0,
        opacity: 1,
        duration: reduced() ? 0 : 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: document.body, start: "top -70%", toggleActions: "play none none reverse" },
      });
    },
    { scope: el },
  );

  return (
    <div
      ref={el}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur sm:inset-x-auto sm:bottom-6 sm:right-6 sm:rounded-full sm:border sm:px-3 sm:py-3"
    >
      <div className="mx-auto flex max-w-lg items-center gap-2.5">
        <a
          href={`tel:${phoneDial}`}
          className="flex-1 rounded-full bg-ink px-5 py-3 text-center text-[14px] font-medium text-paper transition-opacity hover:opacity-85 sm:flex-none"
        >
          {callText} {phoneLabel}
        </a>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-full border border-line px-5 py-3 text-center text-[14px] font-medium transition-colors hover:border-ink sm:flex-none"
        >
          {whatsappText}
        </a>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Heading reveal, line by line
 * ------------------------------------------------------------------ */

/**
 * Heading that reveals a line at a time rather than a character at a time.
 * Bengali builds conjuncts and matras out of several codepoints, so splitting
 * a Bangla heading into characters tears the glyphs apart. Lines are safe.
 */
export function LineHeading({
  children,
  className,
  as: Tag = "h2",
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  immediate?: boolean;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const target = scope.current?.firstElementChild;
      if (!target || reduced()) return;

      const split = SplitText.create(target, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        linesClass: "split-line",
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1,
            ease: EASE,
            stagger: 0.07,
            ...(immediate
              ? { delay: 0.15 }
              : {
                  scrollTrigger: { trigger: target, start: "top 88%", once: true },
                }),
          }),
      });

      return () => split.revert();
    },
    { scope },
  );

  return (
    <div ref={scope}>
      <Tag className={className}>{children}</Tag>
    </div>
  );
}
