import Link from "next/link";

/**
 * Wordmark used in the header and footer. The mark is an NK monogram drawn as
 * strokes so it stays legible down to favicon size; the same shape is in
 * app/icon.svg.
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
        <g
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-accent-ink"
        >
          <path d="M13 47V17l11 30V17" />
          <path d="M34 17v30M50 17L37 32l13 15" />
        </g>
      </svg>
      <span className="font-display text-[16px] font-bold tracking-[-0.02em]">
        Nahid Komol
      </span>
    </Link>
  );
}
