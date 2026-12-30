"use client";
import { useState } from "react";
import { AddToCart } from "./AddToCart";
import { QuoteModal } from "./QuoteModal";
import { WaButton } from "./WaButton";
import { orderMessage, rs } from "@/lib/format";
import type { Product } from "@/lib/products";

export function ProductBuy({ p }: { p: Product }) {
  const [colour, setColour] = useState(p.finishes[0]?.name ?? "");
  const message = colour ? `${orderMessage(p)} Colour: ${colour}.` : orderMessage(p);
  return (
    <>
      {p.finishes.length > 0 && (
        <fieldset className="mt-6">
          <legend className="mb-2 text-[13px] text-muted">Colour: <span className="text-ink">{colour}</span></legend>
          <div className="flex flex-wrap gap-1">
            {p.finishes.map((f) => (
              <button key={f.name} type="button" onClick={() => setColour(f.name)} aria-label={f.name} aria-pressed={colour === f.name} className="flex h-11 w-11 items-center justify-center">
                <span className={`h-7 w-7 rounded-full ring-offset-2 ${colour === f.name ? "ring-2 ring-ink" : "ring-1 ring-[#d9d5cc]"}`} style={{ background: f.hex }} />
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <div className="mt-7 grid gap-3">
        <AddToCart sku={p.sku} colour={colour} name={p.name} className="btn btn-ink h-12 w-full" />
        <WaButton message={message} label="Order on WhatsApp" className="h-12 w-full" />
        <QuoteModal product={`${p.name} (${p.sku})`} />
      </div>
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-line bg-surface px-4 py-3 lg:hidden">
        <p className="min-w-0 flex-1 text-sm"><span className="block truncate">{p.name}</span><span className="font-semibold tabular-nums">{rs(p.price)}</span></p>
        <AddToCart sku={p.sku} colour={colour} name={p.name} className="btn btn-ink" />
      </div>
    </>
  );
}
