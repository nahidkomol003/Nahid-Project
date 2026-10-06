"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";

/**
 * Sticky site header.
 *
 * The bar carries only the pages someone buying decides on. The three reading
 * pages sit under Resources, which keeps the row short enough that it never
 * competes with the call to action.
 *
 * Below `lg` the whole thing moves into a panel behind a menu button, with
 * Resources shown as a labelled group rather than a second nested tap.
 */

type Item = { href: Route; label: string };

const primary: Item[] = [
  { href: "/digital-services" as Route, label: "My Core Expertise" },
  { href: "/case-studies" as Route, label: "Case Studies" },
  { href: "/portfolio" as Route, label: "Portfolio" },
];

const resources: Item[] = [
  { href: "/blog" as Route, label: "Blog" },
  { href: "/product-marketing-jobs" as Route, label: "Product Marketing Jobs" },
  { href: "/product-thinking" as Route, label: "Product Thinking" },
  { href: "/product-tutorials" as Route, label: "Product Tutorials" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const dropdown = useRef<HTMLDivElement>(null);

  // Navigating closes both; without this they stay open over the new page.
  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [pathname]);

  // A background page should not scroll under an open full-width panel.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open && !menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      setMenu(false);
    };
    // A click anywhere outside the dropdown shuts it, which is what people
    // expect and what a hover-only menu gets wrong on a touchscreen.
    const onClick = (event: MouseEvent) => {
      if (dropdown.current && !dropdown.current.contains(event.target as Node)) setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [open, menu]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const inResources = resources.some((item) => isCurrent(item.href));

  return (
    <header className="sticky top-0 z-50 bg-[color:var(--paper)]/85 shadow-[0_1px_0_rgba(16,26,51,0.05),0_6px_20px_-14px_rgba(16,26,51,0.2)] backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex items-center justify-between gap-4 py-3.5">
          <Logo showName={false} />

          <nav aria-label="Main" className="hidden items-center gap-x-7 text-[14px] lg:flex">
            {primary.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className={`whitespace-nowrap transition-colors ${
                  isCurrent(item.href) ? "font-medium text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Resources. Opens on hover for a mouse, on click for everything
                else, so it works without a hover state. */}
            <div
              ref={dropdown}
              className="relative"
              onMouseEnter={() => setMenu(true)}
              onMouseLeave={() => setMenu(false)}
            >
              <button
                type="button"
                onClick={() => setMenu((v) => !v)}
                aria-expanded={menu}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  inResources || menu ? "font-medium text-ink" : "text-muted hover:text-ink"
                }`}
              >
                Resources
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none ${menu ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <div
                className={`absolute right-0 top-full w-[250px] pt-3 transition-all duration-200 ease-out motion-reduce:transition-none ${
                  menu ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
                }`}
              >
                <ul className="card overflow-hidden p-1.5">
                  {resources.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        tabIndex={menu ? 0 : -1}
                        aria-current={isCurrent(item.href) ? "page" : undefined}
                        className={`block rounded-lg px-3 py-2.5 transition-colors ${
                          isCurrent(item.href)
                            ? "bg-[color:var(--accent-soft)] font-medium text-accent"
                            : "text-muted hover:bg-sunk hover:text-ink"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="mailto:nahidsharif626@gmail.com"
              className="shrink-0 whitespace-nowrap rounded-lg bg-accent px-4 py-2 text-[13px] font-semibold text-[color:var(--accent-ink)] transition-opacity hover:opacity-90"
            >
              Book a call
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-9 w-9 place-items-center rounded-lg bg-sunk transition-colors hover:text-accent lg:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-[18px] w-[18px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* The panel. Collapsed with a grid row so it slides rather than appears,
          and the links stay out of the tab order while it is shut. */}
      <div
        id="site-menu"
        className={`grid overflow-hidden bg-paper transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] border-transparent opacity-0"
        }`}
      >
        <nav aria-label="Main, mobile" className="min-h-0 overflow-hidden">
          <div className="mx-auto max-w-6xl px-5 py-2 sm:px-6">
            <ul>
              {primary.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className={`block py-3.5 text-[15px] transition-colors ${
                      isCurrent(item.href) ? "font-semibold text-accent" : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="label mt-5">Resources</p>
            <ul className="mt-1">
              {resources.map((item) => (
                <li key={item.href} className="border-b border-line last:border-0">
                  <Link
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className={`block py-3.5 text-[15px] transition-colors ${
                      isCurrent(item.href) ? "font-semibold text-accent" : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
