import { ScrollRow } from "./ScrollRow";
import Link from "next/link";
import { CATEGORIES, byCategory, imageOf } from "@/lib/products";
import { HERO_CARD, HeroBand } from "./HeroBand";

// Categories added in the admin, or without a wide photo, use the default one.
const WIDE = ["ergonomic", "executive", "visitor"] as const;

export function ShopHeader({ title, intro, active }: { title: string; intro: string; active?: string }) {
  const tiles = [{ id: "", name: "All chairs", img: "/img/hero-ergonomic-m.webp" }, ...CATEGORIES.map((c) => ({ id: c.id as string, name: c.name, img: byCategory(c.id)[0] && imageOf(byCategory(c.id)[0]) }))];
  return (
    <>
      <HeroBand image={WIDE.find((w) => w === active) ?? "ergonomic"} title={title} intro={intro} compact />
      <div className="wrap">
        <nav aria-label="Categories" className={HERO_CARD}>
          <ScrollRow round="rounded-[inherit]" className="p-3 sm:p-4">
          <ul className="flex w-max min-w-full gap-2 sm:gap-3">
            {tiles.map((c) => {
              const on = (active ?? "") === c.id;
              return (
                <li key={c.id} className={`min-w-[124px] flex-1 ${on ? "max-sm:order-first" : ""}`}>
                  <Link href={c.id ? `/shop/${c.id}/` : "/shop/"} aria-current={on ? "page" : undefined} className={`group block rounded-[24px_8px_8px_8px] p-1.5 transition-colors duration-500 ${on ? "bg-accent text-white" : "hover:bg-bg"}`}>
                    <span className="block h-16 overflow-hidden rounded-[20px_5px_5px_5px] bg-art sm:h-20">
                      {c.img && <img src={c.img} alt="" width={240} height={300} className="h-full w-full object-cover transition-transform duration-700 ease-arch group-hover:scale-110" />}
                    </span>
                    <span className="block whitespace-nowrap px-1 pb-0.5 pt-2 text-center text-[13px] font-medium sm:text-sm">{c.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          </ScrollRow>
        </nav>
      </div>
    </>
  );
}
