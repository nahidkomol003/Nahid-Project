#!/usr/bin/env node
/**
 * `stage` — the one command that puts the site live.
 *
 * Build, commit, push, then watch revamp.nahidkomol.com until the change is
 * actually serving. It does not print "done" until the live site has changed,
 * because a green push is not a published page.
 *
 * Usage:  stage "what changed"
 */

import { execSync, execFileSync } from "node:child_process";

const SITE = "https://revamp.nahidkomol.com";
const BRANCH = "main";               // the branch Vercel serves
const TIMEOUT_MS = 8 * 60 * 1000;    // give a cold build room

const message = process.argv.slice(2).join(" ").trim();
if (!message) {
  console.error('Say what changed:  stage "Add the pricing section"');
  process.exit(1);
}

const run = (cmd) => execSync(cmd, { stdio: "inherit" });
const read = (cmd) => execSync(cmd, { encoding: "utf8" }).trim();

const step = (n, text) => console.log(`\n[${n}/4] ${text}`);

// 1. Never publish something that does not compile.
step(1, "Building");
run("npm run build");

// 2. Commit whatever changed. Nothing to commit is not an error: it usually
//    means a retry after a failed push.
step(2, "Committing");
const dirty = read("git status --porcelain");
if (dirty) {
  run("git add -A");
  execFileSync("git", ["commit", "-m", message], { stdio: "inherit" });
} else {
  console.log("Nothing new to commit, publishing what is already committed.");
}

// 3. Push to the branch Vercel actually serves.
step(3, `Pushing to ${BRANCH}`);
const sha = read("git rev-parse --short HEAD");
run(`git push origin HEAD:${BRANCH}`);

// 4. Wait for the live site to serve the new build.
step(4, "Waiting for the live site");
const before = await buildId();
const started = Date.now();
let published = false;

while (Date.now() - started < TIMEOUT_MS) {
  await sleep(10_000);
  const now = await buildId();
  if (now && now !== before) {
    published = true;
    break;
  }
  process.stdout.write(".");
}
console.log("");

if (published) {
  console.log(`\nLive: ${SITE}   (${sha} — ${message})`);
} else {
  console.log(`\nPushed ${sha}, but the live site has not changed yet.`);
  console.log(`Check the build at https://vercel.com, then reload ${SITE}`);
  process.exit(1);
}

/** Next stamps every build with its own id, so this changes only on a deploy. */
async function buildId() {
  try {
    const res = await fetch(`${SITE}/?cachebust=${Date.now()}`, {
      cache: "no-store",
      headers: { "cache-control": "no-cache" },
    });
    const html = await res.text();
    return html.match(/"buildId":"(.*?)"/)?.[1] ?? html.match(/\/_next\/static\/([^/]+)\//)?.[1] ?? null;
  } catch {
    return null;
  }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
