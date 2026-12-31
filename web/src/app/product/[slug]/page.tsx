import { Reviews } from "@/components/Reviews";
import Link from "next/link";
import { Armchair, ArrowRight, Layers, Ruler } from "lucide-react";
import { ProductBuy } from "@/components/ProductBuy";
import { TrustStrip } from "@/components/TrustStrip";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { ProductGrid } from "@/components/ProductCard";
import { PRODUCTS, categoryName, getProduct, imageOf, percentOff } from "@/lib/products";
import { rs } from "@/lib/format";
import { abs, breadcrumbs, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/config";

const HEADING = "font-serif text-[28px] font-medium leading-tight sm:text-[36px]";

type Props = { params: Promise<{ slug: string }> };
const short = (s: string) => { const t = s.replace(/\s+/g, " "); return t.length > 120 ? `${t.slice(0, 120).replace(/\s+\S*$/, "")}…` : t; };
export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const p = getProduct((await params).slug);
  return p ? pageMeta(`${p.name} Price in Pakistan`, `${p.name}: ${rs(p.price)}. ${short(p.summary)} Order on WhatsApp.`, `/product/${p.slug}/`) : {};
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const related = [...PRODUCTS].filter((x) => x.slug !== p.slug).sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 4);
  // Three categories of six. A part left empty in the admin is skipped. A part left empty in the admin is skipped.
  const made: Record<string, string> = Object.fromEntries((p.details ?? []).map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]));
  const cards = [
    { Icon: Armchair, title: "The chair", rows: [["Brand", SITE.name], ["Model", p.name], ["Category", `${categoryName(p.category)} chair`], ["Product code", p.sku], ["Ideal for", made["Ideal for"]], ["Comfortable for", `${p.hours} hours a day`]] },
    { Icon: Layers, title: "Material", rows: [["Material", p.material], ["Back", made.Back], ["Seat", made.Seat], ["Arms", made.Arms], ["Frame", made.Frame], ["Care", made.Care]] },
    { Icon: Ruler, title: "Size and features", rows: [["Size", p.size], ["Weight limit", `${p.maxWeightKg} kg`], ["Height", made.Height], ["Base", made.Base], ["Wheels", made.Wheels], ["Features", p.features.join(", ")]] },
  ].map((c) => ({ ...c, rows: c.rows.filter(([, value]) => value) }));
  // Anything else typed in the admin (a warranty, say) still shows, in the last card.
  const listed = cards.flatMap((c) => c.rows.map(([label]) => label));
  cards[2].rows.push(...Object.entries(made).filter(([label]) => !listed.includes(label)));

  return (
    <div className="wrap pb-20 lg:pb-0">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.sku, description: p.summary, image: abs(imageOf(p)), material: p.material, brand: { "@type": "Brand", name: SITE.name },
        offers: { "@type": "Offer", price: p.price, priceCurrency: "PKR", availability: "https://schema.org/BackOrder", url: abs(`/product/${p.slug}/`) } }} />
      <JsonLd data={breadcrumbs([["Home", "/"], [`${categoryName(p.category)} chairs`, `/shop/${p.category}/`], [p.name, `/product/${p.slug}/`]])} />
      <nav aria-label="Breadcrumb" className="pt-6 text-[13px] text-muted"><Link href="/shop/">Shop</Link> / <Link href={`/shop/${p.category}/`}>{categoryName(p.category)}</Link> / <span className="text-ink">{p.name}</span></nav>
      <div className="grid gap-6 pt-5 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="min-w-0 lg:col-span-7"><Gallery name={p.name} images={p.images.map((_, i) => imageOf(p, i))} /></div>
        {/* The buying card stays in view while the photos scroll past. */}
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:sticky lg:top-[88px] lg:col-span-5">
          {p.badge && <span className={`mb-3 inline-block rounded-full px-3 py-1 text-xs font-medium text-white ${p.badge === "Sale" ? "bg-accent" : "bg-ink"}`}>{p.badge}</span>}
          <h1 className="font-serif text-[clamp(28px,3vw,38px)] leading-[1.12] [text-wrap:balance]">{p.name}</h1>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-3 text-[28px] font-semibold tracking-tight tabular-nums">{rs(p.price)}
            {percentOff(p) > 0 && <><s className="text-lg font-normal text-muted">{rs(p.oldPrice!)}</s><span className="rounded-full bg-accent px-3 py-1 text-xs font-medium tracking-normal text-white">{percentOff(p)}% off</span></>}
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.summary}</p>
          <ProductBuy key={p.sku} p={p} />
          <TrustStrip className="mt-6 !rounded-none !border-x-0 !border-b-0 !px-0 !pb-0 sm:!grid-cols-1 sm:!gap-4" />
        </div>
      </div>

      <section aria-labelledby="details-title" className="mt-14">
        <h2 id="details-title" className={HEADING}>Specifications</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {cards.map(({ Icon, title, rows }, i) => (
            <div key={title} style={{ "--i": i } as React.CSSProperties} className="sit group overflow-clip rounded-[32px_12px_12px_12px] border border-line bg-surface shadow-[0_1px_2px_rgb(20_22_25/0.04)] transition-all duration-500 ease-arch hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_40px_-28px_rgb(20_22_25/0.35)]">
              <h3 className="flex items-center gap-4 border-b border-line bg-gradient-to-br from-art/70 to-surface px-7 py-5 font-serif text-[19px] font-medium">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[18px_6px_6px_6px] bg-ink text-white transition-colors duration-500 group-hover:bg-accent"><Icon size={20} strokeWidth={1.5} aria-hidden="true" /></span>{title}
              </h3>
              <dl className="divide-y divide-line/70 px-7 py-3">
                {rows.map(([label, value], r) => (
                  <div key={label} style={{ "--r": r } as React.CSSProperties} className="grid grid-cols-[108px_minmax(0,1fr)] items-baseline gap-4 py-4">
                    <dt className="text-[13px] text-muted">{label}</dt>
                    <dd className="text-[15px] font-medium leading-snug">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <div className="-mx-5 mt-10 sm:-mx-8"><Reviews sku={p.sku} /></div>
      <div className="mb-7 mt-16 flex items-end justify-between gap-4">
        <h2 className={HEADING}>You may also like</h2>
        <Link href="/shop/" className="inline-flex items-center gap-1.5 whitespace-nowrap py-2 text-sm hover:text-accent">Shop all<ArrowRight size={14} /></Link>
      </div>
      <ProductGrid products={related} />
    </div>
  );
}
