"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Mail, Menu, Phone, Search, ShoppingBag, X } from "lucide-react";
import { CATEGORIES, PRODUCTS, byCategory, categoryName, imageOf } from "@/lib/products";
import { rs, waLink } from "@/lib/format";
import { SITE } from "@/lib/config";
import { WaIcon } from "./WaButton";

const NAV = [["/", "Home"], ...CATEGORIES.map((c) => [`/shop/${c.id}/`, c.name]), ["/shop/", "Shop all"], ["/bulk-orders/", "Bulk orders"], ["/about/", "About"], ["/contact/", "Contact"]];
const BIG = [["/", "Home"], ["/shop/", "Shop all"], ["/bulk-orders/", "Bulk orders"], ["/about/", "About"], ["/contact/", "Contact"]];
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

  const count = useCart().reduce((s, i) => s + i.qty, 0);
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length ? PRODUCTS.filter((p) => { const h = `${p.name} ${p.sku} ${p.material} ${categoryName(p.category)}`.toLowerCase(); return words.every((w) => h.includes(w)); }) : [];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-surface md:-top-[73px]">
        <div className="wrap grid h-[72px] grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="flex items-center">
            <button onClick={() => setSearch(true)} className="hidden h-10 w-[240px] items-center gap-2 border-b border-line text-left transition-colors duration-500 hover:border-ink md:flex">
              <Search size={16} strokeWidth={1.6} className="text-muted" /><span className="text-[15px] text-muted">Search chairs</span>
            </button>
            <div className="-ml-2 flex md:hidden">
              <button onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu} className="inline-flex h-11 w-11 items-center justify-center"><Menu size={22} strokeWidth={1.5} /></button>
              <button onClick={() => setSearch(true)} aria-label="Search" className="inline-flex h-11 w-11 items-center justify-center"><Search size={20} strokeWidth={1.5} /></button>
            </div>
          </div>
          <Link href="/" className="font-serif text-[30px] leading-none sm:text-[36px]">{SITE.name}</Link>
          <div className="flex items-center justify-end gap-5 text-sm">
            <div className="hidden text-right leading-tight lg:block"><div className="text-xs text-muted">Sales (sample)</div><div className="font-medium tabular-nums">{SITE.phone}</div></div>
            <a href={waLink("Assalam o Alaikum, I'd like to ask about Comfura chairs.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us" className="btn btn-wa hidden sm:inline-flex sm:!px-4">
              <WaIcon /><span>WhatsApp us</span>
            </a>
            <Link href="/cart/" aria-label={`Cart, ${count} items`} className="relative -mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center">
              <ShoppingBag size={22} strokeWidth={1.5} />
              {count > 0 && <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-white">{count}</span>}
            </Link>
          </div>
        </div>
        <nav aria-label="Main" className="hidden border-t border-line md:block">
          <ul className="wrap flex flex-wrap justify-center gap-x-5 text-sm lg:gap-8">
            {NAV.map(([href, label]) => (
              <li key={href}>
                <Link href={href} aria-current={path === href ? "page" : undefined} className={`group/nav relative flex h-11 items-center whitespace-nowrap transition-colors duration-300 ${path === href ? "font-medium text-accent" : "text-[#4a4945] hover:text-ink"}`}>
                  {label}
                  <span className={`absolute inset-x-0 bottom-[7px] h-[1.5px] origin-center bg-accent transition-transform duration-500 ease-arch ${path === href ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"}`} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-50 md:hidden ${menu ? "" : "pointer-events-none"}`} inert={!menu}>
        <div onClick={close} className={`absolute inset-0 bg-ink/40 transition-opacity duration-500 ${menu ? "opacity-100" : "opacity-0"}`} />
        <div role="dialog" aria-modal="true" aria-label="Menu" className={`absolute inset-y-0 left-0 flex w-[88%] max-w-[380px] flex-col bg-bg transition-transform duration-700 ease-arch ${menu ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex h-[72px] shrink-0 items-center justify-between px-6">
            <span className="font-serif text-[28px] leading-none">{SITE.name}</span>
            <button onClick={close} aria-label="Close menu" className="-mr-2 inline-flex h-11 w-11 items-center justify-center"><X size={22} strokeWidth={1.3} /></button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 pb-8">
            <ul className="pt-4">
              {BIG.map(([href, label], i) => (
                <li key={href} style={{ transitionDelay: menu ? `${150 + i * 60}ms` : "0ms" }} className={`transition-all duration-700 ease-arch ${menu ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
                  <Link href={href} onClick={close} className={`block py-2 font-serif text-[34px] leading-[1.15] ${path === href ? "text-accent" : ""}`}>{label}</Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-line pt-6">
              <p className="mb-3 text-[13px] text-muted">Collections</p>
              <ul className="grid grid-cols-2 gap-x-6 text-[15px]">
                {[...CATEGORIES.map((c) => [`/shop/${c.id}/`, c.name])].map(([href, label]) => <li key={href}><Link href={href} onClick={close} className="block py-2">{label}</Link></li>)}
              </ul>
            </div>
            <div className="mt-8 space-y-3 border-t border-line pt-6 text-sm text-muted">
              <p className="flex gap-3"><Phone size={16} className="text-accent" />{SITE.phone}</p>
              <p className="flex gap-3"><Mail size={16} className="text-accent" />{SITE.email}</p>
            </div>
          </div>
          <div className="shrink-0 border-t border-line px-6 pb-6 pt-4">
            <a href={waLink("Assalam o Alaikum, I'd like to ask about Comfura chairs.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full"><WaIcon />Chat on WhatsApp</a>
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
              <button onClick={close} aria-label="Close search" className="-mr-2 inline-flex h-11 w-11 items-center justify-center"><X size={22} strokeWidth={1.5} /></button>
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
                        <span className="min-w-0 flex-1"><span className="block truncate text-[15px] group-hover:text-accent">{p.name}</span><span className="block text-[12.5px] text-muted">{p.sku} · {categoryName(p.category)}</span></span>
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
