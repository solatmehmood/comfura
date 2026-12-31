import Link from "next/link";
import { WaButton } from "./WaButton";
import { SITE } from "@/lib/config";
import { CATEGORIES } from "@/lib/products";

const HELP = [["/guide/", "Which chair suits me?"], ["/bulk-orders/", "Bulk orders"], ["/about/", "About"], ["/contact/", "Contact"]];
const LINK = "inline-block py-1.5 transition-colors hover:text-accent";

export function Footer() {
  const column = (title: string, links: string[][]) => (
    <nav aria-label={title}>
      <h2 className="mb-3 font-serif text-base font-medium text-ink">{title}</h2>
      <ul>{links.map(([href, label]) => <li key={href}><Link href={href} className={LINK}>{label}</Link></li>)}</ul>
    </nav>
  );
  return (
    <footer className="mt-20 border-t border-line bg-surface text-sm text-muted">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="col-span-2 lg:col-span-1">
          <p className="font-serif text-3xl text-ink">{SITE.name}</p>
          <p className="mt-2">{SITE.tagline}.</p>
          <WaButton message="Assalam o alaikum, I have a question about your chairs." label="Chat on WhatsApp" className="mt-6" />
        </div>
        {column("Shop", CATEGORIES.map((c) => [`/shop/${c.id}/`, `${c.name} chairs`]))}
        {column("Help", HELP)}
        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-3 font-serif text-base font-medium text-ink">{SITE.phone || SITE.email ? "Contact" : "Payment"}</h2>
          {SITE.phone && <p className="py-1.5"><a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-accent">{SITE.phone}</a></p>}
          {SITE.email && <p className="py-1.5"><a href={`mailto:${SITE.email}`} className="break-all transition-colors hover:text-accent">{SITE.email}</a></p>}
          <p className="py-1.5">Cash on delivery</p>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="wrap pb-24 pt-5 text-center text-[13px] lg:pb-5">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
