import type { Metadata } from "next";
import { ServicesPage } from "@/components/services-page";
import { servicesCopy } from "@/lib/services-copy";

export const metadata: Metadata = {
  // Bangla is the page's first language, so it is what the metadata describes.
  title: servicesCopy.bn.meta.title,
  description: servicesCopy.bn.meta.description,
  // Kept out of search deliberately. robots.ts also disallows this path, so the
  // page stays private even once the site as a whole becomes indexable.
  robots: { index: false, follow: false, nocache: true },
};

export default function DigitalServicesPage() {
  return <ServicesPage />;
}
