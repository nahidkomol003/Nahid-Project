"use client";

import { usePathname } from "next/navigation";

/**
 * Hides the site's own header, footer and scroll helpers on pages that bring
 * their own, so a full-bleed page does not get a second nav bolted on top.
 *
 * The home page is matched exactly, so "/blog" and every other page keep the
 * normal header and footer.
 */
const isBare = (pathname: string) => pathname === "/";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (isBare(pathname)) return null;
  return <>{children}</>;
}
