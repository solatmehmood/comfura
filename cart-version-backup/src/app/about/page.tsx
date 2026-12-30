import Link from "next/link";
import { WaButton } from "@/components/WaButton";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About Comfura", "Comfura is a Pakistani chair brand. Chairs are made to order. Order online or on WhatsApp.", "/about/");

const HOW = [["Made to order", "Your chair is made after you choose it."], ["Clear prices", "Each chair shows its price before you message us."], ["Full details", "Size, weight limit and material are listed for every model."], ["WhatsApp ordering", "You confirm colour, delivery time and payment with us directly."]];

export default function About() {
  return (
    <>
      <section className="wrap grid items-end gap-10 pb-12 pt-10 lg:grid-cols-2 lg:gap-16 lg:pb-20 lg:pt-16">
        <div>
          <p className="text-[13px] text-accent">About Comfura</p>
          <h1 className="mt-4 animate-[rise_.8s_var(--ease-arch)] font-serif text-[clamp(36px,5vw,60px)] leading-[1.05]">Comfort inspires performance.</h1>
          <p className="mt-6 max-w-[50ch] text-[17px] leading-relaxed text-muted">Comfura is a Pakistani brand that sells one thing: chairs for work, study and offices.</p>
        </div>
        <div className="grid grid-cols-[1.4fr_1fr] items-end gap-3">
          {["chair-19", "chair-14"].map((n) => <div key={n} className="aspect-[4/5] overflow-hidden bg-art"><img src={`/img/${n}.webp`} alt="Office chair, sample photo" width={720} height={900} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" /></div>)}
        </div>
      </section>
      <section className="border-y border-line bg-surface">
        <div className="wrap py-14">
          <h2 className="font-serif text-[30px] sm:text-[40px]">How we work</h2>
          <div className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">{HOW.map(([t, d]) => <div key={t} className="border-t border-line py-6"><h3 className="font-serif text-xl">{t}</h3><p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p></div>)}</div>
        </div>
      </section>
      <section className="wrap flex flex-wrap gap-3 py-14">
        <Link href="/shop/" className="btn btn-ink">See the chairs</Link>
        <WaButton message="Assalam o Alaikum, I have a question about Comfura chairs." label="WhatsApp us" />
      </section>
    </>
  );
}
