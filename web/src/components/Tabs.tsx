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
      <div className="mb-9 flex flex-col items-center gap-6">
        <h2 className="font-serif text-[30px] font-medium leading-none sm:text-[40px]">Our chairs</h2>
        <div className="noscroll flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-surface p-1" role="tablist">
          {TABS.map((x, k) => <button key={x.name} role="tab" aria-selected={t === k} onClick={() => setT(k)} className={`h-10 cursor-pointer whitespace-nowrap rounded-full px-5 text-sm transition-colors duration-500 ${t === k ? "bg-ink text-white" : "text-muted hover:text-accent"}`}>{x.name}</button>)}
        </div>
      </div>
      <div key={t} className="animate-[rise_.6s_var(--ease-arch)]"><ProductGrid products={TABS[t].items} /></div>
      <div className="mt-12 text-center"><Link href="/shop/" className="btn btn-outline">View all chairs</Link></div>
    </section>
  );
}
