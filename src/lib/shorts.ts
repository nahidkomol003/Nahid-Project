/**
 * Short videos on product marketing.
 *
 * Titles and the channel were read from YouTube's own oEmbed record for each
 * id, so nothing here is a guess. Thumbnails were downloaded to public/shorts
 * rather than hotlinked, which keeps the page off YouTube's servers until a
 * viewer actually presses play.
 *
 * To add one: append the id and its title, and save <id>.jpg in public/shorts.
 */

export type Short = {
  id: string;
  title: string;
};

export const channel = "https://www.youtube.com/@nahidkomolofficial";

export const shorts: Short[] = [
  { id: "vUB6JFwolU4", title: "The biggest product marketing mistake nobody talks about" },
  { id: "y4OSJgEGS3U", title: "Everyone is building products, but who is the buyer?" },
];

export const shortUrl = (id: string) => `https://youtube.com/shorts/${id}`;
