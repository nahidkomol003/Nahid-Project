/**
 * Pulls newly published posts from nahidkomol.com into src/content/posts.
 *
 * Why this drives a real browser instead of fetching:
 * the host runs Imunify360 bot protection, which answers curl, fetch and every
 * scripted client with a JavaScript challenge page. Nothing scripted gets past
 * it. Chrome does, because Chrome runs the challenge. So the import opens a
 * headless Chrome, lets the wall clear, and reads the WordPress API from inside
 * the page.
 *
 * Posts published without a featured image get a generated typographic cover in
 * the site's own palette and fonts, because the blog grid and the social
 * previews both expect an image and a hole looks broken.
 *
 * Run it with the `newposts` command rather than directly.
 */
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const SITE = "https://nahidkomol.com";
const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, "src", "content", "posts");
const FEATURED_DIR = path.join(ROOT, "public", "blog", "featured");
const PORT = 9333;
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36";

const CHROMES = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
];

/* ---------------------------------------------------------------- browser */

function findChrome() {
  const found = CHROMES.find((p) => fs.existsSync(p));
  if (!found) {
    console.error("\n✗ No Chrome found on this Mac.");
    console.error("  Install Google Chrome, then run 'newposts' again.\n");
    process.exit(1);
  }
  return found;
}

async function startChrome() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "pullposts-"));
  const child = spawn(
    findChrome(),
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${profile}`,
      "--window-size=1280,900",
      "about:blank",
    ],
    { stdio: "ignore", detached: false },
  );

  for (let i = 0; i < 40; i++) {
    await sleep(500);
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (res.ok) return { child, profile, version: await res.json() };
    } catch {
      // not listening yet
    }
  }
  child.kill();
  throw new Error("Chrome did not start");
}

function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    ws.onopen = () => resolve(ws);
    ws.onerror = (e) => reject(new Error(`devtools socket failed: ${e.message ?? e}`));
  });
}

function sender(ws) {
  let seq = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
    }
  };
  return (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const id = ++seq;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
}

async function newTab(send) {
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  await send("Page.enable", {}, sessionId);
  await send("Runtime.enable", {}, sessionId);
  await send("Network.enable", {}, sessionId);
  // The stock headless user agent announces itself and the wall reads it.
  await send(
    "Network.setUserAgentOverride",
    { userAgent: UA, acceptLanguage: "en-US,en;q=0.9", platform: "MacIntel" },
    sessionId,
  );
  return { targetId, sessionId };
}

async function evaluate(send, sessionId, expression, awaitPromise = false) {
  const { result, exceptionDetails } = await send(
    "Runtime.evaluate",
    { expression, returnByValue: true, awaitPromise },
    sessionId,
  );
  if (exceptionDetails) throw new Error(exceptionDetails.text ?? "evaluate failed");
  return result.value;
}

/** Navigates, then waits out the challenge instead of guessing a sleep. */
async function readPage(send, sessionId, url, waitMs = 60000) {
  await send("Page.navigate", { url }, sessionId);
  const deadline = Date.now() + waitMs;
  let body = "";
  while (Date.now() < deadline) {
    await sleep(1200);
    try {
      body = await evaluate(send, sessionId, "document.body ? document.body.innerText : ''");
    } catch {
      continue; // navigating
    }
    if (body && !body.includes("One moment") && !body.includes("being verified")) return body;
  }
  throw new Error(`could not get past the bot protection for ${url}`);
}

async function readJson(send, sessionId, url) {
  return JSON.parse(await readPage(send, sessionId, url));
}

/* ------------------------------------------------------------------ cover */

const THEME = {
  paper: "#0a0a0b",
  ink: "#f7f5f2",
  muted: "#a8a39c",
  line: "#2b2b30",
  accent: "#ff6a1f",
};

function decode(s) {
  return String(s)
    .replace(/&#8217;|&#039;|&#8216;/g, "’")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&#8211;/g, "–")
    .replace(/&#038;|&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&hellip;/g, "…")
    .replace(/&quot;/g, '"');
}

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function titleSize(title) {
  if (title.length <= 40) return 82;
  if (title.length <= 60) return 72;
  if (title.length <= 80) return 62;
  return 54;
}

function coverHtml(title, label, width, height) {
  const t = decode(title);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;800&family=Geist:wght@400;500&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${width}px;height:${height}px;overflow:hidden}
body{background:${THEME.paper};color:${THEME.ink};font-family:Geist,system-ui,sans-serif;
position:relative;display:flex;flex-direction:column;justify-content:flex-start;padding:74px 78px}
.grid{position:absolute;inset:0;opacity:.3;background-image:
linear-gradient(to right,${THEME.line} 1px,transparent 1px),
linear-gradient(to bottom,${THEME.line} 1px,transparent 1px);background-size:58px 58px;
mask-image:radial-gradient(ellipse 75% 65% at 22% 18%,black,transparent)}
.glow{position:absolute;top:-220px;right:-180px;width:720px;height:720px;border-radius:50%;
background:radial-gradient(circle,rgba(255,106,31,.30),rgba(255,106,31,0) 66%)}
.inner{position:relative;z-index:1}
.block{margin-top:auto}
.label{font-size:15px;font-weight:500;letter-spacing:.17em;text-transform:uppercase;color:${THEME.accent}}
h1{font-family:Archivo,sans-serif;font-weight:800;font-size:${titleSize(t)}px;line-height:1.04;
letter-spacing:-.032em;max-width:21ch;text-wrap:balance}
.rule{height:3px;width:82px;background:${THEME.accent};margin-bottom:26px}
.foot{position:relative;z-index:1;display:flex;align-items:baseline;justify-content:space-between;
border-top:1px solid ${THEME.line};padding-top:24px;margin-top:52px}
.name{font-family:Archivo,sans-serif;font-weight:600;font-size:24px;letter-spacing:-.02em}
.site{font-size:17px;color:${THEME.muted}}
</style></head><body>
<div class="grid"></div><div class="glow"></div>
<div class="inner"><p class="label">${escapeHtml(decode(label)).toUpperCase()}</p></div>
<div class="inner block"><div class="rule"></div><h1>${escapeHtml(t)}</h1></div>
<div class="foot"><span class="name">Nahid Komol</span><span class="site">nahidkomol.com</span></div>
</body></html>`;
}

