"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * The blocks that sit around a post: share, summarise elsewhere, the author
 * note and the closing call to action.
 */

const enc = encodeURIComponent;

/* ----------------------------------------------------------------- share */

const NETWORK_ICONS = {
  LinkedIn: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.76-2.05 4.02 0 4.76 2.65 4.76 6.1V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81V21H9V9Z" />
  ),
  X: (
    <path d="M17.53 3h3.2l-6.99 7.99L21.8 21h-5.7l-4.47-5.85L6.5 21H3.3l7.3-8.34L2.6 3h5.84l4.15 5.48L17.53 3Zm-1.12 16h1.77L7.68 4.82H5.78L16.41 19Z" />
  ),
  Facebook: (
    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
  ),
  WhatsApp: (
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.02.24-3.44-.72-2.92-1.15-4.75-4.2-4.9-4.4-.14-.2-1.15-1.53-1.15-2.92 0-1.39.73-2.07 1-2.36.24-.26.53-.32.72-.32.19 0 .39 0 .55.01.19.01.44-.07.68.53.24.6.82 2.06.89 2.2.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.29.75 1.25 1.61 2.02 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.72.82 2.02.97.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
  ),
} as const;

const iconClass =
  "grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-[color:var(--accent-ink)] focus-visible:-translate-y-0.5 focus-visible:border-accent focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const pillClass =
  "inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-[12.5px] font-medium text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0";

/**
 * Article sharing. Unlike the quote sharing on Product Thinking, a post is a
 * link: the point is to send someone to the piece, so the URL travels with it.
 */
