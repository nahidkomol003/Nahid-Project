"use client";

import { useEffect, useState } from "react";

/**
 * Back to top, on every page.
 *
 * Sits bottom left on purpose: the blog carries the consultancy card bottom
 * right and the services page carries the WhatsApp widget there, so the
 * conventional corner is already taken on the two pages people spend longest on.
 *
 * It appears after two screens of scrolling, which is roughly the point where
 * the header has been out of reach long enough to miss it.
 */
export function ScrollTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      setShown(window.scrollY > window.innerHeight * 1.6);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        })
      }
      aria-label="Back to top"
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      className={`group fixed bottom-5 left-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-muted shadow-[var(--lift)] transition-all duration-300 ease-out hover:border-accent hover:text-accent motion-reduce:transition-none sm:bottom-6 sm:left-6 ${
        shown ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
