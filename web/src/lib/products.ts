// The only file pages use to read products, so a database can replace it later.
import data from "@/data/products.json";
import categories from "@/data/categories.json";
export type CategoryId = string;
export const CATEGORIES: { id: CategoryId; name: string; intro: string; title: string }[] = categories;

export type Product = {
  sku: string; slug: string; name: string; category: CategoryId; price: number;
  material: string; size: string; maxWeightKg: number; hours: number; lead: string; features: string[];
  finishes: { name: string; hex: string }[];
  images: string[]; // file names in public/img, first one is the main photo
  sample: boolean; // shows the "Sample" label
  description?: string;
  summary: string;
};

// Edited with `npm run admin`. Keep this file as the only reader of the data.
export const PRODUCTS: Product[] = (data as Omit<Product, "summary">[]).map((p) => ({
  ...p,
  summary: p.description || `${p.name} in ${p.material.toLowerCase()}, suited to about ${p.hours} hours of sitting a day.`,
}));

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const byCategory = (id: CategoryId) => PRODUCTS.filter((p) => p.category === id);
export const categoryName = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!.name;
export const imageOf = (p: Product, i = 0) => `/img/${p.images[i]}`;
