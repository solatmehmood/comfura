"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const edge = "pointer-events-none absolute inset-y-px flex w-16 items-center from-surface from-55% to-transparent";
const arrow = "pointer-events-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface shadow-sm";

// A sideways row that shows an arrow and a soft fade on each side that has more out of view.
export function ScrollRow({ children, className, round, scroller, role, frame = "" }: { children: React.ReactNode; className: string; round: string; frame?: string; scroller?: React.RefObject<HTMLDivElement | null>; role?: string }) {
  const own = useRef<HTMLDivElement>(null);
  const row = scroller ?? own;
  const [more, setMore] = useState({ left: false, right: false });
  const look = () => {
    const el = row.current!;
    setMore({ left: el.scrollLeft > 4, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };
  useEffect(() => {
    const el = row.current!;
    // Start with the current page's tile in view.
    const here = el.querySelector<HTMLElement>("[aria-current]");
    if (here) el.scrollLeft += here.getBoundingClientRect().left - el.getBoundingClientRect().left - (el.clientWidth - here.offsetWidth) / 2;
    const watch = new ResizeObserver(look);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const slide = (dir: 1 | -1) => row.current!.scrollBy({ left: dir * row.current!.clientWidth * 0.6, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <div className="max-w-full">
    <div className={`relative ${frame}`}>
      <div ref={row} onScroll={look} role={role} className={`noscroll overflow-x-auto ${className}`}>{children}</div>
      {more.left && <div className={`${edge} ${round} left-px justify-start bg-gradient-to-r pl-0.5`}><button type="button" aria-label="Show earlier categories" onClick={() => slide(-1)} className={arrow}><ChevronLeft size={18} aria-hidden="true" /></button></div>}
      {more.right && <div className={`${edge} ${round} right-px justify-end bg-gradient-to-l pr-0.5`}><button type="button" aria-label="Show more categories" onClick={() => slide(1)} className={arrow}><ChevronRight size={18} aria-hidden="true" /></button></div>}
    </div>
    </div>
  );
}
