# Moving this site to the live domain

Local first, domain last. Nothing here touches DNS until the build is green and the
production URL is set.

## 1. Local dev

```bash
cd /Users/nahid/Downloads/nextjs-site
npm run dev        # http://localhost:3000
npm run build      # must pass before any deploy
npm start          # serves the production build locally on :3000
```

`npm run build` is the gate. If it fails locally it fails on the host.

## 2. Before deploying

- [ ] `src/lib/site.ts` — real `name` and `description`
- [ ] `src/app/sitemap.ts` — every route listed
- [ ] `src/app/favicon.ico` replaced
- [ ] `npm run build` passes with no errors
- [ ] `npm run lint` clean

## 3. Push to a repo

```bash
git add -A
git commit -m "Initial site build"
git remote add origin git@github.com:<user>/<repo>.git
git push -u origin main
```

`.env.local` is gitignored — real values go in the host's dashboard, never in the repo.

## 4. Deploy — pick one

### Vercel (default for Next.js — SSR, ISR, image optimization all work)

1. vercel.com → Add New → Project → import the repo.
2. Framework preset: Next.js. Build command and output dir: leave as detected.
3. Environment Variables (Production):
   - `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`
   - `NEXT_PUBLIC_SITE_INDEXABLE=true`
4. Deploy. Test on the `*.vercel.app` URL first.
5. Project → Settings → Domains → add `yourdomain.com` and `www.yourdomain.com`.
6. At the registrar, point DNS at what Vercel shows:
   - apex `yourdomain.com` → A record `76.76.21.21`
   - `www` → CNAME `cname.vercel-dns.com`
   (Use the exact values in Vercel's dialog — they change; do not trust these from memory.)
7. Wait for propagation (minutes to a few hours), confirm the SSL cert is issued, then
   set the redirect direction you want (apex → www, or www → apex). Pick one and keep it.

### Your own VPS / xCloud (Node process behind nginx)

```bash
npm ci
npm run build
npm start            # or: pm2 start npm --name site -- start
```

nginx proxies `:3000`, certbot issues the cert. Set `NEXT_PUBLIC_SITE_URL` and
`NEXT_PUBLIC_SITE_INDEXABLE=true` in the process env — not in a committed file.

### Static host (only if the site stays fully static)

Add `output: "export"` to `next.config.ts`, run `npm run build`, upload `out/`.
This kills SSR, ISR, route handlers, and `next/image` optimization. Don't pick it
unless the site is genuinely static.

## 5. After the domain is live

- [ ] `https://yourdomain.com/robots.txt` allows crawling (not `Disallow: /`)
- [ ] `https://yourdomain.com/sitemap.xml` lists real URLs on the live domain, not localhost
- [ ] `curl -I https://yourdomain.com` → 200, and http → https redirects
- [ ] One canonical host only — the other 301s to it
- [ ] Google Search Console: add the property, submit the sitemap
- [ ] Analytics installed

## Cutover note if a site already lives on that domain

Map the old URLs before switching DNS. Every old URL either keeps its path or gets a
301 to its new one. Export the old URL list from Search Console or a crawl, add the
redirects in `next.config.ts` (`redirects()`), verify them on the preview URL, then
switch DNS. Skipping this is how rankings get dropped.
