import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { areas, getArea, milesFromBase } from "@/lib/areas";
import { services } from "@/lib/services";
import { reviews } from "@/lib/site";
import { PageHero, PageHeroSkeleton } from "@/components/PageHero";
import { CtaButtons } from "@/components/CtaButtons";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon, Stars } from "@/components/icons";

const houseImages = {
  terrace: { src: "/images/house-terrace.jpg", alt: "Victorian terraced houses with slate roofs" },
  semi: { src: "/images/house-semi.jpg", alt: "1930s semi-detached houses with tiled roofs" },
  villa: { src: "/images/house-villa.jpg", alt: "Large Victorian villa with a steep slate roof" },
};

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">): Promise<Metadata> {
  const a = getArea((await params).slug);
  if (!a) return {};
  return {
    title: `Roofers in ${a.name} (${a.postcodes.join(", ")}) — open 24 hours`,
    description: `Local roofers for ${a.name}: roof repairs, leaks, flat roofs, chimneys and gutters. ${milesFromBase(a).toFixed(1)} miles from our Chorlton base. Call 07535 306120.`,
  };
}

// Params are read inside Suspense so client navigations show the shell instantly.
export default function AreaPage({ params }: PageProps<"/areas/[slug]">) {
  return (
    <Suspense fallback={<PageHeroSkeleton />}>
      {params.then(({ slug }) => (
        <AreaContent slug={slug} />
      ))}
    </Suspense>
  );
}

function AreaContent({ slug }: { slug: string }) {
  const a = getArea(slug);
  if (!a) notFound();

  const img = houseImages[a.image];
  const review = reviews[areas.indexOf(a) % reviews.length];
  const miles = milesFromBase(a);

  return (
    <>
      <PageHero
        crumbs={[
          { href: "/areas", label: "Areas" },
          { href: `/areas/${a.slug}`, label: a.name },
        ]}
        title={
          <>
            Roofers in <span className="serif text-copper-hi">{a.name}.</span>
          </>
        }
        text={
          a.slug === "chorlton"
            ? "Our home patch. Open 24 hours, a few minutes from your door."
            : `${miles.toFixed(1)} miles from our base in Chorlton. Open 24 hours.`
        }
        image={img.src}
      >
        <CtaButtons whatsappText={`Hi Chorlton Roofing, I'm in ${a.name} and need help with my roof.`} />
      </PageHero>

      <section className="py-20 md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-xl leading-relaxed text-chalk md:text-2xl">{a.intro}</p>
            <p className="mt-6 text-lg leading-relaxed text-fog">
              <span className="text-chalk">Homes here:</span> {a.homes}
            </p>
            <p className="mt-6 text-fog">
              We work on roofs all over {a.name} — around {a.roads.slice(0, -1).join(", ")} and {a.roads.at(-1)}.
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-slate-2">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-slate-1 py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-copper">What we see in {a.name}</p>
            <h2 className="display mt-4 text-[clamp(2.6rem,6vw,5rem)]">Common roof problems</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {a.issues.map((it, i) => (
              <Reveal key={it.title} delay={i * 90} className="rounded-3xl border border-line bg-ink p-7">
                <span className="eyebrow text-copper">{String(i + 1).padStart(2, "0")}</span>
                <p className="display mt-5 text-3xl">{it.title}</p>
                <p className="mt-3 leading-relaxed text-fog">{it.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-copper">Services in {a.name}</p>
            <ul className="mt-6 border-t border-line">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-4 border-b border-line py-5">
                    <span className="display text-3xl transition-colors group-hover:text-copper-hi md:text-4xl">{s.name}</span>
                    <ArrowIcon className="size-5 shrink-0 text-mist transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6 lg:col-span-5">
            <figure className="rounded-3xl bg-paper p-8 text-ink">
              <Stars />
              <blockquote className="mt-4 text-xl leading-snug font-medium">&ldquo;{review.text}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm text-ink/60">
                <span className="font-semibold text-ink">{review.name}</span> · Google review
              </figcaption>
            </figure>
            <div className="rounded-3xl border border-line p-8">
              <p className="eyebrow text-mist">Nearby areas</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {a.nearby.map((slug) => {
                  const n = getArea(slug)!;
                  return (
                    <li key={slug}>
                      <Link href={`/areas/${slug}`} className="inline-block rounded-full border border-line px-4 py-2 text-sm hover:border-copper hover:text-copper-hi">
                        {n.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
