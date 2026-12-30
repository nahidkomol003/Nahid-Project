/**
 * The most watched videos on Nahid's own channel, for the preview home page.
 *
 * Ranked by real view counts read from each video's YouTube watch page on
 * 2026-12-30. The counts themselves are deliberately not shown on the page: the
 * order is the claim, and a number that will be out of date next week is not
 * worth printing. Re-run the ranking when the list needs refreshing.
 *
 * Left out on purpose: personal clips on the channel (rides, cricket, a walk),
 * and the two Bangla ZOYEQ ads. They are not what this page is about.
 */

export type TopVideo = {
  id: string;
  title: string;
  /** A short label for what the video is, shown above the title. */
  tag: string;
  /** Local thumbnail. Nothing loads from YouTube until someone follows the link. */
  thumb: string;
  /** Views on 2026-12-30. Kept for ordering and for refreshing this file. */
  views: number;
};

export const topLong: TopVideo[] = [
  { id: "G--WGTUge7I", views: 828, tag: "Setup guide", title: "How to Connect Claude to WordPress with Novamira (MCP Setup)", thumb: "/tutorials/G--WGTUge7I.jpg" },
  { id: "qNXsqlKbKPQ", views: 142, tag: "Tutorial", title: "How to Add GSAP Animations in WordPress with MotionKit (No Code)", thumb: "/tutorials/qNXsqlKbKPQ.jpg" },
  { id: "cgxecu8qOIE", views: 117, tag: "Tutorial", title: "Claude SEO Tutorial: How I Update WordPress Posts With 0 Clicks", thumb: "/tutorials/cgxecu8qOIE.jpg" },
  { id: "EZ2SMkBL8hY", views: 104, tag: "Intro", title: "Need a GTM Strategy for Your SaaS? Meet Nahid Komol", thumb: "/video/EZ2SMkBL8hY.jpg" },
  { id: "YCmEwZ9bDK4", views: 88, tag: "Walkthrough", title: "PreepX Walkthrough: Prepare, Practice and Get Hired with AI", thumb: "/tutorials/YCmEwZ9bDK4.jpg" },
];

export const topShorts: TopVideo[] = [
  { id: "y4OSJgEGS3U", views: 205, tag: "Short", title: "Everyone is building products, but who is the buyer?", thumb: "/shorts/y4OSJgEGS3U.jpg" },
  { id: "vUB6JFwolU4", views: 131, tag: "Short", title: "The biggest product marketing mistake nobody talks about", thumb: "/shorts/vUB6JFwolU4.jpg" },
  { id: "hm5QBwxjZEU", views: 66, tag: "Short", title: "How to clean up your Mac with Claude Code, 5 GB to 33 GB free", thumb: "/shorts/hm5QBwxjZEU.jpg" },
  { id: "u3dJGPh1GOM", views: 61, tag: "Short", title: "How to break into product marketing, do this for one week", thumb: "/shorts/u3dJGPh1GOM.jpg" },
  { id: "gMQaKaUzySE", views: 59, tag: "Short", title: "Auto zoom screen recorder for Chrome: zooms where you click", thumb: "/shorts/gMQaKaUzySE.jpg" },
  { id: "-EmvMjEcgGk", views: 54, tag: "Short", title: "Good vs great product marketers, the real difference", thumb: "/shorts/-EmvMjEcgGk.jpg" },
  { id: "ZZ6pYK8O9bI", views: 40, tag: "Short", title: "Customers do not buy features, they buy progress", thumb: "/shorts/ZZ6pYK8O9bI.jpg" },
  { id: "SdKsQVd-YWo", views: 26, tag: "Short", title: "Product Manager vs Product Marketer in 30 seconds", thumb: "/shorts/SdKsQVd-YWo.jpg" },
];

export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
