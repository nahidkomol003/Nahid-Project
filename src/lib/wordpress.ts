/**
 * Posts are read from files in src/content/posts, imported out of WordPress.
 *
 * This used to call the live WordPress REST API. That made every build depend
 * on nahidkomol.com being reachable, and when the host turned on bot
 * protection, builds silently produced a blog of 404 pages. The content now
 * lives in this repo, so the site builds whether WordPress is up or not.
 *
 * The exported names and shapes are unchanged, so pages did not need editing.
 */

import fs from "node:fs";
import path from "node:path";

export { formatDate } from "./format";

const POSTS_DIR = path.join(process.cwd(), "src", "content", "posts");
const FEATURED_DIR = path.join(process.cwd(), "public", "blog", "featured");
const IMAGE_EXTENSIONS = ["png", "jpg", "jpeg", "webp", "gif"] as const;

export type PostSummary = {
  id: number;
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  categories: { name: string; slug: string }[];
  image: { url: string; alt: string; width: number; height: number } | null;
};

export type Post = PostSummary & {
  content: string;
  readingMinutes: number;
  /** Personal, off-topic post. Still reachable by its URL, but kept out of search. */
  personal: boolean;
};

/**
 * Categories that are not product marketing: coffee, melatonin, quotations,
 * photography. They came over from the old WordPress blog. They are kept so
 * their URLs keep working, but they are left out of the blog index, the home
 * page, related posts and the sitemap, and they are noindexed, because a buyer
 * reading a product marketer's blog should not land on a health article, and
 * they dilute the site's topical focus.
 */
const PERSONAL_CATEGORIES = new Set(["life hack", "random thoughts"]);

function isPersonal(raw: StoredPost): boolean {
  return (raw.categories ?? []).some((c) => PERSONAL_CATEGORIES.has(toPlainText(c.name).toLowerCase()));
}

type StoredPost = {
  id: number;
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  content: string;
  categories: { name: string; slug: string }[];
  image: { url: string; alt: string; width: number; height: number } | null;
};

/** Strips tags and decodes the entities WordPress emits in titles and excerpts. */
export function toPlainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&#8217;|&#039;|&#8216;/g, "’")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, ",")
    .replace(/&#038;|&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&hellip;/g, "…")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    // Anything numeric the list above did not name, so a new entity from the
    // editor does not print as "&#8230;" on a card. The em dash is excluded
    // on purpose: it is handled above, turned into a comma, and decoding it
    // here would put it back.
    .replace(/&#(\d+);/g, (match, code) =>
      Number(code) === 8212 ? match : String.fromCodePoint(Number(code)),
    )
    .replace(/&#x([0-9a-f]+);/gi, (match, code) =>
      parseInt(code, 16) === 0x2014 ? match : String.fromCodePoint(parseInt(code, 16)),
    )
    .replace(/\s+/g, " ")
    .trim();
}

/** Featured images were downloaded per slug; find whichever extension landed. */
function localFeatured(slug: string): string | null {
  for (const ext of IMAGE_EXTENSIONS) {
    if (fs.existsSync(path.join(FEATURED_DIR, `${slug}.${ext}`))) {
      return `/blog/featured/${slug}.${ext}`;
    }
  }
  return null;
}

let cache: StoredPost[] | null = null;

function readAll(): StoredPost[] {
  if (cache) return cache;

  if (!fs.existsSync(POSTS_DIR)) {
    console.error(`No posts directory at ${POSTS_DIR}`);
    return [];
  }

  const posts = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".json"))
    .map((file) => JSON.parse(fs.readFileSync(path.join(POSTS_DIR, file), "utf8")) as StoredPost)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  cache = posts;
  return posts;
}

function summarise(raw: StoredPost): PostSummary {
  const local = localFeatured(raw.slug);

  return {
    id: raw.id,
    slug: raw.slug,
    date: raw.date,
    title: toPlainText(raw.title),
    excerpt: toPlainText(raw.excerpt),
    // WordPress stores names entity-encoded ("WordPress &amp; SaaS Growth");
    // rendering them raw printed "WordPress &AMP; SaaS Growth" on every card.
    categories: (raw.categories ?? []).map((c) => ({ ...c, name: toPlainText(c.name) })),
    image: local
      ? {
          url: local,
          alt: toPlainText(raw.image?.alt || raw.title),
          width: raw.image?.width ?? 1200,
          height: raw.image?.height ?? 675,
        }
      : null,
  };
}

export async function getPostSummaries(limit = 100): Promise<PostSummary[]> {
  return readAll()
    .filter((post) => !isPersonal(post))
    .slice(0, limit)
    .map(summarise);
}

export async function getAllSlugs(): Promise<string[]> {
  return readAll().map((post) => post.slug);
}

export async function getRelatedPosts(excludeSlug: string, limit = 3): Promise<PostSummary[]> {
  return readAll()
    .filter((post) => post.slug !== excludeSlug && !isPersonal(post))
    .slice(0, limit)
    .map(summarise);
}

export async function getPost(slug: string): Promise<Post | null> {
  const raw = readAll().find((post) => post.slug === slug);
  if (!raw) return null;

  const words = toPlainText(raw.content).split(" ").length;

  return {
    ...summarise(raw),
    content: raw.content,
    readingMinutes: Math.max(1, Math.round(words / 225)),
    personal: isPersonal(raw),
  };
}
