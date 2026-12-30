import { SITE } from "./config";
import type { Product } from "./products";

export const rs = (n: number) => "Rs. " + n.toLocaleString("en-US");

export const waLink = (message: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

export const orderMessage = (p: Product) =>
  `Assalam o Alaikum, I'd like to order the ${p.name} (${p.sku}) listed at ${rs(p.price)}.`;