async function renderCover(send, title, label, outPath) {
  const width = 1200;
  const height = 750; // 16:10, the exact crop the blog cards use
  const tmp = path.join(os.tmpdir(), `cover-${Date.now()}.html`);
  fs.writeFileSync(tmp, coverHtml(title, label, width, height));

  const { targetId, sessionId } = await newTab(send);
  try {
    await send(
      "Emulation.setDeviceMetricsOverride",
      { width, height, deviceScaleFactor: 2, mobile: false },
      sessionId,
    );
    await send("Page.navigate", { url: `file://${tmp}` }, sessionId);
    // Webfonts land after first paint; shooting early bakes in the fallback.
    for (let i = 0; i < 30; i++) {
      await sleep(400);
      if ((await evaluate(send, sessionId, "document.fonts && document.fonts.status === 'loaded'")) === true) break;
    }
    await sleep(600);
    const { data } = await send("Page.captureScreenshot", { format: "png" }, sessionId);
    fs.writeFileSync(outPath, Buffer.from(data, "base64"));
  } finally {
    await send("Target.closeTarget", { targetId }).catch(() => {});
    fs.rmSync(tmp, { force: true });
  }
}

/** Downloads a real featured image from inside the page, so it inherits the pass. */
async function downloadImage(send, sessionId, url, outPath) {
  const b64 = await evaluate(
    send,
    sessionId,
    `fetch(${JSON.stringify(url)}, { credentials: "include" })
       .then((r) => r.ok ? r.arrayBuffer() : Promise.reject(new Error("HTTP " + r.status)))
       .then((b) => { let s = ""; const u = new Uint8Array(b);
         for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); })`,
    true,
  );
  fs.writeFileSync(outPath, Buffer.from(b64, "base64"));
}

/* ------------------------------------------------------------------- main */

function existingSlugs() {
  if (!fs.existsSync(POSTS_DIR)) return new Set();
  return new Set(
    fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)),
  );
}

