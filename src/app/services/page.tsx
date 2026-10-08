import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";
import { PageHero } from "@/components/PageHero";
import { CtaButtons } from "@/components/CtaButtons";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Roofing services in South Manchester",
  description:
    "Emergency roof repairs, slate and tile repairs, flat roofs, chimneys, leadwork, gutters and new roofs across Chorlton and South Manchester.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/services", label: "Services" }]}
        title={
          <>
            Roofing, <span className="serif text-copper-hi">top to bottom.</span>
          </>
        }
        text="From one slipped slate to a full re-roof. Every job gets the same care: find the real cause, agree a clear price, fix it properly."
      >
        <CtaButtons />
      </PageHero>

      <section className="pb-24 md:pb-36">
        <div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 90}>
              <Link href={`/services/${s.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-2">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="eyebrow text-copper-hi">{String(i + 1).padStart(2, "0")}</p>
                    <h2 className="display mt-2 text-4xl">{s.name}</h2>
                    <p className="mt-2 text-sm text-fog">{s.short}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-chalk">
                      Find out more <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
