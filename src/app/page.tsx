import Link from "next/link";
import type { Metadata } from "next";
import { Counter, HeroSequence, Reveal, RevealGroup } from "@/components/motion";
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
import { WorkCard } from "@/components/work-grid";
import { archive, productWork, writing } from "@/lib/work";
import { formatDate, getPostSummaries } from "@/lib/wordpress";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.summary,
  alternates: { canonical: "/" },
};

export default async function Home() {
  const posts = await getPostSummaries(3);

  return (
    <main>
      {/* ---------------- hero ---------------- */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
        />
        <HeroSequence className="relative mx-auto max-w-5xl px-6 pb-20 pt-24 sm:pt-32">
          <p className="label">
            {profile.role} <span className="text-faint">·</span> {profile.focus}
          </p>
          <h1 className="mt-6 max-w-4xl text-[40px] font-semibold leading-[1.06] tracking-[-0.03em] text-balance sm:text-[62px]">
            I build the content systems
            <br className="hidden sm:block" /> that make products{" "}
            <span className="text-accent">compound.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-[18px] leading-relaxed text-muted">
            {profile.summary}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md bg-ink px-5 py-3 text-[14px] font-medium text-paper transition-opacity hover:opacity-85"
            >
              Work with me
            </a>
            <Link
              href="/blog"
              className="rounded-md border border-line px-5 py-3 text-[14px] font-medium transition-colors hover:border-ink"
            >
              Read the blog
            </Link>
          </div>
          <div className="label mt-10 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span>{profile.location}</span>
            <span aria-hidden="true">/</span>
            <a href={`mailto:${profile.email}`} className="transition-colors hover:text-ink">
              {profile.email}
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              LinkedIn
            </a>
          </div>
        </HeroSequence>
      </section>

      {/* ---------------- proof ---------------- */}
      <section className="border-b border-line bg-surface">
        <RevealGroup
          className="mx-auto grid max-w-5xl grid-cols-2 gap-px bg-line sm:grid-cols-4"
          stagger={0.06}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-surface px-6 py-8">
              <p className="text-[32px] font-semibold tracking-tight tabular-nums">
                <Counter
                  value={stat.value}
                  prefix={stat.prefix ?? ""}
                  suffix={stat.suffix ?? ""}
                />
              </p>
              <p className="mt-1.5 text-[13px] leading-snug text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* ---------------- AI systems ---------------- */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <p className="label text-accent">Differentiator</p>
          <h2 className="mt-4 max-w-2xl text-[30px] font-semibold leading-tight tracking-[-0.02em] text-balance sm:text-[38px]">
            {aiSystems.title}
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">
            {aiSystems.lede}
          </p>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          {aiSystems.items.map((item) => (
            <div key={item.title} className="bg-surface p-7">
              <h3 className="text-[16px] font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">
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
                className="rounded border border-line bg-surface px-2.5 py-1 font-mono text-[11.5px] text-muted"
              >
                {tool}
              </span>
            ))}
          </div>
        </Reveal>
      </section>


      {/* ---------------- selected work ---------------- */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <Reveal>
            <p className="label">Selected work</p>
            <h2 className="mt-4 max-w-2xl text-[30px] font-semibold leading-tight tracking-[-0.02em] text-balance sm:text-[38px]">
              Published for the brands that hired me
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">
              Live pieces across six SaaS and WordPress companies — ranking
              articles, product documentation, and landing page copy.
            </p>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
            {writing.map((item, i) => (
              <WorkCard key={item.url} item={item} priority={i < 3} />
            ))}
          </RevealGroup>

          <Reveal className="mt-10">
            <a
              href={archive.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] font-medium text-accent transition-opacity hover:opacity-80"
            >
              {archive.label} →
            </a>
          </Reveal>

          <Reveal className="mt-24">
            <p className="label">Product &amp; landing pages</p>
            <h2 className="mt-4 text-[30px] font-semibold tracking-[-0.02em] sm:text-[38px]">
              Copy that ships with the product
            </h2>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
            {productWork.map((item) => (
              <WorkCard key={item.url} item={item} />
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------------- experience ---------------- */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <Reveal>
            <p className="label">Experience</p>
            <h2 className="mt-4 text-[30px] font-semibold tracking-[-0.02em] sm:text-[38px]">
              Ten years, shipped
            </h2>
          </Reveal>

          <div className="mt-12">
            {experience.map((job) => (
              <Reveal key={job.org}>
                <div className="grid gap-4 border-t border-line py-9 sm:grid-cols-[210px_1fr] sm:gap-10">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-[17px] font-semibold tracking-tight">
                        {job.org}
                      </h3>
                      {job.current && (
                        <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-ink">
                          Now
                        </span>
                      )}
                    </div>
                    <p className="label mt-2">{job.meta}</p>
                  </div>
                  <div>
                    <p className="text-[15.5px] font-medium">{job.role}</p>
                    <ul className="mt-3 space-y-2">
                      {job.points.map((point) => (
                        <li
                          key={point}
                          className="grid grid-cols-[14px_1fr] text-[15px] leading-relaxed text-muted"
                        >
                          <span aria-hidden="true" className="text-faint">
                            —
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
        </div>
      </section>

      {/* ---------------- consulting ---------------- */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <p className="label">Consulting</p>
          <h2 className="mt-4 text-[30px] font-semibold tracking-[-0.02em] sm:text-[38px]">
            Brought in to fix growth
          </h2>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
          {consulting.map((project) => (
            <div
              key={project.org}
              className="flex flex-col rounded-lg border border-line bg-surface p-7 transition-colors hover:border-faint"
            >
              <h3 className="text-[17px] font-semibold tracking-tight">
                {project.org}
              </h3>
              <p className="label mt-1.5">{project.kind}</p>
              <p className="mt-5 text-[15px] font-medium text-accent">
                {project.headline}
              </p>
              <ul className="mt-4 flex-1 space-y-2.5">
                {project.points.map((point) => (
                  <li
                    key={point}
                    className="text-[14.5px] leading-relaxed text-muted"
                  >
                    {point}
                  </li>
                ))}
              </ul>
              <p className="label mt-6 border-t border-line pt-4">
                {project.period}
              </p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* ---------------- achievements ---------------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <Reveal>
            <p className="label">Selected results</p>
          </Reveal>
          <RevealGroup className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {achievements.map((item) => (
              <div
                key={item}
                className="grid grid-cols-[18px_1fr] gap-1 border-t border-line pt-5"
              >
                <span aria-hidden="true" className="text-accent">
                  ↗
                </span>
                <p className="text-[15px] leading-relaxed">{item}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------------- skills ---------------- */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <p className="label">Toolkit</p>
        </Reveal>
        <RevealGroup className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((cluster) => (
            <div key={cluster.group} className="border-t border-line pt-5">
              <h3 className="label text-ink">{cluster.group}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {cluster.items.map((item) => (
                  <span
                    key={item}
                    className="rounded bg-sunk px-2 py-1 text-[12.5px] text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </RevealGroup>

        <Reveal className="mt-12 border-t border-line pt-6">
          <p className="text-[14.5px] text-muted">
            <span className="font-medium text-ink">{education.degree}</span>,{" "}
            {education.school} · {education.period}
            <span className="mx-2 text-faint">|</span>
            {education.languages}
          </p>
        </Reveal>
      </section>

      {/* ---------------- writing ---------------- */}
      {posts.length > 0 && (
        <section className="border-t border-line bg-surface">
          <div className="mx-auto max-w-5xl px-6 py-24">
            <Reveal>
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="label">Writing</p>
                  <h2 className="mt-4 text-[30px] font-semibold tracking-[-0.02em] sm:text-[38px]">
                    Latest from the blog
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="shrink-0 text-[14px] font-medium text-accent transition-opacity hover:opacity-80"
                >
                  All posts →
                </Link>
              </div>
            </Reveal>

            <RevealGroup className="mt-12 grid gap-8 sm:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group border-t border-line pt-6"
                >
                  <p className="label">{formatDate(post.date)}</p>
                  <h3 className="mt-3 text-[16.5px] font-semibold leading-snug tracking-tight text-balance transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-2 text-[14.5px] leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </Link>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      {/* ---------------- contact ---------------- */}
      <section className="mx-auto max-w-5xl px-6 py-28">
        <Reveal className="text-center">
          <h2 className="mx-auto max-w-2xl text-[32px] font-semibold leading-tight tracking-[-0.02em] text-balance sm:text-[42px]">
            Need positioning, content, or a growth system that holds up?
          </h2>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md bg-ink px-6 py-3 text-[14px] font-medium text-paper transition-opacity hover:opacity-85"
            >
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="rounded-md border border-line px-6 py-3 text-[14px] font-medium transition-colors hover:border-ink"
            >
              {profile.phone}
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
