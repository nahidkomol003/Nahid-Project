import type { Metadata } from "next";
import {
  Counter,
  Magnetic,
  Reveal,
  RevealGroup,
  SplitHeading,
  SplitLines,
} from "@/components/motion";

const PHONE_DISPLAY = "01841116473";
const PHONE_DIAL = "+8801841116473";
const WHATSAPP = "https://wa.me/8801841116473";
const EMAIL = "nahidsharif626@gmail.com";

export const metadata: Metadata = {
  title: "Digital Marketing Services for Bangladeshi Businesses",
  description:
    "SEO, content systems, paid ads and GTM strategy for Bangladeshi SaaS, WordPress and eCommerce brands — run by a practitioner with 10+ years and 500+ ranked articles.",
  // Kept out of search deliberately. robots.ts also disallows this path, so the
  // page stays private even once the site as a whole becomes indexable.
  robots: { index: false, follow: false, nocache: true },
};

const proof = [
  { value: 100, prefix: "$", suffix: "K", label: "Revenue from one campaign I led" },
  { value: 70, suffix: "%", label: "Organic click growth (4.1K → 7K)" },
  { value: 500, suffix: "+", label: "Articles ranked on Google" },
  { value: 10, suffix: "+", label: "Years in SaaS & WordPress" },
];

const services = [
  {
    title: "SEO that survives AI search",
    body: "Technical fixes, topical clusters, and content built to be cited by Google AI Overviews, ChatGPT and Perplexity — not just ranked on page one.",
    proof: "20+ Featured Snippets captured",
  },
  {
    title: "Content systems, not one-off posts",
    body: "Topic clusters mapped to buyer intent, an editorial calendar your team can actually run, and briefs writers don't argue with.",
    proof: "700+ articles published",
  },
  {
    title: "Meta & Google Ads",
    body: "Campaign structure, audience targeting and creative that gets tracked properly. ROAS reporting you can read without a data analyst.",
    proof: "25% of an agency's monthly revenue from Facebook Ads",
  },
  {
    title: "Positioning & messaging",
    body: "Why should someone pick you over the cheaper option? We answer that in words your landing page and sales team can both use.",
    proof: "Full GTM ownership at 3 SaaS companies",
  },
  {
    title: "Analytics you trust",
    body: "GA4 and Search Console set up correctly, with dashboards that show what earns money — not vanity traffic.",
    proof: "GA4 + GSC wired into AI workflows",
  },
  {
    title: "AI marketing workflows",
    body: "Automated SEO audits, keyword clustering, and content pipelines. The same systems I use daily, built into your team's process.",
    proof: "Agentic GPT & Claude systems in production",
  },
];

const audience = [
  "SaaS and WordPress product companies selling to a global market from Dhaka",
  "eCommerce and F-commerce brands past the guesswork stage",
  "Agencies that need a senior strategist without a senior salary",
  "Founders doing their own marketing who want a system, not more tactics",
];

const process = [
  {
    step: "01",
    title: "Audit",
    body: "I look at what you have — site, rankings, content, ads, analytics — and tell you plainly what's broken and what's worth keeping.",
  },
  {
    step: "02",
    title: "Plan",
    body: "A prioritised roadmap with the expected outcome next to each item, so you can see what pays back first.",
  },
  {
    step: "03",
    title: "Execute",
    body: "I do the work or direct your team through it. Content, technical fixes, campaigns, landing pages.",
  },
  {
    step: "04",
    title: "Report",
    body: "Monthly numbers against the goals we set. No dashboards full of metrics nobody acts on.",
  },
];

const results = [
  { org: "Arraytics", metric: "70% organic click growth", detail: "4.1K → 7K monthly clicks; one launch post produced $1K in direct revenue." },
  { org: "Shopidevs", metric: "~50% more organic clicks", detail: "Rebuilt topic clusters around buyer intent and cleared technical crawl blockers." },
  { org: "ZOYEQ", metric: "$100K campaign", detail: "Led end to end, engaging 2,000+ customers on an eCommerce platform." },
];

