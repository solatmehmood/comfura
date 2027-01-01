"use client";

import { Check, ChevronDown, X } from "lucide-react";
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
  const [menu, setMenu] = useState(false);
  const picker = useRef<HTMLDivElement>(null);

  const list = items.filter((r) => (!stars || r.rating === stars) && (!photos || r.photos));
  // The items arrive newest first, and sorting keeps that order between equal ratings.
  if (sort !== "new") list.sort((a, b) => (sort === "high" ? b.rating - a.rating : a.rating - b.rating));

  const change = (apply: () => void) => { apply(); setShown(STEP); dialog.current!.scrollTop = 0; };
  const withPhotos = items.filter((r) => r.photos).length;

  return (
    <>
      <button type="button" onClick={() => dialog.current!.showModal()} className="btn btn-line mt-7">See all {items.length} reviews</button>
      <dialog ref={dialog} aria-labelledby="all-reviews-title" onClose={() => { setStars(0); setPhotos(false); setSort("new"); setShown(STEP); setMenu(false); }} onClick={(e) => { if (!picker.current!.contains(e.target as Node)) setMenu(false); if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onKeyDown={(e) => { if (menu && e.key === "Escape") { e.preventDefault(); setMenu(false); picker.current!.querySelector("button")!.focus(); } }}
        className="m-auto h-[90dvh] w-[min(620px,calc(100%-24px))] overflow-y-auto border border-line bg-bg p-0 text-ink open:animate-[rise_.35s_var(--ease-arch)] backdrop:bg-ink/50">
        <div className="sticky top-0 z-10 border-b border-line bg-surface">
          <div className="flex items-center justify-between px-5 py-2">
            <h3 id="all-reviews-title" className="font-serif text-xl">All reviews</h3>
            <button type="button" onClick={() => dialog.current!.close()} aria-label="Close" className="icon-btn -mr-2 flex h-11 w-11 items-center justify-center"><X size={20} /></button>
          </div>
          <div role="group" aria-label="Filter reviews" className="flex flex-wrap gap-2 px-5 pb-3">
            <div ref={picker} className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(false)}>
              <button type="button" aria-expanded={menu} aria-controls="rating-list" onClick={() => setMenu(!menu)} className={`flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[18px_6px_6px_6px] border px-4 text-sm transition-colors duration-300 ${stars || menu ? "border-accent" : "border-line hover:border-ink"}`}>
                <span className="text-accent" aria-hidden="true">★</span>
                {stars ? `${stars} star` : "All ratings"}
                <ChevronDown size={16} aria-hidden="true" className={`text-muted transition-transform duration-300 ease-arch ${menu ? "rotate-180" : ""}`} />
              </button>
              {menu && (
                <ul id="rating-list" className="absolute left-0 top-[calc(100%+8px)] z-20 w-[min(280px,calc(100vw-64px))] animate-[rise_.25s_var(--ease-arch)] rounded-[22px_8px_8px_8px] border border-line bg-surface p-1.5 shadow-[0_24px_48px_-20px_rgb(20_22_25/0.35)]">
                  {[0, 5, 4, 3, 2, 1].map((n) => {
                    const count = n ? items.filter((r) => r.rating === n).length : items.length;
                    const on = stars === n;
                    return (
                      <li key={n}>
                        <button type="button" disabled={!count} aria-pressed={on} onClick={() => { change(() => setStars(n)); setMenu(false); picker.current!.querySelector("button")!.focus(); }} className={`flex h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-sm transition-colors hover:bg-bg disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent ${on ? "bg-bg font-medium" : ""}`}>
                          <span className="w-[84px] text-left">
                            {n ? <span role="img" aria-label={`${n} stars`} className="tracking-[0.08em] text-accent">{"★★★★★".slice(0, n)}<span className="text-line">{"★★★★★".slice(n)}</span></span> : "All ratings"}
                          </span>
                          <span aria-hidden="true" className="h-1 flex-1 overflow-hidden rounded-full bg-line"><span className="block h-full rounded-full bg-accent" style={{ width: `${(count / items.length) * 100}%` }} /></span>
                          <span className="w-6 text-right tabular-nums text-muted">{count}</span>
                          <Check size={15} aria-hidden="true" className={on ? "text-accent" : "invisible"} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
            {withPhotos > 0 && <button type="button" aria-pressed={photos} onClick={() => change(() => setPhotos(!photos))} className="press btn-line h-11 whitespace-nowrap px-4 text-sm">With photos <span className="tabular-nums opacity-60">{withPhotos}</span></button>}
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
