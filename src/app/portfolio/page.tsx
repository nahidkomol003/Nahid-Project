import type { Metadata } from "next";
import { Reveal, RevealGroup } from "@/components/motion";
import { WorkCard } from "@/components/work-grid";
import { archiveOnly, productWork, totalPieces, writing } from "@/lib/work";
import { profile } from "@/lib/career";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Published product marketing work — ranking articles, product documentation and landing page copy for FunnelKit, Themewinter, Appsero, FlyWP, HappyAddons and weDevs.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <main>
      <section className="border-b border-line">
        <div className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-24">
          <Reveal>
            <p className="label">Portfolio</p>
            <h1 className="mt-5 max-w-3xl text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-balance sm:text-[52px]">
              {totalPieces} published pieces across{" "}
              <span className="text-accent">10 SaaS and WordPress brands.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-muted">
              Ranking articles, product documentation, landing page copy and
              positioning work — every link below is live and published under a
              client&apos;s brand.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <Reveal>
          <p className="label">Featured writing</p>
          <h2 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]">
            Articles that rank and convert
          </h2>
        </Reveal>
        <RevealGroup className="mt-12 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {writing.map((item, i) => (
            <WorkCard key={item.url} item={item} priority={i < 3} />
          ))}
        </RevealGroup>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <Reveal>
            <p className="label">Product &amp; landing pages</p>
            <h2 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]">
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

      <section className="mx-auto max-w-5xl px-6 py-20">
        <Reveal>
          <p className="label">Archive — weDevs, 2019–2024</p>
          <h2 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]">
            {archiveOnly.length} more published articles
          </h2>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted">
            Product tutorials and marketing guides for Dokan, WP ERP, WP User
            Frontend, weForms and Happy Addons.
          </p>
        </Reveal>

        <RevealGroup
          className="mt-10 grid gap-x-10 sm:grid-cols-2"
          stagger={0.02}
        >
          {archiveOnly.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline gap-3 border-b border-line py-3.5"
            >
              <span className="text-[14.5px] leading-snug transition-colors group-hover:text-accent">
                {item.title}
              </span>
              <span
                aria-hidden="true"
                className="ml-auto shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
              >
                ↗
              </span>
            </a>
          ))}
        </RevealGroup>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-[30px] font-semibold leading-tight tracking-[-0.02em] text-balance sm:text-[40px]">
              Want this kind of output for your product?
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-block rounded-md bg-ink px-6 py-3 text-[14px] font-medium text-paper transition-opacity hover:opacity-85"
            >
              {profile.email}
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
