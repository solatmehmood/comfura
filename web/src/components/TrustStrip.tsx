import { Banknote, MessageCircle, Truck } from "lucide-react";
import { PRODUCTS } from "@/lib/products";

// The three things a buyer checks before trusting a shop. Only true statements belong here.
const leads = [...new Set(PRODUCTS.map((p) => p.lead.split(",")[0]))];
const FACTS = [
  { Icon: Banknote, title: "Cash on delivery", text: "Only the delivery charges in advance." },
  { Icon: Truck, title: leads.length === 1 ? `Delivery in ${leads[0]}` : "Clear delivery time", text: "Confirmed with you before we send." },
  { Icon: MessageCircle, title: "A person to talk to", text: "Ask anything on WhatsApp before you buy." },
];

export function TrustStrip({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid gap-4 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-3 sm:gap-6 ${className}`}>
      {FACTS.map(({ Icon, title, text }) => (
        <li key={title} className="flex items-center gap-3.5">
          <Icon size={26} strokeWidth={1.4} aria-hidden="true" className="shrink-0 text-accent" />
          <span><span className="block text-[15px] font-semibold">{title}</span><span className="block text-[13px] leading-snug text-muted">{text}</span></span>
        </li>
      ))}
    </ul>
  );
}
