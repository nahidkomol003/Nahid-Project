import type { Metadata } from "next";
import {
  Accordion,
  Counter,
  DrawLine,
  FloatingContact,
  LineHeading,
  Magnetic,
  Marquee,
  Reveal,
  RevealGroup,
  Tilt,
} from "@/components/motion";

const PHONE_DISPLAY = "01841116473";
const PHONE_DIAL = "+8801841116473";
const WHATSAPP_DISPLAY = "01677006473";
const WHATSAPP = "https://wa.me/8801677006473";
const EMAIL = "nahidsharif626@gmail.com";

export const metadata: Metadata = {
  title: "ডিজিটাল মার্কেটিং সার্ভিস",
  description:
    "এসইও, কনটেন্ট, ফেসবুক ও গুগল অ্যাডস। ১০ বছরের বেশি সময় ধরে SaaS, WordPress আর ই-কমার্স ব্র্যান্ডের মার্কেটিং করছি। কথা বলুন বাংলায়।",
  // Kept out of search deliberately. robots.ts also disallows this path, so the
  // page stays private even once the site as a whole becomes indexable.
  robots: { index: false, follow: false, nocache: true },
};

const proof = [
  { value: 100, prefix: "$", suffix: "K", label: "একটা ক্যাম্পেইন থেকে বিক্রি" },
  { value: 70, suffix: "%", label: "গুগল ক্লিক বেড়েছে, ৪.১ হাজার থেকে ৭ হাজার" },
  { value: 500, suffix: "+", label: "লেখা গুগলের প্রথম পাতায় আছে" },
  { value: 10, suffix: "+", label: "বছর ধরে এই কাজটাই করছি" },
];

const ticker = [
  "এসইও",
  "কনটেন্ট",
  "ফেসবুক অ্যাডস",
  "গুগল অ্যাডস",
  "পজিশনিং",
  "রিপোর্টিং",
  "এআই সিস্টেম",
];

const services = [
  {
    title: "এসইও, যেটা এআইয়ের যুগেও কাজ করে",
    body: "মানুষ এখন আর শুধু গুগলে খোঁজে না। চ্যাটজিপিটি, জেমিনি, পারপ্লেক্সিটিতেও জিজ্ঞেস করে। আমি প্রথমে সাইটের টেকনিক্যাল সমস্যাগুলো ঠিক করি, তারপর ক্রেতা আসলে যা লিখে খোঁজে সেই অনুযায়ী কনটেন্ট সাজাই। ফলে দুই জায়গাতেই আপনার নাম আসে।",
    proof: "২০টির বেশি লেখা গুগলের ফিচার্ড স্নিপেটে",
  },
  {
    title: "ব্লগ ভরানোর জন্য নয়, বিক্রির জন্য কনটেন্ট",
    body: "বেশিরভাগ ব্লগ কাজ করে না, কারণ লেখার আগে কেউ ঠিক করে না এটা কার জন্য আর পড়ার পর মানুষ কী করবে। আমি আপনার ক্রেতার কথা ভেবে টপিক ঠিক করি, লেখার গাইডলাইন বানিয়ে দিই, আর এমন একটা রুটিন করি যেটা আপনার টিম সত্যিই চালিয়ে যেতে পারবে।",
    proof: "৭০০+ লেখা প্রকাশিত, ৫০০+ র‍্যাঙ্ক করেছে",
  },
  {
    title: "ফেসবুক আর গুগল অ্যাডস, ঠিকমতো হিসাব রেখে",
    body: "পোস্ট বুস্ট করা আর অ্যাড চালানো এক জিনিস না। ক্যাম্পেইন কীভাবে সাজানো হবে, কাকে দেখানো হবে, কী ছবি আর লেখা যাবে, সব ঠিক করে দিই। সাথে ট্র্যাকিং বসাই, যাতে কোন টাকা থেকে কত ফিরে এল সেটা আপনি নিজেই দেখতে পান।",
    proof: "এক মাসে এজেন্সির ২৫% আয় শুধু ফেসবুক অ্যাডস থেকে",
  },
  {
    title: "আপনাকে কেন বেছে নেবে, সেই উত্তরটা",
    body: "আপনার চেয়ে কম দামে কেউ না কেউ দেবেই। তাহলে ক্রেতা আপনাকেই কেন নেবে? এই উত্তরটা এমন সহজ কথায় বের করি, যেটা আপনার ওয়েবসাইটেও লেখা যায়, আবার সেলস টিমও ফোনে বলতে পারে।",
    proof: "৩টি SaaS কোম্পানির পুরো মার্কেটিং সামলেছি",
  },
  {
    title: "রিপোর্ট, যেটা বুঝতে আলাদা লোক লাগবে না",
    body: "গুগল অ্যানালিটিক্স আর সার্চ কনসোল ঠিকভাবে বসিয়ে দিই। তারপর মাসে একটা রিপোর্ট, কোনটা কাজ করেছে, কোনটা করেনি, আর পরের মাসে কী করব। সংখ্যায় ভরা ড্যাশবোর্ড দিই না, যেটা কেউ খুলেও দেখে না।",
    proof: "অ্যানালিটিক্সের ডেটা সরাসরি এআই ওয়ার্কফ্লোতে",
  },
  {
    title: "টিমের কাজ দ্রুত করার এআই সিস্টেম",
    body: "শুধু প্রম্পট লিখে দেওয়া না। সাইট অডিট, কিওয়ার্ড সাজানো, প্রতিযোগীদের উপর নজর রাখা, প্রথম ড্রাফট তৈরি, এই একঘেয়ে কাজগুলো অটোমেট করে দিই। যেগুলো আমি নিজে প্রতিদিন ব্যবহার করি, সেগুলোই আপনার টিমের ভেতর বসিয়ে দিই।",
    proof: "এজেন্টিক জিপিটি ও ক্লডে চলা সিস্টেম",
  },
];

