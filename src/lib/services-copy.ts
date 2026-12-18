/**
 * Bilingual copy for /services.
 *
 * The page was written in Bangla first, for people in Dhaka who would rather
 * not read marketing English. That Bangla is his and is kept verbatim here.
 * The English is not a literal translation: it says the same thing the way he
 * would say it to someone abroad, in the same plain, direct register.
 *
 * English is now what the page loads with; Bangla is one tap away.
 *
 * Every string the page renders lives here, so switching language cannot leave
 * half a section in the wrong one.
 */

export type Lang = "bn" | "en";

export type ServicesCopy = {
  meta: { title: string; description: string };
  toggle: { label: string; to: string };
  hero: {
    eyebrow: string;
    heading: string;
    lede: string[];
    call: string;
    whatsapp: string;
    footnote: string;
    imageAlt: string;
  };
  video: { eyebrow: string; heading: string; title: string; play: string };
  proof: { value: number; prefix?: string; suffix?: string; label: string }[];
  ticker: string[];
  services: {
    eyebrow: string;
    heading: string;
    hint: string;
    items: { title: string; body: string; proof: string }[];
  };
  audience: { eyebrow: string; items: string[]; note: string };
  mentorship: {
    eyebrow: string;
    heading: string;
    cards: { title: string; body: string }[];
  };
  /** The Prayogik courses. Course facts live in courses.ts; this is the framing. */
  courses: {
    eyebrow: string;
    heading: string;
    intro: string;
    /** Prefix and suffix around the total learner count. */
    totalBefore: string;
    totalAfter: string;
    learners: string;
    lessons: string;
    minutes: string;
    fee: string;
    free: string;
    cta: string;
    asOf: string;
  };
  /**
   * No longer rendered. The "Who I have worked with" list came off the page on
   * 2026-10-07 because /case-studies and /portfolio already carry this proof.
   * Kept here so putting it back is one block in services-page.tsx.
   */
  work: {
    eyebrow: string;
    note: string;
    items: { org: string; kind: string; stage: string; metric: string; detail: string }[];
  };
  steps: {
    eyebrow: string;
    heading: string;
    items: { step: string; title: string; body: string }[];
  };
  faq: { eyebrow: string; items: { q: string; a: string }[] };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    whatsappLabel: string;
    emailLabel: string;
    footer: string;
  };
  popup: {
    title: string;
    body: string;
    whatsapp: string;
    /** Short label on the collapsed handle. */
    handle: string;
    later: string;
    reply: string;
  };
  float: { call: string; whatsapp: string };
};

