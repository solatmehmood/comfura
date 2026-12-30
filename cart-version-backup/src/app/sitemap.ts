import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/shop/", "/bulk-orders/", "/guide/", "/about/", "/contact/", ...CATEGORIES.map((c) => `/shop/${c.id}/`), ...PRODUCTS.map((p) => `/product/${p.slug}/`)];
  return paths.map((p) => ({ url: abs(p) }));
}
