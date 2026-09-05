import Link from "next/link";

const nav = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-5">
        <Link href="/" className="text-[15px] font-semibold tracking-tight">
          Nahid Komol
        </Link>
        <nav className="flex items-center gap-7 text-[14px]">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="mailto:nahidsharif626@gmail.com"
            className="rounded bg-ink px-3.5 py-2 text-[13px] font-medium text-paper transition-opacity hover:opacity-85"
          >
            Book a call
          </a>
        </nav>
      </div>
    </header>
  );
}
