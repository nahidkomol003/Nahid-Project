import { toPlainText } from "./wordpress";

/**
 * Prepares WordPress article HTML for the site's own reading layout.
 *
 * Four jobs, all done once on the server at build time rather than in the
 * browser on every view:
 *
 *  1. Give every h2 and h3 a stable id. Only 389 of 870 headings arrived with
 *     one, and the table of contents cannot link to a heading it cannot name.
 *  2. Collect those headings into a contents tree.
 *  3. Wrap tables so they scroll inside their own box on a phone instead of
 *     stretching the column. 21 of 42 posts have a table.
 *  4. Drop the table of contents block a few posts carry from the editor, now
 *     that the page renders its own.
 */

export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type PreparedArticle = {
  html: string;
  toc: TocItem[];
};

/** Heading text to anchor id. Mirrors what WordPress generates, so the ids that already exist keep working. */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9ঀ-৿]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/, "");
}

const HEADING = /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi;
const ID_ATTR = /\sid=["']([^"']+)["']/i;
// A few posts carry the editor's own contents block; the page renders its own now.
const EDITOR_TOC = /<nav[^>]*class=["'][^"']*wp-block-stackable-table-of-contents[^"']*["'][\s\S]*?<\/nav>/gi;
const TABLE = /<table([\s\S]*?)<\/table>/gi;

export function prepareArticle(rawHtml: string): PreparedArticle {
  let html = rawHtml.replace(EDITOR_TOC, "");

  const toc: TocItem[] = [];
  const used = new Set<string>();

  html = html.replace(HEADING, (match, level: string, attrs: string, inner: string) => {
    const text = toPlainText(inner);
    if (!text) return match;

    const existing = attrs.match(ID_ATTR)?.[1];
    let id = existing || slugify(text) || `section-${toc.length + 1}`;

    // Two headings can share wording; ids cannot, or the link jumps to the first.
    if (used.has(id)) {
      let n = 2;
      while (used.has(`${id}-${n}`)) n += 1;
      id = `${id}-${n}`;
    }
    used.add(id);

    toc.push({ id, text, level: Number(level) as 2 | 3 });

    const cleaned = attrs.replace(ID_ATTR, "");
    return `<h${level}${cleaned} id="${id}">${inner}</h${level}>`;
  });

  // The wrapper is what scrolls, so the table keeps normal table layout inside it.
  html = html.replace(TABLE, (match) => `<div class="table-scroll" data-lenis-prevent-horizontal><table${match.slice(6)}</div>`);

  return { html, toc };
}
