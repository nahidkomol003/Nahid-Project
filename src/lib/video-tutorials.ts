/**
 * Video tutorials Nahid scripted and produced.
 *
 * They are kept in two lists because where a video is published is the whole
 * claim being made. `videoTutorials` went out on the client's own channel,
 * under their name. `ownChannelTutorials` are on his. Mixing them would make
 * the section's own heading untrue, so the page shows them separately.
 *
 * Titles and channels were read from YouTube's oEmbed record for each id, so
 * nothing here is typed from memory. Thumbnails live in public/tutorials at
 * 960x540 rather than being hotlinked, so the page does not call YouTube until
 * someone presses play.
 *
 * To add one: append the id, title and brand to the right list, then save
 * <id>.jpg alongside at 960x540.
 */

export type VideoTutorial = {
  id: string;
  title: string;
  /** The product the tutorial teaches. For the client list it is also the channel. */
  brand: string;
  /** A post on this site covering the same ground, where one exists. */
  readMore?: { href: string; label: string };
};

export const videoTutorials: VideoTutorial[] = [
  {
    id: "KZJ9fmXL2Uo",
    title: "WordPress Server Management Tool: How to Get Started with FlyWP",
    brand: "FlyWP",
  },
  {
    id: "cwbFe0ZTYmI",
    title: "How to Create a Website with DigitalOcean using FlyWP",
    brand: "FlyWP",
  },
  {
    id: "Vc2chtcGLDU",
    title: "How to Get Started with Eventin in Minutes",
    brand: "Themewinter",
  },
  {
    id: "ywG4AxRFS3g",
    title: "How To Use Advanced Google Map on Your Elementor Site",
    brand: "HappyAddons",
  },
  {
    id: "aTZt34c_0wA",
    title: "How to Design Your Comparison Table with Happy Elementor Addons",
    brand: "HappyAddons",
  },
  {
    id: "A_9BPIETqiw",
    title: "How to Set Up Social Login with Twitter using WP User Frontend Pro",
    brand: "weDevs",
  },
  {
    id: "Z5kZtpoQXdg",
    title: "How to Add BuddyPress Module Profile Fields with WP User Frontend Pro",
    brand: "weDevs",
  },
];

/**
 * Published on Nahid's own channel. Same job, products he works on, but the
 * byline is his rather than the client's.
 */
export const ownChannelTutorials: VideoTutorial[] = [
  {
    id: "qNXsqlKbKPQ",
    title: "How to Add GSAP Animations in WordPress with MotionKit (No Code)",
    brand: "MotionKit",
  },
  {
    // YouTube's own title ends with a stray colon. Trimmed here so it does not
    // render as "(MCP Setup):" mid-card.
    id: "G--WGTUge7I",
    title: "How to Connect Claude to WordPress with Novamira (MCP Setup)",
    brand: "Novamira",
    readMore: {
      href: "/blog/connect-claude-to-wordpress-novamira",
      label: "Read the written version",
    },
  },
  {
    id: "vHj35eFncwU",
    title: "How a Product Marketer Audits Landing Page UX Copy: FuseBase Teardown",
    brand: "FuseBase",
  },
  {
    id: "YCmEwZ9bDK4",
    title: "PreepX Walkthrough: Prepare, Practice and Get Hired with AI",
    brand: "PreepX",
  },
  {
    id: "aeuprYHMKYk",
    title: "Is This Image AI? I tested Google's SynthID Detector on 4 images",
    brand: "SynthID",
  },
  {
    id: "KOP0FPCR6FQ",
    title: "Stop Mass Applying: How to Use HireKey to Land the Right Job",
    brand: "HireKey",
    readMore: {
      href: "/blog/hirekey-review",
      label: "Read the written review",
    },
  },
  {
    id: "C2IAYsxi9go",
    title: "FramioCam: Free Chrome Screen Recorder with Auto Zoom on Every Click",
    brand: "FramioCam",
  },
];

/**
 * Talks rather than tutorials: the long-form versions of what the shorts argue
 * in sixty seconds. Shown on /product-thinking, under the shorts row.
 *
 * `brand` carries the topic here, since there is no client channel to name.
 */
export const videoTalks: VideoTutorial[] = [
  {
    id: "PM6I492AM2U",
    title: "The PMM Playbook: Position, Launch, Scale",
    brand: "Product marketing",
  },
  {
    id: "m8eQLQt5T5I",
    title: "Why Your SaaS Needs an Explainer Video, a 60 second breakdown",
    brand: "SaaS",
  },
  {
    id: "mGVtcIzSfaI",
    title: "Is WordPress Dying? A future estimation, and how to rescue it",
    brand: "WordPress",
  },
];

export const videoUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
