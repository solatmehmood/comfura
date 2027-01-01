import Link from "next/link";
import { BadgeCheck, Building2, Check, MessageCircle, Plus, ShieldCheck } from "lucide-react";
import { HERO_CARD, HeroBand } from "@/components/HeroBand";
import { WaButton } from "@/components/WaButton";
import { PRODUCTS } from "@/lib/products";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/config";

export const metadata = pageMeta("About Comfura", "Comfura is a Pakistani chair brand. Order on WhatsApp.", "/about/");

// Delivery time comes from the product data, so it stays right when chairs change.
const leads = [...new Set(PRODUCTS.map((p) => p.lead.split(",")[0]))];
// Word joiners keep "3–5" on one line.
const lead = leads.length === 1 ? leads[0].replace("–", "\u2060–\u2060") : "shown on each chair";
const PROMISES = [
  { Icon: BadgeCheck, title: SITE.tagline, text: "Premium quality chairs, chosen for comfort, at prices that fit your budget." },
  { Icon: MessageCircle, title: "A person to talk to", text: "We care about our customers. Ask us anything, before or after you order." },
  { Icon: ShieldCheck, title: "Trust comes first", text: "Clear prices, honest details and no surprises when we confirm your order." },
  { Icon: Building2, title: "Ready for bulk orders", text: "Chairs for offices, schools and clinics, with a quote on WhatsApp." },
];
const STEPS = [
  ["Choose", "Pick a chair and colour. Price, size and weight limit are on its page."],
  ["Order", "Send us a WhatsApp message with the chair you want."],
  ["Confirm", "We confirm delivery time and charges. You pay the delivery charges in advance."],
  ["Receive", `Your chair is delivered to you. Delivery time: ${lead}.`],
];
const FAQ = [
  ["How long does delivery take?", `Delivery time: ${lead}. We confirm it when you order.`],
  ["How can I pay?", "You pay the delivery charges in advance, and the rest in cash when you receive your order. We share how to pay the advance when we confirm."],
  ["Is delivery included in the price?", "No. Delivery charges are not included, and we confirm them with you."],
  ["Can I order many chairs at once?", "Yes. Build your list on the Bulk orders page and send it to us on WhatsApp for a quote."],
  ["Which chair should I pick?", "Start with how many hours a day you sit. The chair guide suggests models by hours and budget."],
];
const ASSURANCES = [
  "See the price on every chair before you message us.",
  "Know your delivery time and charges before you confirm.",
  "Pay only the delivery charges in advance, and the rest in cash on delivery.",
];
const HEADING = "font-serif text-[28px] font-medium leading-tight sm:text-[36px]";

export default function About() {
  return (
    <>
      <HeroBand image="ergonomic" title="About Comfura" intro="Better seating for the places where you work, study and welcome people." />

      <div className="wrap">
        <section className={`${HERO_CARD} grid lg:grid-cols-2`}>
        <div className="self-center p-6 sm:p-10 lg:p-12">
          <h2 className={HEADING}>Who we are</h2>
          <div className="mt-5 max-w-[56ch] space-y-4 text-[17px] leading-relaxed text-muted">
            <p>Comfura is a Pakistani chair brand. We sell chairs for offices, study and visitor areas, chosen for comfort and everyday use.</p>
            <p>Buying a chair online should not feel like a gamble. Ask us your questions first, and order only when you are sure.</p>
          </div>
          <ul className="mt-6 space-y-3">
            {ASSURANCES.map((line) => (
              <li key={line} className="flex gap-3 font-medium"><Check size={20} strokeWidth={1.8} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />{line}</li>
            ))}
          </ul>
          <Link href="/guide/" className="btn btn-outline mt-7">Which chair suits me?</Link>
        </div>
        <div className="relative aspect-[4/3] bg-art lg:aspect-auto lg:min-h-[620px]">
          <img src="/img/chair-35.webp" alt="Desk with an office chair" width={720} height={900} className="absolute inset-0 h-full w-full object-cover" />
        </div>
        </section>
      </div>

      <div className="wrap pt-16 lg:pt-24">
        <section aria-labelledby="why-title" className="mx-auto grid max-w-[1120px] overflow-hidden rounded-2xl bg-surface lg:grid-cols-[2fr_3fr] xl:grid-cols-2">
        <div className="relative aspect-[4/3] bg-art lg:aspect-auto lg:min-h-[620px]">
          <img src="/img/chair-75.webp" alt="Meeting room with chairs" width={720} height={900} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="self-center p-6 sm:p-10 lg:p-12">
          <h2 id="why-title" className={HEADING}>Why Comfura</h2>
          <p className="mt-5 max-w-[48ch] text-[19px] leading-relaxed text-muted">Quality chairs, and people who look after you.</p>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {PROMISES.map(({ Icon, title, text }) => (
              <li key={title} className="border-t border-line py-6">
                <Icon size={22} strokeWidth={1.5} aria-hidden="true" className="text-accent" />
                <h3 className="mt-3 font-serif text-lg font-medium">{title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        </section>
      </div>

      <section aria-labelledby="order-title" className="mt-16 border-y border-line bg-surface py-16 lg:mt-24 lg:py-20">
        <div className="wrap">
          <h2 id="order-title" className={`${HEADING} text-center`}>How ordering works</h2>
          {/* A timeline: the line runs down on phones and across on wide screens. */}
          <ol className="mx-auto mt-12 grid max-w-[1120px] lg:grid-cols-4">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="group relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:px-5 lg:pb-0 lg:text-center">
                <span aria-hidden="true" className="absolute bottom-0 left-7 top-14 w-px bg-line group-last:hidden lg:bottom-auto lg:left-[calc(50%+28px)] lg:top-7 lg:h-px lg:w-[calc(100%-56px)]" />
                <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ink font-serif text-xl">{i + 1}</span>
                <div>
                  <h3 className="pt-3.5 font-serif text-xl font-medium lg:pt-6">{title}</h3>
                  <p className="mt-2 max-w-[30ch] text-[15px] leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="wrap grid gap-8 pt-16 lg:grid-cols-[1fr_2fr]">
        <h2 id="faq-title" className={HEADING}>Common questions</h2>
        <div className="divide-y divide-line border-y border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium [&::-webkit-details-marker]:hidden">{q}<Plus size={18} strokeWidth={1.6} className="shrink-0 transition-transform duration-300 group-open:rotate-45" /></summary>
              <p className="max-w-[64ch] pb-5 text-[15px] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap pt-16">
        <div className="flex flex-col items-center justify-between gap-6 rounded-xl bg-ink px-6 py-10 text-center text-white lg:flex-row lg:px-12 lg:text-left">
          <div>
            <h2 className={HEADING}>Make your workspace comfortable</h2>
            <p className="mt-2 text-white/75">See every model with its price, or ask us on WhatsApp.</p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-center gap-3">
            <Link href="/shop/" className="btn btn-white">See the chairs</Link>
            <WaButton message="Assalam o Alaikum, I have a question about Comfura chairs." label="WhatsApp us" />
          </div>
        </div>
      </section>
    </>
  );
}
