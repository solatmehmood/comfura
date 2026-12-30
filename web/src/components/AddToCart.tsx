"use client";
import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { addToCart } from "@/lib/cart";

export function AddToCart({ sku, colour, name, className = "", icon = false }: { sku: string; colour: string; name: string; className?: string; icon?: boolean }) {
  const [added, setAdded] = useState(false);
  return (
    <button type="button" aria-label={`Add ${name} to cart`} className={className}
      onClick={() => { addToCart(sku, colour); setAdded(true); setTimeout(() => setAdded(false), 1500); }}>
      {added ? <Check size={16} /> : <ShoppingBag size={16} strokeWidth={1.6} />}
      {!icon && <span aria-live="polite">{added ? "Added" : "Add to cart"}</span>}
    </button>
  );
}
