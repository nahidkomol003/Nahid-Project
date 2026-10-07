import type { Metadata } from "next";
import Link from "next/link";
import { VideoReel } from "@/components/video-reel";
import { Reveal } from "@/components/motion";
import { services, serviceNotes } from "@/lib/services";
import { profile } from "@/lib/career";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product marketing engagements: growth audit, GTM and positioning, content-led SEO growth, AI search visibility, website and UX copy, AI content workflow setup, and fractional head of marketing.",
  alternates: { canonical: "/services" },
  // The individual pages are still being written, so this index stays out of
  // search until there is scope and pricing behind the links.
  robots: { index: false, follow: true },
};

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="label text-accent">Services</p>
        <h1 className="font-display mt-4 text-[36px] font-extrabold leading-[1.04] tracking-[-0.035em] text-balance sm:text-[50px]">
          How you can work with me
        </h1>
        <p className="mt-5 text-[16.5px] leading-relaxed text-muted sm:text-[17px]">
          Seven engagements, from a one-off audit through to running marketing
          for you. Scope and pricing for each one go up shortly.
        </p>
      </header>

      <Reveal>
        <div className="mt-10">
          <VideoReel
            id="EZ2SMkBL8hY"
            title="How I work with product teams"
            playLabel="Play"
          />
        </div>
      </Reveal>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {services.map((item) => {
          const note = serviceNotes[item.slug];
          return (
            <li key={item.slug}>
              <Link
                href={`/services/${item.slug}`}
                className="card card-hover flex h-full flex-col p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-[18px] font-semibold leading-snug tracking-tight text-balance">
                    {item.name}
                  </h2>
                  {note && (
                    <span className="rounded-lg bg-sunk px-2.5 py-1 text-[12px] font-medium text-muted">
                      {note}
                    </span>
                  )}
                </div>

                <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-muted">
                  {item.summary ?? "Scope and pricing coming soon."}
                </p>

                <span className="label mt-5 text-accent">Read more &rarr;</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <section className="mt-14 rounded-2xl bg-sunk p-6 sm:p-10">
        <p className="label text-accent">Coming soon</p>
        <h2 className="font-display mt-3 max-w-[28ch] text-[24px] font-extrabold leading-[1.14] tracking-[-0.03em] text-balance sm:text-[30px]">
          Full scope and pricing are being written
        </h2>
        <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted">
          If you need one of these now, email me with what your product is and
          where growth has stalled. I will send the detail and a quote.
        </p>
        <a
          href={`mailto:${profile.email}?subject=${encodeURIComponent("Working together")}`}
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-[14px] font-semibold text-[color:var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          Get in touch
        </a>
      </section>
    </main>
  );
}
