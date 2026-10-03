import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyDetail } from "@/components/case-study-detail";
import { caseStudies } from "@/lib/case-studies";
import { profile } from "@/lib/career";

export function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.path }));
}

export async function generateMetadata({
  params,
}: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = caseStudies.find((c) => c.path === slug);
  if (!item) return { title: "Case study not found" };

  return {
    title: `${item.brand}, ${item.headline} ${item.headlineLabel}`,
    description: item.summary,
    alternates: { canonical: `/case-studies/${item.path}` },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const item = caseStudies.find((c) => c.path === slug);
  if (!item) notFound();

  return (
    <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <Link href="/case-studies" className="label transition-colors hover:text-ink">
        &larr; All case studies
      </Link>

      <header className="mt-8 border-b border-line pb-10">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-5 w-1 rounded-full" style={{ background: item.hue }} />
          <p className="label text-faint">{item.kind}</p>
        </div>

        <h1 className="font-display mt-5 max-w-3xl text-[34px] font-extrabold leading-[1.05] tracking-[-0.035em] text-balance sm:text-[48px]">
          {item.brand}
          <span className="block" style={{ color: item.hue }}>
            {item.headline} {item.headlineLabel}
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-[16.5px] leading-relaxed text-muted sm:text-[17.5px]">
          {item.summary}
        </p>
      </header>

      <CaseStudyDetail item={item} email={profile.email} />
    </main>
  );
}
