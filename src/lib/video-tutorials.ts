/**
 * Video tutorials Nahid scripted and produced for client brands.
 *
 * Every one of these is published on the client's own YouTube channel, not on
 * his, which is the point: the work shipped under their name. Titles and
 * channels were read from YouTube's oEmbed record for each id, so nothing here
 * is typed from memory. Thumbnails live in public/tutorials rather than being
 * hotlinked, so the page does not call YouTube until someone presses play.
 *
 * To add one: append the id, title and brand, then save <id>.jpg alongside.
 */

export type VideoTutorial = {
  id: string;
  title: string;
  /** The channel it is published on, which is the client's. */
  brand: string;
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

export const videoUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
