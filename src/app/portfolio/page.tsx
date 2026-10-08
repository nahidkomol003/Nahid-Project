import type { Metadata } from "next";
import { Reveal, RevealGroup } from "@/components/motion";
import { ArchiveCard, WorkCard } from "@/components/work-grid";
import { WorkLibrary } from "@/components/work-library";
import { TestimonialGrid } from "@/components/testimonials";
import { GrowthResults, PriorResults } from "@/components/growth-results";
import { BrandWall } from "@/components/brand-wall";
import { brands } from "@/lib/brands";
import { testimonials } from "@/lib/testimonials";
import { library, libraryBrands, libraryCount } from "@/lib/library";
import { archiveOnly, brandCount, productWork, totalPieces, writing } from "@/lib/work";
import { profile } from "@/lib/career";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Published product marketing work: ranking articles, product documentation and landing page copy for FunnelKit, Themewinter, Appsero, FlyWP, HappyAddons and weDevs.",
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
              {/* "Company websites", not "brands": 23 counts every site the work
                  is published on, while the brand wall below counts the 15
                  products marketed. Two numbers, two different things. */}
              {totalPieces} published pieces, live on{" "}
              <span className="text-accent">
                {brandCount} company websites.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-muted">
              Ranking articles, product documentation, landing page copy and
              positioning work. Every link below is live and published under a
              client&apos;s brand.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- brands ---------------- */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <Reveal>
            <p className="label text-accent">Brands</p>
            <h2 className="font-display mt-4 max-w-3xl text-[26px] font-extrabold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[34px]">
              {brands.length} products I have marketed
            </h2>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-muted">
              SaaS, WordPress plugins, hosting, eCommerce and agencies. Where a
              figure is shown, it is one I can point at a source for.
            </p>
          </Reveal>

          <div className="mt-10">
            <BrandWall />
          </div>
        </div>
      </section>

      {/* ---------------- verified growth ---------------- */}
      <section id="results" className="scroll-mt-20 border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <p className="label text-accent">Verified growth</p>
            <h2 className="font-display mt-4 max-w-3xl text-[30px] font-extrabold leading-[1.06] tracking-[-0.03em] text-balance sm:text-[42px]">
              Three products, three months each, numbers from the console
            </h2>
            <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-muted">
              Content strategy, documentation and landing copy, run as one system
              rather than a stack of deliverables. Every figure below is a Google
              Search Console reading with its starting point shown next to it.
            </p>
          </Reveal>

          <div className="mt-12">
            <GrowthResults />
          </div>

          <div className="mt-20 border-t border-line pt-12">
            <Reveal>
              <p className="label text-faint">Before that</p>
              <h3 className="mt-3 max-w-2xl text-[22px] font-semibold tracking-[-0.02em] sm:text-[26px]">
                Ten years of the same job, at five more brands
              </h3>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
                From his role record rather than a console export, so these are
                a track record, not readings taken the same way as the three
                above.
              </p>
            </Reveal>
            <div className="mt-10">
              <PriorResults />
            </div>
          </div>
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
          <p className="label">Archive · weDevs, 2019–2024</p>
          <h2 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]">
            {archiveOnly.length} more published articles
          </h2>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted">
            Product tutorials and marketing guides for Dokan, WP ERP, WP User
            Frontend, weForms and Happy Addons.
          </p>
        </Reveal>

        <RevealGroup
          className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.03}
        >
          {archiveOnly.map((item) => (
            <ArchiveCard key={item.url} item={item} />
          ))}
        </RevealGroup>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <p className="label">Published library</p>
            <h2 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]">
              {libraryCount} more pieces across {libraryBrands.length} brands
            </h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">
              Every article, tutorial and product page written under a client
              brand. Filter by brand, or open any piece to read it live.
            </p>
          </Reveal>
          <WorkLibrary items={library} brands={libraryBrands} />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <Reveal>
          <p className="label">Recommendations</p>
          <h2 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]">
            From the people who managed this work
          </h2>
        </Reveal>
        <div className="mt-12">
          <TestimonialGrid
            items={testimonials
              .filter((t) => t.relationship.startsWith("Managed"))
              .slice(0, 3)}
          />
        </div>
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
