"use client";
import { useSyncExternalStore } from "react";
import { PRODUCTS } from "./products";

export type Item = { sku: string; colour: string; qty: number };
const KEY = "comfura-cart";
const EMPTY: Item[] = [];
let cache: { raw: string; items: Item[] } = { raw: "", items: EMPTY };

function read(): Item[] {
  let raw = "";
  try { raw = localStorage.getItem(KEY) ?? ""; } catch { return cache.items; }
  if (raw !== cache.raw) {
    let items = EMPTY;
    try { items = (JSON.parse(raw) as Item[]).filter((i) => i.qty > 0 && PRODUCTS.some((p) => p.sku === i.sku)); } catch {}
    cache = { raw, items };
  }
  return cache.items;
}

function write(items: Item[]) {
  const raw = JSON.stringify(items);
  try { localStorage.setItem(KEY, raw); } catch { cache = { raw: "", items }; }
  dispatchEvent(new Event(KEY));
}

const subscribe = (cb: () => void) => {
  addEventListener(KEY, cb); addEventListener("storage", cb);
  return () => { removeEventListener(KEY, cb); removeEventListener("storage", cb); };
};
export const useCart = () => useSyncExternalStore(subscribe, read, () => EMPTY);

const clamp = (n: number) => Math.max(1, Math.min(99, Math.floor(n) || 1));
const same = (a: Item, sku: string, colour: string) => a.sku === sku && a.colour === colour;

export function addToCart(sku: string, colour: string) {
  const items = read();
  write(items.some((i) => same(i, sku, colour)) ? items.map((i) => (same(i, sku, colour) ? { ...i, qty: clamp(i.qty + 1) } : i)) : [...items, { sku, colour, qty: 1 }]);
}
export const setQty = (sku: string, colour: string, qty: number) => write(read().map((i) => (same(i, sku, colour) ? { ...i, qty: clamp(qty) } : i)));
export const removeItem = (sku: string, colour: string) => write(read().filter((i) => !same(i, sku, colour)));
export function setColour(sku: string, from: string, to: string) {
  const items = read(), moving = items.find((i) => same(i, sku, from));
  if (!moving || from === to) return;
  const merged = items.some((i) => same(i, sku, to));
  write(merged
    ? items.filter((i) => i !== moving).map((i) => (same(i, sku, to) ? { ...i, qty: clamp(i.qty + moving.qty) } : i))
    : items.map((i) => (i === moving ? { ...i, colour: to } : i)));
}
export const clearCart = () => write([]);

export const lines = (items: Item[]) => items.flatMap((i) => { const product = PRODUCTS.find((p) => p.sku === i.sku); return product ? [{ ...i, product }] : []; });
