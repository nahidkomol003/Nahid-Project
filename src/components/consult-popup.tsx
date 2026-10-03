"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { contactDetails } from "@/lib/services-copy";
import { railProof } from "@/lib/results";

/**
 * The consultancy invitation that appears part way through a post.
 *
 * Timing is deliberately measured in *reading* time, not wall clock: the timer
 * only advances while the tab is actually visible, so someone who opens a post
 * in a background tab and comes back ten minutes later still gets the card at
 * the same point in their reading, not the instant they return.
 *
 * It appears once. Dismissing it stops it for the rest of the browser session;
 * clicking through to contact stops it for a month, because at that point the
 * conversation has already started and asking again is just noise.
 */

/** Mid-range of the 30 to 40 second window. */
const APPEAR_AFTER_MS = 35_000;
const TICK_MS = 1_000;

const DISMISS_KEY = "blog-consult-dismissed";
const ACTED_KEY = "blog-consult-acted-at";
const ACTED_QUIET_MS = 30 * 24 * 60 * 60 * 1000;

/** The three Search Console results, trimmed to fit a 21rem card. */
const PROOF = railProof.slice(0, 3);

export function ConsultPopup() {
  const [visible, setVisible] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    // Any storage call can throw in a private window, and a blocked read must
    // not stop the card appearing.
    const suppressed = () => {
      try {
        if (window.sessionStorage.getItem(DISMISS_KEY) === "1") return true;
        const acted = Number(window.localStorage.getItem(ACTED_KEY));
        return Boolean(acted) && Date.now() - acted < ACTED_QUIET_MS;
      } catch {
        return false;
      }
    };

    if (suppressed()) return;

    let spent = 0;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      spent += TICK_MS;
      if (spent >= APPEAR_AFTER_MS) {
        setVisible(true);
        window.clearInterval(timer);
      }
    }, TICK_MS);

    return () => window.clearInterval(timer);
  }, []);

  const dismiss = useCallback(() => {
    setClosed(true);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Only affects whether it returns later in this session.
    }
  }, []);

  const acted = useCallback(() => {
    setClosed(true);
    try {
      window.localStorage.setItem(ACTED_KEY, String(Date.now()));
    } catch {
      // Same: the card simply behaves as if this visit never happened.
    }
  }, []);

  // Escape closes it. Focus is never pulled in, so a reader mid-paragraph is
  // not interrupted; the card is an offer, not a modal.
  useEffect(() => {
    if (!visible || closed) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, closed, dismiss]);

  if (!visible) return null;

  const open = !closed;

  return (
    <div
      role="dialog"
      aria-label="Book a product growth call with Nahid Komol"
      aria-hidden={!open}
      className={`fixed bottom-4 right-4 z-40 w-[min(21rem,calc(100vw-2rem))] transition-all duration-500 ease-out motion-reduce:transition-none sm:bottom-6 sm:right-6 ${
        open
          ? "pointer-events-auto translate-x-0 opacity-100"
          : "pointer-events-none translate-x-6 opacity-0"
      }`}
    >
      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_22px_60px_-20px_rgba(0,0,0,0.42)]">
        {/* Accent band behind the photo, so the card reads as his, not as a
            generic chat widget. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full opacity-[0.18] blur-2xl"
          style={{ background: "var(--accent)" }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{
            background: `linear-gradient(90deg, ${PROOF[0].hue}, ${PROOF[1].hue}, ${PROOF[2].hue})`,
          }}
        />

        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          tabIndex={open ? 0 : -1}
          className="absolute right-2 top-2.5 z-10 grid h-9 w-9 place-items-center rounded-full text-faint transition-colors hover:bg-sunk hover:text-ink"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="relative p-5">
          <div className="flex items-center gap-3">
            <span className="relative shrink-0">
              <Image
                src="/me/portrait.jpg"
                alt="Nahid Komol"
                width={104}
                height={104}
                className="h-[52px] w-[52px] rounded-full border-2 border-[color:var(--accent)] object-cover"
              />
              {/* Available now, shown rather than claimed in a sentence. */}
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[color:var(--surface)]"
                style={{ background: "#16a06a" }}
              />
            </span>
            <div className="min-w-0 pr-6">
              <p className="text-[14.5px] font-semibold leading-tight tracking-tight">
                Nahid Komol
              </p>
              <p className="text-[12px] leading-snug text-faint">
                Product marketer, 10+ years in SaaS &amp; WordPress
              </p>
            </div>
          </div>

          <p className="font-display mt-4 text-[19px] font-extrabold leading-[1.18] tracking-[-0.025em]">
            Stuck on product growth?
          </p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
            Book a call. Thirty minutes on your positioning, your traffic and
            the one thing holding the funnel back. No pitch deck.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2 border-y border-line py-3">
            {PROOF.map((item) => (
              <div key={item.slug}>
                <p
                  className="font-display text-[15px] font-extrabold leading-none tracking-[-0.02em]"
                  style={{ color: item.hue }}
                >
                  {item.headline}
                </p>
                <p className="mt-1 text-[10.5px] leading-tight text-faint">{item.brand}</p>
              </div>
            ))}
          </div>

          <a
            href={`${contactDetails.whatsapp}?text=${encodeURIComponent(
              "Hi Nahid, I read one of your articles. I would like to book a call about my product growth.",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={acted}
            tabIndex={open ? 0 : -1}
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-[14px] font-semibold text-[color:var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.03.24-2.9-.6-2.25-1-3.69-3.35-3.8-3.5-.11-.16-.91-1.25-.91-2.38 0-1.13.59-1.68.8-1.91.21-.24.45-.3.6-.3.15 0 .3 0 .43.01.14.01.32-.05.5.38.19.46.64 1.6.7 1.71.06.11.1.25.02.4-.08.16-.15.25-.3.4-.15.15-.24.24-.35.4-.11.15-.22.31-.1.55.12.23.56.95 1.2 1.53.82.74 1.47.98 1.7 1.1.23.12.37.1.5-.06.14-.15.6-.7.76-.94.16-.24.32-.2.53-.12.21.08 1.35.64 1.58.76.23.12.38.17.44.27.05.1.05.6-.19 1.28Z" />
            </svg>
            Book a call on WhatsApp
          </a>

          <div className="mt-2 grid grid-cols-2 gap-2">
            <a
              href={`tel:${contactDetails.phoneDial}`}
              onClick={acted}
              tabIndex={open ? 0 : -1}
              className="flex items-center justify-center rounded-xl border border-line px-3 py-2.5 text-[13px] font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Call now
            </a>
            <a
              href={`mailto:${contactDetails.email}?subject=${encodeURIComponent("Product growth call")}`}
              onClick={acted}
              tabIndex={open ? 0 : -1}
              className="flex items-center justify-center rounded-xl border border-line px-3 py-2.5 text-[13px] font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Email
            </a>
          </div>

          <p className="mt-3 text-center text-[11px] text-faint">
            Usually replies the same day. Dhaka time.
          </p>
        </div>
      </div>
    </div>
  );
}
