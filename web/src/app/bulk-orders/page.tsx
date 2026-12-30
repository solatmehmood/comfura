import { OfficeQuote } from "@/components/OfficeQuote";
import { pageMeta } from "@/lib/seo";

const intro = "For offices, schools, clinics, cafes and homes: choose quantities, see the list price total and send it on WhatsApp.";
export const metadata = pageMeta("Bulk Chair Orders for Offices and Schools", intro, "/bulk-orders/");

export default function BulkOrders() {
  return (
    <>
      <section className="relative border-b border-line">
        <img srcSet="/img/hero-visitor-m.webp 800w, /img/hero-visitor.webp 1600w" sizes="100vw" src="/img/hero-visitor.webp" alt="Office meeting room chairs, sample photo" width={1600} height={700} fetchPriority="high" className="h-[220px] w-full object-cover sm:h-[360px]" />
        <div className="wrap py-8">
          <p className="text-[13px] text-accent">Bulk orders</p>
          <h1 className="mt-3 max-w-[20ch] font-serif text-[clamp(34px,5vw,60px)] leading-[1.05]">Chairs for offices, schools and more.</h1>
          <p className="mt-4 max-w-[52ch] text-muted">{intro}</p>
        </div>
      </section>
      <div className="wrap pt-14"><OfficeQuote /></div>
    </>
  );
}
