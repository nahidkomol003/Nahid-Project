import Image from "next/image";
import Link from "next/link";

/**
 * Header and footer lockup: Nahid's portrait beside the wordmark.
 *
 * The circle comes from CSS rather than a baked alpha channel, so the asset
 * stays a small JPEG. The NK monogram in app/icon.svg carries the same identity
 * at favicon size, where a face would be an unreadable smudge.
 */
export function Logo({
  className = "",
  showName = true,
}: {
  className?: string;
  /** The header shows the mark alone; the footer keeps the full lockup. */
  showName?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Nahid Komol, home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="block h-9 w-9 shrink-0 overflow-hidden rounded-full border border-line transition-transform duration-300 group-hover:scale-105">
        <Image
          src="/me/avatar.jpg"
          alt=""
          width={72}
          height={72}
          className="h-full w-full object-cover"
        />
      </span>
      {showName && (
        <span className="font-display text-[16px] font-bold tracking-[-0.02em]">
          Nahid Komol
        </span>
      )}
    </Link>
  );
}
