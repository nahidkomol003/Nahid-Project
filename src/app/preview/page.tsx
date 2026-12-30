import type { Metadata, Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { Archivo_Black } from "next/font/google";
import "./preview.css";
import { Hero } from "@/components/preview/hero";
import { Journey, type Beat } from "@/components/preview/journey";
import { caseStudies } from "@/lib/case-studies";
import { priorResults, results } from "@/lib/results";
import { channel, shortUrl, shorts } from "@/lib/shorts";
import { profile, skills } from "@/lib/career";

/**
 * A preview of the next home page. It lives at /preview so nothing public
 * changes until it is chosen. Every figure is read from the same data files the
 * live site uses, so the two cannot disagree.
 */
export const metadata: Metadata = {
  title: "Preview: new home",
  robots: { index: false, follow: false, nocache: true },
};

const archivoBlack = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-archivo-black" });

const digits = (value: string) => Number(value.replace(/[^0-9.]/g, ""));
const result = (slug: string) => results.find((item) => item.slug === slug)!;

const motionkit = result("motionkit");
const shopidevs = result("shopidevs");
const bricksfly = result("bricksfly");
const zoyeq = priorResults.find((item) => item.slug === "zoyeq")!;

const beats: Beat[] = [
  {
    kicker: "MotionKit, 3 months",
    logo: "/brands/motionkit.webp",
    prefix: "+",
    to: digits(motionkit.metrics[0].delta),
    suffix: "%",
    caption: "Organic clicks on a SaaS product site",
    detail: `${motionkit.metrics[0].from} to ${motionkit.metrics[0].value} clicks, read straight from Search Console. Run on an AI content workflow.`,
  },
  {
    kicker: "ShopiDevs, 3 months",
    logo: "/brands/shopidevs.svg",
    prefix: "+",
    to: digits(shopidevs.metrics[0].delta),
    suffix: "%",
    caption: "Organic clicks on a site that was already running",
    detail: `${shopidevs.metrics[0].from} to ${shopidevs.metrics[0].value} clicks, and ${shopidevs.metrics[1].value} impressions, up from ${shopidevs.metrics[1].from}.`,
  },
  {
    kicker: "BricksFly, built from zero",
    logo: "/brands/bricksfly.png",
    lead: "0 to ",
    to: digits(bricksfly.metrics[0].value),
    caption: "Clicks for a product that did not exist yet",
    detail: `${bricksfly.metrics[1].value} impressions in the same window, up from ${bricksfly.metrics[1].from}. Launch content, docs and landing copy.`,
  },
  {
    kicker: "ZOYEQ, one January campaign",
    logo: "/brands/zoyeq.svg",
    prefix: "BDT ",
    to: 150,
    suffix: "K+",
    caption: "In sales from a single campaign",
    detail: `${zoyeq.proof[0]} in one month. Positioning, website copy and the campaign itself, owned end to end.`,
  },
];

const proof = [
  { value: motionkit.metrics[0].delta, label: "MotionKit clicks" },
  { value: shopidevs.metrics[0].delta, label: "ShopiDevs clicks" },
  { value: zoyeq.headline, label: "ZOYEQ campaign sales" },
];

const links = [
  ["Journey", "#journey"],
  ["Work", "#work"],
  ["Videos", "#videos"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
] as const;

export default function PreviewHome() {
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent("Something is stuck")}`;

  return (
    <div className={`pv ${archivoBlack.variable}`}>
      {/* ---------- nav ---------- */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between px-4 pt-4 sm:px-10">
        <a href="#top" className="pv-pill pointer-events-auto px-5 py-3 text-[15px] font-bold">
          Nahid Komol
        </a>
        <div className="pointer-events-auto flex items-center gap-2">
          <nav aria-label="Sections" className="pv-pill hidden items-center gap-1 px-2 py-1.5 text-[14px] font-semibold sm:flex">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="rounded-full px-3 py-2 transition-colors hover:bg-[#e9edf6]">
                {label}
              </a>
            ))}
          </nav>
          <a href={mail} className="pv-btn pv-btn-lime !px-5 !py-3 !text-[14px]">
            Let&apos;s talk
          </a>
        </div>
      </header>

      <main>
        <Hero proof={proof} email={profile.email} />

        {/* ---------- journey ---------- */}
        <section id="journey" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-28 sm:px-10 sm:py-40">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Journey</p>
          <h2 className="pv-display mt-4 max-w-4xl text-[clamp(36px,6vw,92px)]">Four results, with the starting point beside each.</h2>
          <div className="mt-20 sm:mt-28">
            <Journey beats={beats} />
          </div>
        </section>

        {/* ---------- work ---------- */}
        <section id="work" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-20 sm:px-10 sm:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Work</p>
              <h2 className="pv-display mt-4 text-[clamp(36px,6vw,92px)]">Case studies</h2>
            </div>
            <Link href={"/case-studies" as Route} className="pv-btn pv-btn-ghost">
              All case studies
            </Link>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {caseStudies.map((study) => (
              <Link key={study.slug} href={`/case-studies/${study.path}` as Route} className="pv-card group flex min-h-[320px] flex-col justify-between p-7 sm:p-9">
                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--pv-muted)]">{study.kind}</p>
                  <p className="pv-display mt-5 text-[clamp(56px,8vw,112px)]" style={{ color: study.hue }}>
                    {study.headline}
                  </p>
                  <p className="mt-2 text-[17px] font-semibold">
                    {study.brand}, {study.headlineLabel}
                  </p>
                </div>
                <div className="mt-8 flex items-end justify-between gap-6">
                  <p className="max-w-md text-[14.5px] leading-relaxed text-[var(--pv-muted)]">{study.summary}</p>
                  <span aria-hidden="true" className="pv-pill grid h-12 w-12 shrink-0 place-items-center text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    &#8599;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ---------- videos ---------- */}
        <section id="videos" className="scroll-mt-20 py-20 sm:py-32">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-5 sm:px-10">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Videos</p>
              <h2 className="pv-display mt-4 text-[clamp(36px,6vw,92px)]">On camera</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={"/product-thinking" as Route} className="pv-btn pv-btn-ghost">
                All videos
              </Link>
              <a href={channel} target="_blank" rel="noopener noreferrer" className="pv-btn pv-btn-lime">
                YouTube channel
              </a>
            </div>
          </div>

          <ul className="pv-hscroll mt-14 flex scroll-pl-5 gap-5 overflow-x-auto px-5 pb-6 sm:scroll-pl-10 sm:px-10">
            {shorts.slice(0, 8).map((short) => (
              <li key={short.id} className="w-[210px] shrink-0 snap-start sm:w-[250px]">
                <a href={shortUrl(short.id)} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[9/16] overflow-hidden rounded-[26px] bg-[var(--pv-surface)] transition-transform duration-300 hover:-translate-y-2">
                  <Image src={`/shorts/${short.id}.jpg`} alt="" width={720} height={1280} sizes="250px" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-4 text-[14px] font-semibold leading-snug">{short.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- skills ---------- */}
        <section id="skills" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-20 sm:px-10 sm:py-32">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Skills</p>
          <h2 className="pv-display mt-4 text-[clamp(36px,6vw,92px)]">What I work with</h2>
          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {skills.map((group) => (
              <div key={group.group}>
                <h3 className="text-[15px] font-semibold text-[var(--pv-lime)]">{group.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="pv-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- contact ---------- */}
        <section id="contact" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 pb-16 pt-20 sm:px-10 sm:pb-24 sm:pt-32">
          <div className="rounded-[36px] bg-[var(--pv-lime)] p-8 text-[#06090f] sm:p-16">
            <h2 className="pv-display text-[clamp(40px,7.5vw,120px)]">Something stuck? Tell me what.</h2>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed">
              I will tell you what I would fix first, and whether it is worth paying me for.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={mail} className="pv-btn bg-[#06090f] text-white shadow-[0_6px_0_#3a4a10]">
                {profile.email}
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="pv-btn bg-white text-[#06090f] shadow-[0_6px_0_#7a9a1e]">
                WhatsApp
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pv-btn bg-white text-[#06090f] shadow-[0_6px_0_#7a9a1e]">
                LinkedIn
              </a>
              <a href={profile.youtube} target="_blank" rel="noopener noreferrer" className="pv-btn bg-white text-[#06090f] shadow-[0_6px_0_#7a9a1e]">
                YouTube
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 pb-10 text-[13px] text-[var(--pv-muted)] sm:px-10">
        <span>&copy; 2026 Nahid Komol. This is a preview of the new home, not indexed.</span>
        <Link href="/" className="transition-colors hover:text-white">
          Open the current home &rarr;
        </Link>
      </footer>
    </div>
  );
}
