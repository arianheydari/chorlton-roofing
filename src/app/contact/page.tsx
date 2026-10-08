import type { Metadata } from "next";
import { site, whatsappHref } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { QuoteWizard } from "@/components/QuoteWizard";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Get a free roofing quote",
  description: "Tell us what is wrong with your roof in under a minute, or call 07535 306120 — open 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/contact", label: "Get a quote" }]}
        title={
          <>
            Get a quote. <span className="serif text-copper-hi">Under a minute.</span>
          </>
        }
        text="Answer four quick questions. Then send it on WhatsApp with a photo, or ask us to call you back."
      />

      <section className="pb-24 md:pb-36">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <QuoteWizard />
          </div>
          <aside className="space-y-4 lg:col-span-4">
            <a href={site.phoneHref} className="group block rounded-3xl bg-copper p-7 text-ink">
              <p className="eyebrow">Fastest · 24 hours</p>
              <p className="display mt-3 text-5xl">{site.phone}</p>
              <p className="mt-3 flex items-center gap-2 font-semibold">
                <PhoneIcon /> Tap to call
              </p>
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener" className="block rounded-3xl border border-line p-7 hover:border-fog/50">
              <p className="eyebrow text-mist">WhatsApp</p>
              <p className="mt-3 flex items-center gap-3 text-2xl font-semibold">
                <WhatsAppIcon className="size-6 text-patina" /> Send us a photo
              </p>
              <p className="mt-2 text-sm text-fog">A photo of the problem helps us tell you what it is and what it will cost.</p>
            </a>
            <div className="rounded-3xl border border-line p-7">
              <p className="eyebrow text-mist">Address</p>
              <address className="mt-3 leading-relaxed not-italic text-fog">
                {site.street}, {site.locality}, {site.postcode}
              </address>
              <a href={site.mapsUrl} target="_blank" rel="noopener" className="mt-3 inline-block text-copper hover:text-copper-hi">
                Open in Google Maps →
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
