import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Counter,
  HoverWorkList,
  Magnetic,
  Marquee,
  Reveal,
  RevealGroup,
  SplitHeading,
  SplitLines,
} from "@/components/motion";
import {
  achievements,
  aiSystems,
  consulting,
  education,
  experience,
  profile,
  skills,
  stats,
} from "@/lib/career";
import { TestimonialWall } from "@/components/testimonials";
import { testimonialCount, testimonials } from "@/lib/testimonials";
import { totalPieces, writing } from "@/lib/work";
import { formatDate, getPostSummaries } from "@/lib/wordpress";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.summary,
  alternates: { canonical: "/" },
};

const brands = [
  "Wealcoder",
  "ZOYEQ",
  "FunnelKit",
  "weDevs",
  "Themewinter",
  "Appsero",
  "HappyAddons",
  "FlyWP",
  "Arraytics",
  "Egens Lab",
];

export default async function Home() {
  const posts = await getPostSummaries(3);

  return (
    <main className="home-theme">
      {/* ================= hero ================= */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]"
        />

        <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14">
          <div>
          <Reveal>
            <p className="label">
              {profile.name} <span className="text-faint">·</span> {profile.role}
            </p>
          </Reveal>

          <SplitHeading
            as="h1"
            immediate
            className="font-display mt-8 max-w-[15ch] text-[52px] font-extrabold uppercase leading-[0.9] tracking-[-0.045em] sm:text-[86px] lg:text-[108px]"
          >
            Content systems that compound
          </SplitHeading>

          <SplitLines
            immediate
            className="mt-9 max-w-xl text-[17px] leading-relaxed text-muted sm:text-[19px]"
          >
            {profile.summary}
          </SplitLines>

          <Reveal delay={0.6} className="mt-11 flex flex-wrap items-center gap-4">
            <Magnetic className="inline-block">
              <a
                href={`mailto:${profile.email}`}
                className="inline-block rounded-full bg-ink px-7 py-3.5 text-[14px] font-medium text-paper transition-opacity hover:opacity-85"
              >
                Work with me
              </a>
            </Magnetic>
            <Magnetic className="inline-block">
              <Link
                href="/portfolio"
                className="inline-block rounded-full border border-line px-7 py-3.5 text-[14px] font-medium transition-colors hover:border-ink"
              >
                See {totalPieces} pieces
              </Link>
            </Magnetic>
          </Reveal>

          <Reveal delay={0.8}>
            <div className="label mt-16 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                {profile.location}
              </span>
              <span aria-hidden="true">/</span>
              <span>10+ years</span>
              <span aria-hidden="true">/</span>
              <span>SaaS &amp; WordPress</span>
            </div>
          </Reveal>
          </div>

          <Reveal delay={0.5}>
            <div className="relative mx-auto max-w-[340px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-accent"
              />
              <div className="relative overflow-hidden rounded-2xl border border-line bg-sunk">
                <Image
                  src="/me/cover.jpg"
                  alt="Nahid Komol"
                  width={1000}
                  height={1250}
                  priority
                  sizes="(max-width: 1024px) 340px, 36vw"
                  className="w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= brand marquee ================= */}
      <section className="border-b border-line bg-surface">
        <Marquee items={brands} />
      </section>

      {/* ================= numbers ================= */}
      <section className="border-b border-line">
        <RevealGroup
          className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-line sm:grid-cols-4"
          stagger={0.06}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-paper px-7 py-10">
              <p className="font-display text-[40px] font-bold tracking-[-0.03em] tabular-nums sm:text-[52px]">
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

      {/* ================= selected work ================= */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="label">Selected work</p>
            </Reveal>
            <SplitHeading className="font-display mt-5 text-[36px] font-extrabold uppercase leading-[0.95] tracking-[-0.035em] sm:text-[56px]">
              Published under their brand
            </SplitHeading>
          </div>
          <Reveal>
            <Link
              href="/portfolio"
              className="text-[14px] font-medium text-accent transition-opacity hover:opacity-80"
            >
              All {totalPieces} pieces →
            </Link>
          </Reveal>
        </div>

        <div className="mt-14">
          <HoverWorkList items={writing.slice(0, 6)} />
        </div>
      </section>

      {/* ================= AI systems ================= */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <Reveal>
            <p className="label text-accent">Differentiator</p>
          </Reveal>
          <SplitHeading className="font-display mt-5 max-w-[18ch] text-[36px] font-extrabold uppercase leading-[0.95] tracking-[-0.035em] sm:text-[56px]">
            AI-powered marketing systems
          </SplitHeading>
          <SplitLines className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
            {aiSystems.lede}
          </SplitLines>

          <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {aiSystems.items.map((item) => (
              <div
                key={item.title}
                className="group bg-paper p-8 transition-colors hover:bg-surface"
              >
                <h3 className="text-[17px] font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </RevealGroup>

          <Reveal className="mt-8">
            <div className="flex flex-wrap gap-2">
              {aiSystems.stack.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-[11.5px] text-muted"
                >
                  {tool}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= experience ================= */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <Reveal>
          <p className="label">Experience</p>
        </Reveal>
        <SplitHeading className="font-display mt-5 text-[36px] font-extrabold uppercase leading-[0.95] tracking-[-0.035em] sm:text-[56px]">
          Ten years, shipped
        </SplitHeading>

        <div className="mt-14">
          {experience.map((job) => (
            <Reveal key={job.org}>
              <div className="grid gap-5 border-t border-line py-10 sm:grid-cols-[240px_1fr] sm:gap-12">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-[22px] font-bold tracking-[-0.02em]">
                      {job.org}
                    </h3>
                    {job.current && (
                      <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-ink">
                        Now
                      </span>
                    )}
                  </div>
                  <p className="label mt-2">{job.meta}</p>
                </div>
                <div>
                  <p className="text-[16px] font-medium">{job.role}</p>
                  <ul className="mt-4 space-y-2.5">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="grid grid-cols-[16px_1fr] text-[15px] leading-relaxed text-muted"
                      >
                        <span aria-hidden="true" className="text-faint">
                          ·
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= consulting ================= */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <Reveal>
            <p className="label">Consulting</p>
          </Reveal>
          <SplitHeading className="font-display mt-5 text-[36px] font-extrabold uppercase leading-[0.95] tracking-[-0.035em] sm:text-[56px]">
            Brought in to fix growth
          </SplitHeading>

          <RevealGroup className="mt-14 grid gap-7 md:grid-cols-3">
            {consulting.map((project) => (
              <div
                key={project.org}
                className="flex flex-col rounded-xl border border-line bg-paper p-8 transition-colors hover:border-faint"
              >
                <h3 className="font-display text-[22px] font-bold tracking-[-0.02em]">
                  {project.org}
                </h3>
                <p className="label mt-2">{project.kind}</p>
                <p className="mt-6 text-[16px] font-semibold text-accent">
                  {project.headline}
                </p>
                <ul className="mt-4 flex-1 space-y-3">
                  {project.points.map((point) => (
                    <li
                      key={point}
                      className="text-[14.5px] leading-relaxed text-muted"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="label mt-7 border-t border-line pt-4">
                  {project.period}
                </p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ================= results ================= */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <Reveal>
          <p className="label">Selected results</p>
        </Reveal>
        <RevealGroup className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2">
          {achievements.map((item) => (
            <div
              key={item}
              className="grid grid-cols-[22px_1fr] gap-1 border-t border-line pt-6"
            >
              <span aria-hidden="true" className="text-accent">
                ↗
              </span>
              <p className="text-[15.5px] leading-relaxed">{item}</p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* ================= recommendations ================= */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal>
                <p className="label">Recommendations</p>
              </Reveal>
              <SplitHeading className="font-display mt-5 text-[36px] font-extrabold uppercase leading-[0.95] tracking-[-0.035em] sm:text-[56px]">
                What they say
              </SplitHeading>
            </div>
            <Reveal>
              <p className="label">{testimonialCount} on LinkedIn</p>
            </Reveal>
          </div>
        </div>
        <div className="pb-28">
          <TestimonialWall items={testimonials} />
        </div>
      </section>

      {/* ================= toolkit ================= */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <Reveal>
            <p className="label">Toolkit</p>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((cluster) => (
              <div key={cluster.group} className="border-t border-line pt-6">
                <h3 className="label text-ink">{cluster.group}</h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cluster.items.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-sunk px-2.5 py-1 text-[12.5px] text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </RevealGroup>

          <Reveal className="mt-14 border-t border-line pt-7">
            <p className="text-[14.5px] text-muted">
              <span className="font-medium text-ink">{education.degree}</span>,{" "}
              {education.school} · {education.period}
              <span className="mx-2 text-faint">|</span>
              {education.languages}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= writing ================= */}
      {posts.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal>
                <p className="label">Writing</p>
              </Reveal>
              <SplitHeading className="font-display mt-5 text-[36px] font-extrabold uppercase leading-[0.95] tracking-[-0.035em] sm:text-[56px]">
                From the blog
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

      {/* ================= contact ================= */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-32 text-center">
          <SplitHeading className="font-display mx-auto max-w-[16ch] text-[38px] font-extrabold uppercase leading-[0.92] tracking-[-0.04em] sm:text-[68px]">
            Let&apos;s build something that ranks
          </SplitHeading>

          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <Magnetic className="inline-block" strength={0.45}>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-block rounded-full bg-ink px-8 py-4 text-[15px] font-medium text-paper transition-opacity hover:opacity-85"
                >
                  {profile.email}
                </a>
              </Magnetic>
              <Magnetic className="inline-block" strength={0.45}>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="inline-block rounded-full border border-line px-8 py-4 text-[15px] font-medium transition-colors hover:border-ink"
                >
                  {profile.phone}
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
