import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[14px] font-medium">Nahid Komol</p>
          <p className="mt-1 text-[13px] text-muted">
            Product Marketer &amp; GTM Strategist — Dhaka, Bangladesh
          </p>
        </div>
        <div className="flex items-center gap-6 text-[13px] text-muted">
          <Link href="/blog" className="transition-colors hover:text-ink">
            Blog
          </Link>
          <a
            href="mailto:nahidsharif626@gmail.com"
            className="transition-colors hover:text-ink"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/nahidkomol/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
