"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

// Reviews stay still so they can be read; the customer moves along with the arrows or a swipe.
export function ReviewRow({ children }: { children: React.ReactNode }) {
  const row = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => row.current?.scrollBy({ left: dir * row.current.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const arrow = "icon-btn flex h-11 w-11 items-center justify-center border border-line bg-surface";
  return (
    <div className="flex min-w-0 flex-col">
      <ul ref={row} className="flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{children}</ul>
      <div className="mt-3 flex justify-end gap-2">
        <button type="button" className={arrow} aria-label="Previous reviews" onClick={() => move(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
        <button type="button" className={arrow} aria-label="Next reviews" onClick={() => move(1)}><ChevronRight size={20} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
