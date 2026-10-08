import Link from "next/link";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-center pt-32 pb-20">
      <p className="eyebrow text-copper">404</p>
      <h1 className="display mt-4 text-[clamp(3.5rem,12vw,10rem)]">
        This page <span className="serif text-copper-hi">slipped.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg text-fog">Like a loose slate. Let&rsquo;s get you back on the roof.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-copper">
          Back to home
        </Link>
        <a href={site.phoneHref} className="btn btn-ghost">
          Call {site.phone}
        </a>
      </div>
    </section>
  );
}
