import { OfficeQuote } from "@/components/OfficeQuote";
import { pageMeta } from "@/lib/seo";

const intro = "For offices, schools, clinics, cafes and homes: choose quantities, see the list price total and send it on WhatsApp.";
export const metadata = pageMeta("Bulk Chair Orders for Offices and Schools", intro, "/bulk-orders/");

const STEPS = [["Choose your chairs", "Start with a set, or add chairs one by one."], ["Send it on WhatsApp", "Your list and list price total go in one message."], ["We confirm your quote", "Colour, delivery time and payment are agreed with you."]];

export default function BulkOrders() {
  return (
    <>
      <section className="relative isolate flex min-h-[460px] items-center overflow-hidden bg-ink text-center sm:min-h-[540px]">
        <img srcSet="/img/hero-visitor-m.webp 720w, /img/hero-visitor.webp 1600w" sizes="100vw" src="/img/hero-visitor.webp" alt="Office meeting room chairs" width={1600} height={700} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full animate-[zoom_1.6s_var(--ease-arch)] object-cover" />
        <div className="absolute inset-0 -z-10 bg-ink/70" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_75%_at_50%_45%,rgb(28_28_29/0.75),transparent)]" />
        <div className="wrap flex w-full flex-col items-center pb-20 pt-14 text-white">
          <h1 className="max-w-[18ch] text-balance font-serif text-[clamp(36px,5vw,64px)] font-medium leading-[1.08] [text-shadow:0_2px_18px_rgb(0_0_0/0.55)]">Chairs for offices, schools and more.</h1>
          <p className="mt-5 max-w-[50ch] text-balance text-lg font-medium leading-relaxed text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.6)] sm:text-[19px]">{intro}</p>
          <a href="#order" className="btn btn-white mt-8">Build your order</a>
        </div>
      </section>
      <section aria-label="How it works" className="wrap relative -mt-12">
        <ol className="mx-auto grid max-w-[1080px] divide-y divide-line rounded-xl border border-line bg-surface shadow-[0_24px_48px_-32px_rgb(20_22_25/0.35)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="flex gap-4 p-6">
              <span aria-hidden="true" className="font-serif text-2xl leading-none text-accent">{i + 1}</span>
              <div><p className="font-medium">{title}</p><p className="mt-1 text-sm leading-relaxed text-muted">{text}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <div className="wrap pt-14 lg:pt-20"><OfficeQuote /></div>
    </>
  );
}
