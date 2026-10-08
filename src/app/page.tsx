import Image, { getImageProps } from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import { site, reviews, whatsappHref } from "@/lib/site";
import { services } from "@/lib/services";
import { areas, milesFromBase } from "@/lib/areas";
import { BrickWall } from "@/components/BrickWall";
import { Rain } from "@/components/Rain";
import { Reveal } from "@/components/Reveal";
import { RoofExplorer } from "@/components/RoofExplorer";
import { ServiceList } from "@/components/ServiceList";
import { WeatherReport } from "@/components/WeatherReport";
import { BeforeAfter } from "@/components/BeforeAfter";
import { PostcodeCheck } from "@/components/PostcodeCheck";
import { ArrowIcon, PhoneIcon, Stars, WhatsAppIcon } from "@/components/icons";

export default function Home() {
  return (
    <>
      <Hero />
      <Proof />

      <section id="roof" className="scroll-mt-20 py-24 md:py-36">
        <div className="wrap">
          <SectionHead
            kicker="Roof check"
            title={
              <>
                Tap the roof. <span className="serif text-copper-hi">See what&rsquo;s wrong.</span>
              </>
            }
            text="Most leaks start in one of eight places. Tap a number to see the signs to look for, why it happens on Manchester houses, and how we fix it."
          />
          <div className="mt-14 md:mt-20">
            <RoofExplorer />
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 text-ink md:py-36">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-copper-lo">What we do</p>
              <h2 className="display mt-4 text-[clamp(3rem,8vw,7.5rem)]">
                Every part <span className="serif text-copper-lo">of the roof.</span>
              </h2>
            </div>
            <Link href="/services" className="btn border border-ink/20 hover:border-ink">
              All services <ArrowIcon />
            </Link>
          </div>
          <div className="mt-14">
            <ServiceList services={services} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 md:py-36">
        <div className="wrap">
          <WeatherReport />
        </div>
      </section>

      <Process />
      <Reviews />
      <Areas />
      <FinalCta />
    </>
  );
}

function Hero() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden pt-28 pb-14 text-center md:pb-20 desk:items-center desk:pb-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 desk:hidden">
          <div className="hero-drift absolute inset-0 origin-top">
            <HeroPicture />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
          <Rain className="absolute inset-0 h-full w-full" />
        </div>
        <div className="absolute inset-0 hidden desk:block">
          <BrickWall className="absolute inset-0 h-full w-full" />
          {/* Darken the wall behind the centred text, and fade it into the page at the top and bottom. */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_46%_at_50%_54%,color-mix(in_oklab,var(--color-ink)_78%,transparent)_0%,color-mix(in_oklab,var(--color-ink)_45%,transparent)_55%,transparent_100%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/80 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
        </div>
      </div>

      <div className="wrap flex flex-col items-center">
        <p className="eyebrow fade-in flex items-center gap-3 text-copper-hi" style={{ "--d": "60ms" }}>
          <span className="h-px w-8 bg-copper/60" />
          <span>
            Chorlton &middot; <span className="hidden sm:inline">South Manchester &middot;</span> Open 24/7
          </span>
          <span className="h-px w-8 bg-copper/60" />
        </p>
        <h1 className="display mt-6 text-[clamp(3.4rem,11vw,9.5rem)] [text-shadow:0_4px_40px_rgb(0_0_0/0.45)]">
          <span className="rise">
            <span style={{ "--d": "150ms" }}>Built to last.</span>
          </span>
          <span className="rise">
            <span style={{ "--d": "280ms" }}>Brick by brick.</span>
          </span>
          <span className="rise">
            <span style={{ "--d": "410ms" }} className="serif px-2 text-[0.92em] text-copper-hi">
              Roof by roof.
            </span>
          </span>
        </h1>

        <p className="fade-in mt-8 max-w-2xl text-lg leading-snug text-fog md:text-xl" style={{ "--d": "700ms" }}>
          Roofs, chimneys, flat roofs and gutters across Chorlton and South Manchester. Done properly by local roofers,
          with a real phone that gets answered, day or night.
        </p>
        <div className="fade-in mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row" style={{ "--d": "850ms" }}>
          <a href={site.phoneHref} className="btn btn-copper !min-h-14 !px-7 !text-base">
            <PhoneIcon /> Call {site.phone}
          </a>
          <Link href="/contact" className="btn btn-ghost !min-h-14 !px-7 !text-base backdrop-blur-sm">
            Get a free quote <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

function HeroPicture() {
  const common = { alt: "Wet slate roofs and chimney stacks in Chorlton at dusk", sizes: "100vw" };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: "/images/hero-rooftops.jpg", width: 2400, height: 1350 });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: "/images/hero-rooftops-mobile.jpg", width: 1080, height: 1920 });
  return (
    <picture>
      {/* Brick-wall screens (the `desk` variant) hide this photo; a blank pixel stops them downloading it. */}
      <source
        media="(min-width: 768px) and (hover: hover) and (pointer: fine)"
        srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
      />
      <source media="(min-width: 768px)" srcSet={desktop} />
      <source srcSet={mobile} />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...rest} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
    </picture>
  );
}

