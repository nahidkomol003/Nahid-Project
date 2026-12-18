/**
 * Product Thinking page content.
 *
 * Drafted from his documented record (weDevs, FunnelKit, ZOYEQ, Arraytics,
 * Wealcoder) so the page launched with real substance rather than placeholders.
 * This is the file to edit when he wants to change a take or add a new one.
 */

export const intro = {
  eyebrow: "Product Thinking",
  heading: "How I think about product marketing",
  lede: "Ten years in SaaS and WordPress, 700+ articles published and 500+ ranked. These are the positions I keep arriving at, and the ones I argue for when a client wants to spend money on something else.",
  meta: "Updated as I change my mind",
};

export type Position = {
  number: string;
  title: string;
  body: string;
  evidence: string;
};

export const positions: Position[] = [
  {
    number: "01",
    title: "Content without a system is a hobby",
    body: "Publishing more posts does not move rankings. Structure does. A cluster that covers a topic end to end, mapped to what a buyer types at each stage, will out-rank a bigger pile of unrelated articles every time. Most teams are not short on output. They are short on architecture.",
    evidence: "700+ articles published, 500+ ranked, 20+ featured snippets",
  },
  {
    number: "02",
    title: "AI search did not kill SEO, it killed thin content",
    body: "When an AI answer sits above the results, the pages that still earn clicks are the ones with something specific to say: original numbers, a real process, a position. Generic explainer content was always weak. AI just made the weakness visible.",
    evidence: "Wrote the AI Overview traffic recovery guides for Themewinter",
  },
  {
    number: "03",
    title: "Positioning is a sales tool, not a brand exercise",
    body: "If your positioning cannot be said out loud by a salesperson on a call, it is decoration. The test is simple: does it answer why someone should pick you over the cheaper option, in words a customer would use? Most positioning documents fail that test.",
    evidence: "Owned positioning and GTM at three SaaS companies",
  },
  {
    number: "04",
    title: "Marketing you cannot measure is spending, not investing",
    body: "Tracking gets treated as an afterthought, so nobody can say which work paid. Set up analytics before the campaign, not after it underperforms. A dashboard nobody acts on is worse than no dashboard, because it creates the feeling of knowing.",
    evidence: "GA4 and Search Console wired into reporting pipelines",
  },
  {
    number: "05",
    title: "AI belongs in the pipeline, not the byline",
    body: "The value is in the boring middle: keyword clustering, audits, competitor tracking, first drafts, briefs. Automate that and a small team ships like a large one. Hand AI the final word and you publish the same commodity content as everyone else using the same tools.",
    evidence: "Agentic GPT and Claude systems running in production",
  },
  {
    number: "06",
    title: "A launch is not a campaign",
    body: "A launch is a date. A campaign is an offer, a story, a landing page, a sequence and a follow-up, all pointed at one number. Teams announce features and wonder why revenue did not move. Announcing is not selling.",
    evidence: "Led a BDT 150K+ campaign end to end, engaging 2,000+ customers in one month",
  },
];

export const principles = [
  "Lead with the number, not the adjective",
  "Name what is broken before pitching what is next",
  "One topic owned beats ten topics touched",
  "If a report needs explaining, rewrite the report",
  "Ship the unglamorous fix first, it usually pays fastest",
  "Say the thing the client is paying you to say",
];

export type Thought = {
  date: string;
  title: string;
  body: string;
};

/**
 * Nahid's running notes. He sends a thought, it gets added to the top of this
 * list and appears on the page. Newest first. Dates are ISO so they sort.
 *
 * The three below are drafts written from his own work, put here so the
 * section did not launch empty. Replace them as real ones come in.
 */
export const thoughts: Thought[] = [
  {
    date: "2026-10-19",
    title: "Data gives you numbers. Storytelling turns those numbers into decisions.",
    body: "Raw data is like a pile of LEGO bricks. First, you collect the data. Then, you organize it, find patterns, and visualize it. But the real value comes when you turn those pieces into a story. As a product marketer, your job isn't just to present numbers. It's to explain what they mean, why they matter, and what to do next.",
  },
  {
    date: "2026-10-06",
    title: "Every extra pricing tier is one more reason to leave",
    body: "Pricing pages get built by committee. Sales wants a tier for enterprise, support wants one for the people who keep asking, and someone always wants a middle option to make the top one look reasonable. Seven columns later nobody can choose. A buyer who cannot decide does not quietly pick the cheap one. They close the tab and tell themselves they will come back to it, and they do not. The test I use is simple: can someone say the whole of your pricing out loud, on a call, in one breath, without opening the page? If it needs a table to explain, it needs a table to compare, and comparing is exactly what you want them to stop doing. Three options is usually one too many. Two, and a clear reason to pick one of them, converts better than a grid that covers every case.",
  },
  {
    date: "2026-09-26",
    title: "If the idea does not grow the product, nothing downstream saves it",
    body: "Teams fall in love with the idea itself. The clever campaign name, the rebrand, the content series nobody asked for. None of it counts unless the product grows because of it. So every idea gets one question before it gets a budget: which number does this move, and by when? If there is no answer, the idea is not bad, it is unfinished. Send it back. That is the uncomfortable part, because most ideas that feel exciting in a meeting cannot survive that question. Kill those early and you buy room for the few that can.",
  },
  {
    date: "2026-09-24",
    title: "Nobody asks for the feature. They ask for the outcome.",
    body: "I sat in on support calls for a plugin last month. Not one person asked how the sync engine worked. They asked whether their orders would still be there on Monday. We had a page explaining the architecture and no page answering the Monday question. We wrote the Monday page. It now converts better than the feature tour.",
  },
  {
    date: "2026-09-18",
    title: "The audit is the pitch",
    body: "Every good client relationship I have started the same way: I showed them something broken on their own site before asking for anything. Not a deck, not a case study. Their page, their number, the specific fix. It works because it inverts the usual order. Most agencies ask for trust first and prove value later.",
  },
  {
    date: "2026-09-11",
    title: "Traffic that does not convert is a cost, not a win",
    body: "A site I consulted on grew clicks forty percent in a quarter and revenue did not move. The new traffic was landing on top of funnel guides with no path forward. We cut the publishing rate in half and spent the time adding internal links and one clear next step per page. Same traffic, different outcome. Volume was never the problem.",
  },
];

/**
 * Stable anchor id for a note, so every thought has its own shareable link.
 *
 * Derived from the title rather than stored by hand: adding a note should mean
 * writing the note, not inventing a slug. Titles here are distinct, and a
 * repeat would only collide two anchors, not break the page.
 */
export function thoughtSlug(title: string): string {
  const full = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (full.length <= 60) return full;

  // Cut back to the last word boundary so a shared link never ends mid-word.
  const cut = full.slice(0, 60);
  const lastDash = cut.lastIndexOf("-");
  return lastDash > 0 ? cut.slice(0, lastDash) : cut;
}
