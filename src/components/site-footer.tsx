import Link from "next/link";
import { profile } from "@/lib/career";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[14px] font-medium">{profile.name}</p>
          <p className="mt-1 text-[13px] text-muted">
            {profile.role} — {profile.location}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-[13px] text-muted">
          <Link href="/blog" className="transition-colors hover:text-ink">
            Blog
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-ink"
          >
            Email
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
