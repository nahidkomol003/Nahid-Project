import type { Metadata } from "next";
import {
  Accordion,
  Counter,
  DrawLine,
  FloatingContact,
  Magnetic,
  Marquee,
  Reveal,
  RevealGroup,
  SplitHeading,
  SplitLines,
  Tilt,
} from "@/components/motion";

const PHONE_DISPLAY = "01841116473";
const PHONE_DIAL = "+8801841116473";
const WHATSAPP_DISPLAY = "01677006473";
const WHATSAPP = "https://wa.me/8801677006473";
const EMAIL = "nahidsharif626@gmail.com";

export const metadata: Metadata = {
  title: "Digital Marketing Services for Bangladeshi Businesses",
  description:
    "SEO, content, Facebook and Google Ads for Bangladeshi SaaS, WordPress and eCommerce brands. Run by a practitioner with 10+ years and 500+ ranked articles. Bangla or English.",
  // Kept out of search deliberately. robots.ts also disallows this path, so the
  // page stays private even once the site as a whole becomes indexable.
  robots: { index: false, follow: false, nocache: true },
};

const proof = [
  { value: 100, prefix: "$", suffix: "K", label: "Sales from one campaign I ran", bn: "একটি ক্যাম্পেইন থেকে" },
  { value: 70, suffix: "%", label: "More Google clicks (4.1K to 7K)", bn: "গুগল ক্লিক বেড়েছে" },
  { value: 500, suffix: "+", label: "Articles ranked on Google", bn: "আর্টিকেল গুগলে র‍্যাঙ্ক করেছে" },
  { value: 10, suffix: "+", label: "Years doing this work", bn: "বছরের অভিজ্ঞতা" },
];

const ticker = [
  "এসইও",
  "SEO",
  "ফেসবুক অ্যাডস",
  "Google Ads",
  "কনটেন্ট",
  "Positioning",
  "রিপোর্টিং",
  "AI Systems",
];

const services = [
  {
    title: "SEO that still works in the AI age",
    sub: "গুগল আর এআই, দুই জায়গাতেই যেন আপনাকে খুঁজে পায়",
    body: "Google is not the only place people search now. They ask ChatGPT, Gemini and Perplexity too. I fix the technical problems on your site, then build content in groups around what buyers actually type, so you get found in both places.",
    note: "শুধু গুগল নয়, এখন মানুষ চ্যাটজিপিটি আর জেমিনিতেও খোঁজে। আপনার সাইটের টেকনিক্যাল সমস্যা ঠিক করে এমনভাবে কনটেন্ট সাজাই, যাতে দুই জায়গাতেই আপনার নাম আসে।",
    proof: "20+ featured snippets captured",
  },
  {
    title: "Content that sells, not content that fills a blog",
    sub: "ব্লগ ভরানোর জন্য নয়, বিক্রির জন্য লেখা",
    body: "Most blogs fail because nobody decided who the post is for or what it should make the reader do. I plan the topics around your buyer, write the briefs, and set a calendar your team can actually keep up with.",
    note: "বেশিরভাগ ব্লগ কাজ করে না, কারণ কার জন্য লেখা হচ্ছে সেটাই ঠিক করা হয় না। আমি ক্রেতার কথা ভেবে টপিক ঠিক করি এবং এমন একটা রুটিন দিই যেটা আপনার টিম সত্যিই চালাতে পারবে।",
    proof: "700+ articles published, 500+ ranked",
  },
  {
    title: "Facebook and Google Ads with proper tracking",
    sub: "টাকা কোথায় যাচ্ছে, সেটা স্পষ্ট দেখতে পাবেন",
    body: "Boosting a post is not advertising. I build the campaign structure, set the audiences, write the creative, and wire up tracking so you can see what each taka brought back.",
    note: "পোস্ট বুস্ট করা আর অ্যাড চালানো এক জিনিস নয়। ক্যাম্পেইন স্ট্রাকচার, অডিয়েন্স, ক্রিয়েটিভ আর ট্র্যাকিং, সব ঠিকভাবে সাজিয়ে দিই। কোন টাকা থেকে কত ফিরল, দেখতে পাবেন।",
    proof: "25% of an agency's monthly revenue from Facebook Ads",
  },
  {
    title: "Positioning and messaging",
    sub: "আপনাকে কেন বেছে নেবে, সেই উত্তরটা",
    body: "Somebody is cheaper than you. Always. So the real question is why a customer should pick you anyway. We answer that in plain words your website and your sales team can both use.",
    note: "আপনার চেয়ে কমদামে কেউ না কেউ দেবেই। তাহলে ক্রেতা আপনাকে কেন নেবে? এই উত্তরটা এমন সহজ ভাষায় বের করি, যা ওয়েবসাইট আর সেলস টিম দুই জায়গাতেই কাজে লাগে।",
    proof: "Full GTM ownership at 3 SaaS companies",
  },
  {
    title: "Reports you can read without a data person",
    sub: "সহজ ভাষায় রিপোর্ট, প্রতি মাসে",
    body: "GA4 and Search Console set up correctly, then one monthly report that says what worked, what did not, and what we do next. No dashboard full of numbers nobody acts on.",
    note: "জিএ৪ আর সার্চ কনসোল ঠিকভাবে বসিয়ে দিই। এরপর প্রতি মাসে একটা রিপোর্ট, কী কাজ করেছে আর পরের মাসে কী করব, সেটা পরিষ্কার লেখা থাকবে।",
    proof: "GA4 and GSC wired into AI workflows",
  },
  {
    title: "AI systems for your marketing team",
    sub: "এআই দিয়ে টিমের কাজ দ্রুত করা",
    body: "Not prompts. Working pipelines that do the boring part: site audits, keyword grouping, competitor tracking, first drafts. The same systems I use every day, set up inside your team.",
    note: "শুধু প্রম্পট নয়। সাইট অডিট, কিওয়ার্ড গ্রুপিং, কম্পিটিটর ট্র্যাকিং আর প্রথম ড্রাফট, এই একঘেয়ে কাজগুলো অটোমেট করে দিই। যেগুলো আমি নিজেই প্রতিদিন ব্যবহার করি।",
    proof: "Agentic GPT and Claude systems in production",
  },
];

