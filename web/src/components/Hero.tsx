"use client";
import { CATEGORIES } from "@/lib/products";
import Link from "next/link";
import { useEffect, useState } from "react";

const SLIDES = [
  { id: "ergonomic", label: "Ergonomic mesh", title: "Office chairs for long working days" },
  { id: "executive", label: "Executive", title: "For the head of the desk" },
  { id: "visitor", label: "Visitor", title: "Ready for your meeting room" },
];

const TITLE = "mt-2 font-serif text-3xl leading-tight lg:text-5xl [text-wrap:balance]";

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false); // while the pointer or keyboard is on the slider
  const [seen, setSeen] = useState([0]); // download a slide photo only when it is first shown
  if (!seen.includes(i)) setSeen([...seen, i]);
  const go = (d: number) => setI((v) => (v + d + SLIDES.length) % SLIDES.length);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(1), 6000);
    return () => clearTimeout(t);
  }, [i, paused]);
  const s = SLIDES[i];
  return (
    <section aria-label="Collections" aria-roledescription="carousel" className="group relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="relative aspect-[4/3] overflow-hidden bg-art sm:aspect-[16/7] lg:aspect-auto lg:h-[min(600px,68vh)]">
        {SLIDES.map((x, k) => (
          <Link key={x.id} href={CATEGORIES.some((c) => c.id === x.id) ? `/shop/${x.id}/` : "/shop/"} tabIndex={-1} aria-hidden="true" className={`absolute inset-0 transition-opacity duration-1000 ${k === i ? "z-[1] opacity-100" : "opacity-0"}`}>
            {seen.includes(k) && (
            <picture>
              <source media="(max-width: 639px)" srcSet={`/img/hero-${x.id}-m.webp`} />
              <img src={`/img/hero-${x.id}.webp`} alt="" width={1600} height={700} fetchPriority={k === 0 ? "high" : "low"} className="h-full w-full object-cover" />
            </picture>
            )}
          </Link>
        ))}
        <button onClick={() => go(-1)} aria-label="Previous slide" className="icon-btn absolute left-3 top-1/2 z-[3] hidden h-11 w-11 -translate-y-1/2 rounded-full bg-surface/80 text-2xl hover:bg-accent opacity-0 focus-visible:opacity-100 group-hover:opacity-100 sm:block">‹</button>
        <button onClick={() => go(1)} aria-label="Next slide" className="icon-btn absolute right-3 top-1/2 z-[3] hidden h-11 w-11 -translate-y-1/2 rounded-full bg-surface/80 text-2xl hover:bg-accent opacity-0 focus-visible:opacity-100 group-hover:opacity-100 sm:block">›</button>
      </div>
      <div className="px-5 pt-5 text-center sm:pointer-events-none sm:absolute sm:inset-0 sm:z-[2] sm:flex sm:items-center sm:px-16 sm:pb-12 sm:pt-0 sm:text-left lg:pb-0">
        <div className="mx-auto w-full max-w-[1320px]">
          <div key={s.id} className={`${seen.length > 1 ? "animate-[rise_.9s_var(--ease-arch)]" : ""} sm:pointer-events-auto sm:max-w-[360px] sm:bg-bg/92 sm:p-6 lg:max-w-[440px] lg:p-8`}>
            <p className="text-sm text-muted">{s.label}</p>
            {i === 0 ? <h1 className={TITLE}>{s.title}</h1> : <p className={TITLE}>{s.title}</p>}
            <Link href={CATEGORIES.some((c) => c.id === s.id) ? `/shop/${s.id}/` : "/shop/"} className="btn btn-ink mt-5">Shop now</Link>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center py-1 sm:absolute sm:bottom-1 sm:py-0 sm:left-1/2 sm:z-[3] sm:-translate-x-1/2 sm:bg-bg/92">
        {SLIDES.map((x, k) => (
          <button key={x.id} onClick={() => setI(k)} aria-label={`Show ${x.label}`} aria-current={k === i} className="flex h-11 w-11 items-center justify-center">
            <span className={`h-2 w-2 rounded-full ${k === i ? "bg-ink" : "bg-ink/30"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
