/**
 * Nahid's courses on Prayogik (prayogik.com), both taught in Bangla.
 *
 * Learner counts, durations, lesson counts and the fee were read off each
 * course page on 2026-10-08. They are snapshots, so `coursesAsOf` is shown
 * under the section. Update the numbers and that date together.
 *
 * Thumbnails are the courses' own og:image files, saved locally in
 * public/courses/ so the page never depends on another company's server.
 */

export type Course = {
  slug: string;
  url: string;
  image: string;
  /** Exact title as it appears on Prayogik. */
  title: string;
  /** English name, for the English view of the page. */
  titleEn: string;
  level: { bn: string; en: string };
  summary: { bn: string; en: string };
  learners: number;
  lessons: number;
  duration: { hours: number; minutes: number };
  /** Fee in taka. */
  fee: number;
};

export const courses: Course[] = [
  {
    slug: "keyword-research-to-topical-authority",
    url: "https://prayogik.com/courses/keyword-research-to-topical-authority",
    image: "/courses/keyword-research-to-topical-authority.jpg",
    title: "কিওয়ার্ড রিসার্চ টু টপিক্যাল অথরিটি",
    titleEn: "Keyword Research to Topical Authority",
    level: { bn: "ইন্টারমিডিয়েট", en: "Intermediate" },
    summary: {
      bn: "কিওয়ার্ড ধরে আলাদা আলাদা লেখা নয়, টপিক ধরে পুরো কনটেন্ট সিস্টেম। পিলার আর ক্লাস্টার সাজানো, ইন্টারনাল লিংকিং প্ল্যান, আর সার্চ কনসোল দিয়ে কনটেন্ট গ্যাপ খুঁজে বের করা।",
      en: "Move from one-keyword articles to a topic-first content system: pillars and clusters, an internal linking plan, and content gaps found in Search Console.",
    },
    learners: 622,
    lessons: 6,
    duration: { hours: 1, minutes: 28 },
    fee: 499,
  },
  {
    slug: "website-heatmap-guide-microsoft-clarity",
    url: "https://prayogik.com/courses/website-heatmap-guide-understand-user-behavior-with-microsoft-clarity",
    image: "/courses/website-heatmap-guide-microsoft-clarity.jpg",
    title: "ওয়েবসাইট হিটম্যাপ গাইড: আন্ডারস্ট্যান্ড ইউজার বিহেভিওর উইথ মাইক্রোসফট ক্ল্যারিটি",
    titleEn: "Website Heatmap Guide: User Behavior with Microsoft Clarity",
    level: { bn: "ইন্টারমিডিয়েট", en: "Intermediate" },
    summary: {
      bn: "Microsoft Clarity দিয়ে দেখুন ভিজিটর আসলে কোথায় ক্লিক করে, কতদূর স্ক্রল করে, আর কোথায় আটকে যায়। হিটম্যাপ, সেশন রেকর্ডিং, আর সেই ডেটা থেকে কনভার্শন বাড়ানোর সিদ্ধান্ত।",
      en: "Use Microsoft Clarity to see where visitors click, how far they scroll and where they get stuck, then turn heatmaps and session recordings into conversion decisions.",
    },
    learners: 817,
    lessons: 8,
    duration: { hours: 1, minutes: 30 },
    fee: 499,
  },
];

export const coursesAsOf = { bn: "অক্টোবর ২০২৬", en: "October 2026" };

export const totalLearners = courses.reduce((sum, course) => sum + course.learners, 0);

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

/** 1439 → "১,৪৩৯" in Bangla, "1,439" in English. */
export function formatNumber(value: number, lang: "bn" | "en"): string {
  const grouped = value.toLocaleString("en-US");
  return lang === "bn" ? grouped.replace(/\d/g, (d) => BN_DIGITS[Number(d)]) : grouped;
}

export function formatDuration(course: Course, lang: "bn" | "en"): string {
  const { hours, minutes } = course.duration;
  return lang === "bn"
    ? `${formatNumber(hours, "bn")} ঘণ্টা ${formatNumber(minutes, "bn")} মিনিট`
    : `${hours}h ${minutes}m`;
}
