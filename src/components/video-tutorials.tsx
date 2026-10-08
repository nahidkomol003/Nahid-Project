"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { videoUrl, type VideoTutorial } from "@/lib/video-tutorials";

/**
 * The video tutorials, played in place.
 *
 * Nothing loads from YouTube until someone presses play. Seven autoloading
 * embeds would cost several megabytes of third-party script on a page most
 * visitors come to for the written list.
 */
export function VideoTutorials({
  items,
  columns = 3,
  onOwnChannel = false,
}: {
  items: VideoTutorial[];
  /** Widest column count. A two-item row looks wrong with a hole in it. */
  columns?: 2 | 3;
  /** These went out on Nahid's channel, so the link cannot name the brand's. */
  onOwnChannel?: boolean;
}) {
  return (
    <div
      className={`grid gap-6 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
    >
      {items.map((video) => (
        <VideoCard key={video.id} video={video} onOwnChannel={onOwnChannel} />
      ))}
    </div>
  );
}

function VideoCard({ video, onOwnChannel }: { video: VideoTutorial; onOwnChannel: boolean }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="card card-hover overflow-hidden">
      <div className="relative aspect-video w-full bg-sunk">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play: ${video.title}`}
            className="group absolute inset-0 h-full w-full"
          >
            <Image
              src={`/tutorials/${video.id}.jpg`}
              alt=""
              width={960}
              height={540}
              sizes="(max-width: 640px) 90vw, 380px"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-black/15 transition-colors duration-300 group-hover:bg-black/30" />
            <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-[color:var(--accent-ink)] shadow-lg transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-0.5 h-5 w-5" fill="currentColor">
                <path d="M8 5.14v13.72L19 12 8 5.14Z" />
              </svg>
            </span>
          </button>
        )}
      </div>

      <figcaption className="p-5">
        <p className="label text-accent">{video.brand}</p>
        <p className="mt-2 text-[15.5px] font-semibold leading-snug tracking-[-0.015em] text-balance">
          {video.title}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <a
            href={videoUrl(video.id)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-accent"
          >
            {onOwnChannel ? "Watch on YouTube" : `Watch on ${video.brand}'s channel`}
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>

          {video.readMore && (
            <Link
              href={video.readMore.href as Route}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent transition-opacity hover:opacity-75"
            >
              {video.readMore.label}
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          )}
        </div>
      </figcaption>
    </figure>
  );
}
