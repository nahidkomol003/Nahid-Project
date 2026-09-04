/**
 * Reads posts from the existing WordPress site.
 *
 * The host (LiteSpeed + Imunify) returns 403 to requests without a browser
 * User-Agent, which would silently break every build on a server. Every request
 * from here therefore carries one.
 */

const WP_URL = (process.env.WORDPRESS_API_URL ?? "https://nahidkomol.com").replace(/\/+$/, "");

const BROWSER_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// Posts are re-read hourly, so publishing in WordPress still reaches the site.
const REVALIDATE_SECONDS = 3600;

/** A post as it appears in a listing — no article body, so listings stay small. */
export type PostSummary = {
  id: number;
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  categories: { name: string; slug: string }[];
  image: { url: string; alt: string; width: number; height: number } | null;
};

/** A single post with its full body. Only ever fetched one at a time. */
export type Post = PostSummary & {
  content: string;
  readingMinutes: number;
};

// Listings ask for these fields only. "_links" must be included or WordPress
// drops "_embedded", losing featured images and categories.
const SUMMARY_FIELDS = "id,slug,date,title,excerpt,_links";
const EMBEDS = "wp:featuredmedia,wp:term";

type WpMedia = {
  source_url?: string;
  alt_text?: string;
  media_details?: { width?: number; height?: number };
};

type WpTerm = { name?: string; slug?: string; taxonomy?: string };

type WpPost = {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content?: { rendered: string };
  _embedded?: {
    "wp:featuredmedia"?: WpMedia[];
    "wp:term"?: WpTerm[][];
  };
};

async function wpFetch<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${WP_URL}/wp-json/wp/v2/${path}`, {
      headers: { "User-Agent": BROWSER_UA, Accept: "application/json" },
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      console.error(`WordPress responded ${response.status} for /${path}`);
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    console.error(`Could not reach WordPress for /${path}:`, error);
    return null;
  }
}

/** Strips tags and decodes the entities WordPress emits in titles and excerpts. */
export function toPlainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&#8217;|&#039;|&#8216;/g, "’")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&#038;|&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&hellip;/g, "…")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function summarise(raw: WpPost): PostSummary {
  const media = raw._embedded?.["wp:featuredmedia"]?.[0];
  const terms = raw._embedded?.["wp:term"]?.flat() ?? [];

  return {
    id: raw.id,
    slug: raw.slug,
    date: raw.date,
    title: toPlainText(raw.title.rendered),
    excerpt: toPlainText(raw.excerpt.rendered),
    categories: terms
      .filter((t) => t.taxonomy === "category" && t.slug && t.name)
      .map((t) => ({ name: toPlainText(t.name!), slug: t.slug! })),
    image: media?.source_url
      ? {
          url: media.source_url,
          alt: toPlainText(media.alt_text || raw.title.rendered),
          width: media.media_details?.width ?? 1200,
          height: media.media_details?.height ?? 675,
        }
      : null,
  };
}

/** Every post, without bodies. Used by the blog index and the homepage. */
export async function getPostSummaries(limit = 100): Promise<PostSummary[]> {
  const raw = await wpFetch<WpPost[]>(
    `posts?per_page=${limit}&orderby=date&order=desc&_embed=${EMBEDS}&_fields=${SUMMARY_FIELDS}`,
  );
  return raw ? raw.map(summarise) : [];
}

/** Slugs only — the smallest possible response, for build-time route generation. */
export async function getAllSlugs(): Promise<string[]> {
  const raw = await wpFetch<{ slug: string }[]>("posts?per_page=100&_fields=slug");
  return raw ? raw.map((p) => p.slug) : [];
}

/**
 * A handful of other posts to show beneath an article. Deliberately fetches a
 * few rather than all of them: this runs once per post page at build time.
 */
export async function getRelatedPosts(excludeSlug: string, limit = 3): Promise<PostSummary[]> {
  const raw = await wpFetch<WpPost[]>(
    `posts?per_page=${limit + 1}&orderby=date&order=desc&_embed=${EMBEDS}&_fields=${SUMMARY_FIELDS}`,
  );
  if (!raw) return [];
  return raw.map(summarise).filter((p) => p.slug !== excludeSlug).slice(0, limit);
}

/** One post, with its full body. */
export async function getPost(slug: string): Promise<Post | null> {
  const raw = await wpFetch<WpPost[]>(
    `posts?slug=${encodeURIComponent(slug)}&_embed=${EMBEDS}`,
  );
  if (!raw || raw.length === 0) return null;

  const post = raw[0];
  const words = toPlainText(post.content?.rendered ?? "").split(" ").length;

  return {
    ...summarise(post),
    content: post.content?.rendered ?? "",
    readingMinutes: Math.max(1, Math.round(words / 225)),
  };
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
