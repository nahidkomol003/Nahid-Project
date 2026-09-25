"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { LibraryItem } from "@/lib/library";

const STEP = 24;

/**
 * Filterable grid of every published piece. The list runs to a few hundred
 * items, so it loads in pages and animates only the cards that just appeared.
 */
export function WorkLibrary({
  items,
  brands,
}: {
  items: LibraryItem[];
  brands: { name: string; count: number }[];
}) {
  const [brand, setBrand] = useState<string | null>(null);
  const [shown, setShown] = useState(STEP);
  const grid = useRef<HTMLDivElement>(null);

  const filtered = useMemo(
    () => (brand ? items.filter((i) => i.brand === brand) : items),
    [items, brand],
  );
  const visible = filtered.slice(0, shown);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || !grid.current) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", grid.current);
      gsap.from(cards.slice(-Math.min(STEP, cards.length)), {
        opacity: 0,
        y: 18,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.03,
      });
    },
    { dependencies: [brand, shown], scope: grid },
  );

  const pick = (name: string | null) => {
    setBrand(name);
    setShown(STEP);
  };

  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => pick(null)}
          className={`rounded-full border px-3.5 py-1.5 font-mono text-[11.5px] uppercase tracking-wider transition-colors ${
            brand === null
              ? "border-ink bg-ink text-paper"
              : "border-line text-muted hover:border-ink hover:text-ink"
          }`}
        >
          All {items.length}
        </button>
        {brands.map((b) => (
          <button
            key={b.name}
            type="button"
            onClick={() => pick(b.name)}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-[11.5px] uppercase tracking-wider transition-colors ${
              brand === b.name
                ? "border-ink bg-ink text-paper"
                : "border-line text-muted hover:border-ink hover:text-ink"
            }`}
          >
            {b.name} {b.count}
          </button>
        ))}
      </div>

      <div
        ref={grid}
        className="mt-10 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4"
      >
        {visible.map((item) => (
          <a
            key={item.url}
            data-card
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col"
          >
            <div className="overflow-hidden rounded-lg border border-line bg-sunk">
              <Image
                src={item.image}
                alt={item.title}
                width={1200}
                height={630}
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="aspect-[1200/630] w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
              />
            </div>
            <p className="label mt-3.5 text-accent">{item.brand}</p>
            <h3 className="mt-1.5 text-[14.5px] font-medium leading-snug tracking-tight text-balance transition-colors group-hover:text-accent">
              {item.title}
            </h3>
          </a>
        ))}
      </div>

      {shown < filtered.length && (
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setShown((n) => n + STEP * 2)}
            className="rounded-full border border-line px-7 py-3.5 text-[14px] font-medium transition-colors hover:border-ink"
          >
            Show more ({filtered.length - shown} left)
          </button>
        </div>
      )}
    </div>
  );
}
