import { Catalog } from "@/components/Catalog";
import { ShopHeader } from "@/components/ShopHeader";
import { PRODUCTS } from "@/lib/products";
import { pageMeta } from "@/lib/seo";

const intro = "Office, study and visitor chairs with prices in PKR.";
export const metadata = pageMeta("All Chairs and Prices", intro, "/shop/");

export default function Shop() {
  return <><ShopHeader title="All chairs" intro={intro} /><Catalog products={PRODUCTS} /></>;
}
