import type { Metadata } from "next";
import Link from "next/link";
import { areas, coveredDistricts, milesFromBase } from "@/lib/areas";
import { PageHero } from "@/components/PageHero";
import { PostcodeCheck } from "@/components/PostcodeCheck";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Areas we cover — South Manchester & Trafford",
  description:
    "Roofers based in Chorlton, covering Didsbury, Withington, Whalley Range, Stretford, Sale, Old Trafford, Fallowfield and more. Open 24 hours.",
};

export default function AreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/areas", label: "Areas" }]}
        title={
          <>
            Our patch. <span className="serif text-copper-hi">Our roofs.</span>
          </>
        }
        text="We are based on Floyd Avenue in Chorlton. Most of our work is within a few miles — which is why we can get to a leak fast."
      >
        <div className="max-w-md">
          <PostcodeCheck />
        </div>
      </PageHero>

      <section className="pb-24 md:pb-36">
        <div className="wrap">
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
            {areas.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={(i % 2) * 90} className="bg-ink">
                <Link href={`/areas/${a.slug}`} className="group flex h-full flex-col justify-between gap-8 p-7 transition-colors hover:bg-slate-1 md:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="display text-5xl transition-colors group-hover:text-copper-hi md:text-6xl">{a.name}</h2>
                    <span className="eyebrow mt-2 shrink-0 text-mist">{a.postcodes.join(", ")}</span>
                  </div>
                  <div className="flex items-end justify-between gap-6">
                    <p className="max-w-sm text-fog">{a.homes}</p>
                    <span className="flex shrink-0 items-center gap-2 text-sm text-mist tabular-nums">
                      {milesFromBase(a).toFixed(1)} mi
                      <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16">
            <p className="eyebrow text-mist">Every postcode district we cover</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {Object.entries(coveredDistricts).map(([code, name]) => (
                <li key={code} className="rounded-full border border-line px-4 py-2 text-sm">
                  <span className="font-semibold">{code}</span> <span className="text-mist">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
