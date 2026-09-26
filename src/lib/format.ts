/**
 * Formatting shared by server and client components.
 *
 * This lives apart from wordpress.ts because that module reads the filesystem,
 * and a client component importing anything from it drags `node:fs` into the
 * browser bundle, which fails the build.
 */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