const audience = [
  "ঢাকায় বসে যারা বিদেশে SaaS বা WordPress প্রোডাক্ট বিক্রি করেন",
  "ই-কমার্স আর এফ-কমার্স ব্র্যান্ড, যারা আন্দাজে চালানো বন্ধ করতে চান",
  "এজেন্সি, যাদের একজন সিনিয়র স্ট্র্যাটেজিস্ট দরকার",
  "ফাউন্ডার, যিনি নিজেই মার্কেটিং করছেন আর একটা গোছানো সিস্টেম চান",
];

const work = [
  {
    org: "Arraytics",
    kind: "WordPress ও SaaS",
    stage: "গ্রোথ",
    metric: "৭০% বেশি অর্গানিক ক্লিক",
    detail:
      "মাসিক ক্লিক ৪.১ হাজার থেকে ৭ হাজারে গেছে। ২০টা লেখা থেকেই সাইটের পুরো অর্গানিক ট্রাফিক এসেছে, আর একটা লঞ্চ পোস্ট থেকেই সরাসরি ১ হাজার ডলারের বিক্রি।",
  },
  {
    org: "Shopidevs",
    kind: "শপিফাই অ্যাপ",
    stage: "গ্রোথ",
    metric: "প্রায় ৫০% বেশি অর্গানিক ক্লিক",
    detail:
      "ক্রেতা কোন ধাপে কী খোঁজে, সেই অনুযায়ী পুরো কনটেন্ট নতুন করে সাজিয়েছি। সাথে যেসব টেকনিক্যাল সমস্যায় গুগল সাইটটা ঠিকমতো পড়তে পারছিল না, সেগুলো ঠিক করেছি।",
  },
  {
    org: "ZOYEQ",
    kind: "ই-কমার্স প্ল্যাটফর্ম",
    stage: "গ্রোথ",
    metric: "১ লাখ ডলারের ক্যাম্পেইন",
    detail:
      "জানুয়ারির একটা ক্যাম্পেইন শুরু থেকে শেষ পর্যন্ত আমি চালিয়েছি। অফার ঠিক করা, কী বলা হবে সেটা লেখা, ল্যান্ডিং পেজ, অ্যাডস, সব। দুই হাজারের বেশি ক্রেতা এতে যুক্ত হয়েছে।",
  },
  {
    org: "AI Seen",
    kind: "এআই ভিজিবিলিটি SaaS",
    stage: "লঞ্চ স্ট্র্যাটেজি",
    metric: "শূন্য থেকে পুরো গো-টু-মার্কেট প্ল্যান",
    detail:
      "ক্রেতা কে, প্রতিযোগীদের তুলনায় নিজেদের কোথায় বসাবে, আর এআইয়ের উত্তরে নিজেদের নাম আনতে কী কনটেন্ট লাগবে, সবটা ঠিক করে দিয়েছি। পুরোটাই একটা লিখিত প্ল্যান হিসেবে দেওয়া।",
  },
  {
    org: "App Guard",
    kind: "সিকিউরিটি SaaS",
    stage: "লঞ্চ স্ট্র্যাটেজি",
    metric: "পজিশনিং আর প্রথম অফার",
    detail:
      "প্রোডাক্ট তখনো বাজারে আসেনি, নিজেদের কোন ক্যাটাগরিতে ফেলবে সেটাও ঠিক ছিল না। আমি পজিশনিং ঠিক করেছি, কোন পক্ষের কাছে আগে বিক্রি করবে সেটা ঠিক করেছি, আর প্রথম পেইড পাইলট অফার আর তার দাম সাজিয়ে দিয়েছি।",
  },
];

