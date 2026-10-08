import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { PageHero, PageHeroSkeleton } from "@/components/PageHero";
import { CtaButtons } from "@/components/CtaButtons";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/icons";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: `${s.name} in Chorlton & South Manchester`,
    description: `${s.short} ${s.line} Open 24 hours. Call 07535 306120.`,
    openGraph: { images: [s.image] },
  };
}

// Params are read inside Suspense so client navigations show the shell instantly.
export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<PageHeroSkeleton />}>
      {params.then(({ slug }) => (
        <ServiceContent slug={slug} />
      ))}
    </Suspense>
  );
}

function ServiceContent({ slug }: { slug: string }) {
  const s = getService(slug);
  if (!s) notFound();

  const others = services.filter((o) => o.slug !== s.slug).slice(0, 3);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
      />
      <PageHero
        crumbs={[
          { href: "/services", label: "Services" },
          { href: `/services/${s.slug}`, label: s.name },
        ]}
        title={s.name}
        text={s.line}
        image={s.image}
      >
        <CtaButtons whatsappText={`Hi Chorlton Roofing, I need help with: ${s.name}.`} />
      </PageHero>

      <section className="py-20 md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <Reveal className="space-y-6 text-lg leading-relaxed text-fog lg:col-span-7 md:text-xl">
            {s.intro.map((p, i) => (
              <p key={i} className={i === 0 ? "text-chalk" : ""}>
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <div className="rounded-3xl border border-line bg-slate-1 p-7 md:p-9">
              <p className="eyebrow text-copper">Signs to look for</p>
              <ul className="mt-5 space-y-4">
                {s.signs.map((sign) => (
                  <li key={sign} className="flex gap-3">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-copper" />
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-slate-1 py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-copper">How we do it</p>
            <h2 className="display mt-4 text-[clamp(2.6rem,6vw,5rem)]">Four steps. Done right.</h2>
          </Reveal>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <Reveal as="li" key={st.title} delay={i * 90} className="bg-slate-1 p-7">
                <span className="display text-5xl text-copper">{i + 1}</span>
                <p className="mt-6 text-lg font-semibold">{st.title}</p>
                <p className="mt-2 leading-relaxed text-fog">{st.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-copper">Questions</p>
            <h2 className="display mt-4 text-[clamp(2.6rem,6vw,5rem)]">Asked a lot.</h2>
          </Reveal>
          <div className="lg:col-span-8">
            {s.faqs.map((f) => (
              <details key={f.q} className="group border-t border-line py-6 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-semibold">
                  {f.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-transform duration-500 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-fog">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 text-ink md:py-28">
        <div className="wrap">
          <h2 className="display text-[clamp(2.4rem,5vw,4rem)]">Other services</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="group flex items-center gap-5 rounded-2xl border border-ink/15 p-4 hover:border-ink">
                <span className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-ink">
                  <Image src={o.image} alt="" fill sizes="80px" className="object-cover" />
                </span>
                <span className="flex-1">
                  <span className="display block text-2xl">{o.name}</span>
                  <span className="mt-1 block text-sm text-ink/60">{o.short}</span>
                </span>
                <ArrowIcon className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
          <p className="mt-12 text-ink/70">
            {s.name} across{" "}
            {areas.map((a, i) => (
              <span key={a.slug}>
                <Link href={`/areas/${a.slug}`} className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                  {a.name}
                </Link>
                {i < areas.length - 2 ? ", " : i === areas.length - 2 ? " and " : "."}
              </span>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}
