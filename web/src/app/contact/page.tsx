import { Banknote, Mail, MessageCircle, Phone, Truck } from "lucide-react";
import { BulkForm } from "@/components/BulkForm";
import { HERO_CARD, HeroBand } from "@/components/HeroBand";
import { WaButton } from "@/components/WaButton";
import { SITE } from "@/lib/config";
import { PRODUCTS } from "@/lib/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact and Bulk Chair Quotes", "Message Comfura on WhatsApp or ask for a bulk chair quote for your office.", "/contact/");

const DIRECT = [
  { Icon: Phone, label: "Call us", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
  { Icon: Mail, label: "Email us", value: SITE.email, href: `mailto:${SITE.email}` },
];

// Delivery time comes from the product data, so it stays right when chairs change.
const leads = [...new Set(PRODUCTS.map((p) => p.lead.split(",")[0]))];
const FACTS = [
  { Icon: Truck, title: "Delivery time", text: leads.length === 1 ? leads[0] : "Shown on each chair" },
  { Icon: Banknote, title: "Easy payment", text: "Delivery charges in advance, the rest in cash on delivery." },
  { Icon: MessageCircle, title: "Confirmed with you", text: "We agree every detail on WhatsApp before we deliver." },
];
const HEADING = "font-serif text-[28px] font-medium leading-tight";

export default function Contact() {
  return (
    <>
      <HeroBand image="visitor" title="Talk to us" intro="Questions about a chair, an order or a whole office? We are happy to help." />

      <div className="wrap">
        <div className={`${HERO_CARD} grid lg:grid-cols-[7fr_5fr]`}>
          <section id="bulk" aria-labelledby="quote-title" className="p-6 sm:p-10 lg:p-12 [&_.field]:h-12 [&_.field]:rounded-lg [&_.field]:bg-bg [&_.field:focus]:bg-surface [&_textarea.field]:h-auto">
            <h2 id="quote-title" className={HEADING}>Request a bulk quote</h2>
            <p className="mb-8 mt-2 text-muted">For offices, schools and clinics. Your details open in WhatsApp, ready to send.</p>
            <BulkForm />
          </section>

          <div className="flex flex-col border-t border-line bg-bg p-6 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
            <h2 className={HEADING}>Prefer to chat?</h2>
            <p className="mt-2 leading-relaxed text-muted">WhatsApp is the quickest way. Send us the chair you like, or tell us what you need.</p>
            <WaButton message="Assalam o Alaikum, I have a question about Comfura chairs." label="Chat on WhatsApp" className="mt-7 w-full" />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {DIRECT.map(({ Icon, label, value, href }) => (
                <li key={label}>
                  <a href={href} className="group flex items-center gap-4 py-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white"><Icon size={18} strokeWidth={1.6} aria-hidden="true" /></span>
                    <span className="min-w-0"><span className="block text-sm text-muted">{label}</span><span className="block break-words font-medium">{value}</span></span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-8 text-[13px] text-muted">Sample contact details for this preview.</p>
          </div>
        </div>

        <ul className="mx-auto mt-14 grid max-w-[1120px] gap-8 sm:grid-cols-3 lg:mt-20">
          {FACTS.map(({ Icon, title, text }) => (
            <li key={title} className="flex flex-col items-center text-center">
              <Icon size={26} strokeWidth={1.4} aria-hidden="true" className="text-accent" />
              <h2 className="mt-4 font-serif text-lg font-medium">{title}</h2>
              <p className="mt-1 max-w-[30ch] text-[15px] leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
