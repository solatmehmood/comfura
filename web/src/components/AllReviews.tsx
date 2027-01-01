"use client";

import { X } from "lucide-react";
import { useRef, useState } from "react";

const STEP = 10;
type Item = { rating: number; photos: boolean; card: React.ReactNode };

// The row on the page shows the newest few; this lists every review, with filters, ten at a time.
export function AllReviews({ items }: { items: Item[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(STEP);
  const [stars, setStars] = useState(0); // 0 means any rating
  const [photos, setPhotos] = useState(false);
  const [sort, setSort] = useState("new");

  const list = items.filter((r) => (!stars || r.rating === stars) && (!photos || r.photos));
  // The items arrive newest first, and sorting keeps that order between equal ratings.
  if (sort !== "new") list.sort((a, b) => (sort === "high" ? b.rating - a.rating : a.rating - b.rating));

  const change = (apply: () => void) => { apply(); setShown(STEP); dialog.current!.scrollTop = 0; };
  const chip = (on: boolean, label: string, count: number, click: () => void) => (
    <button key={label} type="button" aria-pressed={on} onClick={() => change(click)} className="press btn-line h-11 shrink-0 whitespace-nowrap px-4 text-sm">{label} <span className="tabular-nums opacity-60">{count}</span></button>
  );
  const withPhotos = items.filter((r) => r.photos).length;

  return (
    <>
      <button type="button" onClick={() => dialog.current!.showModal()} className="btn btn-line mt-7">See all {items.length} reviews</button>
      <dialog ref={dialog} aria-labelledby="all-reviews-title" onClose={() => { setStars(0); setPhotos(false); setSort("new"); setShown(STEP); }} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto h-[90dvh] w-[min(620px,calc(100%-24px))] overflow-y-auto border border-line bg-bg p-0 text-ink open:animate-[rise_.35s_var(--ease-arch)] backdrop:bg-ink/50">
        <div className="sticky top-0 z-10 border-b border-line bg-surface">
          <div className="flex items-center justify-between px-5 py-2">
            <h3 id="all-reviews-title" className="font-serif text-xl">All reviews</h3>
            <button type="button" onClick={() => dialog.current!.close()} aria-label="Close" className="icon-btn -mr-2 flex h-11 w-11 items-center justify-center"><X size={20} /></button>
          </div>
          <div role="group" aria-label="Filter reviews" className="noscroll flex gap-2 overflow-x-auto px-5 pb-3 sm:flex-wrap">
            {chip(!stars && !photos, "All", items.length, () => { setStars(0); setPhotos(false); })}
            {withPhotos > 0 && chip(photos, "With photos", withPhotos, () => setPhotos(!photos))}
            {[5, 4, 3, 2, 1].map((n) => {
              const count = items.filter((r) => r.rating === n).length;
              return count > 0 && chip(stars === n, `${n} ★`, count, () => setStars(stars === n ? 0 : n));
            })}
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line px-5">
            <p role="status" className="text-[13px] text-muted">{list.length} {list.length === 1 ? "review" : "reviews"}</p>
            <select aria-label="Sort reviews" value={sort} onChange={(e) => change(() => setSort(e.target.value))} className="h-11 bg-transparent text-base font-medium md:text-sm">
              <option value="new">Newest</option>
              <option value="high">Highest rating</option>
              <option value="low">Lowest rating</option>
            </select>
          </div>
        </div>
        {list.length ? <ul className="grid gap-3 p-4">{list.slice(0, shown).map((r) => r.card)}</ul> : <p className="p-8 text-center text-muted">No reviews match these filters.</p>}
        {shown < list.length && <div className="flex justify-center pb-5"><button type="button" onClick={() => setShown(shown + STEP)} className="btn btn-line">Show more</button></div>}
      </dialog>
    </>
  );
}
