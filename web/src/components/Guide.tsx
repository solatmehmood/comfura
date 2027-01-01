"use client";
import { useState } from "react";
import { PRODUCTS } from "@/lib/products";
import { HERO_CARD } from "./HeroBand";
import { ProductGrid } from "./ProductCard";

const HOURS: [string, number][] = [["Under 3 hours", 3], ["3 to 6 hours", 6], ["More than 6 hours", 8]];
const BUDGETS: [string, number][] = [["Up to Rs. 15,000", 15000], ["Up to Rs. 25,000", 25000], ["Any budget", Infinity]];

export function Guide() {
  const [hours, setHours] = useState<number>();
  const [budget, setBudget] = useState<number>();
  const ready = hours !== undefined && budget !== undefined;
  // Desk chairs only; prefer ones rated for the chosen hours, cheapest first.
  const desk = PRODUCTS.filter((p) => !["visitor", "dining", "waiting"].includes(p.category) && p.price <= (budget ?? 0)).sort((a, b) => a.price - b.price);
  const fit = desk.filter((p) => p.hours >= (hours ?? 0));
  const picks = (fit.length ? fit : [...desk].sort((a, b) => b.hours - a.hours)).slice(0, 3);

  const question = (legend: string, options: [string, number][], value: number | undefined, set: (n: number) => void) => (
    <fieldset className="text-center">
      <legend className="mx-auto mb-4 font-serif text-[22px] font-medium">{legend}</legend>
      <div className="flex flex-wrap justify-center gap-2.5">{options.map(([label, n]) => (
        <button key={label} aria-pressed={value === n} onClick={() => set(n)} className="btn btn-line">{label}</button>
      ))}</div>
    </fieldset>
  );

  return (
    <>
      <div className={`${HERO_CARD} space-y-9 p-6 sm:p-10`}>
        {question("How long do you sit each day?", HOURS, hours, setHours)}
        {question("What is your budget?", BUDGETS, budget, setBudget)}
      </div>
      {ready && (
        <section aria-live="polite" className="pt-14">
          <h2 className="mb-8 text-center font-serif text-[28px] font-medium">{fit.length ? "Chairs that suit you" : picks.length ? "Closest matches in your budget" : "No chair in this budget yet"}</h2>
          {!fit.length && picks.length > 0 && <p className="-mt-5 mb-8 text-center text-sm text-muted">These are built for fewer hours than you chose.</p>}
          <ProductGrid products={picks} centred />
        </section>
      )}
    </>
  );
}
