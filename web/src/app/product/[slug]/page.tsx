import { Reviews } from "@/components/Reviews";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
  const specs: [string, string][] = [["Size", p.size], ["Weight limit", `${p.maxWeightKg} kg`], ["Material", p.material], ["Features", p.features.join(", ")], ["Delivery time", p.lead], ["Product code", p.sku]];

  return (
    <div className="wrap pb-20 lg:pb-0">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.sku, description: p.summary, image: abs(imageOf(p)), material: p.material, brand: { "@type": "Brand", name: SITE.name },
        offers: { "@type": "Offer", price: p.price, priceCurrency: "PKR", availability: "https://schema.org/BackOrder", url: abs(`/product/${p.slug}/`) } }} />
      <JsonLd data={breadcrumbs([["Home", "/"], [`${categoryName(p.category)} chairs`, `/shop/${p.category}/`], [p.name, `/product/${p.slug}/`]])} />
      <nav aria-label="Breadcrumb" className="pt-6 text-[13px] text-muted"><Link href="/shop/">Shop</Link> / <Link href={`/shop/${p.category}/`}>{categoryName(p.category)}</Link> / <span className="text-ink">{p.name}</span></nav>
      <div className="grid gap-6 pt-6 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-7"><Gallery name={p.name} images={p.images.map((_, i) => imageOf(p, i))} /></div>
        <div className="lg:col-span-5">
          <div className="flex justify-between gap-3 text-xs tracking-[0.12em] text-muted"><span>{p.sku}</span>{p.sample && <span className="tracking-normal">Sample</span>}</div>
          <h1 className="mt-3 font-serif text-[clamp(30px,3.8vw,46px)] leading-[1.08] [text-wrap:balance]">{p.name}</h1>
          <p className="mt-2 text-[15px] text-muted">{p.material}</p>
          <p className="mt-6 text-[28px] font-semibold tracking-tight tabular-nums">{rs(p.price)}</p>
          {p.description && <p className="mt-5 whitespace-pre-line text-[15px] text-muted">{p.description}</p>}
          <ProductBuy key={p.sku} p={p} />
          <TrustStrip className="mt-6 sm:!grid-cols-1 sm:!gap-4" />
          <div className="mt-6 border-t border-line">
            <h2 className="pb-3 pt-6 font-serif text-[22px]">Specification</h2>
            <dl>{specs.map(([k, v]) => <div key={k} className="grid gap-x-6 gap-y-0.5 border-b border-line py-3.5 sm:grid-cols-[150px_minmax(0,1fr)]"><dt className="text-[13px] text-muted">{k}</dt><dd className="text-[15px] tabular-nums">{v}</dd></div>)}</dl>
          </div>
        </div>
      </div>
      <div className="-mx-5 mt-10 sm:-mx-8"><Reviews sku={p.sku} /></div>
      <div className="mb-7 mt-16 flex items-end justify-between gap-4">
        <h2 className="font-serif text-[30px] leading-none sm:text-[36px]">You may also like</h2>
        <Link href="/shop/" className="inline-flex items-center gap-1.5 whitespace-nowrap py-2 text-sm hover:text-accent">Shop all<ArrowRight size={14} /></Link>
      </div>
      <ProductGrid products={related} />
    </div>
  );
}
