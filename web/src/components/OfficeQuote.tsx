"use client";
import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { PRODUCTS, CATEGORIES, imageOf } from "@/lib/products";
import { rs, waLink } from "@/lib/format";
import { BUYERS, PACKS } from "@/lib/packs";
import { WaIcon } from "./WaButton";

export function OfficeQuote() {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [buyer, setBuyer] = useState("office");
  const [picked, setPicked] = useState("");
  const [quoteSeen, setQuoteSeen] = useState(false); // the phone total bar hides once the quote is on screen
  const quote = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setQuoteSeen(e.isIntersecting));
    io.observe(quote.current!);
    return () => io.disconnect();
  }, []);
  const set = (sku: string, n: number) => setQty((q) => ({ ...q, [sku]: Math.max(0, Math.min(999, Math.floor(n) || 0)) }));
  // A set picked on the home page arrives as /bulk-orders/?set=0
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const who = params.get("for");
    if (BUYERS.some((b) => b.id === who)) setBuyer(who!);
    const pick = params.get("set");
    if (pick !== null && PACKS[Number(pick)]) setQty(PACKS[Number(pick)].items);
  }, []);
  const groups = CATEGORIES.filter((c) => PRODUCTS.some((p) => p.category === c.id));
  const current = groups.find((c) => c.id === picked) ?? groups[0];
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
  const sets = PACKS.filter((pack) => Object.keys(pack.items).every((sku) => PRODUCTS.some((p) => p.sku === sku)))
    .map((pack) => {
      const rows = Object.entries(pack.items).map(([sku, n]) => ({ p: PRODUCTS.find((x) => x.sku === sku)!, n }));
      const active = rows.length === chosen.length && rows.every((r) => qty[r.p.sku] === r.n);
      return { ...pack, rows, active, total: rows.reduce((s, r) => s + r.n * r.p.price, 0) };
    });
  const step = "icon-btn inline-flex h-11 w-11 shrink-0 items-center justify-center";
  const input = "field mt-1 !rounded-lg !bg-bg text-ink focus:!bg-surface";
  return (
    <>
      {sets.length > 0 && (
        <section aria-labelledby="sets-title">
          <h2 id="sets-title" className="text-center font-serif text-[30px] font-medium leading-none sm:text-[40px]">Start with a set</h2>
          <p className="mx-auto mt-4 max-w-[48ch] text-balance text-center text-muted">Each set is a ready list of chairs and quantities. Choose one, then change any number below.</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {sets.map((pack) => (
              <li key={pack.name} className={`group flex flex-col overflow-hidden rounded-xl border bg-surface transition-all duration-500 ease-arch hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgb(20_22_25/0.35)] ${pack.active ? "border-accent" : "border-line hover:border-accent"}`}>
                <div aria-hidden="true" className="flex h-52 gap-px overflow-hidden bg-line">
                  {pack.rows.map(({ p }) => <img key={p.sku} src={imageOf(p)} alt="" width={360} height={450} loading="lazy" className="h-full min-w-0 flex-1 bg-art object-cover transition-transform duration-700 ease-arch group-hover:scale-105" />)}
                </div>
                <div className="px-6 pt-5">
                  <h3 className="font-serif text-2xl">{pack.name}</h3>
                  <p className="mt-1 text-sm text-muted">{pack.note}</p>
                  <ul className="mt-4 grid gap-2 text-sm">
                    {pack.rows.map(({ p, n }) => <li key={p.sku} className="flex justify-between gap-3"><span className="min-w-0">{p.name}</span><span className="shrink-0 tabular-nums text-muted">× {n}</span></li>)}
                  </ul>
                </div>
                <div className="mt-auto px-6 pb-6 pt-5">
                  <p className="flex items-baseline justify-between border-t border-line pt-4"><span className="text-sm text-muted">List price</span><span className="text-lg font-semibold tabular-nums">{rs(pack.total)}</span></p>
                  <button type="button" onClick={() => setQty(pack.items)} aria-pressed={pack.active} className="btn btn-outline mt-4 w-full">{pack.active ? "Set added" : "Use this set"}</button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div id="order" className="mt-16 grid scroll-mt-24 grid-cols-[minmax(0,1fr)] gap-10 lg:mt-24 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-serif text-[30px] font-medium leading-none sm:text-[40px]">Build your order</h2>
            {count > 0 && <button type="button" onClick={() => setQty({})} className="min-h-11 text-sm text-muted underline underline-offset-4 hover:text-ink">Clear all</button>}
          </div>
          {/* One category at a time, so the page stays short however many there are. */}
          <div role="group" aria-label="Chair category" className="noscroll sticky top-[72px] z-20 mt-6 mb-3 flex gap-7 overflow-x-auto border-b border-line bg-bg">
            {groups.map((c) => {
              const on = c.id === current?.id;
              const n = chosen.filter((p) => p.category === c.id).reduce((sum, p) => sum + qty[p.sku], 0);
              return (
                <button key={c.id} type="button" onClick={() => setPicked(c.id)} aria-pressed={on} className={`flex h-12 items-center gap-2 whitespace-nowrap border-b-2 text-sm transition-colors ${on ? "border-ink font-medium" : "border-transparent text-muted hover:text-ink"}`}>
                  {c.name}
                  {n > 0 && <span className={`rounded-full px-1.5 text-[11px] font-semibold leading-5 tabular-nums bg-ink text-white`}>{n}<span className="sr-only"> chosen</span></span>}
                </button>
              );
            })}
          </div>
          {current && [current].map((c) => (
            <section key={c.id} aria-label={c.name} className="mt-3">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {PRODUCTS.filter((p) => p.category === c.id).map((p) => {
                  const n = qty[p.sku] || 0;
                  return (
                    <li key={p.sku} className="flex flex-col">
                      <div className={`group relative aspect-[4/5] overflow-hidden rounded-lg bg-art ${n ? "ring-2 ring-ink ring-offset-2 ring-offset-bg" : ""}`}>
                        <img src={imageOf(p)} alt="" width={360} height={450} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-arch group-hover:scale-105" />
                        {n > 0 && <span className="absolute right-2 top-2 rounded-full bg-ink px-2.5 py-1 text-xs font-semibold tabular-nums text-white">× {n}</span>}
                      </div>
                      <p className="mt-3 text-[15px] leading-snug">{p.name}</p>
                      <p className="mb-3 mt-1 text-sm font-semibold tabular-nums">{rs(p.price)}</p>
                      <div className="mt-auto">
                        {n ? (
                          <div className="flex items-center overflow-hidden rounded-full border border-ink bg-surface">
                            <button type="button" onClick={() => set(p.sku, n - 1)} aria-label={`Remove one ${p.name}`} className={step}><Minus size={14} /></button>
                            <input type="number" min={0} max={999} value={n} onChange={(e) => set(p.sku, Number(e.target.value))} aria-label={`Quantity of ${p.name}`} className="h-11 w-full min-w-0 bg-surface text-center tabular-nums" />
                            <button type="button" onClick={() => set(p.sku, n + 1)} aria-label={`Add one ${p.name}`} className={step}><Plus size={14} /></button>
                          </div>
                        ) : (
                          <button type="button" onClick={() => set(p.sku, 1)} aria-label={`Add ${p.name}`} className="btn btn-line w-full"><Plus size={14} />Add</button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <form ref={quote} onSubmit={send} id="quote" aria-labelledby="quote-title" className="h-fit scroll-mt-24 overflow-hidden rounded-xl border border-line bg-surface shadow-[0_24px_48px_-32px_rgb(20_22_25/0.35)] lg:sticky lg:top-[88px] lg:max-h-[calc(100dvh-104px)] lg:overflow-y-auto">
          <div aria-live="polite" className="bg-ink px-6 py-5 text-white">
            <h2 id="quote-title" className="text-sm text-white/70">Your quote</h2>
            <p className="mt-1 font-serif text-[34px] leading-tight tabular-nums">{rs(total)}</p>
            <p className="text-sm text-white/70">{count} {count === 1 ? "chair" : "chairs"} at list price</p>
          </div>
          <div className="px-6 pt-4">
            {chosen.length ? (
              <ul className="max-h-[200px] divide-y divide-line overflow-y-auto">
                {chosen.map((p) => (
                  <li key={p.sku} className="flex items-center gap-3 py-2 text-sm">
                    <img src={imageOf(p)} alt="" width={32} height={40} className="h-10 w-8 shrink-0 bg-art object-cover" />
                    <span className="min-w-0 flex-1"><span className="block truncate">{p.name}</span><span className="block text-xs text-muted">{qty[p.sku]} × {rs(p.price)}</span></span>
                    <span className="tabular-nums">{rs(qty[p.sku] * p.price)}</span>
                  </li>
                ))}
              </ul>
            ) : <p className="py-2 text-sm text-muted">No chairs yet. Add chairs or choose a set.</p>}
          </div>
          <div className="grid grid-cols-2 gap-3 px-6 pb-6 pt-4">
            <label className="col-span-2 block text-[13px] text-muted">Your name<input name="name" required autoComplete="name" className={input} /></label>
            <label className="col-span-2 block text-[13px] text-muted">Organisation (optional)<input name="company" autoComplete="organization" className={input} /></label>
            <label className="block text-[13px] text-muted">Order is for<select value={buyer} onChange={(e) => setBuyer(e.target.value)} className={input}>{BUYERS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></label>
            <label className="block text-[13px] text-muted">Delivery city<input name="city" required autoComplete="address-level2" className={input} /></label>
            <button disabled={!count && buyer !== "other"} className="btn btn-wa col-span-2 mt-2 disabled:pointer-events-none disabled:bg-art disabled:text-muted"><WaIcon />Send quote on WhatsApp</button>
            <p className="col-span-2 text-center text-xs text-muted">We confirm your final quote on WhatsApp.</p>
          </div>
        </form>
      </div>
      {count > 0 && !quoteSeen && (
        <a href="#quote" className="fixed bottom-4 left-3 right-[92px] z-30 flex h-14 items-center justify-between gap-3 rounded-full bg-ink px-6 text-sm text-white shadow-lg lg:hidden">
          <span className="tabular-nums">{count} {count === 1 ? "chair" : "chairs"}, <span className="whitespace-nowrap">{rs(total)}</span></span>
          <span className="whitespace-nowrap font-semibold">See quote</span>
        </a>
      )}
    </>
  );
}
