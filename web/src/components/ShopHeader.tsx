import Link from "next/link";
import { CATEGORIES, PRODUCTS, byCategory } from "@/lib/products";

export function ShopHeader({ title, intro, active }: { title: string; intro: string; active?: string }) {
  const tabs = [{ id: "", name: "All", n: PRODUCTS.length }, ...CATEGORIES.map((c) => ({ id: c.id as string, name: c.name, n: byCategory(c.id).length }))];
  return (
    <>
      <section className="wrap pb-8 pt-10 lg:pt-14">
        <p className="text-[13px] text-muted"><Link href="/">Home</Link> / <Link href="/shop/">Shop</Link>{active && ` / ${title}`}</p>
        <div className="mt-5 grid items-end gap-x-16 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
          <h1 className="animate-[rise_.8s_var(--ease-arch)] font-serif text-[clamp(38px,5.4vw,64px)] leading-[1.04]">{title}</h1>
          <p className="leading-relaxed text-muted lg:pb-2">{intro}</p>
        </div>
      </section>
      <nav aria-label="Categories" className="border-b border-line">
        <ul className="wrap noscroll flex gap-8 overflow-x-auto">
          {tabs.map((c) => {
            const on = (active ?? "") === c.id;
            return (
              <li key={c.id}>
                <Link href={c.id ? `/shop/${c.id}/` : "/shop/"} aria-current={on ? "page" : undefined} className={`relative flex h-12 items-center whitespace-nowrap text-sm transition-colors ${on ? "font-medium" : "text-muted hover:text-ink"}`}>
                  {c.name}<sup className="ml-1 text-[10.5px] text-muted">{c.n}</sup>
                  <span className={`absolute inset-x-0 -bottom-px h-px origin-left bg-ink transition-transform duration-500 ${on ? "scale-x-100" : "scale-x-0"}`} />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
