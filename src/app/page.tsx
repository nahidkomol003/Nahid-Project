import { siteConfig } from "@/lib/site";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
        Local dev — {siteConfig.url}
      </p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {siteConfig.name}
      </h1>
      <p className="text-neutral-600 dark:text-neutral-400">
        Scaffold is running. Start building in{" "}
        <code className="font-mono text-sm">src/app/page.tsx</code> and set the
        real name, description, and domain in{" "}
        <code className="font-mono text-sm">src/lib/site.ts</code>.
      </p>
      <ul className="space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
        <li>
          <code className="font-mono">src/app/layout.tsx</code> — global
          metadata, fonts, shell
        </li>
        <li>
          <code className="font-mono">src/app/sitemap.ts</code> — add each new
          route here
        </li>
        <li>
          <code className="font-mono">DEPLOY.md</code> — steps to move this to
          the live domain
        </li>
      </ul>
    </main>
  );
}
