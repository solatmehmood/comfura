import Link from "next/link";
import { WaButton } from "@/components/WaButton";
import { CATEGORIES, byCategory, imageOf } from "@/lib/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About Comfura", "Comfura is a Pakistani chair brand. Chairs are made to order. Order online or on WhatsApp.", "/about/");

const HOW = [
  { image: "chair-16", points: [["Made to order", "Your chair is made after you choose it."], ["Clear prices", "Each chair shows its price before you message us."]] },
  { image: "chair-7", points: [["Full details", "Size, weight limit and material are listed for every model."], ["WhatsApp ordering", "You confirm colour, delivery time and payment with us directly."]] },
];
const HEADING = "text-balance font-serif text-[30px] font-medium leading-[1.15] sm:text-[40px]";

export default function About() {
  const ranges = CATEGORIES.filter((c) => byCategory(c.id).length);
  return (
    <>
      <section className="relative isolate flex min-h-[460px] items-center overflow-hidden bg-ink text-center text-white sm:min-h-[560px]">
        <img srcSet="/img/hero-ergonomic-m.webp 720w, /img/hero-ergonomic.webp 1600w" sizes="100vw" src="/img/hero-ergonomic.webp" alt="Office chairs at a row of desks, sample photo" width={1600} height={700} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full animate-[zoom_1.6s_var(--ease-arch)] object-cover" />
        <div className="absolute inset-0 -z-10 bg-ink/60" />
        <div className="wrap flex flex-col items-center py-16">
          <h1 className="max-w-[16ch] text-balance font-serif text-[clamp(38px,5.4vw,68px)] font-medium leading-[1.08]">Comfort inspires performance.</h1>
          <p className="mt-6 max-w-[46ch] text-balance text-[17px] leading-relaxed text-white/85">Comfura is a Pakistani brand that sells one thing: chairs for work, study and offices.</p>
        </div>
      </section>

      <section aria-labelledby="how-title" className="wrap pt-16 lg:pt-28">
        <h2 id="how-title" className={`${HEADING} text-center`}>How we work</h2>
        <div className="mt-12 grid gap-16 lg:mt-16 lg:gap-24">
          {HOW.map((row, i) => (
            <div key={row.image} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-24">
              <div className={`group aspect-[5/4] overflow-hidden rounded-xl bg-art ${i % 2 ? "lg:order-last" : ""}`}>
                <img src={`/img/${row.image}.webp`} alt="Office chair, sample photo" width={720} height={900} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-arch group-hover:scale-105" />
              </div>
              <dl className="max-w-[44ch] divide-y divide-line">
                {row.points.map(([t, d]) => (
                  <div key={t} className="py-8 first:pt-0 last:pb-0">
                    <dt className="font-serif text-2xl font-medium">{t}</dt>
                    <dd className="mt-3 text-[17px] leading-relaxed text-muted">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="ranges-title" className="wrap pt-20 lg:pt-32">
        <h2 id="ranges-title" className={`${HEADING} text-center`}>What we make</h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {ranges.map((c) => (
            <li key={c.id}>
              <Link href={`/shop/${c.id}/`} className="group block text-center">
                <span className="block aspect-[4/5] overflow-hidden rounded-xl bg-art"><img src={imageOf(byCategory(c.id)[0])} alt="" width={720} height={900} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-arch group-hover:scale-105" /></span>
                <span className="mt-4 block font-serif text-lg font-medium transition-colors group-hover:text-accent">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pt-20 lg:pt-32">
        <div className="rounded-2xl bg-ink px-6 py-14 text-center text-white sm:py-20">
          <h2 className={HEADING}>Find your chair</h2>
          <p className="mx-auto mt-4 max-w-[40ch] text-balance text-white/75">See every model with its price, or ask us on WhatsApp.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/shop/" className="btn bg-white text-ink hover:bg-bg">See the chairs</Link>
            <WaButton message="Assalam o Alaikum, I have a question about Comfura chairs." label="WhatsApp us" />
          </div>
        </div>
      </section>
    </>
  );
}
