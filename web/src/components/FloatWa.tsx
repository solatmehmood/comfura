"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, X } from "lucide-react";
import { waLink } from "@/lib/format";
import { WaIcon } from "./WaButton";

export function FloatWa() {
  const path = usePathname();
  const onProduct = path.startsWith("/product/"); // the sticky order bar replaces it on small screens
  const noTip = onProduct || path.startsWith("/bulk-orders"); // the tip would cover the order details or the quote form
  const [tip, setTip] = useState(false);
  const [top, setTop] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setTip(true), 4000);
    const scroll = () => setTop(scrollY > 600);
    scroll();
    addEventListener("scroll", scroll, { passive: true });
    return () => { clearTimeout(t); removeEventListener("scroll", scroll); };
  }, []);
  return (
    <>
      <button onClick={() => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} aria-label="Back to top" inert={!top}
        className={`fixed right-[22px] z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface shadow-md transition-all duration-500 ease-arch hover:bg-accent hover:text-white hover:-translate-y-0.5 ${onProduct ? "bottom-[92px]" : "bottom-[88px]"} ${top ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
        <ArrowUp size={18} strokeWidth={1.6} />
      </button>
      <div className={`fixed bottom-4 right-4 z-30 ${onProduct ? "hidden lg:block" : ""}`}>
        {!noTip && <div inert={!tip} className={`absolute bottom-[132px] right-0 w-[248px] border border-line bg-surface p-4 pr-9 shadow-xl transition-all duration-500 ease-arch ${tip ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
          <button onClick={() => setTip(false)} aria-label="Dismiss" className="icon-btn absolute right-1 top-1 inline-flex h-8 w-8 items-center justify-center text-muted hover:text-white"><X size={14} /></button>
          <p className="text-sm font-medium">Need help choosing?</p>
          <p className="mt-1 text-[13px] leading-snug text-muted">Ask us on WhatsApp about prices, sizes and delivery.</p>
        </div>}
        <a href={waLink("Assalam o Alaikum, I need help choosing a Comfura chair.")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" onClick={() => setTip(false)}
          className="press group relative flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-lg animate-[waPop_.7s_var(--ease-arch)_.8s_backwards]">
          {[0, 1.2].map((delay) => <span key={delay} style={{ animationDelay: `${delay}s` }} className="absolute inset-0 animate-[waPulse_2.4s_ease-out_infinite_backwards] rounded-full bg-wa" />)}
          <span className="relative scale-[1.7]"><span className="block animate-[waSit_4s_var(--ease-arch)_1.5s_infinite] group-hover:animate-[wiggle_.7s_ease-in-out]"><WaIcon /></span></span>
        </a>
      </div>
    </>
  );
}