export default function DigitalServicesPage() {
  return (
    <main>
      {/* ---------------- hero ---------------- */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black,transparent)]"
        />
        <div className="relative mx-auto max-w-5xl px-6 pb-20 pt-24 sm:pt-28">
          <Reveal>
            <p className="label">
              Dhaka, Bangladesh <span className="text-faint">·</span> ঢাকা থেকে
            </p>
          </Reveal>

          <SplitHeading
            as="h1"
            immediate
            className="font-display mt-7 max-w-[16ch] text-[40px] font-extrabold uppercase leading-[0.92] tracking-[-0.04em] sm:text-[68px]"
          >
            Marketing that pays for itself
          </SplitHeading>

          <SplitLines
            immediate
            className="mt-8 max-w-2xl text-[18px] leading-relaxed text-muted"
          >
            Most Bangladeshi businesses buy tactics — a few posts, some boosted
            ads, an SEO package. Then nothing compounds. I build the system
            underneath: positioning, content, search and paid working as one
            thing, measured against revenue.
          </SplitLines>

          <Reveal delay={0.55} className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic className="inline-block">
              <a
                href={`tel:${PHONE_DIAL}`}
                className="inline-block rounded-full bg-ink px-7 py-3.5 text-[15px] font-medium text-paper transition-opacity hover:opacity-85"
              >
                Call {PHONE_DISPLAY}
              </a>
            </Magnetic>
            <Magnetic className="inline-block">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full border border-line px-7 py-3.5 text-[15px] font-medium transition-colors hover:border-ink"
              >
                WhatsApp
              </a>
            </Magnetic>
          </Reveal>

          <Reveal delay={0.7}>
            <p className="label mt-10">
              10+ years · SaaS, WordPress &amp; eCommerce · Bangla &amp; English
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- proof ---------------- */}
      <section className="border-b border-line bg-surface">
        <RevealGroup
          className="mx-auto grid max-w-5xl grid-cols-2 gap-px bg-line sm:grid-cols-4"
          stagger={0.06}
        >
          {proof.map((item) => (
            <div key={item.label} className="bg-surface px-6 py-8">
              <p className="font-display text-[34px] font-bold tracking-[-0.03em] tabular-nums sm:text-[42px]">
                <Counter
                  value={item.value}
                  prefix={item.prefix ?? ""}
                  suffix={item.suffix ?? ""}
                />
              </p>
              <p className="mt-2 text-[13px] leading-snug text-muted">
                {item.label}
              </p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* ---------------- services ---------------- */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <p className="label">What I do</p>
        </Reveal>
        <SplitHeading className="font-display mt-5 max-w-[20ch] text-[32px] font-extrabold uppercase leading-[0.95] tracking-[-0.035em] sm:text-[46px]">
          Six things, done properly
        </SplitHeading>

        <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {services.map((service) => (
            <div key={service.title} className="bg-paper p-8">
              <h3 className="text-[17px] font-semibold tracking-tight">
                {service.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {service.body}
              </p>
              <p className="label mt-5 text-accent">{service.proof}</p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* ---------------- who it's for ---------------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <Reveal>
            <p className="label">Who this is for</p>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {audience.map((item) => (
              <div
                key={item}
                className="grid grid-cols-[20px_1fr] gap-2 border-t border-line pt-5"
              >
                <span aria-hidden="true" className="text-accent">
                  →
                </span>
                <p className="text-[15.5px] leading-relaxed">{item}</p>
              </div>
            ))}
          </RevealGroup>
          <Reveal className="mt-10">
            <p className="max-w-2xl text-[15px] leading-relaxed text-muted">
              If you want the cheapest possible package, I&apos;m the wrong
              person. If you want someone who has actually shipped this work for
              brands with real revenue on the line, keep reading.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- results ---------------- */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <p className="label">Recent results</p>
        </Reveal>
        <RevealGroup className="mt-12 grid gap-7 md:grid-cols-3">
          {results.map((r) => (
            <div
              key={r.org}
              className="rounded-xl border border-line bg-surface p-7"
            >
              <p className="font-display text-[20px] font-bold tracking-[-0.02em]">
                {r.org}
              </p>
              <p className="mt-4 text-[16px] font-semibold text-accent">
                {r.metric}
              </p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                {r.detail}
              </p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* ---------------- process ---------------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <Reveal>
            <p className="label">How we work</p>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <div key={p.step} className="border-t border-line pt-6">
                <p className="label text-accent">{p.step}</p>
                <h3 className="mt-3 text-[17px] font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">
                  {p.body}
                </p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------------- contact ---------------- */}
      <section className="mx-auto max-w-5xl px-6 py-28">
        <Reveal className="text-center">
          <p className="label">Let&apos;s discuss</p>
        </Reveal>

        <SplitHeading className="font-display mx-auto mt-5 max-w-[18ch] text-center text-[34px] font-extrabold uppercase leading-[0.94] tracking-[-0.035em] sm:text-[52px]">
          Tell me what&apos;s not working
        </SplitHeading>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-7 max-w-xl text-center text-[16.5px] leading-relaxed text-muted">
            A 20-minute call, in Bangla or English. Bring your site, your
            numbers, or just the problem. If I&apos;m not the right fit
            I&apos;ll tell you that too.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Magnetic className="inline-block" strength={0.4}>
              <a
                href={`tel:${PHONE_DIAL}`}
                className="inline-block rounded-full bg-ink px-9 py-4 font-display text-[22px] font-bold tracking-tight text-paper transition-opacity hover:opacity-85"
              >
                {PHONE_DISPLAY}
              </a>
            </Magnetic>
            <Magnetic className="inline-block" strength={0.4}>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full border border-line px-7 py-4 text-[15px] font-medium transition-colors hover:border-ink"
              >
                WhatsApp
              </a>
            </Magnetic>
            <Magnetic className="inline-block" strength={0.4}>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-block rounded-full border border-line px-7 py-4 text-[15px] font-medium transition-colors hover:border-ink"
              >
                Email
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <p className="label mt-10 text-center">
            Nahid Komol · Dhaka · Reply within one working day
          </p>
        </Reveal>
      </section>
    </main>
  );
}
