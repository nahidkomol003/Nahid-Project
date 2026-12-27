"use client";

import { useState } from "react";
import Image from "next/image";
import { shortUrl, type Short } from "@/lib/shorts";

/**
 * Shorts, played in place.
 *
 * Nothing from YouTube loads until someone presses play: until then this is a
 * local thumbnail and a button. One embed costs several hundred kilobytes of
 * third-party script, and a page that autoloads two of them is slower for every
 * visitor who never watches either.
 */
export function ShortsRow({ items, initial = 8 }: { items: Short[]; initial?: number }) {
  // Twenty tall cards is a very long scroll, so the newest few show first and
  // the rest sit behind a button. The list is ordered newest first for this.
  const [all, setAll] = useState(false);
  const hidden = Math.max(0, items.length - initial);
  const shown = all ? items : items.slice(0, initial);

  return (
    <>
      {/* Four across on a wide screen. Two across from `sm` up keeps the cards
          readable on a tablet. */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {shown.map((short) => (
          <ShortCard key={short.id} short={short} />
        ))}
      </div>

      {hidden > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            aria-expanded={all}
            className="inline-flex items-center gap-2 rounded-lg bg-sunk px-6 py-3 text-[14.5px] font-semibold transition-colors hover:text-accent"
          >
            {all ? "Show fewer shorts" : `Show all ${items.length} shorts`}
            <span aria-hidden="true">{all ? "\u2191" : "\u2193"}</span>
          </button>
        </div>
      )}
    </>
  );
}

function ShortCard({ short }: { short: Short }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="overflow-hidden rounded-2xl bg-surface shadow-[var(--lift)]">
      {/* 9:16, the shape the video was shot in. */}
      <div className="relative aspect-[9/16] w-full bg-sunk">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${short.id}?autoplay=1&rel=0`}
            title={short.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play: ${short.title}`}
            className="group absolute inset-0 h-full w-full"
          >
            <Image
              src={`/shorts/${short.id}.jpg`}
              alt=""
              width={720}
              height={1280}
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 250px"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
            />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-[color:var(--accent-ink)] shadow-lg transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-0.5 h-6 w-6" fill="currentColor">
                <path d="M8 5.14v13.72L19 12 8 5.14Z" />
              </svg>
            </span>
          </button>
        )}
      </div>

      <figcaption className="p-5">
        <p className="text-[15.5px] font-semibold leading-snug tracking-tight text-balance">
          {short.title}
        </p>
        <a
          href={shortUrl(short.id)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-accent"
        >
          Watch on YouTube
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-3 w-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </a>
      </figcaption>
    </figure>
  );
}
