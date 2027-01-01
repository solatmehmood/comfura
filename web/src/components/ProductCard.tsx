import Link from "next/link";
import { imageOf, percentOff, type Product } from "@/lib/products";
import { orderMessage, rs, waLink } from "@/lib/format";
import { reviewsFor } from "@/lib/reviews";
import { WaIcon } from "./WaButton";

export function ProductCard({ p, eager = false }: { p: Product; eager?: boolean }) {
  const href = `/product/${p.slug}/`;
  const { list, average } = reviewsFor(p.sku);
  return (
    <article className="group flex h-full flex-col">
      <div className="relative">
        <Link href={href} aria-label={p.name} className="lift relative isolate block aspect-[4/5] overflow-hidden rounded-[28px_10px_10px_10px] bg-art">
          <img src={imageOf(p)} alt={p.name} width={720} height={900} loading={eager ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-arch group-hover:scale-[1.06]" />
          {p.images[1] && <img src={imageOf(p, 1)} alt="" width={720} height={900} loading="lazy"
            className="absolute inset-0 hidden h-full w-full object-cover opacity-0 transition-all duration-700 ease-arch group-hover:scale-[1.03] group-hover:opacity-100 sm:block" />}
        </Link>
        <div className="pointer-events-none absolute left-3 bottom-3 flex max-sm:bottom-3 sm:bottom-auto sm:left-auto sm:right-3 sm:top-3 flex-col items-start gap-1 text-xs">
          {percentOff(p) > 0 && <span className="rounded-full bg-accent px-3 py-1 font-medium text-white">{percentOff(p)}% off</span>}
          {p.badge && <span className={`rounded-full px-3 py-1 font-medium text-white ${p.badge === "Sale" ? "bg-accent" : "bg-ink"}`}>{p.badge}</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-3">
        {p.finishes.length > 0 && (
        <div className="mb-2 flex items-center gap-1.5" role="img" aria-label={`Colours: ${p.finishes.map((f) => f.name).join(", ")}`}>
          {p.finishes.map((f) => <span key={f.name} title={f.name} className="h-3.5 w-3.5 rounded-full ring-1 ring-[#d9d5cc] ring-offset-1" style={{ background: f.hex }} />)}
        </div>
        )}
        <h3 className="text-[15px] leading-snug"><Link href={href} className="transition-colors duration-300 group-hover:text-accent">{p.name}</Link></h3>
        {list.length > 0 && (
          <p className="mt-1 text-[12.5px] tabular-nums text-muted" aria-label={`Rated ${average.toFixed(1)} out of 5, ${list.length} reviews`}><span aria-hidden="true"><span className="text-accent">★</span> {average.toFixed(1)} ({list.length})</span></p>
        )}
        <p className="mt-1.5 flex flex-wrap gap-x-2 text-[15px] font-semibold tabular-nums"><span className="whitespace-nowrap">{rs(p.price)}</span>{percentOff(p) > 0 && <s className="whitespace-nowrap font-normal text-muted">{rs(p.oldPrice!)}</s>}</p>
        <p className="mt-0.5 text-[12.5px] text-muted">{p.material}, good for {p.hours} hours a day</p>
        <div className="mt-auto pt-3">
          <a href={waLink(orderMessage(p))} target="_blank" rel="noopener noreferrer" aria-label={`Order ${p.name} on WhatsApp`} className="btn btn-wa w-full !gap-1.5 !px-2 !text-[13px]"><WaIcon /><span>Order<span className="hidden sm:inline"> on WhatsApp</span></span></a>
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
