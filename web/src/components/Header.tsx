"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, Phone, Search, X } from "lucide-react";
import { CATEGORIES, PRODUCTS, byCategory, categoryName, imageOf } from "@/lib/products";
import { rs, waLink } from "@/lib/format";
import { SITE } from "@/lib/config";
import { WaIcon } from "./WaButton";

const NAV = [["/", "Home"], ["/shop/", "Shop"], ["/bulk-orders/", "Bulk orders"], ["/about/", "About"], ["/contact/", "Contact"]];
const POPULAR = ["Mesh", "Executive", "Study", "Visitor", "Leatherette"];

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const close = () => { setMenu(false); setSearch(false); };

  useEffect(() => { setMenu(false); setSearch(false); }, [path]);
  useEffect(() => {
    if (!menu && !search) return;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", key);
    const focus = search ? setTimeout(() => input.current?.focus(), 80) : undefined;
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", key); clearTimeout(focus); };
  }, [menu, search]);

  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length ? PRODUCTS.filter((p) => { const h = `${p.name} ${p.sku} ${p.material} ${categoryName(p.category)}`.toLowerCase(); return words.every((w) => h.includes(w)); }) : [];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-surface">
        <div className="wrap flex h-[72px] items-center gap-3 lg:gap-6">
          <button onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu} className="icon-btn -ml-2 inline-flex h-11 w-11 shrink-0 items-center justify-center lg:hidden"><Menu size={22} strokeWidth={1.5} /></button>
          <Link href="/" className="shrink-0 py-2"><img src="/img/logo.webp" alt={SITE.name} width={600} height={139} className="h-auto w-[132px] xl:w-[160px]" /></Link>
          <nav aria-label="Main" className="hidden min-w-0 flex-1 justify-center lg:flex">
            <ul className="flex gap-4 text-[13px] xl:gap-7 xl:text-sm">
              {NAV.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} aria-current={path === href ? "page" : undefined} className={`group/nav relative flex h-[72px] items-center whitespace-nowrap transition-colors duration-300 ${path === href ? "font-medium text-accent" : "text-[#4a4945] hover:text-ink"}`}>
                    {label}
                    <span className={`absolute inset-x-0 bottom-0 h-0.5 origin-center bg-accent transition-transform duration-500 ease-arch ${path === href ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"}`} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-1 lg:ml-0 lg:gap-2">
            <button onClick={() => setSearch(true)} aria-label="Search" className="icon-btn inline-flex h-11 w-11 items-center justify-center"><Search size={20} strokeWidth={1.5} /></button>
            <a href={waLink("Assalam o Alaikum, I'd like to ask about Comfura chairs.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us" className="btn btn-wa !px-4">
              <WaIcon /><span className="hidden sm:inline lg:hidden xl:inline">WhatsApp us</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-50 lg:hidden ${menu ? "" : "pointer-events-none"}`} inert={!menu}>
        <div onClick={close} className={`absolute inset-0 bg-ink/40 transition-opacity duration-500 ${menu ? "opacity-100" : "opacity-0"}`} />
        <div role="dialog" aria-modal="true" aria-label="Menu" className={`absolute inset-y-0 left-0 flex w-[88%] max-w-[380px] flex-col overflow-hidden rounded-r-[32px] bg-surface shadow-2xl transition-transform duration-700 ease-arch ${menu ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex shrink-0 items-start justify-between px-8 pb-2 pt-7 [@media(max-height:500px)]:pt-3">
            <span><img src="/img/logo.webp" alt={SITE.name} width={600} height={139} className="h-auto w-[160px]" /><span className="mt-2 block text-[13px] text-muted [@media(max-height:500px)]:hidden">{SITE.tagline}</span></span>
            <button onClick={close} aria-label="Close menu" className="icon-btn -mr-2 -mt-1.5 inline-flex h-11 w-11 items-center justify-center border border-line"><X size={18} strokeWidth={1.4} /></button>
          </div>
          <nav aria-label="Menu" className="flex-1 overflow-y-auto px-8 py-5 [@media(max-height:500px)]:py-1">
            <ul className="divide-y divide-line/70">
              {NAV.map(([href, label], i) => (
                <li key={href} style={{ transitionDelay: menu ? `${180 + i * 45}ms` : "0ms" }} className={`transition-all duration-700 ease-arch ${menu ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}>
                  <Link href={href} onClick={close} aria-current={path === href ? "page" : undefined} className={`group flex items-center justify-between py-3.5 [@media(max-height:500px)]:py-2 [@media(max-height:500px)]:text-[17px] font-serif text-[21px] font-light tracking-[-0.01em] transition-colors hover:text-accent ${path === href ? "text-accent" : ""}`}>
                    {label}<span aria-hidden="true" className={`h-px bg-accent transition-all duration-500 ease-arch group-hover:w-8 ${path === href ? "w-8" : "w-0"}`} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="shrink-0 px-8 pb-6 pt-3 [@media(max-height:500px)]:pb-3 [@media(max-height:500px)]:pt-1">
            <a href={waLink("Assalam o Alaikum, I'd like to ask about Comfura chairs.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full"><WaIcon />Chat on WhatsApp</a>
            {SITE.phone && <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="mt-3 flex items-center justify-center gap-2 text-sm text-muted [@media(max-height:500px)]:hidden"><Phone size={15} className="text-accent" />{SITE.phone}</a>}
          </div>
        </div>
      </div>

      {/* Search panel */}
      <div className={`fixed inset-0 z-50 ${search ? "" : "pointer-events-none"}`} inert={!search}>
        <div onClick={close} className={`absolute inset-0 bg-ink/35 transition-opacity duration-500 ${search ? "opacity-100" : "opacity-0"}`} />
        <div role="dialog" aria-modal="true" aria-label="Search" className={`absolute inset-x-0 top-0 flex h-dvh flex-col bg-bg transition-transform duration-500 ease-arch md:h-auto md:max-h-[86vh] ${search ? "translate-y-0" : "-translate-y-full"}`}>
          <div className="shrink-0 border-b border-line bg-surface">
            <div className="wrap flex h-[72px] items-center gap-3 md:h-24">
              <Search size={22} strokeWidth={1.4} className="shrink-0 text-muted" />
              <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search chairs" aria-label="Search chairs" className="min-w-0 flex-1 bg-transparent font-serif text-2xl outline-none md:text-[34px]" />
              <button onClick={close} aria-label="Close search" className="icon-btn -mr-2 inline-flex h-11 w-11 items-center justify-center"><X size={22} strokeWidth={1.5} /></button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <div className="wrap py-8">
              {!words.length ? (
                <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
                  <div>
                    <p className="mb-4 text-[13px] text-muted">Popular searches</p>
                    <div className="flex flex-wrap gap-2">{POPULAR.map((w) => <button key={w} onClick={() => setQ(w)} className="btn btn-line">{w}</button>)}</div>
                  </div>
                  <div>
                    <p className="mb-4 text-[13px] text-muted">Browse categories</p>
                    <ul className="grid grid-cols-4 gap-3">
                      {CATEGORIES.filter((c) => byCategory(c.id).length).map((c) => (
                        <li key={c.id}><Link href={`/shop/${c.id}/`} onClick={close} className="group block">
                          <span className="block aspect-square overflow-hidden bg-art">{search && <img src={imageOf(byCategory(c.id)[0])} alt="" width={200} height={200} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />}</span>
                          <span className="mt-2 block text-[13px] group-hover:text-accent">{c.name}</span>
                        </Link></li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : hits.length ? (
                <>
                  <div className="mb-4 flex items-center justify-between text-[13px] text-muted">
                    <span>{hits.length} {hits.length === 1 ? "result" : "results"}</span>
                    <Link href="/shop/" onClick={close} className="inline-flex items-center gap-1.5 py-2 hover:text-accent">See all chairs <ArrowRight size={14} /></Link>
                  </div>
                  <ul className="grid gap-x-10 md:grid-cols-2">
                    {hits.slice(0, 8).map((p) => (
                      <li key={p.slug}><Link href={`/product/${p.slug}/`} onClick={close} className="group flex items-center gap-4 border-b border-line py-3">
                        <img src={imageOf(p)} alt="" width={56} height={70} className="h-[70px] w-14 bg-art object-cover" />
                        <span className="min-w-0 flex-1"><span className="line-clamp-2 text-[15px] leading-snug group-hover:text-accent">{p.name}</span><span className="block text-[12.5px] text-muted">{p.sku} · {categoryName(p.category)}</span></span>
                        <span className="text-sm font-medium tabular-nums">{rs(p.price)}</span>
                      </Link></li>
                    ))}
                  </ul>
                </>
              ) : (
                <div className="py-10 text-center">
                  <p className="font-serif text-2xl">No matches for “{q.trim()}”</p>
                  <a href={waLink(`Assalam o Alaikum, I'm looking for: ${q.trim()}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-6"><WaIcon />Ask on WhatsApp</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
