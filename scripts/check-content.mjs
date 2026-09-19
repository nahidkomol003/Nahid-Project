/**
 * Fails the build if the blog content has gone missing.
 *
 * Reason this exists: when posts were fetched from the live WordPress API, a
 * blocked host produced a blog of 404 pages and the build still exited 0 — so
 * `stage` happily shipped it. Content problems must break the build loudly.
 */
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "src", "content", "posts");

// New projects from the template have no blog content; that is fine.
if (!fs.existsSync(dir)) process.exit(0);

const posts = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));

if (posts.length === 0) {
  console.error("\n✗ No blog posts found in src/content/posts.");
  console.error("  Refusing to build a site with an empty blog.\n");
  process.exit(1);
}

const empty = posts.filter((f) => {
  try {
    return !(JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")).content || "").trim();
  } catch {
    return true;
  }
});

if (empty.length > 0) {
  console.error(`\n✗ ${empty.length} post file(s) have no article body:`);
  empty.slice(0, 5).forEach((f) => console.error(`    ${f}`));
  process.exit(1);
}

console.log(`✓ ${posts.length} posts present, all with article bodies.`);
