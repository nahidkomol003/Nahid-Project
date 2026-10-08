import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatDate, getAllSlugs, getPost, getRelatedPosts } from "@/lib/wordpress";
import { prepareArticle } from "@/lib/article";
import { GrowthProof, RailCTA, TableOfContents } from "@/components/article-rail";
import {
  ArticleCTA,
  ArticleShare,
  AuthorCard,
  SummariseWithAI,
} from "@/components/article-extras";
import { ConsultPopup } from "@/components/consult-popup";
import { profile } from "@/lib/career";
import { absoluteUrl } from "@/lib/site";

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
    // Personal posts stay reachable but out of search. See PERSONAL_CATEGORIES.
    robots: post.personal ? { index: false, follow: true } : undefined,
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

const CREDENTIALS = [
  "10+ years in SaaS & WordPress",
  "700+ articles published",
  "500+ ranked on Google",
  "GTM & positioning",
];

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const related = await getRelatedPosts(post.slug);
  const { html, toc } = prepareArticle(post.content);
  const url = absoluteUrl(`/blog/${post.slug}`);

  return (
    <main className="px-5 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-[1180px]">
        <Link href="/blog" className="label transition-colors hover:text-ink">
          &larr; All posts
        </Link>

        {/* Header spans the full width; the rail starts below it. */}
        <header className="mt-7 max-w-[760px]">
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

          <h1 className="font-display mt-4 text-[29px] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance sm:text-[40px] lg:text-[46px]">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-5 text-[16.5px] leading-relaxed text-muted sm:text-[18px]">
              {post.excerpt}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line pt-5">
            <div className="flex items-center gap-2.5">
              <Image
                src="/me/avatar.jpg"
                alt=""
                width={72}
                height={72}
                sizes="36px"
                className="h-9 w-9 rounded-full object-cover"
              />
              <span className="text-[14px] font-medium">{profile.name}</span>
            </div>
            <div className="ml-auto">
              <ArticleShare title={post.title} url={url} compact />
            </div>
          </div>
        </header>

        {post.image && (
          <Image
            src={post.image.url}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            priority
            sizes="(max-width: 1024px) calc(100vw - 40px), 1180px"
            className="mt-9 w-full rounded-xl object-cover"
          />
        )}

        <div className="mt-10 gap-12 lg:mt-14 lg:grid lg:grid-cols-[minmax(0,1fr)_280px] xl:gap-16">
          {/* ---------------- article ---------------- */}
          <div className="min-w-0 max-w-[760px]">
            {/* Contents sit inline above the text on phones, in the rail on desktop. */}
            {toc.length >= 3 && (
              <div className="mb-10 lg:hidden">
                <TableOfContents toc={toc} variant="inline" />
              </div>
            )}

            <article
              id="article-body"
              className="prose"
              dangerouslySetInnerHTML={{ __html: html }}
            />

            <div className="mt-14 border-t border-line pt-7">
              <p className="label text-faint">Found this useful? Pass it on.</p>
              <ArticleShare title={post.title} url={url} />
            </div>

            <SummariseWithAI title={post.title} url={url} />

            <AuthorCard
              name={profile.name}
              role={profile.role}
              bio={profile.summary}
              avatar="/me/avatar.jpg"
              linkedin={profile.linkedin}
              credentials={CREDENTIALS}
            />

            <ArticleCTA email={profile.email} />
          </div>

          {/* ---------------- rail ---------------- */}
          {/* The aside stretches to the full height of the grid row (no
              `items-start`), which is what gives `sticky` room to travel. With
              the row shrunk to the rail's own height it detached after ~800px
              of a 17,000px article and the column went blank. */}
          <aside className="hidden lg:block">
            <div className="sticky top-6 flex max-h-[calc(100vh-3rem)] flex-col gap-5">
              {toc.length >= 3 && <TableOfContents toc={toc} variant="rail" />}
              <GrowthProof />
              <RailCTA email={profile.email} />
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <aside className="mt-24 border-t border-line pt-10">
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
      </div>

      {/* Appears after ~35 seconds of visible reading time, once per session. */}
      <ConsultPopup />
    </main>
  );
}
