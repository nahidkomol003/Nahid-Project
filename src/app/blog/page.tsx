import type { Metadata } from "next";
import { getPostSummaries } from "@/lib/wordpress";
import { PostFilter } from "@/components/post-filter";
import { profile } from "@/lib/career";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Writing on product marketing, GTM strategy, SEO and AI search, from 10+ years in SaaS and WordPress.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndex() {
  const posts = await getPostSummaries();

  if (posts.length === 0) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-20">
        <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
        <p className="mt-4 text-muted">
          Posts couldn&apos;t be loaded right now. Please try again shortly.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-14 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="label text-accent">The archive</p>
        <h1 className="font-display mt-4 text-[38px] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance sm:text-[52px]">
          Everything I have worked out in public
        </h1>
        <p className="mt-5 text-[16.5px] leading-relaxed text-muted sm:text-[17px]">
          {posts.length} pieces on product marketing, GTM, SEO and AI search.
          Written from campaigns I have actually run, not theory.
        </p>
      </header>

      {/* Topics sit directly under the heading, before the featured post. */}
      <PostFilter posts={posts} />

      {/* ---------------- write for the site ---------------- */}
      <section
        aria-label="Write for nahidkomol.com"
        className="mt-24 overflow-hidden rounded-2xl border border-line bg-sunk p-6 sm:p-10"
      >
        <div className="grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-12">
          <div>
            <p className="label text-accent">Open call</p>
            <h2 className="font-display mt-3 text-[26px] font-extrabold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[32px]">
              Want to write for nahidkomol.com?
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
              I publish work from people who have run the thing they are writing
              about. Product marketers, SEOs, founders, WordPress and SaaS
              operators. One strong idea backed by what actually happened beats a
              polished piece with nothing behind it.
            </p>
            <ul className="mt-5 space-y-2 text-[14.5px] text-muted">
              {[
                "Pitch the angle and the evidence, not a title list",
                "First-hand numbers, screenshots or process, not recycled advice",
                "You keep the byline and a link back to your work",
              ].map((line) => (
                <li key={line} className="grid grid-cols-[18px_1fr] gap-1">
                  <span aria-hidden="true" className="text-accent">
                    &rarr;
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
            <p className="label text-faint">Send it here</p>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent("Guest post pitch for nahidkomol.com")}`}
              className="mt-2 block break-words text-[17px] font-semibold tracking-tight text-accent underline underline-offset-4 transition-opacity hover:opacity-75 sm:text-[19px]"
            >
              {profile.email}
            </a>
            <p className="mt-4 text-[13.5px] leading-relaxed text-muted">
              Put the angle in the subject line. If it fits, you will hear back
              with edits. If it does not, you will hear back anyway.
            </p>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent("Guest post pitch for nahidkomol.com")}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[14px] font-semibold text-[color:var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Pitch an article
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
