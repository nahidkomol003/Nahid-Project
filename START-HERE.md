# How this website works

You need three words. That's it.

| Type this | What happens |
|---|---|
| `npm run dev` | The site opens on your Mac at http://localhost:3001. Only you can see it. |
| `stage` | Publishes to https://revamp.nahidkomol.com, about a minute later. |

That's it. `stage` is the only command you need — it saves your work, checks the
site builds, and publishes to revamp.nahidkomol.com in one step.

Type them inside the project folder. Every project works the same way.

---

## Your normal day

Open Terminal and go to the project:

```
cd ~/Sites/<project-name>
npm run dev
```

Leave that running. Open http://localhost:3001 in your browser. Every time you (or Claude)
change something, the browser updates by itself. Nobody else can see any of this.

When it looks good and you want it published:

```
stage
```

That's the whole thing. It refuses to publish if the site is broken, so you
can't accidentally put a broken page on revamp.nahidkomol.com.

---

## The safety net

`stage` tests the site before sending anything.

If the site is broken, **nothing gets sent**, and you'll see a message like:

```
✗ The site has an error, so nothing was sent.
  The staging site is untouched — your team still sees the last working version.
```

Copy that error, paste it to Claude, ask it to fix it. Your team never sees a broken site.

---

## Starting a new project

One command, from anywhere:

```
new-site "Project Name"
```

That creates the folder, sets up everything in this file, and makes a private GitHub repo.
It finishes by printing a 4-step Vercel setup — do those once, then it's `stage`
forever.

---

## Words you'll see, in plain English

| Word | What it actually means |
|---|---|
| local | On your Mac only. Invisible to everyone else. |
| staging | A private practice website. Your team can see it, Google can't. |
| production / live | The real website the public sees. |
| branch | A copy of the site's files. `staging` is the practice copy, `main` is the live one. |
| commit | A save point, with a note about what changed. |
| push | Upload your save points so the website updates. |
| repo | The folder of your project, backed up on GitHub. |
| build | A test that the site works. Runs automatically before anything is sent. |
| deploy | Putting the site on the internet. Happens automatically after `stage`. |

---

## When something feels wrong

You cannot break the live site by typing the wrong thing. `stage` tests the site before
it publishes anything — if the site is broken, nothing is sent and
revamp.nahidkomol.com keeps showing the last working version. Everything is
reversible: every version is saved on GitHub.

If you're stuck, tell Claude what you typed and what it said back.

---

## Where to change the site's name

Open `src/lib/site.ts`. Change `name` and `description`. That fixes the browser tab title
and how the site looks when shared on social media.

Technical reference for connecting a real domain lives in `DEPLOY.md`.
