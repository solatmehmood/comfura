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
      {/* Four blocks spread evenly, from one edge of the page to the other. */}
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:flex lg:justify-between">
        <div className="col-span-2">
          <img src="/img/logo.webp" alt={SITE.name} width={600} height={139} className="h-auto w-[220px]" />
          <p className="mt-3 text-[15px]">{SITE.tagline}.</p>
        </div>
        {column("Shop", CATEGORIES.map((c) => [`/shop/${c.id}/`, `${c.name} chairs`]))}
        {column("Help", HELP)}
        <div className="col-span-2">
          {/* The button stands to the right of the number and email, and is as tall as both lines together. */}
          <div className="grid grid-cols-2 items-stretch gap-x-6 lg:flex lg:gap-14">
            <div>
            <h2 className="mb-3 font-serif text-base font-medium text-ink">Talk to us</h2>
              {SITE.phone && <p className="py-1"><a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="whitespace-nowrap text-base font-medium text-ink transition-colors sm:text-lg hover:text-accent">{SITE.phone}</a></p>}
              {SITE.email && <p className="py-1"><a href={`mailto:${SITE.email}`} className="break-all transition-colors hover:text-accent max-sm:text-[13px]">{SITE.email}</a></p>}
            </div>
            <div className="flex flex-col items-start">
              <h2 className="mb-3 font-serif text-base font-medium text-ink">WhatsApp</h2>
              <WaButton message="Assalam o alaikum, I have a question about your chairs." label="Chat on WhatsApp" className="my-1.5 !h-auto !min-h-0 flex-1 self-start !px-2.5 max-sm:!gap-1.5 max-sm:!text-xs max-[359px]:!px-1 sm:!px-4" />
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="wrap pb-36 pt-5 text-center text-[13px] lg:pb-5">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
