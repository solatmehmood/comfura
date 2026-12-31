import Link from "next/link";
import { CATEGORIES, PRODUCTS, byCategory, imageOf } from "@/lib/products";
import { PageHead } from "./PageHead";

export function ShopHeader({ title, intro, active }: { title: string; intro: string; active?: string }) {
  const tabs = [{ id: "", name: "All", n: PRODUCTS.length }, ...CATEGORIES.map((c) => ({ id: c.id as string, name: c.name, n: byCategory(c.id).length }))];
  return (
    <>
      <PageHead title={title} intro={intro} hero={active ?? "ergonomic"} image={active && byCategory(active)[0] ? imageOf(byCategory(active)[0]) : undefined} />
      {/* Wider screens already list the categories in the site header. */}
      <nav aria-label="Categories" className="border-b border-line md:hidden">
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