const audience = [
  {
    en: "SaaS and WordPress product companies selling worldwide from Dhaka",
    bn: "ঢাকায় বসে বিদেশে প্রোডাক্ট বিক্রি করেন",
  },
  {
    en: "eCommerce and F-commerce brands past the guesswork stage",
    bn: "ই-কমার্স ও এফ-কমার্স, যারা অনুমানে চালানো বন্ধ করতে চান",
  },
  {
    en: "Agencies that need a senior strategist without a senior salary",
    bn: "এজেন্সি, যাদের সিনিয়র স্ট্র্যাটেজিস্ট দরকার",
  },
  {
    en: "Founders doing their own marketing who want a system, not more tips",
    bn: "ফাউন্ডার, যিনি নিজেই মার্কেটিং করছেন এবং একটা সিস্টেম চান",
  },
];

const work = [
  {
    org: "Arraytics",
    kind: "WordPress and SaaS",
    stage: "Growth",
    metric: "70% more organic clicks",
    detail:
      "Monthly clicks went from 4.1K to 7K. Twenty blog posts brought all of the site's organic traffic, and one launch post alone returned $1K in direct sales.",
  },
  {
    org: "Shopidevs",
    kind: "Shopify apps",
    stage: "Growth",
    metric: "About 50% more organic clicks",
    detail:
      "Rebuilt the content around what buyers search at each stage, then cleared the technical errors that were blocking Google from crawling the site properly.",
  },
  {
    org: "ZOYEQ",
    kind: "eCommerce platform",
    stage: "Growth",
    metric: "$100K campaign",
    detail:
      "Ran one January campaign end to end, from offer and messaging to landing pages and ads. It engaged more than 2,000 customers.",
  },
  {
    org: "AI Seen",
    kind: "AI visibility SaaS",
    stage: "Launch strategy",
    metric: "Go-to-market built from zero",
    detail:
      "Defined the buyer, the positioning against competing tools, and the content plan for getting an AI-visibility product cited inside AI answers. Delivered as a full GTM and action plan.",
  },
  {
    org: "App Guard",
    kind: "Security SaaS",
    stage: "Launch strategy",
    metric: "Positioning and first offer",
    detail:
      "Pre-launch product with no category to sit in. I set the positioning, decided which side of the market to sell to first, and designed the paid pilot offer and pricing it goes to market with.",
  },
];

