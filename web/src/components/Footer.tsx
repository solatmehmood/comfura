import Link from "next/link";
import { SITE } from "@/lib/config";
import { CATEGORIES } from "@/lib/products";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surface text-sm text-muted">
      <div className="wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div><p className="font-serif text-3xl text-ink">{SITE.name}</p><p className="mt-3">{SITE.tagline}.</p></div>
        <div><p className="mb-2 text-ink">Shop</p><ul>{CATEGORIES.map((c) => <li key={c.id}><Link href={`/shop/${c.id}/`} className="inline-block py-2 hover:text-accent">{c.name} chairs</Link></li>)}</ul></div>
        <div><p className="mb-2 text-ink">Help</p><ul>{[["/guide/", "Which chair suits me?"], ["/about/", "About"], ["/bulk-orders/", "Bulk orders"], ["/contact/", "Contact"]].map(([h, l]) => <li key={h}><Link href={h} className="inline-block py-2 hover:text-accent">{l}</Link></li>)}</ul></div>
        <div><p className="mb-2 text-ink">Contact (sample)</p><p>{SITE.phone}</p><p>{SITE.email}</p></div>
      </div>
      <p className="wrap border-t border-line py-4 text-[13px]">© 2026 {SITE.name} · Prices in PKR · Preview site with sample products</p>
    </footer>
  );
}
