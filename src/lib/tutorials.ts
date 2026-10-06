import { library, type LibraryItem } from "./library";

/**
 * Product tutorials, derived from the published library rather than kept as a
 * second list, so adding a piece to library.ts is the only thing anyone has to
 * do and the two can never drift apart.
 *
 * What counts as a tutorial here: a piece that walks someone through doing one
 * specific thing with a product. That is a "How to" title, a numbered steps
 * title, or anything published under a documentation path. A client's own
 * "user guide" or "tutorials" category is deliberately not enough on its own,
 * because those sections carry opinion pieces and roundups too, and calling
 * those tutorials would overstate the number.
 */

const HOW_TO = /^how to /i;
const STEPS = /\b(step[- ]by[- ]step|easy steps|simple steps|in \d+ steps)\b/i;
const DOC_PATH = /\/(docs|documentation)\//i;

export function isTutorial(item: LibraryItem): boolean {
  return HOW_TO.test(item.title) || STEPS.test(item.title) || DOC_PATH.test(item.url);
}

export const tutorials: LibraryItem[] = library
  .filter(isTutorial)
  .sort((a, b) => a.brand.localeCompare(b.brand) || a.title.localeCompare(b.title));

/** Brands with at least one tutorial, most first, for the filter row. */
export const tutorialBrands: { name: string; count: number }[] = Object.entries(
  tutorials.reduce<Record<string, number>>((acc, item) => {
    acc[item.brand] = (acc[item.brand] ?? 0) + 1;
    return acc;
  }, {}),
)
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([name, count]) => ({ name, count }));

export const tutorialCount = tutorials.length;
