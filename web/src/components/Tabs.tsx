"use client";
import { ScrollRow } from "./ScrollRow";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PRODUCTS, byCategory, CATEGORIES, imageOf } from "@/lib/products";
import { ProductGrid } from "./ProductCard";

const TABS = [{ name: "Featured", items: CATEGORIES.flatMap((c) => byCategory(c.id).slice(0, 1)) }, ...CATEGORIES.map((c) => ({ name: c.name, items: PRODUCTS.filter((p) => p.category === c.id) }))];

export function Tabs() {
  const [t, setT] = useState(0);
  const [from, setFrom] = useState(0); // which side the new chairs come from: 1 right, -1 left
  const list = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number }>();
  // The dark pill sits behind the chosen tab, and follows it when fonts or the screen change its size.
  useEffect(() => {
    const tab = list.current!.querySelectorAll("button")[t];
    const place = () => setPill({ left: tab.offsetLeft, width: tab.offsetWidth });
    const watch = new ResizeObserver(place);
    watch.observe(tab);
    watch.observe(list.current!);
    return () => watch.disconnect();
  }, [t]);
  const open = (k: number) => { setFrom(Math.sign(k - t)); setT(k); };
  // Fetch a tab's photos as the pointer reaches it, so they are ready when it opens.
  const preload = (k: number) => TABS[k].items.forEach((p) => { new Image().src = imageOf(p); });

  return (
    <section className="wrap py-14">
      <div className="mb-9 flex flex-col items-center gap-6">
        <h2 className="font-serif text-[30px] font-medium leading-none sm:text-[40px]">Our chairs</h2>
        <ScrollRow frame="rounded-full border border-line bg-surface" scroller={list} role="tablist" round="rounded-full" className="relative flex gap-1 rounded-full p-1">
          {pill && <span aria-hidden="true" style={pill} className="absolute bottom-1 top-1 rounded-full bg-ink transition-[left,width] duration-[450ms] ease-arch" />}
          {TABS.map((x, k) => (
            <button key={x.name} role="tab" aria-selected={t === k} onClick={() => open(k)} onPointerEnter={() => preload(k)} className={`relative h-10 cursor-pointer whitespace-nowrap rounded-full px-5 text-sm ${t === k ? `text-white ${pill ? "" : "bg-ink"}` : "text-muted hover:text-accent"}`}>
              {x.name}
            </button>
          ))}
        </ScrollRow>
      </div>
      <div key={t} style={{ "--from": `${from * 28}px` } as React.CSSProperties} className="animate-[glide_.45s_var(--ease-arch)]"><ProductGrid products={TABS[t].items} /></div>
      <div className="mt-12 text-center"><Link href="/shop/" className="btn btn-outline">View all chairs</Link></div>
    </section>
  );
}
