import { PRODUCTS } from "@/lib/products";
import { reviewsFor, type Review } from "@/lib/reviews";
import { AllReviews } from "./AllReviews";
import { ReviewRow } from "./ReviewRow";
import { ReviewForm } from "./ReviewForm";

export function Reviews({ sku }: { sku?: string }) {
  const { list, average } = reviewsFor(sku);
  const stars = "★★★★★";
  const card = (r: Review, size = "") => (
    <li key={r.id} className={`flex flex-col rounded-2xl border border-line bg-surface p-6 ${size}`}>
      <p className="text-accent" aria-label={`${r.rating} out of 5`}>{stars.slice(0, r.rating)}<span className="text-line">{stars.slice(r.rating)}</span></p>
      <div className="mt-3 flex flex-1 items-start gap-4">
        <p className="min-w-0 flex-1 text-[16px] leading-relaxed">{r.text}</p>
        {r.photos?.slice(0, 2).map((f, i) => <a key={f} href={`/img/${f}`} target="_blank" rel="noopener noreferrer" className="h-16 w-16 shrink-0 overflow-hidden rounded-[18px_6px_6px_6px] bg-art"><img src={`/img/${f}`} alt={`Photo ${i + 1} from ${r.name}`} width={64} height={64} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-arch hover:scale-110" /></a>)}
      </div>
      <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-art font-serif text-ink">{r.name.charAt(0)}</span>
        <p className="min-w-0 flex-1 text-sm"><span className="block truncate font-medium">{r.name}</span><span className="block truncate text-muted">{r.city}</span></p>
      </div>
    </li>
  );

  return (
    <section id="reviews" className="wrap py-14">
      <h2 className="font-serif text-[28px] font-medium leading-tight sm:text-[36px]">Customer reviews</h2>
      {!list.length ? <p className="mt-3 text-muted">No reviews yet. Bought a chair from us? Be the first to share your experience.</p> : (
        <div className="mt-6 grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className="font-serif text-5xl font-medium tabular-nums">{average.toFixed(1)}<span className="ml-1 text-base text-muted">out of 5</span></p>
            <div aria-hidden="true" className="relative mt-2 w-fit text-xl leading-none tracking-[0.1em] text-line">{stars}
              <span className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap text-accent" style={{ width: `${(average / 5) * 100}%` }}>{stars}</span>
            </div>
            <p className="mt-2 text-sm text-muted">{list.length} {list.length === 1 ? "review" : "reviews"}</p>
            <ul className="mt-5 space-y-2 border-t border-line pt-5 text-[13px] text-muted">
              {[5, 4, 3, 2, 1].map((n) => {
                const count = list.filter((r) => r.rating === n).length;
                return (
                  <li key={n} className="grid grid-cols-[28px_1fr_20px] items-center gap-2">
                    <span>{n} ★</span>
                    <span className="h-1.5 overflow-hidden rounded-full bg-line"><span className="block h-full rounded-full bg-accent" style={{ width: `${(count / list.length) * 100}%` }} /></span>
                    <span className="text-right tabular-nums">{count}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <ReviewRow>{list.slice(0, 20).map((r) => card(r, "w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.5rem)]"))}</ReviewRow>
        </div>
      )}
      <div className="flex flex-wrap items-start gap-x-3">
        <ReviewForm sku={sku} chairs={PRODUCTS.map((p) => ({ sku: p.sku, name: p.name }))} />
        {list.length > 2 && <AllReviews items={list.map((r) => ({ rating: r.rating, photos: !!r.photos?.length, card: card(r) }))} />}
      </div>
    </section>
  );
}
