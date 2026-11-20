/**
 * Short videos on product marketing.
 *
 * Titles and the channel were read from YouTube's own oEmbed record for each
 * id, so nothing here is a guess. Thumbnails were downloaded to public/shorts
 * rather than hotlinked, which keeps the page off YouTube's servers until a
 * viewer actually presses play.
 *
 * To add one: append the id and its title, and save <id>.jpg in public/shorts,
 * resized to 720x1280 to match the others.
 *
 * Finding the vertical frame, in the order worth trying:
 *  1. oardefault.jpg, a true 1080x1920 frame. Often 404s.
 *  2. oar2.jpg, the same thing under a different name. Try this before giving
 *     up: it has carried the full-bleed frame where oardefault did not.
 *  3. maxresdefault.jpg, which holds the vertical frame pillarboxed inside 16:9
 *     behind a darkened blur. Crop the centre 9:16 column out of it.
 */

export type Short = {
  id: string;
  title: string;
};

export const channel = "https://www.youtube.com/@nahidkomolofficial";

export const shorts: Short[] = [
  { id: "vUB6JFwolU4", title: "The biggest product marketing mistake nobody talks about" },
  { id: "y4OSJgEGS3U", title: "Everyone is building products, but who is the buyer?" },
  { id: "SdKsQVd-YWo", title: "Product Manager vs Product Marketer in 30 seconds" },
  { id: "-EmvMjEcgGk", title: "Good vs great product marketers, the real difference" },
  { id: "ZZ6pYK8O9bI", title: "Customers do not buy features, they buy progress" },
  { id: "u3dJGPh1GOM", title: "How to break into product marketing, do this for one week" },
  { id: "GszWQADYjt4", title: "Competitive analysis is not feature comparison" },
  { id: "MwtE77JWcOM", title: "Why customers leave your product, your feedback already told you" },
  { id: "faacgn8OQ3M", title: "Why your SaaS needs an explainer video" },
  { id: "FSOMg4f-1vw", title: "Stop buying traffic, fix your funnel first" },
  { id: "Q5KGH6pcWPg", title: "1,000 signups, only 10 paying, is that growth?" },
  { id: "yi_kBkOpbD4", title: "A free mentorship community for every industry" },
];

export const shortUrl = (id: string) => `https://youtube.com/shorts/${id}`;