const steps = [
  {
    step: "01",
    title: "We talk",
    bn: "প্রথমে কথা বলি",
    body: "Twenty minutes on the phone. You tell me what is not working. No slides, no sales pitch.",
  },
  {
    step: "02",
    title: "I audit",
    bn: "সব দেখে নিই",
    body: "Your site, rankings, content, ads and analytics. Then I tell you plainly what is broken and what is worth keeping.",
  },
  {
    step: "03",
    title: "We fix, in order",
    bn: "একটা একটা করে ঠিক করি",
    body: "A list sorted by what pays back first. I do the work, or I direct your team through it.",
  },
  {
    step: "04",
    title: "You see the numbers",
    bn: "প্রতি মাসে হিসাব",
    body: "One monthly report against the goals we set at the start. Plain language, no jargon.",
  },
];

const faqs = [
  {
    q: "খরচ কত পড়বে?",
    a: "কাজের পরিমাণের উপর নির্ভর করে। আগে আপনার সমস্যা শুনি, তারপর কী কী লাগবে সেটা বলে একটা পরিষ্কার প্রস্তাব দিই। ফোনে কথা বলতে কোনো খরচ নেই।",
  },
  {
    q: "রেজাল্ট পেতে কত সময় লাগে?",
    a: "অ্যাডস থেকে ফল কয়েক সপ্তাহেই দেখা যায়। এসইও আর কনটেন্টে সাধারণত ৩ থেকে ৬ মাস লাগে। কেউ এর চেয়ে কম সময়ের গ্যারান্টি দিলে সেটা বিশ্বাস করবেন না।",
  },
  {
    q: "ছোট ব্যবসার সাথে কাজ করেন?",
    a: "করি, যদি আপনি সিস্টেম বানাতে আগ্রহী হন। সবচেয়ে সস্তা প্যাকেজ খুঁজলে আমি ঠিক লোক নই।",
  },
  {
    q: "বাংলায় কথা বলা যাবে?",
    a: "অবশ্যই। কল, মিটিং, রিপোর্ট, যেটাতে আপনি স্বচ্ছন্দ সেভাবেই হবে। বাংলা বা ইংরেজি, দুটোই চলে।",
  },
];

