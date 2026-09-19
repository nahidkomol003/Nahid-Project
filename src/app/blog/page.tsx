import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { formatDate, getPostSummaries } from "@/lib/wordpress";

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

  const [lead, ...rest] = posts;

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <header className="max-w-2xl">
        <p className="label">{posts.length} posts</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance">
          Notes from the practice
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-muted">
          Product marketing, GTM strategy, SEO and AI search — written from
          campaigns I&apos;ve actually run, not theory.
        </p>
      </header>

      <Link
        href={`/blog/${lead.slug}`}
        className={`group mt-14 grid gap-7 border-t border-line pt-10 md:gap-10 ${
          // Without an image the second column would render as a blank half-row,
          // so the lead card collapses to a single readable column instead.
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
              sizes="(max-width: 768px) 100vw, 50vw"
              className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        )}
        <div className="flex flex-col justify-center">
          <div className="label flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-accent">Latest</span>
            <span aria-hidden="true">/</span>
            <span>{formatDate(lead.date)}</span>
          </div>
          <h2 className="mt-4 text-[26px] font-semibold leading-[1.2] tracking-tight text-balance">
            {lead.title}
          </h2>
          <p className="mt-3 line-clamp-3 leading-relaxed text-muted">
            {lead.excerpt}
          </p>
          <span className="mt-5 text-[14px] font-medium text-accent">
            Read this post →
          </span>
        </div>
      </Link>

      <div className="mt-20 grid gap-x-8 gap-y-12 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <article key={post.id}>
            <Link href={`/blog/${post.slug}`} className="group block">
              {post.image && (
                <div className="mb-4 overflow-hidden rounded-md border border-line bg-sunk">
                  <Image
                    src={post.image.url}
                    alt={post.image.alt}
                    width={post.image.width}
                    height={post.image.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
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
    </main>
  );
}
