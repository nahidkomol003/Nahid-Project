"use client";

import { useEffect, useState } from "react";

/**
 * Share controls for a single note on the Product Thinking page.
 *
 * What gets shared is the note itself as a quote, attributed to him, with no
 * link appended:
 *
 *     "Traffic that does not convert is a cost, not a win"
 *
 *     - Nahid Komol
 *
 * LinkedIn, X and WhatsApp all accept pre-filled text, so those three carry the
 * quote straight into the composer. Facebook's share dialog takes a URL and
 * nothing else (its `quote` parameter was withdrawn), so that button copies the
 * quote to the clipboard first and says so, leaving the reader one paste away.
 */

type ShareProps = {
  /** The line that gets quoted. */
  title: string;
  /** Absolute permalink, used only by Facebook, which cannot accept bare text. */
  url: string;
};

const enc = encodeURIComponent;

/** Hyphen, not an em dash: he does not use them anywhere on this site. */
function quoteOf(title: string): string {
  return `“${title}”\n\n- Nahid Komol`;
}

const icons = {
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
};

const pill =
  "grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-[color:var(--accent-ink)] focus-visible:-translate-y-0.5 focus-visible:border-accent focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const wide =
  "inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-[12.5px] font-medium text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0";

function Glyph({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[15px] w-[15px]" fill="currentColor">
      {children}
    </svg>
  );
}

export function ShareNote({ title, url }: ShareProps) {
  const quote = quoteOf(title);

  const [notice, setNotice] = useState<string | null>(null);
  const [canCopy, setCanCopy] = useState(false);
  const [canShare, setCanShare] = useState(false);

  // Feature detection runs after mount: reading navigator during render would
  // make the server and client markup disagree.
  useEffect(() => {
    setCanCopy(typeof navigator !== "undefined" && !!navigator.clipboard);
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  async function putOnClipboard(): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(quote);
      return true;
    } catch {
      return false;
    }
  }

  const textTargets = [
    {
      name: "LinkedIn",
      // Opens the LinkedIn composer with the quote already in it.
      href: `https://www.linkedin.com/feed/?shareActive=true&text=${enc(quote)}`,
    },
    { name: "X", href: `https://x.com/intent/post?text=${enc(quote)}` },
    { name: "WhatsApp", href: `https://wa.me/?text=${enc(quote)}` },
  ] as const;

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="label mr-1 text-faint">Share this</span>

        {textTargets.map((target) => (
          <a
            key={target.name}
            href={target.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share this note as a quote on ${target.name}`}
            title={`Share on ${target.name}`}
            className={pill}
          >
            <Glyph>{icons[target.name]}</Glyph>
          </a>
        ))}

        {/* Facebook cannot take pre-filled text, so the quote goes to the clipboard. */}
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share this note on Facebook. The quote is copied so you can paste it."
          title="Share on Facebook"
          className={pill}
          onClick={async () => {
            if (await putOnClipboard()) {
              setNotice("Quote copied. Paste it into your Facebook post.");
            }
          }}
        >
          <Glyph>{icons.Facebook}</Glyph>
        </a>

        {canCopy && (
          <button
            type="button"
            onClick={async () => {
              setNotice((await putOnClipboard()) ? "Quote copied." : "Could not copy.");
            }}
            aria-label="Copy this note as a quote"
            className={wide}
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
              <rect x="9" y="9" width="12" height="12" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </svg>
            Copy quote
          </button>
        )}

        {canShare && (
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.share({ text: quote });
              } catch {
                // The reader dismissed the sheet. Nothing to do.
              }
            }}
            aria-label="Share this note somewhere else"
            className={wide}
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

      <p
        aria-live="polite"
        className={`mt-2.5 text-[12.5px] text-accent transition-opacity duration-300 motion-reduce:transition-none ${
          notice ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Held in the layout at all times so showing it never shifts the page. */}
        {notice ?? " "}
      </p>
    </div>
  );
}
