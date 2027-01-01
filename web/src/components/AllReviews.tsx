"use client";

import { X } from "lucide-react";
import { Children, useRef, useState } from "react";

const STEP = 10;

// The row on the page shows the newest few; this lists every review, ten at a time.
export function AllReviews({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(STEP);
  const all = Children.toArray(children);

  return (
    <>
      <button type="button" onClick={() => dialog.current!.showModal()} className="btn btn-line mt-7">See all {all.length} reviews</button>
      <dialog ref={dialog} aria-labelledby="all-reviews-title" onClose={() => setShown(STEP)} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[90dvh] w-[min(620px,calc(100%-24px))] overflow-y-auto border border-line bg-bg p-0 text-ink open:animate-[rise_.35s_var(--ease-arch)] backdrop:bg-ink/50">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface px-5 py-2">
          <h3 id="all-reviews-title" className="font-serif text-xl">All reviews</h3>
          <button type="button" onClick={() => dialog.current!.close()} aria-label="Close" className="icon-btn -mr-2 flex h-11 w-11 items-center justify-center"><X size={20} /></button>
        </div>
        <ul className="grid gap-3 p-4">{all.slice(0, shown)}</ul>
        {shown < all.length && <div className="flex justify-center pb-5"><button type="button" onClick={() => setShown(shown + STEP)} className="btn btn-line">Show more</button></div>}
      </dialog>
    </>
  );
}
