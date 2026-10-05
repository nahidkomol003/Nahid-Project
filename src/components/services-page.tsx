"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Accordion,
  Counter,
  DrawLine,
  LineHeading,
  Magnetic,
  Marquee,
  Reveal,
  RevealGroup,
  Tilt,
} from "@/components/motion";
import { VideoReel } from "@/components/video-reel";
import { contactDetails, servicesCopy, type Lang } from "@/lib/services-copy";

/**
 * The whole page renders on the client because the language toggle has to swap
 * every string at once. Bangla is what the server sends, so a visitor with
 * JavaScript off still gets the page the way it was originally written.
 */
export function ServicesPage() {
  const [lang, setLang] = useState<Lang>("bn");
  const c = servicesCopy[lang];

  // Language is decided after mount so the server and client agree on the first
  // render. A stored choice wins; otherwise a browser that is not set to
  // Bengali gets English, since that visitor probably cannot read the default.
  useEffect(() => {
    let chosen: Lang | null = null;
    try {
      const saved = window.localStorage.getItem("services-lang");
      if (saved === "bn" || saved === "en") chosen = saved;
    } catch {
      // Private mode. Fall through to language detection.
    }
    if (!chosen) {
      const nav = navigator.language || "";
      chosen = /^bn\b/i.test(nav) ? "bn" : "en";
    }
    setLang(chosen);
  }, []);

  function choose(next: Lang) {
    setLang(next);
    try {
      window.localStorage.setItem("services-lang", next);
    } catch {
      // Not being able to remember the choice is not worth failing over.
    }
  }

  // `bn` sets the Bengali font stack and the looser line height Bangla needs.
  const t = lang === "bn" ? "bn" : "";

  return (
    <main lang={lang}>
      <LangToggle lang={lang} onChoose={choose} copy={c.toggle} />
      <ConnectPopup copy={c.popup} lang={lang} />

      {/* ---------------- hero ---------------- */}
      <section className="bd-invert relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:pb-24 lg:pt-20">
          <div>
            <Reveal>
              <p className={`label ${t}`}>{c.hero.eyebrow}</p>
            </Reveal>

            <LineHeading
              key={lang}
              className={`${t} font-display mt-5 max-w-[16ch] text-[34px] font-extrabold leading-[1.22] tracking-[-0.02em] sm:text-[52px] lg:text-[58px]`}
            >
              {c.hero.heading}
            </LineHeading>

            <Reveal>
              <div className={`${t} mt-7 max-w-xl space-y-4 text-[16px] leading-relaxed text-muted sm:text-[17px]`}>
                {c.hero.lede.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href={`tel:${contactDetails.phoneDial}`}
                    className={`${t} inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-[15px] font-semibold text-[color:var(--accent-ink)]`}
                  >
                    {c.hero.call}
                    <span className="font-mono text-[13px] opacity-80">
                      {contactDetails.phoneDisplay}
                    </span>
                  </a>
                </Magnetic>
                <a
                  href={contactDetails.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${t} inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-6 py-3 text-[15px] font-semibold transition-colors hover:border-accent hover:text-accent`}
                >
                  <WhatsAppGlyph />
                  {c.hero.whatsapp}
                </a>
              </div>
            </Reveal>

            <Reveal>
              <p className={`${t} mt-7 text-[13.5px] text-faint`}>{c.hero.footnote}</p>
            </Reveal>
          </div>

          {/* Cover photo, framed rather than cropped to a shape: the bench, the
              trees and the light are the reason this page looks the way it does. */}
          <Reveal>
            <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[26px] opacity-60 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, color-mix(in srgb, var(--accent) 45%, transparent), transparent 70%)",
                }}
              />
              <div className="relative overflow-hidden rounded-[22px] border border-line">
                <Image
                  src="/me/desk.jpg"
                  alt={c.hero.imageAlt}
                  width={937}
                  height={1250}
                  priority
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, color-mix(in srgb, var(--paper) 55%, transparent), transparent 45%)",
                  }}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- video ---------------- */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-6 sm:py-16">
          <Reveal>
            <p className={`label ${t} text-accent`}>{c.video.eyebrow}</p>
          </Reveal>
          <LineHeading
            key={lang}
            className={`${t} font-display mt-4 max-w-[18ch] text-[26px] font-extrabold leading-[1.18] tracking-[-0.025em] sm:text-[38px]`}
          >
            {c.video.heading}
          </LineHeading>
          <Reveal>
            <div className="mt-9">
              <VideoReel id="EZ2SMkBL8hY" title={c.video.title} playLabel={c.video.play} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- proof ---------------- */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-9 px-5 py-12 sm:px-6 lg:grid-cols-4">
          {c.proof.map((item) => (
            <Reveal key={item.label}>
              <div>
                <Counter
                  value={item.value}
                  prefix={item.prefix}
                  suffix={item.suffix}
                  className="font-display text-[34px] font-extrabold leading-none tracking-[-0.03em] text-accent sm:text-[44px]"
                />
                <p className={`${t} mt-2.5 text-[13.5px] leading-snug text-muted`}>{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Marquee key={lang} items={c.ticker} />

      {/* ---------------- services ---------------- */}
      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <p className={`label ${t}`}>{c.services.eyebrow}</p>
        </Reveal>
        <LineHeading
              key={lang}
          className={`${t} font-display mt-5 max-w-[20ch] text-[28px] font-extrabold leading-[1.3] sm:text-[42px]`}
        >
          {c.services.heading}
        </LineHeading>
        <Reveal>
          <p className={`${t} mt-4 text-[14.5px] text-faint`}>{c.services.hint}</p>
        </Reveal>
        <div className="mt-12">
          <Accordion
            key={lang}
            items={c.services.items.map((s) => ({
              title: s.title,
              body: s.body,
              proof: s.proof,
            }))}
          />
        </div>
      </section>

      {/* ---------------- audience ---------------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <p className={`label ${t}`}>{c.audience.eyebrow}</p>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {c.audience.items.map((item) => (
              <div key={item} className="grid grid-cols-[26px_1fr] gap-2 border-t border-line pt-5">
                <span aria-hidden="true" className="text-accent">
                  &rarr;
                </span>
                <p className={`${t} text-[15.5px] leading-relaxed`}>{item}</p>
              </div>
            ))}
          </RevealGroup>
          <Reveal>
            <p className={`${t} mt-10 max-w-2xl text-[15px] leading-relaxed text-muted`}>
              {c.audience.note}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- mentorship ---------------- */}
      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <p className={`label ${t}`}>{c.mentorship.eyebrow}</p>
        </Reveal>
        <LineHeading
              key={lang}
          className={`${t} font-display mt-5 max-w-[20ch] text-[28px] font-extrabold leading-[1.3] sm:text-[42px]`}
        >
          {c.mentorship.heading}
        </LineHeading>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {c.mentorship.cards.map((card) => (
            <Tilt key={card.title}>
              <div className="spotlight h-full rounded-2xl border border-line bg-surface p-6 sm:p-7">
                <h3 className={`${t} text-[19px] font-semibold leading-snug tracking-tight`}>
                  {card.title}
                </h3>
                <p className={`${t} mt-3.5 text-[15px] leading-relaxed text-muted`}>{card.body}</p>
              </div>
            </Tilt>
          ))}
        </div>

        {/* ---------------- work ---------------- */}
        <div className="mt-20">
          <Reveal>
            <p className={`label ${t}`}>{c.work.eyebrow}</p>
          </Reveal>
          <RevealGroup className="mt-9 grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {c.work.items.map((item) => (
              <div key={item.org} className="border-t border-line pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="text-[16px] font-semibold tracking-tight">{item.org}</h3>
                  <span className={`label ${t} text-faint`}>{item.stage}</span>
                </div>
                <p className={`${t} mt-0.5 text-[12.5px] text-faint`}>{item.kind}</p>
                <p className={`${t} mt-3.5 text-[17px] font-semibold text-accent`}>{item.metric}</p>
                <p className={`${t} mt-2.5 text-[14.5px] leading-relaxed text-muted`}>{item.detail}</p>
              </div>
            ))}
          </RevealGroup>
          <Reveal>
            <p className={`${t} mt-10 max-w-2xl text-[13.5px] leading-relaxed text-faint`}>
              {c.work.note}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- steps ---------------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <p className={`label ${t}`}>{c.steps.eyebrow}</p>
          </Reveal>
          <LineHeading
              key={lang}
            className={`${t} font-display mt-5 text-[28px] font-extrabold leading-[1.3] sm:text-[42px]`}
          >
            {c.steps.heading}
          </LineHeading>
          <DrawLine className="mt-10" />
          <RevealGroup className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {c.steps.items.map((item) => (
              <div key={item.step} className="border-t border-line pt-5">
                <p className="font-display text-[26px] font-extrabold leading-none tracking-[-0.03em] text-accent">
                  {item.step}
                </p>
                <h3 className={`${t} mt-3 text-[17px] font-semibold tracking-tight`}>{item.title}</h3>
                <p className={`${t} mt-2.5 text-[14.5px] leading-relaxed text-muted`}>{item.body}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------------- faq ---------------- */}
      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <p className={`label ${t}`}>{c.faq.eyebrow}</p>
        </Reveal>
        <div className="mt-10">
          <Accordion
            key={`faq-${lang}`}
            items={c.faq.items.map((f) => ({ title: f.q, body: f.a }))}
          />
        </div>
      </section>

      {/* ---------------- contact ---------------- */}
      <section className="bd-invert border-t border-line">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-6 sm:py-24">
          <Reveal>
            <p className={`label ${t}`}>{c.contact.eyebrow}</p>
          </Reveal>
          <LineHeading
              key={lang}
            className={`${t} font-display mx-auto mt-6 max-w-[20ch] text-[28px] font-extrabold leading-[1.3] sm:text-[46px]`}
          >
            {c.contact.heading}
          </LineHeading>
          <Reveal>
            <p className={`${t} mx-auto mt-6 max-w-xl text-[15.5px] leading-relaxed text-muted`}>
              {c.contact.body}
            </p>
          </Reveal>

          <Reveal>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <a
                  href={`tel:${contactDetails.phoneDial}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-[15px] font-semibold text-[color:var(--accent-ink)]"
                >
                  <span className="font-mono">{contactDetails.phoneDisplay}</span>
                </a>
              </Magnetic>
              <a
                href={contactDetails.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`${t} inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-6 py-3.5 text-[15px] font-semibold transition-colors hover:border-accent hover:text-accent`}
              >
                <WhatsAppGlyph />
                {c.contact.whatsappLabel}
                <span className="font-mono text-[13px] opacity-70">
                  {contactDetails.whatsappDisplay}
                </span>
              </a>
              <a
                href={`mailto:${contactDetails.email}`}
                className={`${t} inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-6 py-3.5 text-[15px] font-semibold transition-colors hover:border-accent hover:text-accent`}
              >
                {c.contact.emailLabel}
              </a>
            </div>
          </Reveal>

          <Reveal>
            <p className={`${t} mt-9 text-[13px] text-faint`}>{c.contact.footer}</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

/* ------------------------------------------------------------------ parts */

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[17px] w-[17px]" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.02.24-3.44-.72-2.92-1.15-4.75-4.2-4.9-4.4-.14-.2-1.15-1.53-1.15-2.92 0-1.39.73-2.07 1-2.36.24-.26.53-.32.72-.32.19 0 .39 0 .55.01.19.01.44-.07.68.53.24.6.82 2.06.89 2.2.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.29.75 1.25 1.61 2.02 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.72.82 2.02.97.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

/** Sits under the site header, fixed, so the switch is reachable from anywhere. */
function LangToggle({
  lang,
  onChoose,
  copy,
}: {
  lang: Lang;
  onChoose: (next: Lang) => void;
  copy: { label: string; to: string };
}) {
  return (
    <div className="sticky top-0 z-40 border-b border-line bg-[color:var(--paper)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2.5 sm:px-6">
        <p className="label hidden text-faint sm:block">{copy.to}</p>
        <div
          role="group"
          aria-label="Language"
          className="ml-auto flex items-center gap-0.5 rounded-full border border-line bg-surface p-0.5"
        >
          {(["bn", "en"] as const).map((option) => {
            const active = option === lang;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onChoose(option)}
                aria-pressed={active}
                lang={option}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-200 motion-reduce:transition-none ${
                  active
                    ? "bg-accent text-[color:var(--accent-ink)]"
                    : "text-muted hover:text-accent"
                } ${option === "bn" ? "bn" : ""}`}
              >
                {option === "bn" ? "বাংলা" : "English"}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * WhatsApp widget, bottom right.
 *
 * It does not go away. Closing it collapses it back to a button rather than
 * dismissing it, so the way to reach him is on screen for the whole visit.
 * It opens itself once, a third of the way down, and after that the reader is
 * in charge of it.
 */
function ConnectPopup({
  copy,
  lang,
}: {
  copy: {
    title: string;
    body: string;
    whatsapp: string;
    handle: string;
    later: string;
    reply: string;
  };
  lang: Lang;
}) {
  const [expanded, setExpanded] = useState(false);
  const [autoOpened, setAutoOpened] = useState(true);

  useEffect(() => {
    try {
      setAutoOpened(window.sessionStorage.getItem("services-widget") === "opened");
    } catch {
      setAutoOpened(false);
    }
  }, []);

  useEffect(() => {
    if (autoOpened) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.28) {
        setExpanded(true);
        setAutoOpened(true);
        try {
          window.sessionStorage.setItem("services-widget", "opened");
        } catch {
          // Only affects whether it opens itself again next visit.
        }
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [autoOpened]);

  const t = lang === "bn" ? "bn" : "";

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Card. Kept mounted and faded out so collapsing animates both ways. */}
      <div
        role="dialog"
        aria-label={copy.title}
        aria-hidden={!expanded}
        className={`w-[min(20rem,calc(100vw-2rem))] origin-bottom-right transition-all duration-300 ease-out motion-reduce:transition-none ${
          expanded
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-5 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.35)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-14 h-40 w-40 rounded-full opacity-[0.16] blur-2xl"
            style={{ background: "var(--accent)" }}
          />
          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-label={copy.later}
            tabIndex={expanded ? 0 : -1}
            className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full text-faint transition-colors hover:bg-sunk hover:text-ink"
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

          <div className="relative">
            <div className="flex items-center gap-3">
              <Image
                src="/me/avatar.jpg"
                alt=""
                width={80}
                height={80}
                sizes="40px"
                className="h-10 w-10 rounded-full border border-line object-cover"
              />
              <div className="min-w-0">
                <p className={`${t} text-[15px] font-semibold leading-tight tracking-tight`}>
                  {copy.title}
                </p>
                <p className="text-[12px] text-faint">{contactDetails.whatsappDisplay}</p>
              </div>
            </div>

            <p className={`${t} mt-3.5 text-[13.5px] leading-relaxed text-muted`}>{copy.body}</p>

            <a
              href={contactDetails.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={expanded ? 0 : -1}
              className={`${t} mt-4 flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-[14px] font-semibold text-[color:var(--accent-ink)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
            >
              <WhatsAppGlyph />
              {copy.whatsapp}
            </a>

            <a
              href={`tel:${contactDetails.phoneDial}`}
              tabIndex={expanded ? 0 : -1}
              className={`${t} mt-2 flex items-center justify-center gap-2 rounded-xl border border-line px-4 py-2.5 text-[13.5px] font-semibold transition-colors hover:border-accent hover:text-accent`}
            >
              {lang === "bn" ? "কল করুন" : "Call"}
              <span className="font-mono text-[12.5px] opacity-70">
                {contactDetails.phoneDisplay}
              </span>
            </a>

            <p className={`${t} mt-3 text-center text-[11.5px] text-faint`}>{copy.reply}</p>
          </div>
        </div>
      </div>

      {/* The handle. Always visible, so contact is never more than one tap away. */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-label={expanded ? copy.later : copy.title}
        className="flex items-center gap-2.5 rounded-full bg-accent py-3 pl-3.5 pr-4 text-[color:var(--accent-ink)] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <span className="grid h-6 w-6 place-items-center">
          {expanded ? (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <WhatsAppGlyph />
          )}
        </span>
        <span className={`${t} text-[14px] font-semibold`}>
          {copy.handle}
        </span>
      </button>
    </div>
  );
}
