import type { Metadata, Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { Archivo_Black } from "next/font/google";
import "./home.css";
import { Hero } from "@/components/home/hero";
import { Flow } from "@/components/home/flow";
import { Journey, type Beat } from "@/components/home/journey";
import { Walk } from "@/components/home/walk";
import { caseStudies } from "@/lib/case-studies";
import { priorResults, results } from "@/lib/results";
import { channel, shorts } from "@/lib/shorts";
import { topLong, topShorts, watchUrl } from "@/lib/channel-top";
import { ownChannelTutorials, videoTalks } from "@/lib/video-tutorials";
import { agents, explainerSplit, studio, videoFacts } from "@/lib/systems";
import { achievements, aiSystems, profile, skills } from "@/lib/career";
import { serviceNotes, services } from "@/lib/services";
import { stops } from "@/lib/timeline";
import { formatDate, getPostSummaries } from "@/lib/wordpress";

/**
 * The home page. Every figure on it is read from the same data files the rest
 * of the site uses, so the two cannot disagree. The previous home page is kept
 * at /classic.
 */
export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.summary,
  alternates: { canonical: "/" },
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

const AI_GROUP = { group: "AI and agents", items: aiSystems.stack };
const byName = (name: string) => skills.find((g) => g.group === name)!;

// Order, width (out of 12) and accent for each card in the bento grid.
const bento = [
  { ...byName("Core"), span: 7, color: "#2f7df6" },
  { ...AI_GROUP, span: 5, color: "#bef23b", lime: true },
  { ...byName("SEO"), span: 4, color: "#16a06a" },
  { ...byName("Analytics"), span: 4, color: "#f0791f" },
  { ...byName("Stack"), span: 4, color: "#8b5cf6" },
  { ...byName("Email"), span: 4, color: "#f5b700" },
  { ...byName("Paid & Social"), span: 4, color: "#e0397a" },
  { ...byName("Projects and office"), span: 4, color: "#38bdf8" },
  { ...byName("Design & Video"), span: 12, color: "#0ea5a5" },
];
const skillTotal = bento.reduce((sum, card) => sum + card.items.length, 0);
const rowOne = [...AI_GROUP.items, ...byName("Core").items, ...byName("Email").items, ...byName("Paid & Social").items];
const rowTwo = [
  ...byName("SEO").items,
  ...byName("Analytics").items,
  ...byName("Stack").items,
  ...byName("Design & Video").items,
  ...byName("Projects and office").items,
];

// Topics he talks about, each pointing at one video that shows it. Titles are
// looked up so they cannot drift from the video lists.
const titleOf = (id: string) =>
  [...videoTalks, ...ownChannelTutorials, ...topShorts, ...topLong, ...shorts].find((v) => v.id === id)!.title;
const topics = [
  { topic: "Product marketing and GTM", id: "y4OSJgEGS3U" },
  { topic: "SEO with Claude", id: "cgxecu8qOIE" },
  { topic: "AI agents and MCP", id: "G--WGTUge7I" },
  { topic: "WordPress", id: "mGVtcIzSfaI" },
  { topic: "Where marketing is heading", id: "Ng57GDStUN8" },
  { topic: "AI and the job market", id: "9x6wD_oVnZw" },
  { topic: "Explainer videos", id: "m8eQLQt5T5I" },
  { topic: "Customer feedback and retention", id: "MwtE77JWcOM" },
];

const featured = services[0];
const otherServices = services.slice(1);

const links = [
  ["Walk", "#walk"],
  ["Skills", "#skills"],
  ["Help", "#help"],
  ["Work", "#work"],
  ["Videos", "#videos"],
  ["Writing", "#writing"],
  ["Contact", "#contact"],
] as const;

/** Where the rest of the site is reached from, since this page has no header of its own. */
const sitePages: [string, string][] = [
  ["Case studies", "/case-studies"],
  ["Portfolio", "/portfolio"],
  ["Services", "/services"],
  ["Blog", "/blog"],
  ["Product thinking", "/product-thinking"],
  ["Product tutorials", "/product-tutorials"],
];

export default async function Home() {
  const posts = await getPostSummaries(3);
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

        {/* ---------- walk ---------- */}
        <section id="walk" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-28 sm:px-10 sm:py-40">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Career</p>
          <h2 className="pv-display mt-4 max-w-5xl text-[clamp(36px,6vw,92px)]">Ten years, one stop at a time.</h2>
          <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-[var(--pv-muted)]">
            Scroll to walk through it. Open any stop to see what I did there.
          </p>
          <div className="mt-20 sm:mt-28">
            <Walk stops={stops} />
          </div>
        </section>

        {/* ---------- skills ---------- */}
        <section id="skills" className="scroll-mt-20 py-20 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Skills</p>
            <h2 className="pv-display mt-4 max-w-4xl text-[clamp(36px,6vw,92px)]">{skillTotal} tools and skills, one job: growth.</h2>
          </div>

          <div className="mt-14 space-y-3" aria-hidden="true">
            {[rowOne, rowTwo].map((row, index) => (
              <div key={index} className="pv-marquee">
                <div className={`pv-marquee-track ${index === 1 ? "rev" : ""}`} style={{ animationDuration: `${Math.round(row.length * 1.7)}s` }}>
                  {[...row, ...row].map((item, i) => (
                    <span key={i} className="pv-chip-lg">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pv-bento mx-auto mt-16 max-w-[1440px] px-5 sm:px-10">
            {bento.map((card, index) => (
              <article
                key={card.group}
                className={`pv-skill ${"lime" in card ? "pv-skill-lime" : ""}`}
                style={{ gridColumn: `span ${card.span}`, ["--c" as string]: card.color }}
              >
                <span className="pv-skill-n pv-display" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] opacity-70">{card.items.length} skills</p>
                <h3 className="pv-display mt-3 text-[clamp(30px,3.2vw,52px)]">{card.group}</h3>
                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {card.items.map((item) => (
                    <li key={item} className="pv-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- help ---------- */}
        <section id="help" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-20 sm:px-10 sm:py-32">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Support</p>
          <h2 className="pv-display mt-4 max-w-5xl text-[clamp(36px,6vw,92px)]">How I can help</h2>
          <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-[var(--pv-muted)]">
            Seven ways to work together, from a one-off audit to running marketing for you.
          </p>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Link href={`/services/${featured.slug}` as Route} className="pv-card group flex flex-col justify-between p-8 sm:p-10 lg:col-span-2 lg:row-span-1">
              <div>
                <span className="pv-now !normal-case !tracking-normal">{serviceNotes[featured.slug]}</span>
                <h3 className="pv-display mt-6 text-[clamp(30px,3.6vw,56px)] !leading-[1.02]">{featured.name}</h3>
                <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-[var(--pv-muted)]">{featured.summary}</p>
              </div>
              <div className="mt-8 flex items-end justify-between gap-4">
                <p className="text-[13.5px] text-[var(--pv-muted)]">Done for {featured.proof}.</p>
                <span aria-hidden="true" className="pv-pill grid h-12 w-12 shrink-0 place-items-center text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">&#8599;</span>
              </div>
            </Link>

            {otherServices.map((service, index) => (
              <Link key={service.slug} href={`/services/${service.slug}` as Route} className="pv-card group flex min-h-[210px] flex-col justify-between p-7">
                <span className="pv-display text-[34px] text-white/25">{String(index + 2).padStart(2, "0")}</span>
                <div>
                  {serviceNotes[service.slug] && (
                    <span className="mb-3 inline-block rounded-full bg-[var(--pv-surface-2)] px-3 py-1 text-[12px] font-semibold text-[var(--pv-lime)]">{serviceNotes[service.slug]}</span>
                  )}
                  <h3 className="pv-display text-[clamp(20px,1.8vw,28px)] !leading-[1.1]">{service.name}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--pv-lime)] transition-transform duration-300 group-hover:translate-x-1">
                    Learn more <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {[
              ["Mentor", "NonAcademy", "Digital Marketing Mastery: Meta ads, SEO and AI"],
              ["Trainer", "Prayogik", "Marketing courses for Bangladeshi learners"],
              ["Community", "Around the Product", "A free learning community, run by me"],
            ].map(([role, org, line]) => (
              <div key={org} className="pv-card p-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-lime)]">{role}</p>
                <p className="pv-display mt-3 text-[26px]">{org}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--pv-muted)]">{line}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- achievements ---------- */}
        <section id="achievements" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-28 sm:px-10 sm:py-40">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Achievements</p>
          <h2 className="pv-display mt-4 max-w-4xl text-[clamp(36px,6vw,92px)]">Four results, with the starting point beside each.</h2>
          <div className="mt-20 sm:mt-28">
            <Journey beats={beats} />
          </div>

          <ul className="mt-24 grid gap-x-12 gap-y-5 sm:mt-32 md:grid-cols-2">
            {achievements.map((line) => (
              <li key={line} className="grid grid-cols-[28px_1fr] gap-2 border-t border-white/[0.07] pt-5 text-[16.5px] leading-relaxed">
                <span aria-hidden="true" className="text-[var(--pv-lime)]">&#10003;</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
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

        {/* ---------- systems ---------- */}
        <section id="systems" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-20 sm:px-10 sm:py-32">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Systems</p>
          <h2 className="pv-display mt-4 max-w-5xl text-[clamp(36px,6vw,92px)]">Agents I build</h2>
          <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-[var(--pv-muted)]">{aiSystems.lede}</p>

          <div className="mt-14 space-y-5">
            {agents.map((agent) => (
              <article key={agent.n} className="pv-card grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
                <div>
                  <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-lime)]">
                    <span className="pv-display text-[26px] tracking-normal text-white/30">{agent.n}</span>
                    {agent.kicker}
                  </p>
                  <h3 className="pv-display mt-4 text-[clamp(26px,3vw,44px)] !leading-[1.04]">{agent.title}</h3>
                  <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-[var(--pv-muted)]">{agent.note}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {agent.tools.map((tool) => (
                      <li key={tool} className="rounded-full bg-[var(--pv-surface-2)] px-3.5 py-1.5 text-[12.5px] font-medium text-[var(--pv-muted)]">
                        {tool}
                      </li>
                    ))}
                  </ul>
                  {agent.proof && (
                    agent.proof.external ? (
                      <a href={agent.proof.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-[var(--pv-lime)] transition-transform hover:translate-x-1">
                        {agent.proof.label} <span aria-hidden="true">&#8599;</span>
                      </a>
                    ) : (
                      <Link href={agent.proof.href as Route} className="mt-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-[var(--pv-lime)] transition-transform hover:translate-x-1">
                        {agent.proof.label} <span aria-hidden="true">&rarr;</span>
                      </Link>
                    )
                  )}
                </div>
                <div className="flex items-center">
                  <Flow steps={agent.steps} />
                </div>
              </article>
            ))}
          </div>

          {/* ---- videos I make ---- */}
          <h2 className="pv-display mt-28 max-w-5xl text-[clamp(36px,6vw,92px)] sm:mt-40">Videos I make</h2>
          <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-[var(--pv-muted)]">
            Tutorials, explainers, product launches and shorts. A studio I built turns a raw recording into a finished video.
          </p>

          <article className="pv-card mt-14 grid gap-10 p-7 sm:p-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div className="flex flex-col justify-between gap-10">
              <h3 className="pv-display text-[clamp(28px,3.6vw,54px)] !leading-[1.02]">{studio.title}</h3>
              <div>
                <p className="pv-display text-[clamp(30px,4vw,60px)] text-[var(--pv-lime)]">&ldquo;{studio.quote}&rdquo;</p>
                <a href={studio.proof.href} target="_blank" rel="noopener noreferrer" className="pv-btn pv-btn-lime mt-8">
                  {studio.proof.label}
                </a>
              </div>
            </div>
            <Flow steps={studio.steps} large />
          </article>

          <article className="pv-card mt-5 p-7 sm:p-12">
            <h3 className="pv-display text-[clamp(28px,3.6vw,54px)] !leading-[1.02]">{explainerSplit.title}</h3>
            <div className="pv-split mt-9" role="img" aria-label={`${explainerSplit.human.share} percent human, ${explainerSplit.ai.share} percent AI`}>
              <div style={{ width: `${explainerSplit.human.share}%`, background: "var(--pv-lime)", color: "#06090f" }}>
                {explainerSplit.human.share}% {explainerSplit.human.label}
              </div>
              <div style={{ width: `${explainerSplit.ai.share}%`, background: "var(--pv-blue)", color: "#fff" }}>
                {explainerSplit.ai.share}% {explainerSplit.ai.label}
              </div>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-[20fr_80fr]">
              <ul className="space-y-1.5 text-[15px] text-[var(--pv-muted)]">
                {explainerSplit.human.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul className="flex flex-wrap gap-x-6 gap-y-1.5 text-[15px] text-[var(--pv-muted)] sm:pl-4">
                {explainerSplit.ai.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {videoFacts.map((fact) => (
              <div key={fact.value} className="pv-card p-7 sm:p-9">
                <p className="pv-display text-[clamp(44px,5vw,76px)] text-[var(--pv-lime)]">{fact.value}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--pv-muted)]">{fact.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- videos: the most watched ---------- */}
        <section id="videos" className="scroll-mt-20 py-20 sm:py-32">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-5 sm:px-10">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Videos</p>
              <h2 className="pv-display mt-4 text-[clamp(36px,6vw,92px)]">Most watched</h2>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[var(--pv-muted)]">
                Ranked by views on my YouTube channel. Watch these first.
              </p>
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

          <div className="mx-auto mt-14 grid max-w-[1440px] gap-5 px-5 sm:px-10 lg:grid-cols-4">
            {topLong.map((video, index) => (
              <a
                key={video.id}
                href={watchUrl(video.id)}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative block overflow-hidden rounded-[28px] bg-[var(--pv-surface)] ${index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={video.thumb}
                    alt=""
                    width={index === 0 ? 1280 : 960}
                    height={index === 0 ? 720 : 540}
                    sizes={index === 0 ? "(min-width: 1024px) 720px, 94vw" : "(min-width: 1024px) 340px, 94vw"}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span aria-hidden="true" className={`absolute grid place-items-center rounded-full bg-[var(--pv-lime)] text-[#06090f] shadow-[0_5px_0_var(--pv-lime-deep)] transition-transform duration-300 group-hover:scale-110 ${index === 0 ? "bottom-5 right-5 h-16 w-16" : "bottom-3 right-3 h-11 w-11"}`}>
                    <svg viewBox="0 0 24 24" className={index === 0 ? "h-7 w-7" : "h-5 w-5"} fill="currentColor"><path d="M8 5.14v13.72L19 12 8 5.14Z" /></svg>
                  </span>
                </div>
                <div className={index === 0 ? "p-7 sm:p-9" : "p-5"}>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-lime)]">{index === 0 ? "Most watched, " : ""}{video.tag}</p>
                  <p className={`pv-display mt-2.5 !leading-[1.08] ${index === 0 ? "text-[clamp(24px,2.6vw,40px)]" : "text-[17px]"}`}>{video.title}</p>
                </div>
              </a>
            ))}
          </div>

          <p className="mx-auto mt-20 max-w-[1440px] px-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)] sm:px-10">In under a minute</p>
          <ul className="pv-hscroll mt-6 flex scroll-pl-5 gap-5 overflow-x-auto px-5 pb-6 sm:scroll-pl-10 sm:px-10">
            {topShorts.map((short) => (
              <li key={short.id} className="w-[210px] shrink-0 snap-start sm:w-[250px]">
                <a href={watchUrl(short.id)} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[9/16] overflow-hidden rounded-[26px] bg-[var(--pv-surface)] transition-transform duration-300 hover:-translate-y-2">
                  <Image src={short.thumb} alt="" width={720} height={1280} sizes="250px" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-4 text-[14px] font-semibold leading-snug">{short.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- topics ---------- */}
        <section id="topics" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-20 sm:px-10 sm:py-32">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Topics</p>
          <h2 className="pv-display mt-4 max-w-5xl text-[clamp(36px,6vw,92px)]">What I talk about</h2>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map(({ topic, id }) => (
              <a key={topic} href={watchUrl(id)} target="_blank" rel="noopener noreferrer" className="pv-card group flex min-h-[210px] flex-col justify-between p-7">
                <h3 className="pv-display text-[clamp(22px,2vw,30px)] !leading-[1.08]">{topic}</h3>
                <div>
                  <p className="text-[13.5px] leading-snug text-[var(--pv-muted)]">{titleOf(id)}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--pv-lime)] transition-transform duration-300 group-hover:translate-x-1">
                    Watch <span aria-hidden="true">&#8599;</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ---------- writing ---------- */}
        <section id="writing" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-20 sm:px-10 sm:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Writing</p>
              <h2 className="pv-display mt-4 text-[clamp(36px,6vw,92px)]">Latest articles</h2>
            </div>
            <Link href={"/blog" as Route} className="pv-btn pv-btn-ghost">
              All articles
            </Link>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}` as Route} className="pv-card group flex flex-col overflow-hidden">
                {post.image && (
                  <Image
                    src={post.image.url}
                    alt=""
                    width={post.image.width}
                    height={post.image.height}
                    sizes="(max-width: 768px) 92vw, 440px"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--pv-lime)]">
                    {post.categories[0]?.name ?? "Article"} &middot; {formatDate(post.date)}
                  </p>
                  <h3 className="pv-display mt-3 text-[clamp(20px,1.7vw,26px)] !leading-[1.12]">{post.title}</h3>
                  <span className="mt-5 inline-flex items-center gap-2 pt-1 text-[14px] font-semibold text-[var(--pv-lime)] transition-transform duration-300 group-hover:translate-x-1">
                    Read more <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </Link>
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

      <footer className="mx-auto max-w-[1440px] px-5 pb-12 pt-6 sm:px-10">
        <div className="grid gap-10 border-t border-white/[0.07] pt-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="pv-display text-[28px]">Nahid Komol</p>
            <p className="mt-3 max-w-xs text-[14.5px] leading-relaxed text-[var(--pv-muted)]">{profile.role}. SaaS and WordPress, from {profile.location}.</p>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">The rest of the site</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {sitePages.map(([label, href]) => (
                <li key={href}>
                  <Link href={href as Route} className="transition-colors hover:text-[var(--pv-lime)]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--pv-muted)]">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {[
                ["LinkedIn", profile.linkedin],
                ["YouTube", profile.youtube],
                ["WhatsApp", profile.whatsapp],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[var(--pv-lime)]">
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${profile.email}`} className="transition-colors hover:text-[var(--pv-lime)]">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-12 text-[13px] text-[var(--pv-muted)]">&copy; 2026 Nahid Komol</p>
      </footer>
    </div>
  );
}
