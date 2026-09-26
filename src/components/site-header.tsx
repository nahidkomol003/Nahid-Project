import Link from "next/link";
import { Logo } from "@/components/logo";

const nav = [
  { href: "/", label: "Home" },
  { href: "/digital-services", label: "What I Do" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/product-thinking", label: "Product Thinking" },
  { href: "/blog", label: "Blog" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        {/* Five links plus a button will not fit a phone on one line. Rather
            than wrap into a ragged second row, the nav becomes its own
            scrollable strip below the logo and only joins the top row once
            there is room for it. */}
        <div className="flex items-center justify-between gap-4 py-4 sm:py-5">
          <Logo />

          <div className="flex items-center gap-x-7">
            <nav className="hidden items-center gap-x-6 text-[14px] lg:flex">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <a
              href="mailto:nahidsharif626@gmail.com"
              className="shrink-0 whitespace-nowrap rounded bg-ink px-3.5 py-2 text-[13px] font-medium text-paper transition-opacity hover:opacity-85"
            >
              Book a call
            </a>
          </div>
        </div>

        <nav
          aria-label="Main"
          className="-mx-5 flex gap-x-6 overflow-x-auto px-5 pb-3 text-[14px] [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:hidden [&::-webkit-scrollbar]:hidden"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
