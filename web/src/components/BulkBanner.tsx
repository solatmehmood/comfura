"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { BUYERS } from "@/lib/packs";

export function BulkBanner() {
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState([0]); // photos are downloaded only when first shown
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [chosen, setChosen] = useState(false); // stop rotating once the visitor picks a tab
  const ref = useRef<HTMLElement>(null);
  const b = BUYERS[i];
  if (!seen.includes(i)) setSeen([...seen, i]);
  const auto = visible && !hover && !chosen;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % BUYERS.length), 5000);
    return () => clearTimeout(t);
  }, [auto, i]);
  const step = (n: number) => ({ animationDelay: `${n * 80}ms` });
  const IN = "animate-[rise_.6s_var(--ease-arch)_both]";
  return (
    <section ref={ref} aria-labelledby="bulk-title" className="border-y border-line bg-surface" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}>
      <div className="mx-auto grid max-w-[1320px] lg:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden bg-art lg:aspect-auto lg:min-h-[480px]">
          {BUYERS.map((x, k) => seen.includes(k) && (
            <div key={x.id} className={`absolute inset-0 transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`}>
              <img src={`/img/${x.image}.webp`} alt="" width={720} height={900} loading="lazy" className={`h-full w-full object-cover ${k === i && visible ? "animate-[zoom_6s_ease-out_both]" : ""}`} />
            </div>
          ))}
        </div>
        <div className="flex min-w-0 flex-col justify-center px-5 py-10 lg:px-14 lg:py-14">
          <p className="text-[13px] text-accent">Bulk orders</p>
          <div role="group" aria-label="Who are you ordering for?" className="mt-3 flex flex-wrap gap-2">
            {BUYERS.map((x, k) => (
              <button key={x.id} onClick={() => { setI(k); setChosen(true); }} aria-pressed={k === i} className={`relative min-h-11 overflow-hidden border px-4 text-sm transition-all duration-300 hover:-translate-y-0.5 ${k === i ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}>
                {x.name}
                {k === i && auto && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left animate-[grow_5s_linear_both] bg-accent motion-reduce:hidden" />}
              </button>
            ))}
          </div>
          <h2 key={b.id} id="bulk-title" className={`${IN} mt-7 max-w-[18ch] font-serif text-[30px] leading-[1.08] sm:min-h-[2.16em] sm:text-[40px]`}>{b.title}</h2>
          <ul key={b.id + "-points"} className="mt-5 grid gap-2 text-sm">
            {[...b.points, "Price quoted for your quantity"].map((x, n) => <li key={x} style={step(n + 1)} className={`flex gap-2 ${IN}`}><Check size={16} className="mt-0.5 shrink-0 text-wa" />{x}</li>)}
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
