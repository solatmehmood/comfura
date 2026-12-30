"use client";
import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { PRODUCTS, CATEGORIES, imageOf } from "@/lib/products";
import { rs, waLink } from "@/lib/format";
import { BUYERS, PACKS } from "@/lib/packs";
import { WaIcon } from "./WaButton";

export function OfficeQuote() {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [buyer, setBuyer] = useState("office");
  const set = (sku: string, n: number) => setQty((q) => ({ ...q, [sku]: Math.max(0, Math.min(999, Math.floor(n) || 0)) }));
  // A set picked on the home page arrives as /bulk-orders/?set=0
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const who = params.get("for");
    if (BUYERS.some((b) => b.id === who)) setBuyer(who!);
    const pick = params.get("set");
    if (pick !== null && PACKS[Number(pick)]) setQty(PACKS[Number(pick)].items);
  }, []);
  const chosen = PRODUCTS.filter((p) => qty[p.sku] > 0);
  const count = chosen.reduce((s, p) => s + qty[p.sku], 0);
  const total = chosen.reduce((s, p) => s + qty[p.sku] * p.price, 0);

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const lines = chosen.map((p) => `- ${qty[p.sku]} x ${p.name} (${p.sku}) at ${rs(p.price)}`).join("\n");
    const message = `Assalam o Alaikum, I need a chair quote.\nOrder for: ${BUYERS.find((b) => b.id === buyer)!.name}\n${lines}\nTotal chairs: ${count}\nList price total: ${rs(total)}\nName: ${d.get("name")}\nOrganisation: ${d.get("company") || "-"}\nCity: ${d.get("city")}`;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  }

  // A set is offered only while every chair in it still exists.
  const sets = PACKS.filter((pack) => Object.keys(pack.items).every((sku) => PRODUCTS.some((p) => p.sku === sku)));
  return (
    <>
      {sets.length > 0 && <h2 className="font-serif text-[30px] leading-none sm:text-[40px]">Start with a set</h2>}
      <ul className="mt-7 grid gap-3 md:grid-cols-3">
        {sets.map((pack) => (
          <li key={pack.name}>
            <button onClick={() => setQty(pack.items)} className="h-full w-full border border-line bg-surface p-5 text-left transition-all duration-500 ease-arch hover:-translate-y-1 hover:border-ink">
              <span className="block font-serif text-xl">{pack.name}</span>
              <span className="mt-1 block text-sm text-muted">{pack.note}</span>
              <span className="mt-3 block text-sm text-accent">Use this set</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <h2 className="font-serif text-[30px] leading-none sm:text-[40px]">Build your order</h2>
          {CATEGORIES.map((c) => (
            <section key={c.id} className="mt-8">
              <h3 className="mb-1 text-sm text-muted">{c.name}</h3>
              <ul>
                {PRODUCTS.filter((p) => p.category === c.id).map((p) => (
                  <li key={p.sku} className="flex items-center gap-3 border-b border-line py-3">
                    <img src={imageOf(p)} alt="" width={56} height={70} loading="lazy" className="h-[70px] w-14 shrink-0 bg-art object-cover" />
                    <div className="min-w-0 flex-1"><p className="text-[15px] leading-snug">{p.name}</p><p className="text-sm font-medium tabular-nums">{rs(p.price)}</p></div>
                    <div className="flex shrink-0 items-center">
                      <button type="button" onClick={() => set(p.sku, (qty[p.sku] || 0) - 1)} aria-label={`Remove one ${p.name}`} className="btn-line inline-flex h-11 w-9 items-center justify-center"><Minus size={14} /></button>
                      <input type="number" min={0} max={999} value={qty[p.sku] || 0} onChange={(e) => set(p.sku, Number(e.target.value))} aria-label={`Quantity of ${p.name}`} className="h-11 w-12 border-y border-line bg-surface text-center tabular-nums" />
                      <button type="button" onClick={() => set(p.sku, (qty[p.sku] || 0) + 1)} aria-label={`Add one ${p.name}`} className="btn-line inline-flex h-11 w-9 items-center justify-center"><Plus size={14} /></button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <form onSubmit={send} id="quote" className="grid h-fit gap-4 border border-line bg-surface p-6 lg:sticky lg:top-16">
          <h2 className="font-serif text-2xl">Your quote</h2>
          <div aria-live="polite" className="border-b border-line pb-4">
            {chosen.length ? (
              <ul className="space-y-1 text-sm">{chosen.map((p) => <li key={p.sku} className="flex justify-between gap-3"><span className="min-w-0 truncate">{qty[p.sku]} × {p.name}</span><span className="tabular-nums">{rs(qty[p.sku] * p.price)}</span></li>)}</ul>
            ) : <p className="text-sm text-muted">Add chairs or choose a set.</p>}
            <p className="mt-4 flex justify-between font-semibold"><span>{count} chairs</span><span className="tabular-nums">{rs(total)}</span></p>
            <p className="mt-1 text-xs text-muted">List price total. We confirm your final quote on WhatsApp.</p>
          </div>
          <label className="block text-sm">This order is for<select value={buyer} onChange={(e) => setBuyer(e.target.value)} className="field mt-1">{BUYERS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></label>
          <label className="block text-sm">Your name<input name="name" required autoComplete="name" className="field mt-1" /></label>
          <label className="block text-sm">Organisation name (optional)<input name="company" autoComplete="organization" className="field mt-1" /></label>
          <label className="block text-sm">Delivery city<input name="city" required className="field mt-1" /></label>
          <button disabled={!count && buyer !== "other"} className="btn btn-wa disabled:pointer-events-none disabled:opacity-50"><WaIcon />Send quote on WhatsApp</button>
        </form>
      </div>
    </>
  );
}
