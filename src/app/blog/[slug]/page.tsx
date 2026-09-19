import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatDate, getAllSlugs, getPost, getRelatedPosts } from "@/lib/wordpress";

// Pre-render every post at build time; new posts appear via revalidation.
export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      images: post.image ? [{ url: post.image.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: post.image ? [post.image.url] : undefined,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const related = await getRelatedPosts(post.slug);

  return (
    <main className="px-6 py-14">
      <article className="mx-auto max-w-[720px]">
        <Link href="/blog" className="label transition-colors hover:text-ink">
          ← All posts
        </Link>

        <header className="mt-8">
          <div className="label flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {post.categories[0] && (
              <>
                <span className="text-accent">{post.categories[0].name}</span>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span>{formatDate(post.date)}</span>
            <span aria-hidden="true">/</span>
            <span>{post.readingMinutes} min read</span>
          </div>

          <h1 className="mt-4 text-[34px] font-semibold leading-[1.15] tracking-tight text-balance sm:text-[40px]">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-5 text-[18px] leading-relaxed text-muted">
              {post.excerpt}
            </p>
          )}
        </header>

        {post.image && (
          <Image
            src={post.image.url}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            priority
            sizes="(max-width: 768px) 100vw, 720px"
            className="mt-10 w-full rounded-lg border border-line object-cover"
          />
        )}

        <div
          className="prose mt-12"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-16 border-t border-line pt-8">
          <p className="text-[15px] text-muted">
            Working on positioning, content, or GTM and want a second pair of
            eyes?{" "}
            <a
              href="mailto:nahidsharif626@gmail.com"
              className="font-medium text-accent underline underline-offset-4"
            >
              Get in touch
            </a>
            .
          </p>
        </div>
      </article>

      {related.length > 0 && (
        <aside className="mx-auto mt-20 max-w-5xl border-t border-line pt-10">
          <h2 className="label">Keep reading</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {related.map((item) => (
              <Link key={item.id} href={`/blog/${item.slug}`} className="group">
                <p className="label">{formatDate(item.date)}</p>
                <h3 className="mt-2 text-[16px] font-semibold leading-snug tracking-tight text-balance transition-colors group-hover:text-accent">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </aside>
      )}
    </main>
  );
}
