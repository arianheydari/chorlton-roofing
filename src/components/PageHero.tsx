import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function PageHero({
  crumbs,
  title,
  text,
  image,
  children,
}: {
  crumbs: { href: string; label: string }[];
  title: ReactNode;
  text: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="grain relative isolate overflow-hidden pt-32 pb-16 md:pt-44 md:pb-24">
      {image && (
        <>
          <Image src={image} alt="" fill preload sizes="100vw" className="-z-10 object-cover opacity-45" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        </>
      )}
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="fade-in text-sm text-mist">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/" className="hover:text-chalk">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.href} className="flex gap-2">
                <span aria-hidden>/</span>
                <Link href={c.href} className="hover:text-chalk">
                  {c.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="display mt-6 max-w-6xl text-[clamp(3.2rem,10vw,8.5rem)]">
          <span className="rise">
            <span style={{ "--d": "100ms" }}>{title}</span>
          </span>
        </h1>
        <p className="fade-in mt-8 max-w-2xl text-lg leading-snug text-fog md:text-xl" style={{ "--d": "400ms" }}>
          {text}
        </p>
        {children && (
          <div className="fade-in mt-10" style={{ "--d": "550ms" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export function PageHeroSkeleton() {
  return (
    <section aria-busy className="min-h-[80svh] pt-32 pb-16 md:pt-44">
      <div className="wrap animate-pulse">
        <div className="h-4 w-40 rounded bg-slate-2" />
        <div className="mt-8 h-[clamp(3rem,9vw,7.5rem)] w-3/4 rounded-xl bg-slate-2" />
        <div className="mt-8 h-5 w-full max-w-xl rounded bg-slate-2" />
        <div className="mt-3 h-5 w-2/3 max-w-md rounded bg-slate-2" />
      </div>
    </section>
  );
}
