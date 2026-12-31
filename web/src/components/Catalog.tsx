"use client";
import { useEffect, useState } from "react";
import { Grid3x3, LayoutGrid, SlidersHorizontal, X } from "lucide-react";
import type { Product } from "@/lib/products";
import { ProductGrid } from "./ProductCard";
import { WaButton } from "./WaButton";

const BANDS: [string, number, number][] = [["Under Rs. 15,000", 0, 15000], ["Rs. 15,000–25,000", 15000, 25000], ["Above Rs. 25,000", 25000, Infinity]];

export function Catalog({ products }: { products: Product[] }) {
  const [band, setBand] = useState<number | null>(null);
  const [mats, setMats] = useState<string[]>([]);
  const [sort, setSort] = useState("featured");
  const [cols, setCols] = useState<3 | 4>(4);
  const [drawer, setDrawer] = useState(false);
  const materials = [...new Set(products.map((p) => p.material))];
  const list = products.filter((p) => (band === null || (p.price >= BANDS[band][1] && p.price < BANDS[band][2])) && (!mats.length || mats.includes(p.material)));
  if (sort !== "featured") list.sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));
  // A short list needs no filtering or grid choice.
  const few = products.length <= 4;
  const clear = () => { setBand(null); setMats([]); };
  const pills: [string, () => void][] = [
    ...(band !== null ? [[BANDS[band][0], () => setBand(null)] as [string, () => void]] : []),
    ...mats.map((m) => [m, () => setMats((s) => s.filter((x) => x !== m))] as [string, () => void]),
  ];

  useEffect(() => {
    if (!drawer) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [drawer]);

  const chip = (on: boolean, label: string, click: () => void) => (
    <button key={label} onClick={click} aria-pressed={on} className={`press h-11 border px-5 text-sm ${on ? "border-ink bg-ink text-white" : "border-line bg-surface hover:border-ink"}`}>{label}</button>
  );

  return (
    <>
      <div className="sticky top-[72px] z-30 border-b border-line bg-bg md:top-[44px]">
        <div className="wrap flex h-14 items-center gap-4">
          {!few && <button onClick={() => setDrawer(true)} className="inline-flex h-11 shrink-0 items-center gap-2 text-sm font-medium transition-colors hover:text-accent">
            <SlidersHorizontal size={16} strokeWidth={1.6} />Filter{pills.length > 0 && <span className="inline-flex h-5 min-w-5 items-center justify-center bg-ink px-1.5 text-[11px] text-white">{pills.length}</span>}
          </button>}
          <div className="noscroll hidden min-w-0 items-center gap-2 overflow-x-auto md:flex">
            {pills.map(([l, remove]) => <button key={l} onClick={remove} className="press inline-flex h-8 items-center gap-1.5 whitespace-nowrap border border-line bg-surface pl-3 pr-2 text-[13px] hover:border-ink">{l}<X size={13} /></button>)}
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-5">
            <span role="status" className="text-[13px] text-muted">{list.length} {list.length === 1 ? "chair" : "chairs"}</span>
            <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className="h-11 bg-transparent text-sm font-medium">
              <option value="featured">Featured</option><option value="asc">Price, low to high</option><option value="desc">Price, high to low</option>
            </select>
            <div className={`hidden items-center gap-1 border-l border-line pl-4 ${few ? "" : "lg:flex"}`}>
              {([3, 4] as const).map((n) => <button key={n} onClick={() => setCols(n)} aria-label={`${n} per row`} aria-pressed={cols === n} className={`inline-flex h-8 w-8 items-center justify-center ${cols === n ? "" : "text-muted"}`}>{n === 3 ? <Grid3x3 size={16} /> : <LayoutGrid size={16} />}</button>)}
            </div>
          </div>
        </div>
      </div>
      <section className="wrap pt-10">
        <h2 className="sr-only">Chairs</h2>
        {list.length ? <ProductGrid products={list} cols={cols} centred={few} /> : (
          <div className="mx-auto max-w-md py-24 text-center">
            <p className="font-serif text-3xl">Nothing matches just yet</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button onClick={clear} className="btn btn-line">Clear filters</button>
              <WaButton message="Assalam o Alaikum, I'm looking for a chair." label="Ask on WhatsApp" />
            </div>
          </div>
        )}
      </section>
      <div className={`fixed inset-0 z-50 ${drawer ? "" : "pointer-events-none"}`} inert={!drawer}>
        <div onClick={() => setDrawer(false)} className={`absolute inset-0 bg-ink/35 transition-opacity duration-500 ${drawer ? "opacity-100" : "opacity-0"}`} />
        <aside role="dialog" aria-modal="true" aria-label="Filters" className={`absolute left-0 top-0 flex h-full w-full max-w-[420px] flex-col bg-bg transition-transform duration-500 ease-arch ${drawer ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-6">
            <p className="font-serif text-[26px]">Filter</p>
            <button onClick={() => setDrawer(false)} aria-label="Close filters" className="inline-flex h-11 w-11 items-center justify-center"><X size={18} /></button>
          </div>
          <div className="flex-1 space-y-9 overflow-y-auto px-6 py-7">
            <div><p className="mb-4 text-sm font-medium">Price</p><div className="flex flex-wrap gap-2">{BANDS.map(([l], i) => chip(band === i, l, () => setBand(band === i ? null : i)))}</div></div>
            <div><p className="mb-4 text-sm font-medium">Material</p><div className="flex flex-wrap gap-2">{materials.map((m) => chip(mats.includes(m), m, () => setMats((s) => (s.includes(m) ? s.filter((x) => x !== m) : [...s, m]))))}</div></div>
          </div>
          <div className="flex shrink-0 gap-3 border-t border-line px-6 py-4">
            <button onClick={clear} className="btn btn-line">Clear all</button>
            <button onClick={() => setDrawer(false)} className="btn btn-ink flex-1">Show {list.length} {list.length === 1 ? "chair" : "chairs"}</button>
          </div>
        </aside>
      </div>
    </>
  );
}
