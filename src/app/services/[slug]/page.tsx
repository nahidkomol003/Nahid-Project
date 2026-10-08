import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { VideoReel } from "@/components/video-reel";
import { Reveal } from "@/components/motion";
import { listedServices, services, serviceNotes } from "@/lib/services";
import { profile } from "@/lib/career";

/**
 * One service page.
 *
 * Every service is still being written, so the page says that outright instead
 * of filling the space. Each one carries the intro video and a way to get in
 * touch, which is the only thing a visitor can usefully do today.
 */

export function generateStaticParams() {
  return services.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = services.find((s) => s.slug === slug);
  if (!item) return { title: "Service not found" };

  return {
    title: item.name,
    description:
      item.summary ??
      `${item.name} by Nahid Komol, product marketer. Full scope and pricing are being written.`,
    alternates: { canonical: `/services/${item.slug}` },
    // A page that says "coming soon" is a thin page. It stays out of search
    // until it carries real scope and pricing. Remove this line per service as
    // each one is written.
    robots: item.summary && item.price ? undefined : { index: false, follow: true },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const item = services.find((s) => s.slug === slug);
  if (!item) notFound();

  const note = serviceNotes[item.slug];

  return (
    <main className="mx-auto max-w-5xl px-5 py-12 sm:px-6 sm:py-16">
      <Link href="/services" className="label transition-colors hover:text-ink">
        &larr; All services
      </Link>

      <header className="mt-8 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="label text-accent">Service</p>
          {note && (
            <span className="rounded-lg bg-sunk px-2.5 py-1 text-[12px] font-medium">
              {note}
            </span>
          )}
        </div>

        <h1 className="font-display mt-4 text-[34px] font-extrabold leading-[1.06] tracking-[-0.035em] text-balance sm:text-[46px]">
          {item.name}
        </h1>

        {item.summary && (
          <p className="mt-5 text-[16.5px] leading-relaxed text-muted sm:text-[17.5px]">
            {item.summary}
          </p>
        )}

        {item.proof && (
          <p className="mt-4 text-[14.5px] text-faint">
            Already done for {item.proof}.
          </p>
        )}

        {item.price && (
          <p className="mt-5 text-[22px] font-semibold tracking-tight">{item.price}</p>
        )}
      </header>

      {item.includes && item.includes.length > 0 && (
        <Reveal>
          <ul className="mt-9 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {item.includes.map((line) => (
              <li
                key={line}
                className="grid grid-cols-[18px_1fr] gap-1.5 text-[15px] leading-snug text-muted"
              >
                <span aria-hidden="true" className="text-accent">
                  &rarr;
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      <Reveal>
        <div className="mt-10">
          <VideoReel
            id="EZ2SMkBL8hY"
            title="How I work with product teams"
            playLabel="Play"
          />
        </div>
      </Reveal>

      <Reveal>
        <section className="mt-10 rounded-2xl bg-sunk p-6 sm:p-10">
          <p className="label text-accent">Coming soon</p>
          <h2 className="font-display mt-3 max-w-[26ch] text-[24px] font-extrabold leading-[1.14] tracking-[-0.03em] text-balance sm:text-[30px]">
            This page is still being written
          </h2>
          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted">
            The full scope, the deliverables and the price for {item.name} are
            going up shortly. If you want it before then, email me and I will
            send the detail and a quote for your product.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(item.name)}`}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-[14px] font-semibold text-[color:var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Ask about {item.name}
            </a>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-lg bg-surface px-5 py-2.5 text-[14px] font-medium shadow-[var(--lift)] transition-shadow hover:shadow-[var(--lift-hover)]"
            >
              See the results first
            </Link>
          </div>
        </section>
      </Reveal>

      {/* Everything else on offer, so a visitor who landed on the wrong one is
          one click from the right one. */}
      <section aria-label="Other services" className="mt-14">
        <p className="label text-faint">Other services</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {[
            { slug: "", name: "All services", href: "/services" },
            ...listedServices
              .filter((other) => other.slug !== item.slug)
              .map((other) => ({ ...other, href: `/services/${other.slug}` })),
          ].map((other) => (
            <li key={other.href}>
              <Link
                href={other.href as Route}
                className="inline-flex rounded-lg bg-sunk px-3.5 py-2 text-[13.5px] text-muted transition-colors hover:text-accent"
              >
                {other.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