const bn: ServicesCopy = {
  meta: {
    title: "ডিজিটাল মার্কেটিং সার্ভিস",
    description:
      "এসইও, কনটেন্ট, ফেসবুক ও গুগল অ্যাডস। ১০ বছরের বেশি সময় ধরে SaaS, WordPress আর ই-কমার্স ব্র্যান্ডের মার্কেটিং করছি। কথা বলুন বাংলায়।",
  },
  toggle: { label: "বাংলা", to: "Read in English" },
  hero: {
    eyebrow: "ঢাকা, বাংলাদেশ · ডিজিটাল মার্কেটিং",
    heading: "লাইক নয়, বিক্রি বাড়ানোর মার্কেটিং",
    lede: [
      "এখানে বেশিরভাগ ব্যবসা মার্কেটিং কেনে টুকরো টুকরো করে। কিছু বুস্ট পোস্ট, একটা এসইও প্যাকেজ, নতুন একটা ল্যান্ডিং পেজ। একটার সাথে আরেকটার কোনো যোগ থাকে না, তাই খরচ হয় ঠিকই, বিক্রি বাড়ে না।",
      "আমি আলাদা আলাদা কাজ বিক্রি করি না। পুরো সিস্টেমটা দাঁড় করাই। আপনি কে, কী বলবেন, মানুষ আপনাকে কোথায় খুঁজে পাবে, আর কী দেখে কিনতে রাজি হবে।",
    ],
    call: "কল করুন",
    whatsapp: "হোয়াটসঅ্যাপ",
    footnote: "১০ বছরের বেশি অভিজ্ঞতা · SaaS, WordPress ও ই-কমার্স · বাংলা ও ইংরেজি",
    imageAlt: "নাহিদ কোমল",
  },
  video: {
    eyebrow: "ভিডিওতে দেখুন",
    heading: "এক মিনিটে আমার কাজের ধরন",
    title: "আপনার SaaS-এর জন্য GTM স্ট্র্যাটেজি দরকার? নাহিদ কমলের সাথে পরিচিত হোন",
    play: "ভিডিও চালান",
  },
  proof: [
    { value: 150, prefix: "", suffix: " হাজার+ টাকা", label: "একটা ক্যাম্পেইন থেকে বিক্রি" },
    { value: 83, suffix: "%", label: "গুগল ক্লিক বেড়েছে, ৪.১ হাজার থেকে ৭.৫ হাজার" },
    { value: 500, suffix: "+", label: "লেখা গুগলের প্রথম পাতায় আছে" },
    { value: 10, suffix: "+", label: "বছর ধরে এই কাজটাই করছি" },
  ],
  ticker: ["এসইও", "কনটেন্ট", "ফেসবুক অ্যাডস", "গুগল অ্যাডস", "পজিশনিং", "রিপোর্টিং", "এআই সিস্টেম"],
  services: {
    eyebrow: "কী কী করি",
    heading: "ছয়টা কাজ, ঠিকঠাক ভাবে",
    hint: "যেকোনোটিতে চাপ দিলে বিস্তারিত দেখতে পাবেন।",
    items: [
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
    ],
  },
  audience: {
    eyebrow: "কাদের জন্য",
    items: [
      "ঢাকায় বসে যারা বিদেশে SaaS বা WordPress প্রোডাক্ট বিক্রি করেন",
      "ই-কমার্স আর এফ-কমার্স ব্র্যান্ড, যারা আন্দাজে চালানো বন্ধ করতে চান",
      "এজেন্সি, যাদের একজন সিনিয়র স্ট্র্যাটেজিস্ট দরকার",
      "ফাউন্ডার, যিনি নিজেই মার্কেটিং করছেন আর একটা গোছানো সিস্টেম চান",
    ],
    note: "সবচেয়ে কম দামের প্যাকেজ খুঁজলে আমি ঠিক লোক নই। কিন্তু যার টাকা সত্যিই ঝুঁকিতে আছে, এমন ব্র্যান্ডের জন্য কাজটা আগে করে দেখিয়েছে এমন কাউকে খুঁজলে পড়তে থাকুন।",
  },
  mentorship: {
    eyebrow: "মেন্টরশিপ ও কনসালটেন্সি",
    heading: "মেন্টরশিপ বা কনসালটেন্সি দরকার?",
    cards: [
      {
        title: "মেন্টরশিপ, একজনের সাথে একজন",
        body: "মার্কেটার আর ফাউন্ডারদের জন্য। নির্দিষ্ট সময়ে বসি, আপনার নিজের ক্যাম্পেইন নিয়েই কাজ করি, আর দেখিয়ে দিই আমি হলে কীভাবে চালাতাম। কাজ শেষ হলেও সিস্টেমটা আপনার কাছেই থেকে যায়।",
      },
      {
        title: "কনসালটেন্সি, পুরো টিমের জন্য",
        body: "যে সিনিয়র মার্কেটিং হেডকে আপনি এখনো নিয়োগ দেননি, আমি সেই জায়গা থেকে কাজ করি। স্ট্র্যাটেজি, কোনটা আগে করবেন, টিম যা বানাচ্ছে তার রিভিউ, আর বাজেট কোথায় যাবে সেই শক্ত সিদ্ধান্তগুলো।",
      },
    ],
  },
  courses: {
    eyebrow: "কোর্স",
    heading: "যে কাজ ক্লায়েন্টের জন্য করি, সেটাই শেখাই",
    intro: "প্রায়োগিকে আমার দুটো কোর্স আছে, পুরোটা বাংলায়। ক্লায়েন্টের কাজে প্রতিদিন যে পদ্ধতি ব্যবহার করি, সেটাই ধাপে ধাপে দেখিয়েছি। থিওরি কম, হাতে-কলমে বেশি।",
    totalBefore: "এখন পর্যন্ত",
    totalAfter: "জন শিক্ষার্থী",
    learners: "জন শিক্ষার্থী",
    lessons: "টি লেসন",
    minutes: "মিনিটের ভিডিও",
    fee: "কোর্স ফি",
    free: "প্রায়োগিক সাবস্ক্রাইবারদের জন্য ফ্রি",
    cta: "কোর্সটি দেখুন",
    asOf: "শিক্ষার্থীর সংখ্যা প্রায়োগিক থেকে নেওয়া",
  },
  work: {
    eyebrow: "যাদের সাথে কাজ করেছি",
    note: "গ্রোথ মানে কাজটা আমি চালিয়েছি আর সংখ্যাগুলো বেড়েছে। লঞ্চ স্ট্র্যাটেজি মানে প্রোডাক্ট তখনো বাজারে আসেনি, তাই কাজটা ছিল পজিশনিং আর প্ল্যান, ট্রাফিকের কোনো সংখ্যা নয়।",
    items: [
      {
        org: "Arraytics",
        kind: "WordPress ও SaaS",
        stage: "গ্রোথ",
        metric: "৮৩% বেশি অর্গানিক ক্লিক",
        detail:
          "মাসিক ক্লিক ৪.১ হাজার থেকে ৭.৫ হাজারে গেছে। ২০টা লেখা থেকেই সাইটের পুরো অর্গানিক ট্রাফিক এসেছে, আর একটা লঞ্চ পোস্ট থেকেই সরাসরি ১ হাজার ডলারের বিক্রি।",
      },
      {
        org: "Shopidevs",
        kind: "শপিফাই অ্যাপ",
        stage: "গ্রোথ",
        metric: "১৬৯% বেশি অর্গানিক ক্লিক",
        detail:
          "ক্রেতা কোন ধাপে কী খোঁজে, সেই অনুযায়ী পুরো কনটেন্ট নতুন করে সাজিয়েছি। তিন মাসে ক্লিক ২৯৪ থেকে ৭৯২, ইমপ্রেশন ১.০৬ লাখ থেকে ৩.১৩ লাখ।",
      },
      {
        org: "ZOYEQ",
        kind: "ই-কমার্স প্ল্যাটফর্ম",
        stage: "গ্রোথ",
        metric: "১.৫ লাখ+ টাকার ক্যাম্পেইন",
        detail:
          "জানুয়ারির একটা ক্যাম্পেইন শুরু থেকে শেষ পর্যন্ত আমি চালিয়েছি। অফার ঠিক করা, কী বলা হবে সেটা লেখা, ল্যান্ডিং পেজ, অ্যাডস, সব। দুই হাজারের বেশি ক্রেতা এতে যুক্ত হয়েছে।",
      },
      {
        org: "MotionKit.io",
        kind: "SaaS প্রোডাক্ট",
        stage: "গ্রোথ",
        metric: "৩,১৬৪% বেশি ক্লিক",
        detail:
          "তিন মাসে ক্লিক ২৮ থেকে ৯১৪, ইমপ্রেশন ৮০৯ থেকে ১৪.১ হাজার। পুরো ডকুমেন্টেশন, ব্লগ সিস্টেম আর ল্যান্ডিং পেজের লেখা আমার করা।",
      },
      {
        org: "BricksFly.com",
        kind: "WordPress প্রোডাক্ট",
        stage: "গ্রোথ",
        metric: "শূন্য থেকে ৬৮৯ ক্লিক",
        detail:
          "সাইটটা একদম শূন্য থেকে শুরু। তিন মাসে ইমপ্রেশন ৭ থেকে ৯.৫৭ হাজার, আর সিটিআর ৭.২%। লঞ্চ কনটেন্ট স্ট্র্যাটেজি থেকে ব্লগের গঠন, সবটা।",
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
    ],
  },
  steps: {
    eyebrow: "কীভাবে কাজ হয়",
    heading: "চারটা ধাপ, কোনো লুকোছাপা নেই",
    items: [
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
    ],
  },
  faq: {
    eyebrow: "সাধারণ প্রশ্ন",
    items: [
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
    ],
  },
  contact: {
    eyebrow: "চলুন কথা বলি",
    heading: "কোথায় আটকে আছেন, বলুন",
    body: "২০ মিনিটের একটা কল। আপনার ওয়েবসাইট, সংখ্যা, বা শুধু সমস্যাটা নিয়ে আসুন। কাজটা আমার দিয়ে ভালো হবে না মনে হলে সেটাও সরাসরি বলে দেব।",
    whatsappLabel: "হোয়াটসঅ্যাপ",
    emailLabel: "ইমেইল",
    footer: "নাহিদ কোমল · ঢাকা · এক কর্মদিবসের মধ্যে উত্তর পাবেন",
  },
  popup: {
    title: "কথা বলবেন?",
    body: "হোয়াটসঅ্যাপে সরাসরি লিখুন। আপনার সমস্যাটা বলুন, আমি নিজে উত্তর দিই।",
    whatsapp: "হোয়াটসঅ্যাপে মেসেজ দিন",
    handle: "হোয়াটসঅ্যাপ",
    later: "বন্ধ করুন",
    reply: "সাধারণত কয়েক ঘণ্টার মধ্যেই উত্তর পাবেন",
  },
  float: { call: "কল", whatsapp: "হোয়াটসঅ্যাপ" },
};

const en: ServicesCopy = {
  meta: {
    title: "Digital Marketing Services",
    description:
      "SEO, content, Facebook and Google Ads. 10+ years marketing SaaS, WordPress and eCommerce brands. Based in Dhaka, working in Bangla and English.",
  },
  toggle: { label: "English", to: "বাংলায় পড়ুন" },
  hero: {
    eyebrow: "Dhaka, Bangladesh · Digital marketing",
    heading: "Marketing that moves sales, not likes",
    lede: [
      "Most businesses buy marketing in pieces. A few boosted posts, an SEO package, one more landing page. None of it connects, so the money goes out and the sales stay flat.",
      "I do not sell the pieces. I build the system: who you are, what you say, where people find you, and what convinces them to buy.",
    ],
    call: "Call me",
    whatsapp: "WhatsApp",
    footnote: "10+ years · SaaS, WordPress and eCommerce · Bangla and English",
    imageAlt: "Nahid Komol",
  },
  video: {
    eyebrow: "Watch",
    heading: "What working with me looks like",
    title: "Need a GTM Strategy for Your SaaS? Meet Nahid Komol",
    play: "Play the video",
  },
  proof: [
    { value: 150, prefix: "BDT ", suffix: "K+", label: "in sales from one campaign" },
    { value: 83, suffix: "%", label: "more Google clicks, 4.1K to 7.5K" },
    { value: 500, suffix: "+", label: "articles ranking on Google" },
    { value: 10, suffix: "+", label: "years doing exactly this" },
  ],
  ticker: ["SEO", "Content", "Facebook Ads", "Google Ads", "Positioning", "Reporting", "AI systems"],
  services: {
    eyebrow: "What I do",
    heading: "Six things, done properly",
    hint: "Tap any one to read the detail.",
    items: [
      {
        title: "SEO that still works in the AI era",
        body: "People no longer search only on Google. They ask ChatGPT, Gemini and Perplexity too. I fix the technical problems on your site first, then structure content around what buyers actually type. That way your name shows up in both places.",
        proof: "20+ pieces holding Google Featured Snippets",
      },
      {
        title: "Content written to sell, not to fill a blog",
        body: "Most blogs fail because nobody decides who the piece is for, or what the reader should do after reading it. I pick topics around your buyer, write the brief, and set a rhythm your team can actually keep.",
        proof: "700+ articles published, 500+ ranked",
      },
      {
        title: "Facebook and Google Ads, properly accounted for",
        body: "Boosting a post and running ads are not the same thing. I set the campaign structure, the targeting, the creative and the copy. Then I install the tracking, so you can see for yourself what each taka brought back.",
        proof: "25% of an agency's revenue in one month, from Facebook Ads alone",
      },
      {
        title: "The answer to why they should pick you",
        body: "Someone will always be cheaper. So why should a buyer choose you? I find that answer in plain words: words that work on your website and that your sales team can say out loud on a call.",
        proof: "Owned marketing at three SaaS companies",
      },
      {
        title: "Reporting you do not need a specialist to read",
        body: "I set up Google Analytics and Search Console properly. Then one report a month: what worked, what did not, and what I am doing next. Not a dashboard full of numbers nobody opens.",
        proof: "Analytics data wired straight into AI workflows",
      },
      {
        title: "AI systems that make your team faster",
        body: "Not a list of prompts. I automate the repetitive work: site audits, keyword clustering, competitor monitoring, first drafts. The same systems I use every day, installed inside your team.",
        proof: "Agentic systems running on GPT and Claude",
      },
    ],
  },
  audience: {
    eyebrow: "Who this is for",
    items: [
      "Teams in Dhaka selling SaaS or WordPress products abroad",
      "eCommerce and F-commerce brands ready to stop guessing",
      "Agencies that need a senior strategist",
      "Founders doing their own marketing who want a system",
    ],
    note: "If you are shopping for the cheapest package, I am the wrong person. If you have real money at risk and want someone who has done this before, keep reading.",
  },
  mentorship: {
    eyebrow: "Mentorship and consulting",
    heading: "Need mentorship or consulting?",
    cards: [
      {
        title: "Mentorship, one to one",
        body: "For marketers and founders. We meet on a set schedule, work on your own campaigns, and I show you how I would run them. When we finish, the system stays with you.",
      },
      {
        title: "Consulting, for the whole team",
        body: "I work as the senior marketing head you have not hired yet. Strategy, what to do first, review of what the team is building, and the hard calls about where the budget goes.",
      },
    ],
  },
  courses: {
    eyebrow: "Courses",
    heading: "I teach what I do for clients",
    intro: "Two courses on Prayogik, taught in Bangla. The same methods I use on client work every day, shown step by step. Light on theory, heavy on doing.",
    totalBefore: "",
    totalAfter: "learners so far",
    learners: "learners",
    lessons: "lessons",
    minutes: "minutes of video",
    fee: "Course fee",
    free: "Free for Prayogik subscribers",
    cta: "View the course",
    asOf: "Learner counts from Prayogik",
  },
  work: {
    eyebrow: "Who I have worked with",
    note: "Growth means I ran the work and the numbers moved. Launch strategy means the product had not shipped yet, so the work was positioning and planning, not traffic figures.",
    items: [
      {
        org: "Arraytics",
        kind: "WordPress and SaaS",
        stage: "Growth",
        metric: "83% more organic clicks",
        detail:
          "Monthly clicks went from 4.1K to 7.5K. Twenty posts drove the site's entire organic traffic, and a single launch post brought $1K in direct sales.",
      },
      {
        org: "Shopidevs",
        kind: "Shopify apps",
        stage: "Growth",
        metric: "169% more organic clicks",
        detail:
          "Rebuilt the content around what buyers search at each stage. In three months clicks went 294 to 792 and impressions 106K to 313K.",
      },
      {
        org: "ZOYEQ",
        kind: "eCommerce platform",
        stage: "Growth",
        metric: "BDT 150K+ campaign",
        detail:
          "I ran one January campaign end to end. The offer, the messaging, the landing pages, the ads, all of it. More than two thousand customers took part.",
      },
      {
        org: "MotionKit.io",
        kind: "SaaS product",
        stage: "Growth",
        metric: "3,164% more clicks",
        detail:
          "In three months clicks went 28 to 914 and impressions 809 to 14.1K. The full documentation set, the blog system and the landing page copy are mine.",
      },
      {
        org: "BricksFly.com",
        kind: "WordPress product",
        stage: "Growth",
        metric: "0 to 689 clicks",
        detail:
          "The site started from nothing. In three months impressions went 7 to 9.57K at a 7.2% click-through rate. Launch content strategy through to blog architecture.",
      },
      {
        org: "AI Seen",
        kind: "AI visibility SaaS",
        stage: "Launch strategy",
        metric: "Go-to-market plan from zero",
        detail:
          "Who the buyer is, where they sit against competitors, and what content it takes to get named inside AI answers. Delivered as a written plan.",
      },
      {
        org: "App Guard",
        kind: "Security SaaS",
        stage: "Launch strategy",
        metric: "Positioning and first offer",
        detail:
          "The product had not launched and the category was undecided. I set the positioning, picked who to sell to first, and built the first paid pilot offer and its pricing.",
      },
    ],
  },
  steps: {
    eyebrow: "How it works",
    heading: "Four steps, nothing hidden",
    items: [
      {
        step: "01",
        title: "We talk first",
        body: "A 20 minute call. You tell me where you are stuck. No slides, no sales pressure.",
      },
      {
        step: "02",
        title: "I look at everything",
        body: "Your site, rankings, content, ads and analytics. Then I tell you plainly what is broken and what is worth keeping.",
      },
      {
        step: "03",
        title: "We fix it in order",
        body: "I rank the work by what brings money back soonest. I either do it myself or run it through your team.",
      },
      {
        step: "04",
        title: "You see the numbers",
        body: "A report every month against the targets we set at the start. Plain language, no jargon.",
      },
    ],
  },
  faq: {
    eyebrow: "Common questions",
    items: [
      {
        q: "What does it cost?",
        a: "It depends on the scope. I listen to the problem first, then tell you what it needs and give you a clear proposal. The first conversation costs nothing.",
      },
      {
        q: "How long before I see results?",
        a: "Ads show something within weeks. SEO and content usually take 3 to 6 months. If anyone guarantees faster than that, do not believe them.",
      },
      {
        q: "Do you work with small businesses?",
        a: "Yes, if you are serious about building a system. But if you are hunting for the cheapest package, I am not the right fit.",
      },
      {
        q: "Can we work in Bangla?",
        a: "Of course. Calls, meetings, reports, whichever suits you. Bangla or English, both work.",
      },
    ],
  },
  contact: {
    eyebrow: "Let us talk",
    heading: "Tell me where you are stuck",
    body: "A 20 minute call. Bring your website, your numbers, or just the problem. If I am not the right person for it, I will say so directly.",
    whatsappLabel: "WhatsApp",
    emailLabel: "Email",
    footer: "Nahid Komol · Dhaka · Reply within one working day",
  },
  popup: {
    title: "Want to get connected?",
    body: "Message me directly on WhatsApp. Tell me the problem and I answer myself.",
    whatsapp: "Message me on WhatsApp",
    handle: "WhatsApp",
    later: "Close",
    reply: "Usually a reply within a few hours",
  },
  float: { call: "Call", whatsapp: "WhatsApp" },
};

export const servicesCopy: Record<Lang, ServicesCopy> = { bn, en };

export const contactDetails = {
  phoneDisplay: "01841116473",
  phoneDial: "+8801841116473",
  whatsappDisplay: "01677006473",
  whatsapp: "https://wa.me/8801677006473",
  email: "nahidsharif626@gmail.com",
};