const steps = [
  {
    step: "০১",
    title: "আগে কথা বলি",
    body: "২০ মিনিটের একটা ফোন কল। আপনি বলবেন কোথায় আটকে আছেন। কোনো স্লাইড নেই, বিক্রির চাপ নেই।",
  },
  {
    step: "০২",
    title: "সব দেখে নিই",
    body: "আপনার সাইট, র‍্যাঙ্কিং, কনটেন্ট, অ্যাডস আর অ্যানালিটিক্স। তারপর সোজা কথায় বলি কোনটা নষ্ট আর কোনটা রেখে দেওয়া যায়।",
  },
  {
    step: "০৩",
    title: "একটা একটা করে ঠিক করি",
    body: "কোন কাজটা আগে টাকা ফিরিয়ে আনবে, সেই অনুযায়ী তালিকা সাজাই। কাজটা আমি করি, অথবা আপনার টিমকে দিয়ে করাই।",
  },
  {
    step: "০৪",
    title: "হিসাব আপনি দেখবেন",
    body: "শুরুতে যে লক্ষ্য ঠিক করেছিলাম, তার সাথে মিলিয়ে প্রতি মাসে একটা রিপোর্ট। সহজ বাংলায়, কঠিন শব্দ ছাড়া।",
  },
];

const faqs = [
  {
    q: "খরচ কত পড়বে?",
    a: "কাজের পরিমাণের উপর নির্ভর করে। আগে আপনার সমস্যাটা শুনি, তারপর কী কী লাগবে সেটা বলে একটা পরিষ্কার প্রস্তাব দিই। প্রথম কথা বলায় কোনো খরচ নেই।",
  },
  {
    q: "ফল পেতে কত সময় লাগে?",
    a: "অ্যাডসের ফল কয়েক সপ্তাহেই দেখা যায়। এসইও আর কনটেন্টে সাধারণত ৩ থেকে ৬ মাস লাগে। কেউ এর চেয়ে কম সময়ে নিশ্চয়তা দিলে সেটা বিশ্বাস করবেন না।",
  },
  {
    q: "ছোট ব্যবসার সাথে কাজ করেন?",
    a: "করি, যদি আপনি একটা সিস্টেম দাঁড় করাতে আগ্রহী হন। তবে সবচেয়ে সস্তা প্যাকেজ খুঁজলে আমি ঠিক লোক নই।",
  },
  {
    q: "বাংলায় কথা বলা যাবে?",
    a: "অবশ্যই। কল, মিটিং, রিপোর্ট, যেভাবে আপনার সুবিধা সেভাবেই হবে। বাংলা বা ইংরেজি, দুটোতেই চলে।",
  },
];

