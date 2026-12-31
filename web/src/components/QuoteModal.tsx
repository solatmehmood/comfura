"use client";
import { useRef } from "react";
import { X } from "lucide-react";
import { BulkForm } from "./BulkForm";

export function QuoteModal({ product }: { product: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button onClick={() => dialog.current?.showModal()} className="btn btn-line w-full">Request a bulk quote</button>
      <dialog ref={dialog} aria-label="Bulk quote" className="m-auto w-full max-w-lg bg-surface p-6 backdrop:bg-ink/50 open:animate-[rise_.5s_var(--ease-arch)]">
        <div className="mb-4 flex items-center justify-between">
          <p className="font-serif text-2xl">Bulk quote</p>
          <form method="dialog"><button aria-label="Close" className="icon-btn inline-flex h-11 w-11 items-center justify-center"><X size={18} /></button></form>
        </div>
        <BulkForm product={product} />
      </dialog>
    </>
  );
}
