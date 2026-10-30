import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Counter,
  DrawLine,
  Magnetic,
  Marquee,
  Reveal,
  RevealGroup,
  SplitHeading,
  SplitLines,
} from "@/components/motion";
import { PullQuote } from "@/components/testimonials";
import { ShareNote } from "@/components/share";
import { intro, positions, principles, thoughtSlug, thoughts } from "@/lib/product-thinking";
import { ShortsRow } from "@/components/shorts";
import { VideoTutorials } from "@/components/video-tutorials";
import { videoTalks } from "@/lib/video-tutorials";
import { channel, shorts } from "@/lib/shorts";
import { testimonials } from "@/lib/testimonials";
import { profile, stats } from "@/lib/career";
import { formatDate, getPostSummaries } from "@/lib/wordpress";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Product Thinking",
  description:
    "Positions on product marketing, SEO, AI search and go-to-market, from 10+ years in SaaS and WordPress.",
  alternates: { canonical: "/product-thinking" },
};

const ticker = [
  "Positioning",
  "GTM",
  "AI search",
  "Content systems",
  "Funnels",
  "Analytics",
];

export default async function ProductThinkingPage() {
  const posts = await getPostSummaries(3);

  return (
    <main>
      {/* ---------------- hero ---------------- */}
      <section className="thinking-glow relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.28] [background-image:linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_30%,black,transparent)]"
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-14 sm:pt-28 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16">
          <div>
          <Reveal>
            <p className="label text-accent">{intro.eyebrow}</p>
          </Reveal>

          <SplitHeading
            as="h1"
            immediate
            className="mt-6 max-w-[18ch] text-[36px] font-bold leading-[1.12] tracking-[-0.025em] sm:text-[52px]"
          >
            {intro.heading}
          </SplitHeading>

          <SplitLines
            immediate
            className="mt-9 max-w-2xl text-[17px] leading-relaxed text-muted sm:text-[19px]"
          >
            {intro.lede}
          </SplitLines>

          <Reveal delay={0.6} className="mt-11 flex flex-wrap items-center gap-4">
            <Magnetic className="inline-block">
              <a
                href={`mailto:${profile.email}`}
                className="inline-block rounded-lg bg-accent px-6 py-3.5 text-[15px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
              >
                Argue with me
              </a>
            </Magnetic>
            <Magnetic className="inline-block">
              <Link
                href="/blog"
                className="inline-block rounded-lg bg-sunk px-6 py-3.5 text-[15px] font-medium transition-colors hover:text-accent"
              >
                Read the long versions
              </Link>
            </Magnetic>
          </Reveal>

          <Reveal delay={0.75}>
            <p className="label mt-12">{intro.meta}</p>
          </Reveal>
          </div>

          <Reveal delay={0.4}>
            <div className="mx-auto max-w-[320px] lg:max-w-none">
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src="/me/portrait.jpg"
                  alt="Nahid Komol"
                  width={900}
                  height={1199}
                  priority
                  sizes="(max-width: 1024px) 320px, 34vw"
                  className="thinking-portrait w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- ticker ---------------- */}
      <div className="border-b border-line bg-sunk">
        <Marquee items={ticker} speed={26} />
      </div>

      {/* ---------------- numbers ---------------- */}
      <section className="border-b border-line">
        <RevealGroup
          className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-line sm:grid-cols-4"
          stagger={0.06}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-paper px-7 py-10">
              <p className="font-display text-[38px] font-bold tracking-[-0.03em] tabular-nums text-accent sm:text-[48px]">
                <Counter
                  value={stat.value}
                  prefix={stat.prefix ?? ""}
                  suffix={stat.suffix ?? ""}
                />
              </p>
              <p className="mt-2 text-[13px] leading-snug text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* ---------------- positions ---------------- */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <p className="label">Where I stand</p>
        </Reveal>
        <SplitHeading className="mt-4 max-w-[20ch] text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[38px]">
          Six positions I keep defending
        </SplitHeading>

        <DrawLine className="mt-14 h-px w-full bg-accent" />

        <div className="mt-4">
          {positions.map((item) => (
            <Reveal key={item.number}>
              <article className="grid gap-5 border-b border-line py-12 sm:grid-cols-[110px_1fr] sm:gap-12">
                <p className="font-display text-[44px] font-bold leading-none tracking-[-0.03em] text-accent">
                  {item.number}
                </p>
                <div className="max-w-3xl">
                  <h3 className="text-[22px] font-semibold leading-snug tracking-tight text-balance sm:text-[27px]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-muted">
                    {item.body}
                  </p>
                  <p className="label mt-5 text-accent">{item.evidence}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- thoughts ---------------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal>
                <p className="label text-accent">Thoughts</p>
              </Reveal>
              <SplitHeading className="mt-4 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[36px]">
                Thinking out loud
              </SplitHeading>
            </div>
            <Reveal>
              <p className="label">{thoughts.length} notes, newest first</p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-x-16 lg:grid-cols-[180px_1fr]">
            <Reveal className="hidden lg:block">
              <p className="text-[15px] leading-relaxed text-muted">
                Short notes from live work. Added as they happen, not on a
                publishing schedule. Take any of them with you.
              </p>
            </Reveal>

            <div>
              {thoughts.map((thought, i) => {
                const slug = thoughtSlug(thought.title);

                return (
                  <Reveal key={thought.title}>
                    <article
                      id={slug}
                      className="group relative scroll-mt-28 border-t border-line py-10 pl-7 first:border-t-0 first:pt-0"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 h-2 w-2 rounded-full bg-accent transition-transform duration-300 group-hover:scale-[1.6] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        style={{ top: i === 0 ? "0.45rem" : "2.9rem" }}
                      />
                      <p className="label">{formatDate(thought.date)}</p>
                      <h3 className="mt-3 max-w-3xl text-[21px] font-semibold leading-snug tracking-tight text-balance sm:text-[25px]">
                        <a
                          href={`#${slug}`}
                          className="transition-colors duration-200 hover:text-accent"
                        >
                          {thought.title}
                        </a>
                      </h3>
                      <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-muted">
                        {thought.body}
                      </p>
                      <ShareNote
                        title={thought.title}
                        url={absoluteUrl(`/product-thinking#${slug}`)}
                      />
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- shorts ---------------- */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal>
                <p className="label text-accent">On camera</p>
              </Reveal>
              <SplitHeading className="mt-4 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[36px]">
                Shorts
              </SplitHeading>
              <Reveal>
                <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-muted">
                  The same positions, said out loud in under a minute.
                </p>
              </Reveal>
            </div>
            <Reveal>
              <a
                href={channel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-sunk px-5 py-2.5 text-[14px] font-medium transition-colors hover:border-accent hover:text-accent"
              >
                More on YouTube
                <span aria-hidden="true">&rarr;</span>
              </a>
            </Reveal>
          </div>

          <div className="mx-auto mt-14 max-w-5xl">
            <ShortsRow items={shorts} />
          </div>

          {/* The long versions. Same arguments, room to actually make them. */}
          <div className="mt-16 border-t border-line pt-14">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="label text-faint">At length</p>
                <h3 className="mt-2 text-[24px] font-bold leading-[1.2] tracking-[-0.02em] text-balance sm:text-[30px]">
                  When a minute is <span className="tone">not enough</span>
                </h3>
              </div>
            </Reveal>

            <div className="mt-10">
              <VideoTutorials items={videoTalks} onOwnChannel />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- principles ---------------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <p className="label">How I work</p>
          </Reveal>
          <SplitHeading className="mt-4 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[36px]">
            Rules I do not bend
          </SplitHeading>

          <RevealGroup className="mt-14 grid gap-x-12 gap-y-7 sm:grid-cols-2">
            {principles.map((item) => (
              <div
                key={item}
                className="grid grid-cols-[26px_1fr] gap-2 border-t border-line pt-6"
              >
                <span aria-hidden="true" className="text-accent">
                  ✳
                </span>
                <p className="text-[16.5px] leading-relaxed">{item}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------------- pull quote ---------------- */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <PullQuote item={testimonials[0]} />
      </section>

      {/* ---------------- long versions ---------------- */}
      {posts.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal>
                <p className="label">The long versions</p>
              </Reveal>
              <SplitHeading className="mt-4 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[36px]">
                Written out in full
              </SplitHeading>
            </div>
            <Reveal>
              <Link
                href="/blog"
                className="text-[14px] font-medium text-accent transition-opacity hover:opacity-80"
              >
                All posts →
              </Link>
            </Reveal>
          </div>

          <RevealGroup className="mt-14 grid gap-10 sm:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group border-t border-line pt-6"
              >
                <p className="label">{formatDate(post.date)}</p>
                <h3 className="mt-3 text-[17px] font-semibold leading-snug tracking-tight text-balance transition-colors group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="mt-3 line-clamp-2 text-[14.5px] leading-relaxed text-muted">
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </RevealGroup>
        </section>
      )}

      {/* ---------------- contact ---------------- */}
      <section className="thinking-glow border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-32 text-center">
          <SplitHeading className="mx-auto max-w-[20ch] text-[30px] font-bold leading-[1.15] tracking-[-0.025em] sm:text-[44px]">
            Think I am wrong?
          </SplitHeading>

          <Reveal delay={0.2}>
            <p className="mx-auto mt-8 max-w-xl text-[17px] leading-relaxed text-muted">
              Good. The positions above changed as the work changed, and they
              will change again. Tell me which one does not hold up.
            </p>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <Magnetic className="inline-block" strength={0.45}>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-block rounded-full bg-accent px-8 py-4 text-[15px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
                >
                  {profile.email}
                </a>
              </Magnetic>
              <Magnetic className="inline-block" strength={0.45}>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full px-8 py-4 text-[15px] font-medium transition-colors hover:text-accent"
                >
                  LinkedIn
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