export default function DigitalServicesPage() {
  return (
    <main className="bd-theme" lang="bn">
      {/* ---------------- hero ---------------- */}
      <section className="bd-invert relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]"
        />
        <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-20 sm:pt-28">
          <Reveal>
            <p className="label">ঢাকা, বাংলাদেশ · ডিজিটাল মার্কেটিং</p>
          </Reveal>

          <LineHeading
            as="h1"
            immediate
            className="bn font-display mt-7 max-w-[16ch] text-[38px] font-extrabold leading-[1.25] sm:text-[62px]"
          >
            লাইক নয়, বিক্রি বাড়ানোর মার্কেটিং
          </LineHeading>

          <Reveal delay={0.45}>
            <p className="bn mt-8 max-w-2xl text-[17px] leading-relaxed text-muted sm:text-[18.5px]">
              এখানে বেশিরভাগ ব্যবসা মার্কেটিং কেনে টুকরো টুকরো করে। কিছু বুস্ট
              পোস্ট, একটা এসইও প্যাকেজ, নতুন একটা ল্যান্ডিং পেজ। একটার সাথে
              আরেকটার কোনো যোগ থাকে না, তাই খরচ হয় ঠিকই, বিক্রি বাড়ে না।
            </p>
          </Reveal>

          <Reveal delay={0.6}>
            <p className="bn mt-4 max-w-2xl text-[17px] leading-relaxed text-muted sm:text-[18.5px]">
              আমি আলাদা আলাদা কাজ বিক্রি করি না। পুরো সিস্টেমটা দাঁড় করাই। আপনি
              কে, কী বলবেন, মানুষ আপনাকে কোথায় খুঁজে পাবে, আর কী দেখে কিনতে রাজি
              হবে।
            </p>
          </Reveal>

          <Reveal delay={0.75} className="mt-11 flex flex-wrap items-center gap-4">
            <Magnetic className="inline-block">
              <a
                href={`tel:${PHONE_DIAL}`}
                className="bn inline-block rounded-full bg-accent px-7 py-4 text-[15px] font-semibold text-accent-ink transition-opacity hover:opacity-90"
              >
                কল করুন {PHONE_DISPLAY}
              </a>
            </Magnetic>
            <Magnetic className="inline-block">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="bn inline-block rounded-full border border-line px-7 py-4 text-[15px] font-medium transition-colors hover:border-ink"
              >
                হোয়াটসঅ্যাপ {WHATSAPP_DISPLAY}
              </a>
            </Magnetic>
          </Reveal>

          <Reveal delay={0.9}>
            <p className="bn label mt-10">
              ১০ বছরের বেশি অভিজ্ঞতা · SaaS, WordPress ও ই-কমার্স · বাংলা ও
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
              <p className="bn mt-2 text-[13.5px] leading-snug">{item.label}</p>
            </div>
          ))}
        </RevealGroup>
      </section>

      {/* ---------------- services ---------------- */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <p className="bn label">কী কী করি</p>
        </Reveal>
        <LineHeading className="bn font-display mt-5 max-w-[20ch] text-[30px] font-extrabold leading-[1.3] sm:text-[42px]">
          ছয়টা কাজ, ঠিকঠাক ভাবে
        </LineHeading>
        <Reveal delay={0.2}>
          <p className="bn mt-5 max-w-xl text-[16px] text-muted">
            যেকোনোটিতে চাপ দিলে বিস্তারিত দেখতে পাবেন।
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
            <p className="bn label">কাদের জন্য</p>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {audience.map((item) => (
              <div
                key={item}
                className="grid grid-cols-[22px_1fr] gap-2 border-t border-line pt-5"
              >
                <span aria-hidden="true" className="mt-1 text-accent">
                  ✓
                </span>
                <p className="bn text-[15.5px] leading-relaxed">{item}</p>
              </div>
            ))}
          </RevealGroup>
          <Reveal className="mt-10">
            <p className="bn max-w-2xl text-[15.5px] leading-relaxed text-muted">
              সবচেয়ে কম দামের প্যাকেজ খুঁজলে আমি ঠিক লোক নই। কিন্তু যার টাকা
              সত্যিই ঝুঁকিতে আছে, এমন ব্র্যান্ডের জন্য কাজটা আগে করে দেখিয়েছে
              এমন কাউকে খুঁজলে পড়তে থাকুন।
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- mentorship and consultancy ---------------- */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <p className="bn label text-accent">মেন্টরশিপ ও কনসালটেন্সি</p>
        </Reveal>
        <LineHeading className="bn font-display mt-5 max-w-[20ch] text-[30px] font-extrabold leading-[1.3] sm:text-[42px]">
          মেন্টরশিপ বা কনসালটেন্সি দরকার?
        </LineHeading>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <Reveal>
            <div className="border-t-2 border-accent pt-6">
              <h3 className="bn text-[18px] font-semibold">
                মেন্টরশিপ, একজনের সাথে একজন
              </h3>
              <p className="bn mt-3 text-[15.5px] leading-relaxed text-muted">
                মার্কেটার আর ফাউন্ডারদের জন্য। নির্দিষ্ট সময়ে বসি, আপনার নিজের
                ক্যাম্পেইন নিয়েই কাজ করি, আর দেখিয়ে দিই আমি হলে কীভাবে চালাতাম।
                কাজ শেষ হলেও সিস্টেমটা আপনার কাছেই থেকে যায়।
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border-t-2 border-line pt-6">
              <h3 className="bn text-[18px] font-semibold">
                কনসালটেন্সি, পুরো টিমের জন্য
              </h3>
              <p className="bn mt-3 text-[15.5px] leading-relaxed text-muted">
                যে সিনিয়র মার্কেটিং হেডকে আপনি এখনো নিয়োগ দেননি, আমি সেই জায়গা
                থেকে কাজ করি। স্ট্র্যাটেজি, কোনটা আগে করবেন, টিম যা বানাচ্ছে তার
                রিভিউ, আর বাজেট কোথায় যাবে সেই শক্ত সিদ্ধান্তগুলো।
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <p className="bn label">যাদের সাথে কাজ করেছি</p>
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
                <span className="bn label rounded-full border border-line px-2.5 py-1 text-[10px]">
                  {item.stage}
                </span>
              </div>
              <p className="bn label mt-2">{item.kind}</p>
              <p className="bn mt-5 text-[16px] font-semibold text-accent">
                {item.metric}
              </p>
              <p className="bn mt-3 text-[14.5px] leading-relaxed text-muted">
                {item.detail}
              </p>
            </Tilt>
          ))}
        </RevealGroup>

        <Reveal delay={0.2}>
          <p className="bn mt-9 max-w-2xl text-[14px] leading-relaxed text-faint">
            গ্রোথ মানে কাজটা আমি চালিয়েছি আর সংখ্যাগুলো বেড়েছে। লঞ্চ স্ট্র্যাটেজি
            মানে প্রোডাক্ট তখনো বাজারে আসেনি, তাই কাজটা ছিল পজিশনিং আর প্ল্যান,
            ট্রাফিকের কোনো সংখ্যা নয়।
          </p>
        </Reveal>
      </section>

      {/* ---------------- process ---------------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <Reveal>
            <p className="bn label">কীভাবে কাজ হয়</p>
          </Reveal>
          <LineHeading className="bn font-display mt-5 text-[30px] font-extrabold leading-[1.3] sm:text-[42px]">
            চারটা ধাপ, কোনো লুকোছাপা নেই
          </LineHeading>

          <DrawLine className="mt-12 h-px w-full bg-accent" />

          <RevealGroup className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <div key={item.step}>
                <p className="bn font-display text-[38px] font-bold leading-none text-accent">
                  {item.step}
                </p>
                <h3 className="bn mt-4 text-[17px] font-semibold">
                  {item.title}
                </h3>
                <p className="bn mt-3 text-[14.5px] leading-relaxed text-muted">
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
          <p className="bn label">সাধারণ প্রশ্ন</p>
        </Reveal>
        <RevealGroup className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {faqs.map((item) => (
            <div key={item.q} className="border-t border-line pt-6">
              <h3 className="bn text-[17px] font-semibold">{item.q}</h3>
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
            <p className="bn label">চলুন কথা বলি</p>
          </Reveal>

          <LineHeading className="bn font-display mx-auto mt-6 max-w-[20ch] text-[30px] font-extrabold leading-[1.3] sm:text-[48px]">
            কোথায় আটকে আছেন, বলুন
          </LineHeading>

          <Reveal delay={0.15}>
            <p className="bn mx-auto mt-7 max-w-xl text-[16.5px] leading-relaxed text-muted">
              ২০ মিনিটের একটা কল। আপনার ওয়েবসাইট, সংখ্যা, বা শুধু সমস্যাটা নিয়ে
              আসুন। কাজটা আমার দিয়ে ভালো হবে না মনে হলে সেটাও সরাসরি বলে দেব।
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
                  className="bn inline-block rounded-full border border-line px-7 py-4 text-[15px] font-medium transition-colors hover:border-ink"
                >
                  হোয়াটসঅ্যাপ {WHATSAPP_DISPLAY}
                </a>
              </Magnetic>
              <Magnetic className="inline-block" strength={0.4}>
                <a
                  href={`mailto:${EMAIL}`}
                  className="bn inline-block rounded-full border border-line px-7 py-4 text-[15px] font-medium transition-colors hover:border-ink"
                >
                  ইমেইল
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.45}>
            <p className="bn label mt-10">
              নাহিদ কোমল · ঢাকা · এক কর্মদিবসের মধ্যে উত্তর পাবেন
            </p>
          </Reveal>
        </div>
      </section>

      <FloatingContact
        phoneDial={PHONE_DIAL}
        phoneLabel={PHONE_DISPLAY}
        whatsapp={WHATSAPP}
        callText="কল"
        whatsappText="হোয়াটসঅ্যাপ"
      />
    </main>
  );
}
