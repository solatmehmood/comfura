import { Reviews } from "@/components/Reviews";
import Link from "next/link";
import { ArrowRight, Check, Clock, Layers, Ruler, Tag, Truck, Weight } from "lucide-react";
import { ProductBuy } from "@/components/ProductBuy";
import { TrustStrip } from "@/components/TrustStrip";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { ProductGrid } from "@/components/ProductCard";
import { PRODUCTS, categoryName, getProduct, imageOf } from "@/lib/products";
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
  const specs = [
    { Icon: Ruler, label: "Size", value: p.size },
    { Icon: Weight, label: "Weight limit", value: `${p.maxWeightKg} kg` },
    { Icon: Layers, label: "Material", value: p.material },
    { Icon: Clock, label: "Comfortable for", value: `${p.hours} hours a day` },
    { Icon: Truck, label: "Delivery time", value: p.lead },
    { Icon: Tag, label: "Product code", value: p.sku },
  ];
  const steps = [
    ["Message us", "Tap Order on WhatsApp. Your chair and colour are already written."],
    ["We confirm", "We agree delivery time and charges. You pay the delivery charges in advance."],
    ["Receive your chair", "Pay the rest in cash when it arrives."],
  ];

  return (
    <div className="wrap pb-20 lg:pb-0">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.sku, description: p.summary, image: abs(imageOf(p)), material: p.material, brand: { "@type": "Brand", name: SITE.name },
        offers: { "@type": "Offer", price: p.price, priceCurrency: "PKR", availability: "https://schema.org/BackOrder", url: abs(`/product/${p.slug}/`) } }} />
      <JsonLd data={breadcrumbs([["Home", "/"], [`${categoryName(p.category)} chairs`, `/shop/${p.category}/`], [p.name, `/product/${p.slug}/`]])} />
      <nav aria-label="Breadcrumb" className="pt-6 text-[13px] text-muted"><Link href="/shop/">Shop</Link> / <Link href={`/shop/${p.category}/`}>{categoryName(p.category)}</Link> / <span className="text-ink">{p.name}</span></nav>
      <div className="grid gap-6 pt-5 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="min-w-0 lg:col-span-7"><Gallery name={p.name} images={p.images.map((_, i) => imageOf(p, i))} /></div>
        {/* The buying card stays in view while the photos scroll past. */}
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:sticky lg:top-[60px] lg:col-span-5">
          {p.sample && <span className="mb-3 inline-block rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">Sample</span>}
          <h1 className="font-serif text-[clamp(28px,3vw,38px)] leading-[1.12] [text-wrap:balance]">{p.name}</h1>
          <p className="mt-3 text-[28px] font-semibold tracking-tight tabular-nums">{rs(p.price)}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.summary}</p>
          <ProductBuy key={p.sku} p={p} />
          <TrustStrip className="mt-6 !rounded-none !border-x-0 !border-b-0 !px-0 !pb-0 sm:!grid-cols-1 sm:!gap-4" />
        </div>
      </div>

      <section aria-labelledby="details-title" className="mt-14">
        <h2 id="details-title" className={HEADING}>The details</h2>
        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
          {specs.map(({ Icon, label, value }) => (
            <div key={label} className="bg-surface p-5 sm:p-6">
              <dt className="flex items-center gap-2 text-[13px] text-muted"><Icon size={18} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-accent" />{label}</dt>
              <dd className="mt-2 text-[15px] font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        {p.features.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
            {p.features.map((f) => <li key={f} className="flex items-center gap-2 text-[15px]"><Check size={18} strokeWidth={1.8} aria-hidden="true" className="text-accent" />{f}</li>)}
          </ul>
        )}
      </section>

      <section aria-labelledby="order-title" className="mt-14">
        <h2 id="order-title" className={HEADING}>How to order</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="rounded-2xl border border-line bg-surface p-6">
              <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full border border-ink font-serif">{i + 1}</span>
              <h3 className="mt-4 font-serif text-lg font-medium">{title}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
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
