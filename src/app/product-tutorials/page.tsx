import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { Reveal } from "@/components/motion";
import { WorkLibrary } from "@/components/work-library";
import { tutorialBrands, tutorialCount, tutorials } from "@/lib/tutorials";
import { VideoTutorials } from "@/components/video-tutorials";
import { ownChannelTutorials, videoTutorials } from "@/lib/video-tutorials";
import { profile } from "@/lib/career";

export const metadata: Metadata = {
  title: "Product Tutorials",
  description: `${tutorialCount} product tutorials written for WordPress and SaaS products, from FunnelKit and HappyAddons to MotionKit and BricksFly. Every one published live under a client's brand.`,
  alternates: { canonical: "/product-tutorials" },
};

export default function ProductTutorialsPage() {
  return (
    <main>
      <section>
        <div className="mx-auto max-w-6xl px-6 pb-12 pt-14 sm:pt-16">
          <Reveal>
            <p className="label text-accent">Product tutorials</p>
            <h1 className="mt-3 max-w-[20ch] text-[34px] font-bold leading-[1.14] tracking-[-0.025em] sm:text-[44px]">
              {tutorialCount} tutorials that teach a product, not a topic
            </h1>
            <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-muted">
              The piece someone reads after they have installed the thing and
              want to get one specific job done. These are the least glamorous
              pages on a product site and some of the most valuable: they answer
              the question in search, they take weight off support, and they are
              usually the pages a competitor has not bothered to write.
            </p>
          </Reveal>

          <Reveal>
            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Written across " + tutorialBrands.length + " products, every one live under the client's brand",
                "Each one covers a single job, start to finish, with the steps a user actually takes",
                "Filter by product below, or scroll on for the ones I made on video",
              ].map((line) => (
                <li key={line} className="grid grid-cols-[16px_1fr] gap-1.5 text-[13.5px] leading-snug text-muted">
                  <span aria-hidden="true" className="text-accent">
                    &rarr;
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-sunk">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
          <WorkLibrary items={tutorials} brands={tutorialBrands} />
        </div>
      </section>

      {/* ---------------- on video ---------------- */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="label text-accent">On video</p>
            <h2 className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-balance sm:text-[36px]">
              Tutorials I made for <span className="tone">their</span> channels
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              Scripted and produced for the brand, then published on the brand&apos;s
              own YouTube channel rather than mine. That is the part worth
              noticing: this work shipped under their name, not as a portfolio piece.
            </p>
          </div>
        </Reveal>

        <div className="mt-11">
          <VideoTutorials items={videoTutorials} />
        </div>

        {/* Kept apart from the list above on purpose. That one's whole claim is
            that the work went out under the client's name, and these did not. */}
        <div className="mt-16 border-t border-line pt-14">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="label text-faint">And on mine</p>
              <h3 className="mt-2 text-[24px] font-bold leading-[1.2] tracking-[-0.02em] text-balance sm:text-[30px]">
                Two I published <span className="tone">myself</span>
              </h3>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                Same job, products I work on, my own channel. Both are the kind
                of tutorial someone searches for after they have already
                installed the thing.
              </p>
            </div>
          </Reveal>

          <div className="mx-auto mt-10 max-w-4xl">
            <VideoTutorials items={ownChannelTutorials} columns={2} onOwnChannel />
          </div>
        </div>
      </section>

      {/* ---------------- why it matters ---------------- */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-center text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-balance sm:text-[34px]">
            Why I keep arguing for <span className="tone">documentation</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {[
            {
              title: "They rank on their own",
              body: "On MotionKit the docs section ranks at position 4.8 and earns clicks in its own right. Those are queries a blog post will never pick up, because the person searching has already bought.",
            },
            {
              title: "They answer support before it arrives",
              body: "Every question a tutorial answers on the site is one that does not arrive in the inbox. On BricksFly roughly 50 documentation pages shipped alongside the launch rather than catching up after it.",
            },
            {
              title: "Nobody else writes them properly",
              body: "Most teams treat documentation as a chore and publish the minimum. That leaves the whole post-purchase half of a category open, and it is the half with the buyers already in it.",
            },
          ].map((item) => (
            <div key={item.title} className="card p-6">
              <h3 className="text-[17.5px] font-semibold tracking-[-0.015em]">{item.title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- cta ---------------- */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <Reveal>
          <div className="card grid gap-7 p-7 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-12">
            <div>
              <h2 className="text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-balance sm:text-[30px]">
                Need a documentation set your product does not have yet?
              </h2>
              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted">
                I have written full documentation sets from nothing, for products
                launching and products already live. Tell me what yours covers today.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent("Product documentation")}`}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-[15px] font-semibold text-[color:var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Talk to Nahid
                <span aria-hidden="true">&rarr;</span>
              </a>
              <Link
                href={"/case-studies" as Route}
                className="inline-flex items-center gap-2 rounded-lg bg-sunk px-6 py-3.5 text-[15px] font-semibold transition-colors hover:text-accent"
              >
                See the case studies
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
