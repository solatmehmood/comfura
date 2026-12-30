import type { Metadata } from "next";
import { SITE } from "./config";

export const abs = (path: string) => SITE.url + path;

export function pageMeta(title: string, description: string, path: string, image = "/og.png"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: abs(path) },
    openGraph: { title, description, url: abs(path), siteName: SITE.name, locale: "en_PK", type: "website", images: [abs(image)] },
  };
}

export const breadcrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});
