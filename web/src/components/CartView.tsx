"use client";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { lines, removeItem, setColour, setQty, useCart } from "@/lib/cart";
import { imageOf } from "@/lib/products";
import { rs } from "@/lib/format";

export function CartView() {
  const items = lines(useCart());
  const total = items.reduce((s, i) => s + i.qty * i.product.price, 0);
  if (!items.length) return (
    <div className="py-10"><p className="text-muted">Your cart is empty.</p><Link href="/shop/" className="btn btn-ink mt-5">Shop chairs</Link></div>
  );
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
      <ul>
        {items.map(({ sku, colour, qty, product: p }) => (
          <li key={sku + colour} className="flex gap-4 border-b border-line py-5">
            <Link href={`/product/${p.slug}/`} className="shrink-0"><img src={imageOf(p)} alt="" width={96} height={120} className="h-[120px] w-24 bg-art object-cover" /></Link>
            <div className="min-w-0 flex-1">
              <Link href={`/product/${p.slug}/`} className="text-[15px] leading-snug hover:text-accent">{p.name}</Link>
              <p className="text-sm text-muted tabular-nums">{rs(p.price)} each</p>
              {p.finishes.length > 0 && (
                <label className="mt-2 block text-xs text-muted">Colour
                  <select value={colour} onChange={(e) => setColour(sku, colour, e.target.value)} className="field mt-1 max-w-[180px] text-ink">{p.finishes.map((f) => <option key={f.name}>{f.name}</option>)}</select>
                </label>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <div className="flex">
                  <button onClick={() => setQty(sku, colour, qty - 1)} aria-label={`One less ${p.name}`} className="press btn-line inline-flex h-11 w-10 items-center justify-center"><Minus size={14} /></button>
                  <span className="inline-flex h-11 w-12 items-center justify-center border-y border-line bg-surface tabular-nums">{qty}</span>
                  <button onClick={() => setQty(sku, colour, qty + 1)} aria-label={`One more ${p.name}`} className="press btn-line inline-flex h-11 w-10 items-center justify-center"><Plus size={14} /></button>
                </div>
                <button onClick={() => removeItem(sku, colour)} className="min-h-11 text-sm text-muted underline hover:text-ink">Remove</button>
                <span className="ml-auto font-semibold tabular-nums">{rs(qty * p.price)}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="h-fit border border-line bg-surface p-6">
        <p className="flex justify-between font-semibold"><span>Total</span><span className="tabular-nums">{rs(total)}</span></p>
        <p className="mt-1 text-xs text-muted">Delivery charges are confirmed after you order.</p>
        <Link href="/checkout/" className="btn btn-ink mt-5 w-full">Checkout</Link>
        <Link href="/shop/" className="mt-3 block py-2 text-center text-sm hover:text-accent">Continue shopping</Link>
      </div>
    </div>
  );
}
