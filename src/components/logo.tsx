import Link from "next/link";

/**
 * Wordmark used in the header and footer. The mark is an N built from two
 * stems and a diagonal, which stays legible down to favicon size; the same
 * shape is in app/icon.svg.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Nahid Komol, home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <svg
        viewBox="0 0 64 64"
        width="26"
        height="26"
        aria-hidden="true"
        className="shrink-0 rounded-[7px] transition-transform duration-300 group-hover:-rotate-6"
      >
        <rect width="64" height="64" rx="15" className="fill-accent" />
        <g className="fill-accent-ink">
          <rect x="17" y="16" width="6.5" height="32" rx="1.5" />
          <rect x="40.5" y="16" width="6.5" height="32" rx="1.5" />
          <path d="M23.5 16h4.2l19.3 31.3v.7h-4.2L23.5 17.4z" />
        </g>
      </svg>
      <span className="font-display text-[16px] font-bold tracking-[-0.02em]">
        Nahid Komol
      </span>
    </Link>
  );
}
