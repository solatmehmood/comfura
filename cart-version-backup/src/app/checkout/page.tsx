import { CheckoutForm } from "@/components/CheckoutForm";
import { pageMeta } from "@/lib/seo";

export const metadata = { ...pageMeta("Checkout", "Checkout at Comfura.", "/checkout/"), robots: { index: false } };

export default function Page() {
  return <div className="wrap py-10"><h1 className="mb-6 font-serif text-[34px] leading-none sm:text-[46px]">Checkout</h1><CheckoutForm /></div>;
}
