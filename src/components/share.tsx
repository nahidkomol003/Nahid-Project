"use client";

import { useEffect, useState } from "react";

/**
 * Share controls for a single note on the Product Thinking page.
 *
 * The three named networks are plain links so they work without JavaScript and
 * can be opened in a new tab by the reader's own habits (middle click, cmd
 * click). Copy and the native share sheet need JS, so they are rendered only
 * once the browser has confirmed it supports them.
 */

type ShareProps = {
  /** Note headline, used as the pre-filled share text. */
  title: string;
  /** Absolute permalink to this note. Relative URLs break every share target. */
  url: string;
};

const enc = encodeURIComponent;

function targets(title: string, url: string) {
  return [
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`,
      icon: (
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.76-2.05 4.02 0 4.76 2.65 4.76 6.1V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81V21H9V9Z" />
      ),
    },
    {
      name: "X",
      href: `https://x.com/intent/post?text=${enc(title)}&url=${enc(url)}`,
      icon: (
        <path d="M17.53 3h3.2l-6.99 7.99L21.8 21h-5.7l-4.47-5.85L6.5 21H3.3l7.3-8.34L2.6 3h5.84l4.15 5.48L17.53 3Zm-1.12 16h1.77L7.68 4.82H5.78L16.41 19Z" />
      ),
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`,
      icon: (
        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
      ),
    },
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${enc(`${title} ${url}`)}`,
      icon: (
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.02.24-3.44-.72-2.92-1.15-4.75-4.2-4.9-4.4-.14-.2-1.15-1.53-1.15-2.92 0-1.39.73-2.07 1-2.36.24-.26.53-.32.72-.32.19 0 .39 0 .55.01.19.01.44-.07.68.53.24.6.82 2.06.89 2.2.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.29.75 1.25 1.61 2.02 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.72.82 2.02.97.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
      ),
    },
  ];
}

export function ShareNote({ title, url }: ShareProps) {
  const [copied, setCopied] = useState(false);
  const [canCopy, setCanCopy] = useState(false);
  const [canShare, setCanShare] = useState(false);

  // Feature detection runs after mount: checking navigator during render would
  // make the server and client markup disagree.
  useEffect(() => {
    setCanCopy(typeof navigator !== "undefined" && !!navigator.clipboard);
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // A denied clipboard permission is not worth an error state; the four
      // network links above still work.
    }
  }

  async function nativeShare() {
    try {
      await navigator.share({ title, url });
    } catch {
      // The reader dismissed the sheet. Nothing to do.
    }
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2">
      <span className="label mr-1 text-faint">Share</span>

      {targets(title, url).map((target) => (
        <a
          key={target.name}
          href={target.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share "${title}" on ${target.name}`}
          title={`Share on ${target.name}`}
          className="group/share grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-[color:var(--accent-ink)] focus-visible:-translate-y-0.5 focus-visible:border-accent focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-[15px] w-[15px]"
            fill="currentColor"
          >
            {target.icon}
          </svg>
        </a>
      ))}

      {canCopy && (
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy link to "${title}"`}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-[12.5px] font-medium text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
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
          onClick={nativeShare}
          aria-label={`Share "${title}" somewhere else`}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-[12.5px] font-medium text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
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
