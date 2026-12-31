import reviews from "@/data/reviews.json";
import { PRODUCTS } from "@/lib/products";
import { ReviewForm } from "./ReviewForm";

type Review = { id: string; name: string; city: string; sku: string; rating: number; text: string; photos?: string[] };

// Only reviews approved in the admin are listed. Pass a sku to show one chair's reviews.
export function Reviews({ sku }: { sku?: string }) {
  const list = (reviews as Review[]).filter((r) => (sku ? r.sku === sku : true)).reverse().slice(0, 6);
  return (
    <section id="reviews" className="wrap py-14">
      <h2 className="font-serif text-[26px] leading-none sm:text-[40px]">Customer reviews</h2>
      {list.length ? (
        <ul className="mt-7 grid gap-3 md:grid-cols-3">
          {list.map((r) => (
            <li key={r.id} className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-accent" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}<span className="text-line">{"★".repeat(5 - r.rating)}</span></p>
              <p className="mt-2 text-[15px]">{r.text}</p>
              {r.photos && (
                <div className="mt-3 flex gap-2">
                  {r.photos.map((f, i) => <a key={f} href={`/img/${f}`} target="_blank" rel="noopener noreferrer"><img src={`/img/${f}`} alt={`Photo ${i + 1} from ${r.name}`} width={80} height={80} loading="lazy" className="h-20 w-20 bg-art object-cover" /></a>)}
                </div>
              )}
              <p className="mt-3 text-sm text-muted">{[r.name, r.city, PRODUCTS.find((p) => p.sku === r.sku)?.name].filter(Boolean).join(" · ")}</p>
            </li>
          ))}
        </ul>
      ) : <p className="mt-3 text-muted">No reviews yet. Bought a chair from us? Be the first to share your experience.</p>}
      <ReviewForm sku={sku} chairs={PRODUCTS.map((p) => ({ sku: p.sku, name: p.name }))} />
    </section>
  );
}
