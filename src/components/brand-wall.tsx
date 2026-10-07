"use client";

import Image from "next/image";
import { useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { brands, type Brand } from "@/lib/brands";

/**
 * The logo wall, as two marquee rows running in opposite directions.
 *
 * The list is split in half and each half is duplicated, so a row can be moved
 * exactly 50% of its own width and snap back with no visible seam. Opposite
 * directions stop the two rows reading as one long ticker.
 *
 * Every tile is a link with a result badge on it, so the rows stop on hover and
 * on keyboard focus. A wall that cannot be read or clicked is decoration.
 *
 * Anyone who asked for reduced motion gets the original static grid instead.
 *
 * Every logo is the brand's own file, so they arrive at different aspect
 * ratios. Each one is given the same box and told to fit inside it, which keeps
 * the row rhythm even without stretching anyone's mark.
 *
 * A brand with no logo file falls back to its name set in the display face.
 * That is deliberate: a wordmark is honest, a stand-in image is not.
 */
const REDUCED = "(prefers-reduced-motion: reduce)";

function watchReduced(notify: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

export function BrandWall() {
  // The server has no media queries, so it renders the marquee and the client
  // swaps to the grid on mount if the setting is on. Reading it through a
  // subscription rather than an effect means flipping the OS setting while the
  // page is open switches the wall straight away.
  const still = useSyncExternalStore(
    watchReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );

  if (still) {
    return (
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {brands.map((brand) => (
          <li key={brand.slug}>
            <BrandTile brand={brand} />
          </li>
        ))}
      </ul>
    );
  }

  const half = Math.ceil(brands.length / 2);

  return (
    // Bleeds past the page gutter so tiles enter and leave off-screen rather
    // than appearing at a hard edge, with a fade over each side.
    <div className="relative -mx-6 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <Row items={brands.slice(0, half)} seconds={46} />
      <Row items={brands.slice(half)} seconds={52} reverse className="mt-3" />
    </div>
  );
}

function Row({
  items,
  seconds,
  reverse = false,
  className = "",
}: {
  items: Brand[];
  seconds: number;
  reverse?: boolean;
  className?: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      if (!track.current) return;
      // The track holds the list twice. Shifting it by half its width lands on
      // an identical frame, so `repeat: -1` loops without a jump.
      tween.current = gsap.fromTo(
        track.current,
        { xPercent: reverse ? -50 : 0 },
        {
          xPercent: reverse ? 0 : -50,
          duration: seconds,
          ease: "none",
          repeat: -1,
        },
      );
    },
    { scope: track, dependencies: [reverse, seconds] },
  );

  const hold = () => tween.current?.pause();
  const release = () => tween.current?.play();

  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <ul
        ref={track}
        className="flex w-max gap-3 px-1.5 py-1.5"
        onPointerEnter={hold}
        onPointerLeave={release}
        onFocusCapture={hold}
        onBlurCapture={release}
      >
        {doubled.map((brand, i) => (
          <li
            key={`${brand.slug}-${i}`}
            className="w-[200px] shrink-0 sm:w-[216px]"
            // The duplicate half is there to make the loop seamless, so it is
            // hidden from assistive tech and taken out of the tab order.
            aria-hidden={i >= items.length ? "true" : undefined}
          >
            <BrandTile brand={brand} muted={i >= items.length} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function BrandTile({ brand, muted = false }: { brand: Brand; muted?: boolean }) {
  const inner = (
    <>
      {brand.result && (
        <span className="absolute right-2.5 top-2.5 rounded-lg bg-accent/10 px-2 py-0.5 text-[10.5px] font-semibold text-accent">
          {brand.result}
        </span>
      )}

      <span className="flex h-11 items-center justify-center">
        {brand.logo ? (
          <Image
            src={brand.logo}
            alt={muted ? "" : `${brand.name} logo`}
            width={300}
            height={88}
            // Only the box is fixed; the mark keeps its own proportions.
            className="max-h-9 w-auto max-w-[75%] object-contain"
          />
        ) : (
          <span className="font-display text-[19px] font-extrabold tracking-[-0.03em]">
            {brand.name}
          </span>
        )}
      </span>

      <span className="mt-3 block text-[11.5px] leading-snug text-faint">{brand.kind}</span>
    </>
  );

  const shell =
    "relative flex h-full flex-col justify-center rounded-xl bg-surface p-4 shadow-[var(--lift)] text-center transition-all duration-200";

  if (!brand.url) {
    return <div className={shell}>{inner}</div>;
  }

  return (
    <a
      href={brand.url}
      target="_blank"
      rel="noopener noreferrer nofollow"
      tabIndex={muted ? -1 : undefined}
      className={`${shell} hover:-translate-y-0.5 hover:shadow-[var(--lift-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
    >
      {inner}
    </a>
  );
}
