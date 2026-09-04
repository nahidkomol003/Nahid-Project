import Link from "next/link";
import { formatDate, getPostSummaries } from "@/lib/wordpress";

const stats = [
  { value: "10+", label: "Years in SaaS & WordPress" },
  { value: "14+", label: "Brands scaled" },
  { value: "700+", label: "Articles published" },
  { value: "500+", label: "Google rankings earned" },
];

const services = [
  {
    title: "AI-driven organic strategy",
    body: "SEO, AEO and GEO built as one system — topical clusters that own a niche instead of scattered posts.",
    meta: "10+ projects",
  },
  {
    title: "Content systems & planning",
    body: "Content ecosystems with topic clusters, funnel mapping, and performance-focused publishing calendars.",
    meta: "1000+ pieces",
  },
  {
    title: "Product marketing consultancy",
    body: "Positioning, messaging, feature education, GTM strategy and multi-channel campaigns.",
    meta: "5+ engagements",
  },
  {
    title: "Documentation & product content",
    body: "In-depth, beginner-friendly documentation and tutorials trusted by 1000+ clients and companies.",
    meta: "All formats",
  },
];

const experience = [
  {
    role: "Product Marketing Strategist",
    org: "ZOYEQ",
    period: "2025 — Present",
    result:
      "Led a campaign generating $100K in revenue and engaging 2,000+ customers, owning positioning, messaging, landing pages and feature launches.",
  },
  {
    role: "Digital Growth Strategist",
    org: "Arraytics",
    period: "2025 — 2026",
    result:
      "Grew organic clicks 70% (4.1K → 7K) across WordPress plugins and SaaS products, and improved lead conversions by 40%.",
  },
  {
    role: "Sr. Content Strategist",
    org: "FunnelKit",
    period: "2024 — 2025",
    result:
      "Increased blog traffic 25% and improved product discoverability through topic clusters and onboarding documentation.",
  },
  {
    role: "Sr. Content Marketer & Editor",
    org: "weDevs",
    period: "2019 — 2024",
    result:
      "Published 700+ articles across Dokan, WP ERP, Happy Addons and FlyWP — 500+ rankings and 20+ featured snippets.",
  },
  {
    role: "SEO & Content Executive",
    org: "Uttara Infotech",
    period: "2015 — 2019",
    result:
      "Ran SEO, content and paid for 15+ client sites, generating 25% of the agency's monthly revenue through paid social.",
  },
];

export default async function Home() {
  const posts = await getPostSummaries(3);

  return (
    <main>
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-28">
        <p className="label">Product Marketer &amp; GTM Strategist</p>
        <h1 className="mt-5 max-w-3xl text-[38px] font-semibold leading-[1.1] tracking-tight text-balance sm:text-[52px]">
          I turn scattered ideas into content systems that compound.
        </h1>
        <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-muted">
          Full-stack product marketing strategist with 10+ years in SaaS and
          WordPress. I&apos;ve worked with 14+ brands and scaled their organic
          growth by 10X through clear messaging, structured content, and smart
          execution.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="mailto:nahidsharif626@gmail.com"
            className="rounded bg-ink px-5 py-2.5 text-[14px] font-medium text-paper transition-opacity hover:opacity-85"
          >
            Book a call
          </a>
          <Link
            href="/blog"
            className="rounded border border-line px-5 py-2.5 text-[14px] font-medium transition-colors hover:border-ink"
          >
            Read the blog
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-px bg-line sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-surface px-6 py-7">
              <p className="text-[30px] font-semibold tracking-tight tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="label">What I do</h2>
        <div className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {services.map((service) => (
            <div key={service.title} className="border-t border-line pt-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[17px] font-semibold tracking-tight">
                  {service.title}
                </h3>
                <span className="label shrink-0">{service.meta}</span>
              </div>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                {service.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className="label">Where I&apos;ve worked</h2>
        <div className="mt-8">
          {experience.map((job) => (
            <div
              key={job.org}
              className="grid gap-2 border-t border-line py-6 sm:grid-cols-[180px_1fr] sm:gap-8"
            >
              <div>
                <p className="text-[15px] font-semibold tracking-tight">
                  {job.org}
                </p>
                <p className="label mt-1">{job.period}</p>
              </div>
              <div>
                <p className="text-[15px] font-medium">{job.role}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                  {job.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {posts.length > 0 && (
        <section className="mx-auto max-w-5xl px-6 pb-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="label">Latest writing</h2>
            <Link
              href="/blog"
              className="text-[13px] font-medium text-accent transition-opacity hover:opacity-80"
            >
              All posts →
            </Link>
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group border-t border-line pt-6"
              >
                <p className="label">{formatDate(post.date)}</p>
                <h3 className="mt-2.5 text-[16px] font-semibold leading-snug tracking-tight text-balance transition-colors group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-muted">
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