function Proof() {
  const items = [
    { big: "24/7", small: "Open every hour, every day" },
    { big: "45 min", small: "“They came in 45 mins” — a Google review" },
    { big: "5.0★", small: `Every one of our ${site.reviewCount} Google reviews` },
    { big: "M21", small: "Based on Floyd Avenue, Chorlton" },
  ];
  return (
    <section className="border-y border-line bg-slate-1">
      <div className="wrap grid grid-cols-2 md:grid-cols-4">
        {items.map((it, i) => (
          <Reveal
            key={it.big}
            delay={i * 80}
            className={`py-8 md:py-10 ${i % 2 ? "pl-5 md:pl-8" : "pr-5 md:pr-8"} ${i > 0 ? "md:border-l md:border-line md:pl-8" : ""} ${
              i > 1 ? "border-t border-line md:border-t-0" : ""
            } ${i % 2 ? "border-l border-line" : ""}`}
          >
            <p className="display text-5xl text-chalk md:text-6xl">{it.big}</p>
            <p className="mt-2 text-sm leading-snug text-mist">{it.small}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SectionHead({ kicker, title, text }: { kicker: string; title: ReactNode; text: string }) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-end">
      <Reveal className="md:col-span-8">
        <p className="eyebrow text-copper">
          {kicker}
        </p>
        <h2 className="display mt-4 text-[clamp(3rem,8vw,7.5rem)]">{title}</h2>
      </Reveal>
      <Reveal delay={120} className="md:col-span-4">
        <p className="text-lg leading-snug text-fog">{text}</p>
      </Reveal>
    </div>
  );
}

function Process() {
  const steps = [
    { t: "Call or WhatsApp", d: "Tell us what you see. A photo helps. We tell you straight away if it can wait." },
    { t: "We come and look", d: "We get up close, find the real cause and take photos so you can see it too." },
    { t: "One clear price", d: "You get the price and the plan before any work starts. No surprises." },
    { t: "Fixed and tidied", d: "We do the job, clear the gutters on the way down and take the mess away." },
  ];
  return (
    <section className="border-t border-line bg-slate-1 py-24 md:py-36">
      <div className="wrap grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-copper">How it works</p>
            <h2 className="display mt-4 text-[clamp(3rem,7vw,6rem)]">
              No fuss. <span className="serif text-copper-hi">No surprises.</span>
            </h2>
          </Reveal>
          <ol className="mt-12 space-y-0">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 90} className="grid grid-cols-[3.5rem_1fr] border-t border-line py-6">
                <span className="display text-3xl text-copper">{i + 1}</span>
                <div>
                  <p className="text-lg font-semibold">{s.t}</p>
                  <p className="mt-1 leading-relaxed text-fog">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal delay={150} className="lg:col-span-7 lg:pt-24">
          <BeforeAfter />
          <p className="mt-4 flex justify-between gap-4 text-sm text-mist">
            <span>Drag to compare. A typical slate, ridge and chimney repair.</span>
            <span className="shrink-0">Illustration</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Reviews() {
  const [lead, ...rest] = reviews;
  return (
    <section id="reviews" className="scroll-mt-20 bg-paper py-24 text-ink md:py-36">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="eyebrow text-copper-lo">Reviews</p>
            <h2 className="display mt-4 text-[clamp(3rem,8vw,7.5rem)]">
              5.0 <span className="serif text-copper-lo">on Google.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <a href={site.mapsUrl} target="_blank" rel="noopener" className="btn border border-ink/20 hover:border-ink">
              Read them on Google <ArrowIcon />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <Reveal as="figure" className="flex flex-col justify-between rounded-3xl bg-ink p-8 text-chalk md:p-12 lg:col-span-7">
            <Stars className="size-5" />
            <blockquote className="mt-8 text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[1.05] font-medium tracking-tight">
              &ldquo;{lead.text}&rdquo;
            </blockquote>
            <figcaption className="mt-10 flex items-center justify-between text-sm text-mist">
              <span className="font-semibold text-chalk">{lead.name}</span>
              <span>Google review · {lead.when}</span>
            </figcaption>
          </Reveal>
          <div className="grid gap-6 lg:col-span-5">
            {rest.map((r, i) => (
              <Reveal as="figure" key={r.name} delay={i * 90} className="rounded-3xl border border-ink/15 p-7">
                <Stars />
                <blockquote className="mt-4 text-lg leading-snug">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-5 flex justify-between text-sm text-ink/60">
                  <span className="font-semibold text-ink">{r.name}</span>
                  <span>{r.when}</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Areas() {
  return (
    <section className="py-24 md:py-36">
      <div className="wrap grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-copper">Where we work</p>
          <h2 className="display mt-4 text-[clamp(3rem,7vw,6rem)]">
            Local. <span className="serif text-copper-hi">Really local.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-snug text-fog">
            We are based in Chorlton and work across South Manchester and Trafford. Check your postcode.
          </p>
          <div className="mt-8 max-w-md">
            <PostcodeCheck />
          </div>
        </Reveal>
        <ul className="grid self-end sm:grid-cols-2 lg:col-span-7">
          {areas.map((a, i) => (
            <Reveal as="li" key={a.slug} delay={(i % 4) * 60}>
              <Link
                href={`/areas/${a.slug}`}
                className="group flex items-baseline justify-between gap-4 border-t border-line py-5 sm:mr-8"
              >
                <span className="display text-4xl transition-colors group-hover:text-copper-hi">{a.name}</span>
                <span className="text-sm text-mist tabular-nums">
                  {a.postcodes.join(", ")} · {milesFromBase(a).toFixed(1)} mi
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="grain relative isolate overflow-hidden py-32 md:py-48">
      <Image src="/images/skyline-rain.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
      <div className="wrap text-center">
        <Reveal>
          <p className="eyebrow text-copper-hi">Day or night</p>
          <h2 className="display mx-auto mt-5 max-w-5xl text-[clamp(3.4rem,10vw,9rem)]">
            Leak right now? <span className="serif text-copper-hi">Call us.</span>
          </h2>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn btn-copper !min-h-14 !px-8 !text-base">
              <PhoneIcon /> {site.phone}
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener" className="btn btn-ghost !min-h-14 !px-8 !text-base">
              <WhatsAppIcon /> WhatsApp us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
