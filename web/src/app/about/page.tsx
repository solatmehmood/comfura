import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { WaButton } from "@/components/WaButton";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About Comfura", "Comfura is a Pakistani chair brand. Chairs are made to order. Order online or on WhatsApp.", "/about/");

const HOW = [["Made to order", "Your chair is made after you choose it."], ["Clear prices", "Each chair shows its price before you message us."], ["Full details", "Size, weight limit and material are listed for every model."], ["WhatsApp ordering", "You confirm colour, delivery time and payment with us directly."]];

export default function About() {
  return (
    <>
      <PageHead title="Comfort inspires performance." intro="Comfura is a Pakistani brand that sells one thing: chairs for work, study and offices." image="/img/chair-16.webp" />
      <section className="border-b border-line bg-surface">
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
