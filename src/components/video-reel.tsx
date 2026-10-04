"use client";

import { useRef, useState } from "react";
import Image from "next/image";

/**
 * The intro video, with a play button that follows the cursor.
 *
 * The button is positioned from pointer coordinates and eased with a CSS
 * transition rather than a rAF loop, so it trails the cursor slightly instead
 * of being welded to it, and costs nothing while the pointer is elsewhere.
 *
 * It only follows on a device that actually has a hover-capable pointer, and
 * never for anyone who asked for reduced motion. Everywhere else it sits in the
 * middle of the frame and behaves like an ordinary button.
 *
 * Nothing loads from YouTube until someone presses play.
 */
export function VideoReel({
  id,
  title,
  playLabel,
}: {
  id: string;
  title: string;
  playLabel: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const follow = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = frame.current?.getBoundingClientRect();
    if (!box) return;
    setPos({ x: event.clientX - box.left, y: event.clientY - box.top });
  };

  if (playing) {
    return (
      <div ref={frame} className="relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-sunk">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <div
      ref={frame}
      className="relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-sunk"
    >
      <Image
        src={`/video/${id}.jpg`}
        alt=""
        width={1280}
        height={720}
        sizes="(max-width: 1024px) 94vw, 900px"
        className="h-full w-full object-cover"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-black/25" />

      <button
        type="button"
        onClick={() => setPlaying(true)}
        onPointerMove={follow}
        onPointerLeave={() => setPos(null)}
        aria-label={`${playLabel}: ${title}`}
        className="group absolute inset-0 h-full w-full cursor-pointer"
      >
        <span
          // Centred until the pointer takes over, and eased back on leave.
          className="pointer-events-none absolute grid h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-[color:var(--accent-ink)] shadow-[0_14px_40px_-12px_rgba(0,0,0,0.55)] transition-[left,top,transform] duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-[104px] sm:w-[104px]"
          style={{ left: pos ? pos.x : "50%", top: pos ? pos.y : "50%" }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 h-8 w-8 sm:h-9 sm:w-9" fill="currentColor">
            <path d="M8 5.14v13.72L19 12 8 5.14Z" />
          </svg>
        </span>

        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16 text-left sm:p-7 sm:pt-20">
          <span className="block text-[15px] font-semibold leading-snug text-white text-balance sm:text-[19px]">
            {title}
          </span>
        </span>
      </button>
    </div>
  );
}