export function ArticleShare({
  title,
  url,
  compact = false,
}: {
  title: string;
  url: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const [canCopy, setCanCopy] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanCopy(typeof navigator !== "undefined" && !!navigator.clipboard);
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const targets = [
    { name: "LinkedIn" as const, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { name: "X" as const, href: `https://x.com/intent/post?text=${enc(title)}&url=${enc(url)}` },
    { name: "Facebook" as const, href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { name: "WhatsApp" as const, href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
  ];

  return (
    <div className={`flex flex-wrap items-center gap-2 ${compact ? "" : "mt-4"}`}>
      {!compact && <span className="label mr-1 text-faint">Share</span>}
      {targets.map((t) => (
        <a
          key={t.name}
          href={t.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share "${title}" on ${t.name}`}
          title={`Share on ${t.name}`}
          className={iconClass}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[15px] w-[15px]" fill="currentColor">
            {NETWORK_ICONS[t.name]}
          </svg>
        </a>
      ))}

      {canCopy && (
        <button
          type="button"
          className={pillClass}
          aria-label="Copy a link to this post"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(url);
              setCopied(true);
            } catch {
              // A blocked clipboard is not worth an error state.
            }
          }}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-[14px] w-[14px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {copied ? (
              <path d="m5 13 4 4L19 7" />
            ) : (
              <>
                <rect x="9" y="9" width="12" height="12" rx="2" />
                <path d="M5 15V5a2 2 0 0 1 2-2h10" />
              </>
            )}
          </svg>
          <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
        </button>
      )}

      {canShare && (
        <button
          type="button"
          className={pillClass}
          aria-label="Share this post somewhere else"
          onClick={async () => {
            try {
              await navigator.share({ title, url });
            } catch {
              // Sheet dismissed.
            }
          }}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-[14px] w-[14px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3v12M12 3 8 7M12 3l4 4" />
            <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
          </svg>
          More
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------- summarise */

/**
 * Hands the post to an assistant to summarise or interrogate.
 *
 * Each link opens that tool with the question already typed. The assistant then
 * fetches the URL itself, so this only returns a real summary once the site is
 * publicly crawlable.
 */
export function SummariseWithAI({ title, url }: { title: string; url: string }) {
  const ask = `Read and summarise this article in 5 bullet points, then list anything it gets wrong or leaves out: ${url}`;

  const tools = [
    { name: "ChatGPT", href: `https://chatgpt.com/?q=${enc(ask)}` },
    { name: "Claude", href: `https://claude.ai/new?q=${enc(ask)}` },
    { name: "Perplexity", href: `https://www.perplexity.ai/search?q=${enc(ask)}` },
    // udm=50 is Google's AI Mode.
    { name: "Google AI Mode", href: `https://www.google.com/search?udm=50&q=${enc(ask)}` },
  ];

  return (
    <section
      aria-label="Summarise this article with an AI assistant"
      className="mt-14 rounded-xl border border-line bg-sunk p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div>
          <p className="label text-accent">Read it your way</p>
          <h2 className="mt-1.5 text-[17px] font-semibold tracking-tight">
            Summarise this with AI
          </h2>
        </div>
        <p className="max-w-sm text-[13.5px] leading-relaxed text-muted">
          Opens with the question already written. Ask it to argue back.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {tools.map((tool) => (
          <a
            key={tool.name}
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[13.5px] font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {tool.name}
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-3.5 w-3.5 opacity-60"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
            <span className="sr-only">, opens in a new tab</span>
          </a>
        ))}
      </div>

      <p className="sr-only">Article: {title}</p>
    </section>
  );
}

/* ---------------------------------------------------------------- author */

export function AuthorCard({
  name,
  role,
  bio,
  avatar,
  linkedin,
  credentials,
}: {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin: string;
  credentials: string[];
}) {
  return (
    <section
      aria-label={`About ${name}`}
      className="mt-14 rounded-xl border border-line bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:gap-6">
        <Image
          src={avatar}
          alt={name}
          width={128}
          height={128}
          sizes="72px"
          className="h-16 w-16 shrink-0 rounded-full border border-line object-cover sm:h-[72px] sm:w-[72px]"
        />
        <div className="min-w-0">
          <p className="label text-faint">Written by</p>
          <h2 className="mt-1 text-[18px] font-semibold tracking-tight">{name}</h2>
          <p className="mt-0.5 text-[14px] text-accent">{role}</p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{bio}</p>

          <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-2">
            {credentials.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line px-2.5 py-1 text-[12px] text-muted"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] font-medium">
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent transition-opacity hover:opacity-75"
            >
              LinkedIn
            </a>
            <Link href="/product-thinking" className="text-accent transition-opacity hover:opacity-75">
              Product Thinking
            </Link>
            <Link href="/portfolio" className="text-accent transition-opacity hover:opacity-75">
              Portfolio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- CTA */

export function ArticleCTA({ email }: { email: string }) {
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`group relative mt-16 overflow-hidden rounded-2xl border border-line bg-ink p-7 text-paper transition-all duration-700 ease-out motion-reduce:transition-none sm:p-10 ${
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      {/* Slow drifting wash, so the card has life without animating text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full opacity-70 blur-2xl transition-transform duration-[1200ms] ease-out group-hover:scale-110 motion-reduce:transition-none"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent) 55%, transparent), transparent 68%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_60%_70%_at_20%_20%,black,transparent)]"
      />

      <div className="relative max-w-xl">
        <p className="label" style={{ color: "color-mix(in srgb, var(--paper) 62%, transparent)" }}>
          Your move
        </p>
        <h2 className="font-display mt-3 text-[26px] font-extrabold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[34px]">
          Reading about growth is not growth.
        </h2>
        <p
          className="mt-4 text-[15.5px] leading-relaxed"
          style={{ color: "color-mix(in srgb, var(--paper) 72%, transparent)" }}
        >
          If something here applies to your product, tell me what you are stuck
          on. I will tell you straight whether I can help, and what I would do
          first.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${email}?subject=${enc("About your article")}`}
            className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-[14px] font-semibold text-ink transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            Email me
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          {/* Deliberately not /digital-services: that page is kept out of
              Google, and a link from every indexed post would surface it. */}
          <Link
            href="/portfolio"
            className="rounded-full border px-5 py-2.5 text-[14px] font-medium transition-colors duration-200"
            style={{
              borderColor: "color-mix(in srgb, var(--paper) 30%, transparent)",
              color: "color-mix(in srgb, var(--paper) 85%, transparent)",
            }}
          >
            See the work
          </Link>
        </div>
      </div>
    </div>
  );
}
