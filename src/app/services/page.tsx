import type { Metadata } from "next";
import { ServicesPage } from "@/components/services-page";
import { servicesCopy } from "@/lib/services-copy";

/**
 * Services. This was /digital-services until the two pages turned out to say
 * the same thing; that path now redirects here. The individual engagements
 * live at /services/<slug>.
 */
export const metadata: Metadata = {
  // English is the page's first language, so it is what the metadata describes.
  title: servicesCopy.en.meta.title,
  description: servicesCopy.en.meta.description,
  alternates: { canonical: "/services" },
  // Kept out of search deliberately, the same way /digital-services was.
  // robots.ts disallows this exact path too, so the page stays private even
  // once the site as a whole becomes indexable.
  robots: { index: false, follow: false, nocache: true },
};

export default function Services() {
  return <ServicesPage />;
}
