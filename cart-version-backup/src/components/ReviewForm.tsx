"use client";
import { useState } from "react";

export function ReviewForm({ sku, chairs }: { sku?: string; chairs: { sku: string; name: string }[] }) {
  const [status, setStatus] = useState<"" | "sent" | string>("");
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("");
    try {
      const res = await fetch("/api/reviews", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("Your review could not be sent. Please try again.");
    }
  }
  return (
    <details className="mt-6">
      <summary className="btn btn-line inline-flex cursor-pointer list-none">Write a review</summary>
      <form onSubmit={send} className="mt-4 grid max-w-[560px] gap-4 border border-line bg-surface p-6">
        <label className="block text-sm">Chair<select name="sku" defaultValue={sku} className="field mt-1">{chairs.map((c) => <option key={c.sku} value={c.sku}>{c.name}</option>)}</select></label>
        <label className="block text-sm">Rating<select name="rating" className="field mt-1">{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} out of 5</option>)}</select></label>
        <label className="block text-sm">Your name<input name="name" required maxLength={60} autoComplete="name" className="field mt-1" /></label>
        <label className="block text-sm">City (optional)<input name="city" maxLength={60} className="field mt-1" /></label>
        <label className="block text-sm">Your experience<textarea name="text" required maxLength={500} rows={4} className="field mt-1 h-auto py-2" /></label>
        <button className="btn btn-ink">Submit review</button>
        <p role="status" className="text-sm empty:hidden">{status === "sent" ? "Thank you. Your review was received." : status}</p>
        <p className="text-xs text-muted">We check each review before it appears on the website.</p>
      </form>
    </details>
  );
}