export default function DigitalServicesPage() {
  return (
    <main className="bd-theme">
      {/* ---------------- hero ---------------- */}
      <section className="bd-invert relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]"
        />
        <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-20 sm:pt-28">
          <Reveal>
            <p className="label">
              ঢাকা, বাংলাদেশ <span className="text-faint">·</span> Digital
              marketing
            </p>
          </Reveal>

          <SplitHeading
            as="h1"
            immediate
            className="font-display mt-7 max-w-[15ch] text-[42px] font-extrabold leading-[1.0] tracking-[-0.035em] sm:text-[72px]"
          >
            Marketing that brings sales, not just likes
          </SplitHeading>

          <Reveal delay={0.4}>
            <p className="bn mt-6 max-w-2xl text-[19px] font-medium text-accent sm:text-[22px]">
              লাইক নয়, বিক্রি বাড়ানোর মার্কেটিং।
            </p>
          </Reveal>

          <SplitLines
            immediate
            className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted sm:text-[18px]"
          >
            Most businesses here buy marketing in pieces. A few boosted posts.
            An SEO package. A new page design. Nothing connects to anything
            else, so nothing grows. I build the whole system instead: who you
            are, what you say, where people find you, and what makes them buy.
          </SplitLines>

          <Reveal delay={0.6}>
            <p className="bn mt-5 max-w-2xl text-[16px] text-muted">
              এখানে বেশিরভাগ ব্যবসা মার্কেটিং টুকরো টুকরো করে কেনে। কিছু বুস্ট
              পোস্ট, একটা এসইও প্যাকেজ, নতুন একটা পেজ ডিজাইন। একটার সাথে আরেকটার
              কোনো যোগ থাকে না, তাই বিক্রিও বাড়ে না। আমি পুরো সিস্টেমটা দাঁড়
              করিয়ে দিই।
            </p>
          </Reveal>

          <Reveal delay={0.75} className="mt-11 flex flex-wrap items-center gap-4">
            <Magnetic className="inline-block">
              <a
                href={`tel:${PHONE_DIAL}`}
                className="inline-block rounded-full bg-accent px-7 py-4 text-[15px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
              >
                কল করুন {PHONE_DISPLAY}
              </a>
            </Magnetic>
            <Magnetic className="inline-block">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full border border-line px-7 py-4 text-[15px] font-medium transition-colors hover:border-ink"
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </Magnetic>
          </Reveal>

          <Reveal delay={0.9}>
            <p className="label mt-10">
              ১০+ বছরের অভিজ্ঞতা · SaaS, WordPress &amp; eCommerce · বাংলা ও
              ইংরেজি
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- ticker ---------------- */}
      <div className="border-y border-line bg-sunk">
        <Marquee items={ticker} speed={24} />
      </div>

      {/* ---------------- proof ---------------- */}
      <section className="border-b border-line">
        <RevealGroup
          className="mx-auto grid max-w-5xl grid-cols-2 gap-px bg-line sm:grid-cols-4"
          stagger={0.06}
        >
          {proof.map((item) => (
            <div key={item.label} className="bg-paper px-6 py-9">
              <p className="font-display text-[34px] font-bold tracking-[-0.03em] tabular-nums text-accent sm:text-[44px]">
                <Counter
                  value={item.value}
                  prefix={item.prefix ?? ""}
                  suffix={item.suffix ?? ""}
                />
              </p>
              <p className="mt-2 text-[13.5px] font-medium leading-snug">
                {item.label}
              </p>
              <p className="bn mt-1 text-[13px] text-muted">{item.bn}</p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* ---------------- services ---------------- */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <p className="label">কী কী করি · What I do</p>
        </Reveal>
        <SplitHeading className="font-display mt-5 max-w-[22ch] text-[32px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[46px]">
          Six things, done properly
        </SplitHeading>
        <Reveal delay={0.2}>
          <p className="bn mt-4 max-w-xl text-[16px] text-muted">
            নিচের যেকোনোটিতে চাপ দিলে বিস্তারিত দেখতে পাবেন।
          </p>
        </Reveal>

        <div className="mt-12">
          <Accordion items={services} />
        </div>
      </section>

      {/* ---------------- who it's for ---------------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <Reveal>
            <p className="label">কাদের জন্য · Who this is for</p>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {audience.map((item) => (
              <div
                key={item.en}
                className="grid grid-cols-[22px_1fr] gap-2 border-t border-line pt-5"
              >
                <span aria-hidden="true" className="text-accent">
                  ✓
                </span>
                <div>
                  <p className="text-[15.5px] leading-relaxed">{item.en}</p>
                  <p className="bn mt-1 text-[14.5px] text-muted">{item.bn}</p>
                </div>
              </div>
            ))}
          </RevealGroup>
          <Reveal className="mt-10">
            <p className="max-w-2xl text-[15px] leading-relaxed text-muted">
              If you want the cheapest possible package, I am the wrong person.
              If you want someone who has already shipped this work for brands
              with real revenue on the line, keep reading.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- mentorship and consultancy ---------------- */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <p className="label text-accent">
            মেন্টরশিপ ও কনসালটেন্সি · Mentorship &amp; consultancy
          </p>
        </Reveal>
        <SplitHeading className="font-display mt-5 max-w-[20ch] text-[32px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[46px]">
          Want mentorship or consultancy?
        </SplitHeading>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <Reveal>
            <div className="border-t-2 border-accent pt-6">
              <h3 className="text-[18px] font-semibold tracking-tight">
                Mentorship, one to one
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                For marketers and founders. We meet on a fixed schedule, work on
                your real campaigns, and I show you how I would run them. You
                keep the system after we stop.
              </p>
              <p className="bn mt-3 text-[15px] text-muted">
                মার্কেটার আর ফাউন্ডারদের জন্য। আপনার নিজের ক্যাম্পেইন নিয়েই কাজ
                করি এবং দেখিয়ে দিই আমি হলে কীভাবে চালাতাম।
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border-t-2 border-line pt-6">
              <h3 className="text-[18px] font-semibold tracking-tight">
                Consultancy, for your team
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                I come in as the senior marketing head you have not hired yet.
                Strategy, priorities, review of what your team ships, and the
                hard calls on where the budget goes.
              </p>
              <p className="bn mt-3 text-[15px] text-muted">
                আপনার টিমের সিনিয়র মার্কেটিং হেড হিসেবে কাজ করি। স্ট্র্যাটেজি,
                কোনটা আগে করবেন, আর বাজেট কোথায় যাবে, সব ঠিক করে দিই।
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <p className="label">যাদের সাথে কাজ করেছি · Brands I have done this for</p>
        </Reveal>

        <RevealGroup className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {work.map((item) => (
            <Tilt
              key={item.org}
              className="spotlight relative overflow-hidden rounded-xl border border-line bg-surface p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-[21px] font-bold tracking-[-0.02em]">
                  {item.org}
                </p>
                <span className="label rounded-full border border-line px-2.5 py-1 text-[10px]">
                  {item.stage}
                </span>
              </div>
              <p className="label mt-2">{item.kind}</p>
              <p className="mt-5 text-[16px] font-semibold text-accent">
                {item.metric}
              </p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                {item.detail}
              </p>
            </Tilt>
          ))}
        </RevealGroup>

        <Reveal delay={0.2}>
          <p className="mt-9 max-w-2xl text-[14px] leading-relaxed text-faint">
            Growth means I ran the work and the numbers moved. Launch strategy
            means the product had not launched yet, so the deliverable was the
            positioning and go-to-market plan, not a traffic number.
          </p>
        </Reveal>
      </section>

      {/* ---------------- process ---------------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <Reveal>
            <p className="label">কীভাবে কাজ হয় · How we work</p>
          </Reveal>
          <SplitHeading className="font-display mt-5 text-[32px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[46px]">
            Four steps, no mystery
          </SplitHeading>

          <DrawLine className="mt-12 h-px w-full bg-accent" />

          <RevealGroup className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <div key={item.step}>
                <p className="font-display text-[40px] font-bold leading-none tracking-[-0.03em] text-accent">
                  {item.step}
                </p>
                <h3 className="mt-4 text-[17px] font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="bn mt-1 text-[14.5px] font-medium text-accent">
                  {item.bn}
                </p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------------- faq ---------------- */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <p className="label">সাধারণ প্রশ্ন · Common questions</p>
        </Reveal>
        <RevealGroup className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {faqs.map((item) => (
            <div key={item.q} className="border-t border-line pt-6">
              <h3 className="bn text-[17px] font-semibold tracking-tight">
                {item.q}
              </h3>
              <p className="bn mt-3 text-[15px] leading-relaxed text-muted">
                {item.a}
              </p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* ---------------- contact ---------------- */}
      <section className="bd-invert border-t border-line">
        <div className="mx-auto max-w-5xl px-6 py-28 pb-36 text-center">
          <Reveal>
            <p className="label">চলুন কথা বলি · Let us talk</p>
          </Reveal>

          <SplitHeading className="font-display mx-auto mt-6 max-w-[18ch] text-[34px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[54px]">
            Tell me what is not working
          </SplitHeading>

          <Reveal delay={0.15}>
            <p className="bn mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
              ২০ মিনিটের একটা কল, বাংলা বা ইংরেজিতে। আপনার ওয়েবসাইট, নাম্বার,
              অথবা শুধু সমস্যাটা নিয়ে আসুন। আমি উপযুক্ত না হলে সেটাও সরাসরি বলে
              দেব।
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <Magnetic className="inline-block" strength={0.4}>
                <a
                  href={`tel:${PHONE_DIAL}`}
                  className="inline-block rounded-full bg-accent px-9 py-4 font-display text-[22px] font-bold tracking-tight text-accent-ink transition-opacity hover:opacity-90"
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
                  WhatsApp {WHATSAPP_DISPLAY}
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

          <Reveal delay={0.45}>
            <p className="label mt-10">
              Nahid Komol · ঢাকা · এক কর্মদিবসের মধ্যে উত্তর পাবেন
            </p>
          </Reveal>
        </div>
      </section>

      <FloatingContact
        phoneDial={PHONE_DIAL}
        phoneLabel={PHONE_DISPLAY}
        whatsapp={WHATSAPP}
        callText="কল"
        whatsappText="WhatsApp"
      />
    </main>
  );
}
