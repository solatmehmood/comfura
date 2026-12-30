"use client";
import Link from "next/link";
import { useState } from "react";
import { clearCart, lines, useCart } from "@/lib/cart";
import { rs, waLink } from "@/lib/format";
import { WaIcon } from "./WaButton";

type Done = { number: string; total: number; summary: string };

export function CheckoutForm() {
  const items = lines(useCart());
  const total = items.reduce((s, i) => s + i.qty * i.product.price, 0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Done | null>(null);

  async function place(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setError("");
    const customer = Object.fromEntries(new FormData(e.currentTarget));
    const summary = items.map((i) => `${i.qty} x ${i.product.name} (${i.sku})${i.colour ? `, ${i.colour}` : ""}`).join("\n");
    try {
      const res = await fetch("/api/orders", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...customer, items: items.map(({ sku, colour, qty }) => ({ sku, colour, qty })) }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setDone({ number: data.number, total: data.total, summary });
      clearCart();
      scrollTo(0, 0);
    } catch (err) {
      setError(err instanceof Error && err.message && !(err instanceof SyntaxError || err instanceof TypeError) ? err.message : "Your order could not be sent. Please try again or message us on WhatsApp.");
    }
    setBusy(false);
  }

  if (done) return (
    <div className="max-w-[560px] border border-line bg-surface p-6" role="status">
      <h2 className="font-serif text-2xl">Thank you, your order is placed.</h2>
      <p className="mt-3">Order number <strong>{done.number}</strong>, total {rs(done.total)}.</p>
      <p className="mt-2 text-sm text-muted">We will contact you to confirm delivery time, charges and payment.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={waLink(`Assalam o Alaikum, I placed order ${done.number}.\n${done.summary}\nTotal: ${rs(done.total)}`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><WaIcon />Send on WhatsApp</a>
        <Link href="/shop/" className="btn btn-line">Continue shopping</Link>
      </div>
    </div>
  );
  if (!items.length) return <div className="py-10"><p className="text-muted">Your cart is empty.</p><Link href="/shop/" className="btn btn-ink mt-5">Shop chairs</Link></div>;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
      <form onSubmit={place} id="checkout" className="grid h-fit gap-4 border border-line bg-surface p-6">
        <label className="block text-sm">Full name<input name="name" required maxLength={80} autoComplete="name" className="field mt-1" /></label>
        <label className="block text-sm">Mobile number<input name="phone" type="tel" required autoComplete="tel" placeholder="03XX XXXXXXX" className="field mt-1" /></label>
        <label className="block text-sm">Delivery address<textarea name="address" required maxLength={300} rows={3} autoComplete="street-address" className="field mt-1 h-auto py-2" /></label>
        <label className="block text-sm">City<input name="city" required maxLength={60} autoComplete="address-level2" className="field mt-1" /></label>
        <label className="block text-sm">Notes (optional)<textarea name="notes" maxLength={300} rows={2} className="field mt-1 h-auto py-2" /></label>
        <fieldset>
          <legend className="mb-1 text-sm">Payment</legend>
          {["Cash on delivery", "Bank transfer"].map((m, i) => <label key={m} className="flex min-h-11 items-center gap-3 text-sm"><input type="radio" name="payment" value={m} defaultChecked={!i} />{m}</label>)}
          <p className="text-xs text-muted">Bank details are shared after the order is confirmed.</p>
        </fieldset>
        {error && <p role="alert" className="text-sm text-[#b3261e]">{error}</p>}
        <button disabled={busy} className="btn btn-ink h-12 disabled:opacity-50">{busy ? "Placing order…" : "Place order"}</button>
      </form>
      <div className="h-fit border border-line bg-surface p-6 lg:sticky lg:top-16">
        <h2 className="font-serif text-xl">Order summary</h2>
        <ul className="mt-4 space-y-2 border-b border-line pb-4 text-sm">{items.map((i) => <li key={i.sku + i.colour} className="flex justify-between gap-3"><span className="min-w-0">{i.qty} × {i.product.name}{i.colour && <span className="text-muted">, {i.colour}</span>}</span><span className="whitespace-nowrap tabular-nums">{rs(i.qty * i.product.price)}</span></li>)}</ul>
        <p className="mt-4 flex justify-between font-semibold"><span>Total</span><span className="tabular-nums">{rs(total)}</span></p>
        <p className="mt-1 text-xs text-muted">Delivery charges are not included.</p>
        <Link href="/cart/" className="mt-3 inline-block py-2 text-sm underline">Edit cart</Link>
      </div>
    </div>
  );
}
