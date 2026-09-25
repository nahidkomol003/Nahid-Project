/**
 * POV page content. Nahid's positions on product marketing.
 *
 * Drafted from his documented record (weDevs, FunnelKit, ZOYEQ, Arraytics,
 * Wealcoder) so the page launched with real substance rather than placeholders.
 * This is the file to edit when he wants to change a take or add a new one.
 */

export const povIntro = {
  eyebrow: "POV",
  heading: "What I actually believe about product marketing",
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
    evidence: "Led a $100K campaign end to end, engaging 2,000+ customers",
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
