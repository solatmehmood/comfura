import Link from "next/link";
import { imageOf, type Product } from "@/lib/products";
import { orderMessage, rs, waLink } from "@/lib/format";
import { WaIcon } from "./WaButton";
import { AddToCart } from "./AddToCart";

export function ProductCard({ p, eager = false }: { p: Product; eager?: boolean }) {
  const href = `/product/${p.slug}/`;
  return (
    <article className="group flex h-full flex-col">
      <div className="relative">
        <Link href={href} aria-label={p.name} className="lift relative block aspect-[4/5] overflow-hidden bg-art">
          <img src={imageOf(p)} alt={`${p.name}${p.sample ? ", sample photo" : ""}`} width={720} height={900} loading={eager ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-arch group-hover:scale-[1.06]" />
          {p.images[1] && <img src={imageOf(p, 1)} alt="" width={720} height={900} loading="lazy"
            className="absolute inset-0 hidden h-full w-full object-cover opacity-0 transition-all duration-700 ease-arch group-hover:scale-[1.03] group-hover:opacity-100 sm:block" />}
        </Link>
        <div className="pointer-events-none absolute left-0 top-3 flex flex-col items-start gap-1 text-xs">
          {p.sample && <span className="bg-surface px-2.5 py-1">Sample</span>}
        </div>
        <div className="absolute inset-x-3 bottom-3 hidden gap-2 transition-all duration-500 ease-arch group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 sm:flex sm:translate-y-2 sm:opacity-0">
          <Link href={href} className="press flex h-10 flex-1 items-center justify-center bg-surface text-[13px] font-medium hover:bg-ink hover:text-white">Quick view</Link>
          <AddToCart sku={p.sku} colour={p.finishes[0]?.name ?? ""} name={p.name} icon className="press inline-flex h-10 w-10 items-center justify-center bg-ink text-white hover:bg-accent" />
          <a href={waLink(orderMessage(p))} target="_blank" rel="noopener noreferrer" aria-label={`Order ${p.name} on WhatsApp`} className="press btn-wa inline-flex h-10 w-10 items-center justify-center"><WaIcon /></a>
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-3">
        {p.finishes.length > 0 && (
        <div className="mb-2 flex items-center gap-1.5" aria-label={`${p.finishes.length} finishes`}>
          {p.finishes.map((f) => <span key={f.name} title={f.name} className="h-3.5 w-3.5 rounded-full ring-1 ring-[#d9d5cc] ring-offset-1" style={{ background: f.hex }} />)}
          <span className="ml-1 text-xs text-muted">{p.finishes.length === 1 ? "1 finish" : `${p.finishes.length} finishes`}</span>
        </div>
        )}
        <h3 className="text-[15px] leading-snug"><Link href={href} className="transition-colors duration-300 group-hover:text-accent">{p.name}</Link></h3>
        <p className="mt-1.5 text-[15px] font-semibold tabular-nums">{rs(p.price)}</p>
        <p className="mt-0.5 text-[12.5px] text-muted">{p.material}, made to order</p>
        <div className="mt-auto pt-3">
          <div className="flex gap-2 sm:hidden">
            <AddToCart sku={p.sku} colour={p.finishes[0]?.name ?? ""} name={p.name} className="btn btn-ink flex-1 whitespace-nowrap !gap-1.5 !px-2 !text-[13px] [&>svg]:hidden" />
            <a href={waLink(orderMessage(p))} target="_blank" rel="noopener noreferrer" aria-label={`Order ${p.name} on WhatsApp`} className="press btn-wa flex h-12 w-12 shrink-0 items-center justify-center"><WaIcon /></a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products, cols = 4, centred = false }: { products: Product[]; cols?: 3 | 4; centred?: boolean }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 ${centred ? "lg:flex lg:justify-center lg:gap-x-8" : cols === 3 ? "lg:grid-cols-3 lg:gap-x-8" : "lg:grid-cols-4"}`}>
      {products.map((p, i) => <li key={p.slug} className={centred ? "lg:max-w-[360px] lg:flex-1" : undefined}><ProductCard p={p} eager={i < 2} /></li>)}
    </ul>
  );
}
