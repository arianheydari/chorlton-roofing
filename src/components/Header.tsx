"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { Logo } from "./Logo";
import { PhoneIcon } from "./icons";

const links = [
  { href: "/services", label: "Services" },
  { href: "/areas", label: "Areas" },
  { href: "/#roof", label: "Roof check" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/contact", label: "Get a quote" },
];

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        // Close the menu after any link in the bar is used (e.g. the logo).
        onClickCapture={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid || open
            ? "border-b border-line/70 bg-ink/80 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between md:h-20">
          <Logo />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-fog transition-colors hover:text-chalk"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 text-xs font-medium text-fog xl:flex">
              <span className="pulse-dot size-2 rounded-full bg-patina text-patina" />
              Open now · 24 hours
            </span>
            <a href={site.phoneHref} className="btn btn-copper hidden !min-h-11 !px-5 sm:inline-flex">
              <PhoneIcon />
              {site.phone}
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="relative grid size-11 place-items-center rounded-full border border-line lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span
                className={`absolute h-px w-5 bg-chalk transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`}
              />
              <span
                className={`absolute h-px w-5 bg-chalk transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-ink pt-20 transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="wrap flex h-full flex-col overflow-y-auto pb-32" aria-label="Mobile">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`display border-b border-line py-4 text-5xl transition-[transform,opacity] duration-700 ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
            >
              {l.label}
            </Link>
          ))}
          <p className="eyebrow mt-8 text-mist">Services</p>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-fog">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} onClick={() => setOpen(false)} className="hover:text-chalk">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
