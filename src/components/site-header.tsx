"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";

/**
 * Sticky site header.
 *
 * Five links plus a button do not fit a phone, so below `lg` the nav moves into
 * a panel behind a menu button rather than wrapping into a second row. That
 * keeps the sticky bar one line tall on a phone, which matters when it is
 * pinned over the article you are reading.
 */

const nav = [
  { href: "/digital-services", label: "My Core Expertise" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/product-thinking", label: "Product Thinking" },
  { href: "/blog", label: "Blog" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Navigating closes the panel; without this it stays open over the new page.
  useEffect(() => {
    setOpen(false);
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
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[color:var(--paper)]/85 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex items-center justify-between gap-4 py-3.5">
          <Logo showName={false} />

          <nav aria-label="Main" className="hidden items-center gap-x-7 text-[14px] lg:flex">
            {nav.map((item) => (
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
              className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent lg:hidden"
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

      {/* The panel. Kept in the tree and collapsed with a grid row so it slides
          rather than appearing, and so the links stay out of the tab order
          while it is shut. */}
      <div
        id="site-menu"
        className={`grid overflow-hidden border-t border-line bg-paper transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] border-transparent opacity-0"
        }`}
      >
        <nav aria-label="Main, mobile" className="min-h-0 overflow-hidden">
          <ul className="mx-auto max-w-6xl px-5 py-2 sm:px-6">
            {nav.map((item) => (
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
        </nav>
      </div>
    </header>
  );
}
