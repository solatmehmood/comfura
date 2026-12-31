import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { PromoStrip } from "@/components/PromoStrip";
import { Tabs } from "@/components/Tabs";
import { CATEGORIES, byCategory, imageOf } from "@/lib/products";
import { SITE } from "@/lib/config";
import { Reviews } from "@/components/Reviews";
import { BulkBanner } from "@/components/BulkBanner";
import { pageMeta } from "@/lib/seo";

export const metadata = { ...pageMeta("Office Chairs in Pakistan", SITE.description, "/"), title: { absolute: "Comfura: Office Chairs in Pakistan" } };

export default function Home() {
  return (
    <>
      <Hero />
      <PromoStrip />
      <div className="wrap pt-16">
        <div className="mb-7 flex items-end justify-between gap-4">
          <h2 className="font-serif text-[26px] leading-none sm:text-[40px]">Shop by category</h2>
          <Link href="/shop/" className="inline-flex items-center gap-1.5 whitespace-nowrap py-2 text-sm transition-colors hover:text-accent">View all<ArrowRight size={14} /></Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {CATEGORIES.filter((c) => byCategory(c.id).length).map((c) => (
            <li key={c.id}><Link href={`/shop/${c.id}/`} className="group block">
              <div className="lift relative aspect-square overflow-hidden bg-art">
                <img src={imageOf(byCategory(c.id)[0])} alt={`${c.name} chairs`} width={720} height={900} loading="lazy" className="h-full w-full object-cover transition-all duration-700 ease-arch group-hover:scale-[1.08]" />
                <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-accent/[.06]" />
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-[15px] transition-colors duration-300 group-hover:text-accent">{c.name}
                <ArrowRight size={14} className="-translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
              </div>
              <div className="text-[13px] text-muted">{byCategory(c.id).length} models</div>
            </Link></li>
          ))}
        </ul>
      </div>
      <Tabs />
      <BulkBanner />
      <Reviews />
    </>
  );
}
