# Staging — the URL the team watches

While the real domain is unattached, the Vercel URL *is* staging. One stable link,
auto-updating on every push to `main`. No second environment to maintain.

## One-time setup

### 1. Push to GitHub

Create an empty repo (github.com/new — **private**, no README, no .gitignore), then:

```bash
cd /Users/nahid/Downloads/nextjs-site
git remote add origin git@github.com:<user>/<repo>.git
git push -u origin main
```

### 2. Import into Vercel

1. vercel.com → Add New → Project → import the repo.
2. Framework preset: Next.js (auto-detected). Leave build settings alone.
3. Environment Variables — set for **all** environments:
   - `NEXT_PUBLIC_SITE_URL=https://<project>.vercel.app`
   - `NEXT_PUBLIC_SITE_INDEXABLE=false`
4. Deploy. You get `https://<project>.vercel.app` — that's the team link.

Update `NEXT_PUBLIC_SITE_URL` to the real domain only when you attach it, and flip
`NEXT_PUBLIC_SITE_INDEXABLE=true` at the same time. Not before.

## Who can see it

Vercel's Deployment Protection (Project → Settings → Deployment Protection) decides this:

- **Off** — anyone with the URL sees it. Simplest for a remote team. Safe enough here
  because `robots.txt` returns `Disallow: /` while `NEXT_PUBLIC_SITE_INDEXABLE=false`,
  so it can't be indexed. Don't put real customer data on it.
- **Vercel Authentication** — viewers must be logged-in members of the Vercel team.
  Means inviting each teammate to the project. Check what your plan allows.
- **Password Protection** — one shared password, no accounts needed. Paid tier.

Pick based on whether your teammates already have Vercel accounts. Verify the options in
the dashboard — the plan gating changes.

## Daily loop

```bash
git add -A
git commit -m "what changed"
git push
```

Push → Vercel builds → same URL updates in ~1 minute. The team refreshes, nothing to send.

## Review branches (optional, useful)

Any branch that isn't `main` gets its own throwaway preview URL:

```bash
git checkout -b hero-redesign
git push -u origin hero-redesign
```

Vercel comments the preview link on the PR. Use this when you want feedback on one change
without disturbing the main staging link.

## When the domain goes live

`main` stops meaning "staging." At that point:

1. Attach the domain to `main` (see `DEPLOY.md`).
2. `git checkout -b staging && git push -u origin staging`
3. Vercel → Settings → Domains → assign `staging.<yourdomain>.com` to the `staging` branch.
4. Work merges `staging` → `main` from then on.

## Alternatives

- **Netlify** — official Next.js runtime, same GitHub-import flow. Fine if you already use it.
- **Cloudflare Pages** — needs the `@opennextjs/cloudflare` adapter for SSR. More friction; skip
  unless you're already on Cloudflare.
- **Your VPS / xCloud** — a `staging.<domain>` vhost running `npm start` behind nginx. Do this
  only if the site needs to sit next to existing infrastructure. Otherwise it's manual work
  Vercel does for free.
- **Tunnel to localhost** (`npx cloudflared tunnel --url http://localhost:3000`) — a link to
  your running dev server. Good for a 10-minute live look on a call. Dies when you close the
  laptop. Not staging.
