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
      <section aria-labelledby="cat-title" className="wrap pt-16">
        <h2 id="cat-title" className="text-center font-serif text-[30px] font-medium leading-none sm:text-[40px]">Shop by category</h2>
        <p className="mx-auto mt-3 max-w-[44ch] text-balance text-center text-muted">Pick the kind of seat you need.</p>
        <ul className="mt-9 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {CATEGORIES.filter((c) => byCategory(c.id).length).map((c) => (
            <li key={c.id}>
              <Link href={`/shop/${c.id}/`} className="lift group relative block aspect-[3/4] overflow-hidden rounded-[40px_12px_12px_12px] bg-art">
                <img src={imageOf(byCategory(c.id)[0])} alt="" width={720} height={900} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-arch group-hover:scale-[1.07]" />
                <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/75 to-transparent" />
                <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white sm:inset-x-6 sm:bottom-5">
                  <span className="min-w-0 font-serif text-lg font-medium leading-tight sm:text-xl">{c.name}</span>
                  <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 transition-colors duration-500 group-hover:border-accent group-hover:bg-accent sm:flex"><ArrowRight size={16} aria-hidden="true" /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Tabs />
      <BulkBanner />
      <Reviews />
    </>
  );
}
