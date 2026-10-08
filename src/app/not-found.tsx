import type { Metadata } from "next";
import type { Route } from "next";
import Link from "next/link";

/**
 * Site-wide 404. Replaces Next's bare "This page could not be found", which
 * left a visitor on a dead end with no way forward. A lost visitor here is
 * usually following an old nahidkomol.com link, so the page points at the
 * places those links most likely meant.
 */
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const ways: { href: Route; label: string; note: string }[] = [
  { href: "/blog" as Route, label: "Blog", note: "Every article, searchable by topic" },
  { href: "/case-studies" as Route, label: "Case studies", note: "What was broken, what shipped, what moved" },
  { href: "/portfolio" as Route, label: "Portfolio", note: "Published work across SaaS and WordPress brands" },
  { href: "/services" as Route, label: "Services", note: "How to work with me" },
];

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <p className="label text-accent">404</p>
      <h1 className="font-display mt-4 text-[36px] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-[50px]">
        This page moved or never existed.
      </h1>
      <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-muted">
        If you followed a link to an older article, it is probably on the blog under a new
        address. These are the pages people usually want.
      </p>

      <ul className="mt-10 grid gap-3 sm:grid-cols-2">
        {ways.map((way) => (
          <li key={way.href}>
            <Link href={way.href} className="card card-hover block p-5">
              <span className="flex items-center justify-between text-[16px] font-semibold">
                {way.label}
                <span aria-hidden="true" className="text-accent">
                  &rarr;
                </span>
              </span>
              <span className="mt-1.5 block text-[13.5px] text-muted">{way.note}</span>
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-[14.5px] font-semibold text-[color:var(--accent-ink)]"
      >
        Back to the home page
      </Link>
    </main>
  );
}
