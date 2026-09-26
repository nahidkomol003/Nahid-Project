"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { PostSummary } from "@/lib/wordpress";
import { formatDate } from "@/lib/format";

/**
 * Topic chips, the featured post and the grid.
 *
 * All three live in one client component because choosing a topic has to
 * reorder the grid and drop the featured card. Lifting only the chips out would
 * leave the list unable to respond to them.
 */

type Props = { posts: PostSummary[] };

const ALL = "__all__";

export function PostFilter({ posts }: Props) {
  const [active, setActive] = useState(ALL);

  const categories = useMemo(() => {
    const counts = new Map<string, { name: string; slug: string; count: number }>();
    for (const post of posts) {
      for (const category of post.categories) {
        const found = counts.get(category.slug);
        if (found) found.count += 1;
        else counts.set(category.slug, { ...category, count: 1 });
      }
    }
    // Ordered by how much he has written on each, so the chips read as what he
    // actually covers rather than an A to Z list.
    return [...counts.values()].sort((a, b) => b.count - a.count);
  }, [posts]);

  const filtering = active !== ALL;

  const shown = useMemo(
    () =>
      filtering ? posts.filter((p) => p.categories.some((c) => c.slug === active)) : posts,
    [posts, active, filtering],
  );

  // Unfiltered, the newest post is featured and the rest form the grid. Filtered,
  // every match is equal and the grid holds all of them.
  const [lead, ...rest] = shown;
  const grid = filtering ? shown : rest;

  const chips = [{ name: "All", slug: ALL, count: posts.length }, ...categories];
  const activeName = chips.find((c) => c.slug === active)?.name;

  return (
    <>
      {/* ---------------- topics ---------------- */}
      <div className="mt-10 border-t border-line pt-6">
        <p className="label text-faint">Browse by topic</p>
        <div className="mt-3.5 flex flex-wrap gap-2">
          {chips.map((chip) => {
            const current = chip.slug === active;
            return (
              <button
                key={chip.slug}
                type="button"
                onClick={() => setActive(chip.slug)}
                aria-pressed={current}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 motion-reduce:transition-none ${
                  current
                    ? "border-accent bg-accent text-[color:var(--accent-ink)]"
                    : "border-line text-muted hover:-translate-y-0.5 hover:border-accent hover:text-accent motion-reduce:hover:translate-y-0"
                }`}
              >
                {chip.name}
                <span className={current ? "opacity-70" : "text-faint"}>{chip.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {shown.length === 0 && (
        <p className="mt-10 text-[15px] text-muted">Nothing filed under that topic yet.</p>
      )}

      {/* ---------------- featured ---------------- */}
      {!filtering && lead && (
        <Link
          href={`/blog/${lead.slug}`}
          className={`group mt-12 grid gap-6 border-t border-line pt-10 md:gap-10 ${
            // Without an image the second column would render as a blank
            // half-row, so the lead collapses to one readable column instead.
            lead.image ? "md:grid-cols-2" : "max-w-2xl"
          }`}
        >
          {lead.image && (
            <div className="overflow-hidden rounded-lg border border-line bg-sunk">
              <Image
                src={lead.image.url}
                alt={lead.image.alt}
                width={lead.image.width}
                height={lead.image.height}
                priority
                sizes="(max-width: 768px) calc(100vw - 40px), 46vw"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
          )}
          <div className="flex flex-col justify-center">
            <div className="label flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="text-accent">Latest</span>
              <span aria-hidden="true">/</span>
              <span>{formatDate(lead.date)}</span>
            </div>
            <h2 className="mt-3.5 text-[23px] font-semibold leading-[1.2] tracking-tight text-balance sm:text-[26px]">
              {lead.title}
            </h2>
            <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted">
              {lead.excerpt}
            </p>
            <span className="mt-5 text-[14px] font-medium text-accent">
              Read this post &rarr;
            </span>
          </div>
        </Link>
      )}

      {/* ---------------- grid ---------------- */}
      {grid.length > 0 && (
        <>
          <p className="label mt-14 text-faint" aria-live="polite">
            {filtering
              ? `${shown.length} ${shown.length === 1 ? "post" : "posts"} in ${activeName}`
              : "More posts"}
          </p>

          <div className="mt-6 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
            {grid.map((post) => (
              <article key={post.id}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  {post.image && (
                    <div className="mb-4 overflow-hidden rounded-lg border border-line bg-sunk">
                      <Image
                        src={post.image.url}
                        alt={post.image.alt}
                        width={post.image.width}
                        height={post.image.height}
                        sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1024px) 45vw, 30vw"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>
                  )}
                  <div className="label flex flex-wrap items-center gap-x-2 gap-y-1">
                    {post.categories[0] && (
                      <>
                        <span className="text-accent">{post.categories[0].name}</span>
                        <span aria-hidden="true">/</span>
                      </>
                    )}
                    <span>{formatDate(post.date)}</span>
                  </div>
                  <h3 className="mt-2.5 text-[17px] font-semibold leading-snug tracking-tight text-balance transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </>
      )}
    </>
  );
}