const started = await startChrome();
const ws = await connect(started.version.webSocketDebuggerUrl);
const send = sender(ws);
const added = [];
const covered = [];
const dashy = [];

try {
  const { sessionId } = await newTab(send);

  console.log("→ Checking nahidkomol.com for new posts...");
  const list = await readJson(
    send,
    sessionId,
    `${SITE}/wp-json/wp/v2/posts?per_page=100&orderby=date&order=desc&_fields=id,slug,date`,
  );

  const have = existingSlugs();
  const fresh = list.filter((p) => !have.has(p.slug));

  if (fresh.length === 0) {
    console.log(`✓ Nothing new. All ${list.length} posts are already on the site.`);
  } else {
    console.log(`→ Found ${fresh.length} new post${fresh.length === 1 ? "" : "s"}. Bringing them over...`);
    fs.mkdirSync(POSTS_DIR, { recursive: true });
    fs.mkdirSync(FEATURED_DIR, { recursive: true });

    for (const item of fresh) {
      const post = await readJson(
        send,
        sessionId,
        `${SITE}/wp-json/wp/v2/posts/${item.id}?_embed=wp:featuredmedia,wp:term`,
      );
      const media = (post._embedded?.["wp:featuredmedia"] ?? [{}])[0] ?? {};
      const terms = post._embedded?.["wp:term"] ?? [];
      const categories = terms
        .flat()
        .filter((t) => t?.taxonomy === "category")
        .map((t) => ({ name: t.name, slug: t.slug }));

      const slug = post.slug;
      let imageFile = `${slug}.png`;

      if (media.source_url) {
        const ext = (path.extname(new URL(media.source_url).pathname) || ".jpg").slice(1);
        imageFile = `${slug}.${ext}`;
        await downloadImage(send, sessionId, media.source_url, path.join(FEATURED_DIR, imageFile));
      } else {
        await renderCover(
          send,
          post.title.rendered,
          categories[0]?.name ?? "Nahid Komol",
          path.join(FEATURED_DIR, imageFile),
        );
        covered.push(slug);
      }

      const body = post.content.rendered;
      const dashes = (body.match(/&#8212;|&mdash;|—/g) ?? []).length;
      if (dashes) dashy.push({ slug, dashes });

      fs.writeFileSync(
        path.join(POSTS_DIR, `${slug}.json`),
        JSON.stringify({
          id: post.id,
          slug,
          date: post.date,
          title: post.title.rendered,
          excerpt: post.excerpt.rendered,
          content: body,
          categories,
          image: {
            url: `/blog/featured/${imageFile}`,
            alt: decode(media.alt_text || post.title.rendered),
            width: media.media_details?.width ?? 1200,
            height: media.media_details?.height ?? 750,
          },
        }),
      );
      added.push({ slug, title: decode(post.title.rendered), date: post.date.slice(0, 10) });
      console.log(`   ✓ ${decode(post.title.rendered).slice(0, 62)}`);
    }
  }
} finally {
  ws.close();
  started.child.kill();
  // Chrome keeps writing to its profile for a moment after the kill signal, so
  // a straight remove races it. A leftover temp dir is harmless either way.
  await sleep(800);
  try {
    fs.rmSync(started.profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch {
    // The OS clears its own temp directory.
  }
}

/* ---------------------------------------------------------------- summary */

if (added.length) {
  console.log(`\n✓ Added ${added.length} post${added.length === 1 ? "" : "s"}:`);
  for (const a of added) console.log(`    ${a.date}  ${a.title}`);

  if (covered.length) {
    console.log(
      `\n  ${covered.length} had no featured image on WordPress, so a cover was made for ${covered.length === 1 ? "it" : "them"}.`,
    );
  }
  if (dashy.length) {
    const total = dashy.reduce((n, d) => n + d.dashes, 0);
    console.log(`\n⚠ ${total} em dash${total === 1 ? "" : "es"} came across in the new text.`);
    console.log("  Ask Claude to clean them before publishing; replacing them");
    console.log("  correctly needs judgement, not find and replace.");
  }
  console.log("\nNext: run 'stage' to publish.\n");
}
