"use client";
import { useEffect, useState } from "react";

const LINES = ["Every chair made to order", "Order online or on WhatsApp", "Bulk quotes for offices"];

export function PromoStrip() {
  const [k, setK] = useState(0);
  useEffect(() => { const t = setInterval(() => setK((v) => (v + 1) % LINES.length), 4000); return () => clearInterval(t); }, []);
  return (
    <div className="border-b border-line bg-[#efe9df] text-sm">
      <div className="wrap hidden grid-cols-3 divide-x divide-[#ded6c8] md:grid">
        {LINES.map((m) => <p key={m} className="flex h-12 items-center justify-center gap-2"><span className="h-1 w-1 bg-accent" />{m}</p>)}
      </div>
      <div className="flex h-12 items-center justify-center md:hidden"><span key={k} className="animate-[rise_.6s_ease]">{LINES[k]}</span></div>
    </div>
  );
}
