"use client";
import { waLink } from "@/lib/format";

export function BulkForm({ product }: { product?: string }) {
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const message = `Assalam o Alaikum, I need a bulk quote${product ? ` for ${product}` : ""}.\nName: ${d.get("name")}\nCompany: ${d.get("company") || "-"}\nQuantity: ${d.get("qty")}\nCity: ${d.get("city")}\nNotes: ${d.get("notes") || "-"}`;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  }
  const input = (label: string, name: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block text-sm">{label}<input name={name} className="field mt-1" {...props} /></label>
  );
  return (
    <form onSubmit={send} className="grid gap-4 sm:grid-cols-2">
      {input("Your name", "name", { required: true, autoComplete: "name" })}
      {input("Company (optional)", "company", { autoComplete: "organization" })}
      {input("Number of chairs", "qty", { type: "number", min: 1, defaultValue: 10, required: true })}
      {input("Delivery city", "city", { required: true })}
      <label className="block text-sm sm:col-span-2">Notes (optional)<textarea name="notes" rows={3} className="field mt-1 h-auto py-2" /></label>
      <button className="btn btn-ink sm:col-span-2">Send on WhatsApp</button>
    </form>
  );
}
