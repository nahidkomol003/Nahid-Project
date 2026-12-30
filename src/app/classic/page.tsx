import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { Route } from "next";
import { Reveal, RevealGroup } from "@/components/motion";
import { GrowthResults } from "@/components/growth-results";
import { TestimonialWall } from "@/components/testimonials";
import { testimonials } from "@/lib/testimonials";
import { brands } from "@/lib/brands";
import { caseStudies } from "@/lib/case-studies";
import { glance, homeServices, profile } from "@/lib/career";
import { totalPieces } from "@/lib/work";
import { formatDate, getPostSummaries } from "@/lib/wordpress";

// The previous home page, kept at /classic so the two can be compared and
// either can be restored. Not indexed: the real home lives at "/".
export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.summary,
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

/** The logos that read clearly at trust-bar size. */
// Wordmarks only: a square app mark shrinks to an illegible dot at this height.
const TRUST = ["funnelkit", "flywp", "motionkit", "shopidevs", "bricksfly", "happyaddons", "wperp", "eventin"];

/* ------------------------------------------------------------- heading */

/**
 * The section heading used throughout: a plain sentence with one word in the
 * accent colour, centred over a supporting line. This replaces the
 * display type that made every section look like the same template.
 */
function SectionHeading({
  eyebrow,
  lead,
  tone,
  tail,
  body,
  align = "center",
}: {
  eyebrow?: string;
  lead: string;
  tone: string;
  tail?: string;
  body?: string;
  align?: "center" | "left";
}) {
  const centred = align === "center";
  return (
    <div className={centred ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="label text-accent">{eyebrow}</p>}
      <h2 className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-balance sm:text-[36px]">
        {lead} <span className="tone">{tone}</span>
        {tail}
      </h2>
      {body && (
        <p className={`mt-4 text-[16px] leading-relaxed text-muted ${centred ? "mx-auto" : ""}`}>{body}</p>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- page */

export default async function Home() {
  const posts = await getPostSummaries(3);
  const logos = TRUST.map((slug) => brands.find((b) => b.slug === slug)).filter(
    (b): b is NonNullable<typeof b> => Boolean(b?.logo),
  );

  return (
    <main>
      {/* ================= hero ================= */}
      <section className="relative overflow-hidden">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
          style={{
            background:
              "radial-gradient(60% 70% at 70% 10%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 70%)",
          }}
        />

        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <Reveal>
              <p className="label text-accent">{profile.role}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-4 max-w-[20ch] text-[34px] font-bold leading-[1.14] tracking-[-0.025em] sm:text-[42px] lg:text-[46px]">
                I build content systems that <span className="tone">compound</span> into pipeline
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-muted sm:text-[17.5px]">
                Ten years marketing SaaS and WordPress products. I own positioning,
                run the SEO and content engine, and ship the technical fixes that
                unblock it. Every number on this site comes from a console export.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent("A look at my growth")}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-[15px] font-semibold text-[color:var(--accent-ink)] shadow-[0_8px_24px_-10px_color-mix(in_srgb,var(--accent)_70%,transparent)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  Let&apos;s look at your growth
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <Link
                  href={"/case-studies" as Route}
                  className="inline-flex items-center gap-2 rounded-lg bg-sunk px-6 py-3.5 text-[15px] font-semibold transition-colors hover:border-accent hover:text-accent"
                >
                  See the case studies
                </Link>
              </div>
            </Reveal>

            {/* The small proof card, the way a product site states its scale. */}
            <Reveal delay={0.4}>
              <div className="card mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 px-5 py-4 sm:inline-flex sm:flex-nowrap">
                {[
                  { v: "+169%", l: "ShopiDevs clicks" },
                  { v: "+3,164%", l: "MotionKit clicks" },
                  { v: "BDT 150K+", l: "campaign led" },
                ].map((item) => (
                  <span key={item.l} className="flex items-baseline gap-2 whitespace-nowrap">
                    <span className="text-[19px] font-bold tracking-[-0.02em] text-accent">{item.v}</span>
                    <span className="text-[13px] text-muted">{item.l}</span>
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Portrait with brand chips floating off it, so the first screen
              carries proof as well as a face. */}
          <Reveal delay={0.25}>
            <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
              <div className="card overflow-hidden p-0">
                <Image
                  src="/me/portrait.jpg"
                  alt={profile.name}
                  width={900}
                  height={1199}
                  priority
                  sizes="(max-width: 1024px) 90vw, 440px"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="card absolute -left-4 top-10 flex items-center gap-2 px-3 py-2 sm:-left-7">
                <span className="h-2 w-2 rounded-full" style={{ background: "#16a06a" }} />
                <span className="text-[12.5px] font-semibold">Open to a conversation</span>
              </div>

              <div className="card absolute -bottom-5 -right-2 px-4 py-3 sm:-right-6">
                <p className="text-[20px] font-bold leading-none tracking-[-0.02em] text-accent">
                  {totalPieces}
                </p>
                <p className="mt-1 text-[12px] text-muted">live pieces, linked</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= trust bar ================= */}
      <section className="border-y border-line bg-sunk">
        <div className="mx-auto max-w-6xl px-6 py-9">
          <p className="text-center text-[13.5px] text-faint">
            Hired by the teams behind these products
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {logos.map((brand) => (
              <li key={brand.slug}>
                <Image
                  src={brand.logo as string}
                  alt={`${brand.name} logo`}
                  width={240}
                  height={70}
                  className="h-6 w-auto max-w-[120px] object-contain opacity-60 transition-opacity duration-200 hover:opacity-100 sm:h-7"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= what I do ================= */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            lead="What I"
            tone="do"
            body="Six things, each one something a client has actually paid for, with the figure it produced."
          />
        </Reveal>

        <RevealGroup className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeServices.map((service) => (
            <div key={service.title} className="card card-hover p-6">
              <span
                className="grid h-11 w-11 place-items-center rounded-xl"
                style={{ background: `color-mix(in srgb, ${service.hue} 14%, transparent)` }}
              >
                <ServiceIcon name={service.icon} color={service.hue} />
              </span>
              <h3 className="mt-5 text-[17.5px] font-semibold tracking-[-0.015em]">{service.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{service.body}</p>
              <p className="mt-4 border-t border-line pt-3.5 text-[13px] font-semibold" style={{ color: service.hue }}>
                {service.proof}
              </p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* ================= glance ================= */}
      <section className="bg-sunk">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <Reveal>
            <SectionHeading lead="Nahid at a" tone="glance" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card mt-10 grid grid-cols-2 gap-y-9 px-6 py-9 sm:grid-cols-3 lg:grid-cols-5">
              {glance.map((item) => (
                <div key={item.label} className="text-center">
                  <p className="text-[30px] font-bold leading-none tracking-[-0.03em] text-accent sm:text-[34px]">
                    {item.value}
                  </p>
                  <p className="mx-auto mt-2.5 max-w-[16ch] text-[13px] leading-snug text-muted">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= results ================= */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Verified growth"
            lead="Numbers from the"
            tone="console"
            tail=", not from a deck"
            body="Every figure below is a Google Search Console reading shown with the point it started from."
          />
        </Reveal>
        <div className="mt-11">
          <GrowthResults />
        </div>
      </section>

      {/* ================= case studies ================= */}
      <section className="bg-sunk">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <Reveal>
            <SectionHeading
              lead="The full"
              tone="case studies"
              body="What was broken, what I shipped, and what moved. Written from the working record."
            />
          </Reveal>

          <RevealGroup className="mt-11 grid gap-5 md:grid-cols-2">
            {caseStudies.map((item) => (
              <Link
                key={item.slug}
                href={`/case-studies/${item.path}` as Route}
                className="card card-hover block p-6"
              >
                <span
                  className="inline-block rounded-md px-2.5 py-1 text-[12px] font-semibold"
                  style={{
                    background: `color-mix(in srgb, ${item.hue} 12%, transparent)`,
                    color: item.hue,
                  }}
                >
                  {item.kind}
                </span>
                <p className="mt-5 text-[32px] font-bold leading-none tracking-[-0.03em]" style={{ color: item.hue }}>
                  {item.headline}
                </p>
                <p className="mt-1.5 text-[13px] text-faint">{item.headlineLabel}</p>
                <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.015em]">{item.brand}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{item.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent">
                  Read the case study
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ================= testimonials ================= */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            lead="What the people who managed this work"
            tone="say"
          />
        </Reveal>
        <div className="mt-11">
          <TestimonialWall items={testimonials.slice(0, 6)} />
        </div>
      </section>

      {/* ================= writing ================= */}
      <section className="bg-sunk">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <Reveal>
            <SectionHeading lead="Latest" tone="writing" />
          </Reveal>

          <RevealGroup className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}` as Route} className="card card-hover block overflow-hidden">
                {post.image && (
                  <Image
                    src={post.image.url}
                    alt=""
                    width={post.image.width}
                    height={post.image.height}
                    sizes="(max-width: 640px) 90vw, 360px"
                    className="h-44 w-full border-b border-line object-cover"
                  />
                )}
                <div className="p-5">
                  <p className="label">
                    {post.categories[0]?.name ?? "Article"} &middot; {formatDate(post.date)}
                  </p>
                  <h3 className="mt-2.5 text-[16.5px] font-semibold leading-snug tracking-[-0.015em] text-balance">
                    {post.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-accent">
                    Read more
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </Link>
            ))}
          </RevealGroup>

          <div className="mt-10 text-center">
            <Link
              href={"/blog" as Route}
              className="inline-flex items-center gap-2 rounded-lg bg-sunk px-6 py-3 text-[14.5px] font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              All articles
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= cta ================= */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16">
        <Reveal>
          <div className="card grid gap-7 overflow-hidden p-7 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-12">
            <div>
              <h2 className="text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-balance sm:text-[32px]">
                Want numbers like these on <span className="tone">your</span> product?
              </h2>
              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted">
                Tell me what is stuck. I will tell you what I would fix first,
                and whether it is worth paying me for.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent("Something is stuck")}`}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-[15px] font-semibold text-[color:var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Let&apos;s look at it
                <span aria-hidden="true">&rarr;</span>
              </a>
              <Link
                href={"/portfolio" as Route}
                className="inline-flex items-center gap-2 rounded-lg bg-sunk px-6 py-3.5 text-[15px] font-semibold transition-colors hover:text-accent"
              >
                See the work
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

/**
 * Line icons for the six service cards. Drawn inline so they take the card's
 * hue and cost no requests. Each one is a plain picture of the job: a target
 * for positioning, a magnifier for search, stacked layers for content systems,
 * a wrench for technical fixes, a rocket for launches, a spark for AI.
 */
function ServiceIcon({ name, color }: { name: string; color: string }) {
  const paths: Record<string, ReactNode> = {
    target: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="0.8" fill="currentColor" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3.5 8.5 4.5L12 12.5 3.5 8z" />
        <path d="m3.5 12 8.5 4.5 8.5-4.5" />
        <path d="m3.5 16 8.5 4.5 8.5-4.5" />
      </>
    ),
    wrench: (
      <path d="M14.7 6.3a4 4 0 0 0 5 5L21 12.6a6 6 0 0 1-7.6.9l-6.2 6.2a2 2 0 0 1-2.9-2.9l6.2-6.2a6 6 0 0 1 .9-7.6l1.3 1.3a4 4 0 0 0 0 2z" />
    ),
    rocket: (
      <>
        <path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.1 2.1 0 0 0-2.9-.1z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
        <path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5" />
      </>
    ),
    spark: (
      <>
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
        <path d="m12 8 1.4 2.6L16 12l-2.6 1.4L12 16l-1.4-2.6L8 12l2.6-1.4z" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[22px] w-[22px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ color }}
    >
      {paths[name] ?? paths.spark}
    </svg>
  );
}
