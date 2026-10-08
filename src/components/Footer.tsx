import Link from "next/link";
import { cacheLife } from "next/cache";
import { site, whatsappHref } from "@/lib/site";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { Mark } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink pt-20 pb-28 md:pb-10">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-copper">Open 24 hours</p>
            <a
              href={site.phoneHref}
              className="display mt-4 block text-[clamp(3rem,8vw,6rem)] transition-colors hover:text-copper-hi"
            >
              {site.phone}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={whatsappHref()} target="_blank" rel="noopener" className="btn btn-ghost">
                WhatsApp a photo
              </a>
              <Link href="/contact" className="btn btn-ghost">
                Get a quote
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm md:col-span-7 md:grid-cols-3">
            <div>
              <p className="eyebrow mb-4 text-mist">Services</p>
              <ul className="space-y-2.5 text-fog">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="hover:text-chalk">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4 text-mist">Areas</p>
              <ul className="space-y-2.5 text-fog">
                {areas.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/areas/${a.slug}`} className="hover:text-chalk">
                      {a.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="eyebrow mb-4 text-mist">Find us</p>
              <address className="not-italic leading-relaxed text-fog">
                {site.name}
                <br />
                {site.street}
                <br />
                {site.locality}
                <br />
                {site.postcode}
              </address>
              <a href={site.mapsUrl} target="_blank" rel="noopener" className="mt-3 inline-block text-copper hover:text-copper-hi">
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>

        <div aria-hidden className="mt-20 flex items-end gap-[2vw] overflow-hidden select-none">
          <Mark className="h-[8.6vw] w-auto shrink-0 text-slate-3" />
          <span className="display text-[9.4vw] leading-[0.78] text-slate-2">Chorlton&nbsp;Roofing</span>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-line pt-6 text-xs text-mist md:flex-row">
          <p>© <Year /> {site.name}. Roofers in Chorlton, Manchester.</p>
          <p>Rated 5.0 from {site.reviewCount} Google reviews.</p>
        </div>
      </div>
    </footer>
  );
}

async function Year() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
