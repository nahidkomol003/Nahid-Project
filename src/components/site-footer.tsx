import Link from "next/link";
import type { Route } from "next";
import { Logo } from "@/components/logo";
import { profile } from "@/lib/career";

/**
 * Site footer.
 *
 * Only accounts that have been verified appear under "Elsewhere". The YouTube
 * handle came from the oEmbed record of his own shorts; the rest are in
 * career.ts. Nothing here is a guessed profile URL.
 */

const pages: { href: Route; label: string }[] = [
  { href: "/services", label: "Services" },
  { href: "/services?lang=bn#courses" as Route, label: "Courses (বাংলা)" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/product-thinking", label: "Product Thinking" },
  { href: "/blog", label: "Blog" },
  { href: "/product-tutorials", label: "Product Tutorials" },
  { href: "/product-marketing-jobs", label: "Product Marketing Jobs" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
              {profile.role}
              <br />
              {profile.focus} &middot; {profile.location}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 inline-block text-[14px] font-medium text-accent underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              {profile.email}
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="label text-faint">Pages</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="text-muted transition-colors hover:text-ink">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label text-faint">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {[
                { href: profile.linkedin, label: "LinkedIn" },
                { href: profile.youtube, label: "YouTube" },
                { href: profile.whatsapp, label: "WhatsApp" },
                { href: `mailto:${profile.email}`, label: "Email" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                    {!link.href.startsWith("mailto:") && (
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-3 w-3 opacity-50"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 17 17 7M9 7h8v8" />
                      </svg>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-[12.5px] text-faint">
          <p>
            &copy; {year} {profile.name}
          </p>
          <p>Built in Dhaka</p>
        </div>
      </div>
    </footer>
  );
}
