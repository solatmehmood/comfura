import { BulkForm } from "@/components/BulkForm";
import { WaButton } from "@/components/WaButton";
import { PageHead } from "@/components/PageHead";
import { SITE } from "@/lib/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact and Bulk Chair Quotes", "Message Comfura on WhatsApp or ask for a bulk chair quote for your office.", "/contact/");

export default function Contact() {
  return (
    <>
    <PageHead title="Contact us" intro="Message us on WhatsApp, or ask for a bulk quote below." image="/img/chair-3.webp" />
    <div className="wrap grid gap-10 pt-12 lg:grid-cols-2">
      <div>
        <p className="text-muted">Sample contact details for this preview.</p>
        <p className="mt-2">{SITE.phone}<br />{SITE.email}</p>
        <WaButton message="Assalam o Alaikum, I have a question about Comfura chairs." label="Chat on WhatsApp" className="mt-5" />
      </div>
      <section id="bulk" className="border border-line bg-surface p-6">
        <h2 className="mb-4 font-serif text-2xl">Bulk quote</h2>
        <BulkForm />
      </section>
    </div>
    </>
  );
}
