"use client";
import Link from "next/link";
import { useState } from "react";
import { PRODUCTS, byCategory, CATEGORIES } from "@/lib/products";
import { ProductGrid } from "./ProductCard";

const TABS = [{ name: "Featured", items: CATEGORIES.flatMap((c) => byCategory(c.id).slice(0, 2)) }, ...CATEGORIES.map((c) => ({ name: c.name, items: PRODUCTS.filter((p) => p.category === c.id) }))];

export function Tabs() {
  const [t, setT] = useState(0);
  return (
    <section className="wrap py-14">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-serif text-[30px] leading-none sm:text-[40px]">New chairs</h2>
        <div className="noscroll flex max-w-full gap-6 overflow-x-auto" role="tablist">
          {TABS.map((x, k) => <button key={x.name} role="tab" aria-selected={t === k} onClick={() => setT(k)} className={`h-11 whitespace-nowrap text-sm transition-colors duration-500 ${t === k ? "font-medium" : "text-muted hover:text-ink"}`}>{x.name}</button>)}
        </div>
      </div>
      <div key={t} className="animate-[rise_.6s_var(--ease-arch)]"><ProductGrid products={TABS[t].items} /></div>
      <div className="mt-12 text-center"><Link href="/shop/" className="btn border border-ink px-8 hover:bg-ink hover:text-white">View all chairs</Link></div>
    </section>
  );
}
