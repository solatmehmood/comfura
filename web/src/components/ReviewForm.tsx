"use client";
import { useRef, useState } from "react";
import { ImagePlus, Star, X } from "lucide-react";

// Shrinks a photo in the browser before sending (also drops its location data).
async function shrink(file: File) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.8);
}

export function ReviewForm({ sku, chairs }: { sku?: string; chairs: { sku: string; name: string }[] }) {
  const [status, setStatus] = useState<"" | "sent" | string>("");
  const dialog = useRef<HTMLDialogElement>(null);
  const [rating, setRating] = useState(5);
  const [length, setLength] = useState(0);
  const [busy, setBusy] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    setStatus(files.length + photos.length > 3 ? "You can add up to 3 photos." : "");
    try {
      const added = await Promise.all(files.slice(0, 3 - photos.length).map(shrink));
      setPhotos((old) => [...old, ...added].slice(0, 3));
    } catch {
      setStatus("That photo could not be read. Use a JPG, PNG or WebP image.");
    }
  }
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("");
    setBusy(true);
    try {
      const res = await fetch("/api/reviews", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), photos }) });
      if (!res.ok) throw new Error();
      form.reset();
      setPhotos([]);
      setRating(5);
      setLength(0);
      setStatus("sent");
    } catch {
      setStatus("Your review could not be sent. Please try again.");
    }
    setBusy(false);
  }
  const label = "block text-[13px] font-medium";
  return (
    <>
      <button type="button" onClick={() => dialog.current!.showModal()} className="btn btn-ink mt-7">Write a review</button>
      <dialog ref={dialog} aria-labelledby="review-title" onClose={() => setStatus("")} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[90dvh] w-[min(460px,calc(100%-24px))] overflow-y-auto border border-line bg-surface p-0 text-ink open:animate-[rise_.35s_var(--ease-arch)] backdrop:bg-ink/50">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface px-5 py-2">
          <h3 id="review-title" className="font-serif text-xl">Write a review</h3>
          <button type="button" onClick={() => dialog.current!.close()} aria-label="Close" className="-mr-2 flex h-11 w-11 items-center justify-center hover:text-accent"><X size={20} /></button>
        </div>
        {status === "sent" ? (
          <div role="status" className="flex flex-col items-start p-6">
            <p className="font-serif text-2xl">Thank you.</p>
            <p className="mt-2 text-muted">Your review was received and will appear after we check it.</p>
            <button type="button" onClick={() => setStatus("")} className="btn btn-line mt-5">Write another review</button>
          </div>
        ) : (
          <form onSubmit={send} className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-3.5 p-5">
            <fieldset className="col-span-2">
              <legend className={label}>Your rating</legend>
              <div className="mt-1 flex items-center">
                {[1, 2, 3, 4, 5].map((n) => (
                  <label key={n} className="flex h-11 w-11 cursor-pointer items-center justify-center has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
                    <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} className="sr-only" aria-label={`${n} out of 5`} />
                    <Star size={26} strokeWidth={1.4} className={`transition-colors ${n <= rating ? "fill-accent text-accent" : "text-[#c9c5bb]"}`} />
                  </label>
                ))}
                <span className="ml-2 whitespace-nowrap text-sm text-muted">{rating} out of 5</span>
              </div>
            </fieldset>
            <label className={`${label} col-span-2`}>Chair<select name="sku" defaultValue={sku} className="field mt-1.5 font-normal">{chairs.map((c) => <option key={c.sku} value={c.sku}>{c.name}</option>)}</select></label>
            <label className={label}>Your name<input name="name" required maxLength={60} autoComplete="name" className="field mt-1.5 font-normal" /></label>
            <label className={label}>City <span className="font-normal text-muted">(optional)</span><input name="city" maxLength={60} autoComplete="address-level2" className="field mt-1.5 font-normal" /></label>
            <label className={`${label} col-span-2`}>Your review<textarea name="text" required maxLength={500} rows={3} onChange={(e) => setLength(e.target.value.length)} placeholder="Comfort, build quality, delivery…" className="field mt-1.5 h-auto resize-y py-3 font-normal" /><span className="mt-1 block text-right text-xs font-normal text-muted">{length}/500</span></label>
            <div className="col-span-2">
              <p className={label}>Photos <span className="font-normal text-muted">(optional, up to 3)</span></p>
              <ul className="mt-2 flex flex-wrap gap-3">
                {photos.map((src, i) => (
                  <li key={i} className="relative h-16 w-16">
                    <img src={src} alt={`Your photo ${i + 1}`} className="h-full w-full bg-art object-cover" />
                    <button type="button" onClick={() => setPhotos(photos.filter((_, k) => k !== i))} aria-label={`Remove photo ${i + 1}`} className="absolute right-0 top-0 flex h-7 w-7 items-center justify-center bg-surface/90 hover:bg-ink hover:text-white"><X size={15} /></button>
                  </li>
                ))}
                {photos.length < 3 && (
                  <li>
                    <label className="flex h-16 w-16 cursor-pointer flex-col items-center justify-center gap-1.5 border border-dashed border-[#bdb8ad] text-xs text-muted transition-colors hover:border-ink hover:text-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
                      <ImagePlus size={20} strokeWidth={1.4} />Add
                      <input type="file" accept="image/*" multiple onChange={pick} className="sr-only" />
                    </label>
                  </li>
                )}
              </ul>
            </div>
            <p className="col-span-2 text-xs text-muted">We check each review before it appears on the website.</p>
            <p role="alert" className="text-sm text-[#b3261e] empty:hidden col-span-2">{status}</p>
            <button disabled={busy} className="btn btn-ink col-span-2 h-12 disabled:opacity-50">{busy ? "Sending…" : "Submit review"}</button>
          </form>
        )}
      </dialog>
    </>
  );
}
