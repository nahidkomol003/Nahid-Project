/**
 * The agents and video systems shown on the preview home page.
 *
 * Every step and every claim below comes from Nahid's own record: the
 * ShopiDevs engagement, the Novamira setup post, his profile, and his video
 * notes. Nothing here is a number he has not stated himself.
 */

export type Proof = { label: string; href: string; external?: boolean };

export type System = {
  n: string;
  kicker: string;
  title: string;
  steps: string[];
  note: string;
  tools: string[];
  proof?: Proof;
};

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const agents: System[] = [
  {
    n: "01",
    kicker: "SEO agent",
    title: "Search Console to a published fix",
    steps: ["Search Console over MCP", "Pull the posts that earn impressions but no clicks", "Agent rewrites in my own writing format", "Update the posts, plan the new ones"],
    note: "How the ShopiDevs rebuild ran. Low-performing posts came straight out of Search Console, and an agent built around my own format did the rewriting.",
    tools: ["Claude", "Search Console MCP", "WordPress"],
    proof: { label: "Read the ShopiDevs case study", href: "/case-studies/shopidevs-organic-growth-increased-169" },
  },
  {
    n: "02",
    kicker: "Content operation",
    title: "Agents do the legwork, I make the calls",
    steps: ["Plan", "Research", "Draft", "Human approval", "Distribution prep"],
    note: "Agents handle research, drafting and distribution prep across a B2B SaaS team's products. Strategy, voice and final judgment stay with a person.",
    tools: ["Claude", "Claude Code", "Claude Skills"],
  },
  {
    n: "03",
    kicker: "WordPress inside Claude",
    title: "Edit a WordPress site by asking",
    steps: ["Claude Desktop", "Novamira MCP connector", "Authorize with OAuth", "Every action waits for approval"],
    note: "Claude connects to a live WordPress site, and nothing runs until I approve it. My most watched video is the setup walkthrough.",
    tools: ["Claude Desktop", "Novamira", "WordPress"],
    proof: { label: "Watch the setup", href: yt("G--WGTUge7I"), external: true },
  },
  {
    n: "04",
    kicker: "Reporting",
    title: "Numbers without the export step",
    steps: ["GA4 and Search Console", "Analytics MCP", "Claude Code", "Weekly KPI report"],
    note: "Live data queries with no manual export, and the weekly performance report assembles itself.",
    tools: ["Claude Code", "GA4", "Search Console"],
  },
  {
    n: "05",
    kicker: "Built with Claude Code",
    title: "A site where WordPress stays the editor",
    steps: ["Write in WordPress", "Import script", "Next.js on Vercel", "One command publishes"],
    note: "This site. WordPress is where I write and Next.js is what visitors get. Landing pages for client products are built the same way, in Astro and Next.js.",
    tools: ["Claude Code", "Next.js", "Vercel"],
    proof: { label: "Watch how it was built", href: yt("FUbb6eSj1MA"), external: true },
  },
];

export const studio = {
  title: "From raw recording to finished video",
  steps: [
    "Raw recording",
    "Transcribe",
    "Cut pauses, retakes and filler",
    "Titles, captions and transitions in the brand",
    "Blur private info",
    "Check every frame, word and sound level",
    "Export 16:9, 9:16 and Shorts",
  ],
  quote: "A full day became an afternoon.",
  proof: { label: "Watch the studio walkthrough", href: yt("hdLNgoAuAhY"), external: true } satisfies Proof,
};

export const explainerSplit = {
  title: "Explainer videos, built by an agent",
  human: { share: 20, label: "Human", items: ["Creative direction", "Storytelling", "Quality control"] },
  ai: { share: 80, label: "AI", items: ["Script", "Scene selection", "Visuals", "Voiceover", "Editing"] },
};

export const videoFacts = [
  { value: "200+", label: "tutorial and marketing videos made at weDevs, with 50K+ views" },
  { value: "2,100+", label: "views on the FlyWP product videos" },
  { value: "30%", label: "sustained watch-time growth on the weDevs channel" },
];
