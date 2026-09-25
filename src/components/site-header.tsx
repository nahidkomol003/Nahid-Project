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
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-5">
        <Logo />
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] sm:gap-x-7">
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
