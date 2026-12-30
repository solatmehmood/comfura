import { notFound } from "next/navigation";
import { Catalog } from "@/components/Catalog";
import { JsonLd } from "@/components/JsonLd";
import { ShopHeader } from "@/components/ShopHeader";
import { CATEGORIES, byCategory } from "@/lib/products";
import { breadcrumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.map((c) => ({ category: c.id }));
const find = async (params: Props["params"]) => {
  const { category } = await params;
  return CATEGORIES.find((c) => c.id === category);
};

export async function generateMetadata({ params }: Props) {
  const c = await find(params);
  return c ? pageMeta(c.title, c.intro, `/shop/${c.id}/`) : {};
}

export default async function Category({ params }: Props) {
  const c = await find(params);
  if (!c) notFound();
  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Shop", "/shop/"], [c.name, `/shop/${c.id}/`]])} />
      <ShopHeader title={`${c.name} chairs`} intro={c.intro} active={c.id} />
      <Catalog key={c.id} products={byCategory(c.id)} />
    </>
  );
}
