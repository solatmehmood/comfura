import { CartView } from "@/components/CartView";
import { pageMeta } from "@/lib/seo";

export const metadata = { ...pageMeta("Your cart", "Your cart at Comfura.", "/cart/"), robots: { index: false } };

export default function Page() {
  return <div className="wrap py-10"><h1 className="mb-6 font-serif text-[34px] leading-none sm:text-[46px]">Your cart</h1><CartView /></div>;
}
