"use client";

import { usePathname } from "next/navigation";

/**
 * Hides the site's own header, footer and scroll helpers on pages that bring
 * their own, so a full-bleed page does not get a second nav bolted on top.
 *
 * Add a path prefix to BARE_PREFIXES to opt a section out. Everything else on
 * the site is untouched.
 */
const BARE_PREFIXES = ["/preview"];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (BARE_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return null;
  return <>{children}</>;
}
