"use client";
import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { BUYERS } from "@/lib/packs";

export function BulkBanner() {
  const [i, setI] = useState(0);
  const b = BUYERS[i];
  return (
    <section aria-labelledby="bulk-title" className="border-y border-line bg-surface">
      <div className="mx-auto grid max-w-[1320px] lg:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden bg-art lg:aspect-auto lg:min-h-[480px]">
          <img key={b.id} src={`/img/${b.image}.webp`} alt="" width={720} height={900} loading="lazy" className="absolute inset-0 h-full w-full animate-[rise_.7s_var(--ease-arch)] object-cover" />
        </div>
        <div className="flex min-w-0 flex-col justify-center px-5 py-10 lg:px-14 lg:py-14">
          <p className="text-[13px] text-accent">Bulk orders</p>
          <div role="group" aria-label="Who are you ordering for?" className="mt-3 flex flex-wrap gap-2">
            {BUYERS.map((x, k) => (
              <button key={x.id} onClick={() => setI(k)} aria-pressed={k === i} className={`min-h-11 border px-4 text-sm transition-colors ${k === i ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}>{x.name}</button>
            ))}
          </div>
          <h2 id="bulk-title" className="mt-7 max-w-[18ch] font-serif text-[30px] leading-[1.08] sm:min-h-[2.16em] sm:text-[40px]">{b.title}</h2>
          <ul className="mt-5 grid gap-2 text-sm">
            {[...b.points, "Price quoted for your quantity"].map((x) => <li key={x} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-wa" />{x}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/bulk-orders/?for=${b.id}`} className="btn btn-ink">Get a bulk quote</Link>
            <Link href="/guide/" className="btn border border-ink hover:bg-ink hover:text-white">Which chair suits me?</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
