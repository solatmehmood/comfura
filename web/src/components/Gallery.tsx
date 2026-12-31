"use client";
import { useState } from "react";

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  const step = (d: number) => setI((v) => (v + d + images.length) % images.length);
  return (
    <div className="lg:grid lg:grid-cols-[72px_minmax(0,1fr)] lg:content-start lg:gap-4">
      <div className="hidden flex-col gap-3 lg:flex">
        {images.map((src, k) => (
          <button key={src} onClick={() => setI(k)} aria-label={`Show photo ${k + 1}`} aria-pressed={k === i} className={`aspect-[4/5] overflow-hidden rounded-[18px_6px_6px_6px] border-2 transition-all duration-500 ${k === i ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"}`}>
            <img src={src} alt="" width={72} height={90} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
      <div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[32px_12px_12px_12px] bg-art">
          {images.map((src, k) => <img key={src} src={src} alt={k === i ? `${name}, photo ${k + 1}` : ""} width={720} height={900} fetchPriority={k === 0 ? "high" : "low"} className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-arch ${k === i ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"}`} />)}
          <button onClick={() => step(-1)} aria-label="Previous photo" className="absolute inset-y-0 left-0 w-1/3 lg:hidden" />
          <button onClick={() => step(1)} aria-label="Next photo" className="absolute inset-y-0 right-0 w-1/3 lg:hidden" />
        </div>
        <div className="flex justify-center gap-2 py-2 lg:hidden">
          {images.map((src, k) => <button key={src} onClick={() => setI(k)} aria-label={`Show photo ${k + 1}`} className="inline-flex h-11 w-11 items-center justify-center"><span className={`block h-0.5 transition-all duration-500 ${k === i ? "w-6 bg-ink" : "w-3 bg-[#cfcac0]"}`} /></button>)}
        </div>
      </div>
    </div>
  );
}
