"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import type { Service } from "@/lib/services";
import { ArrowIcon } from "./icons";

// Editorial list. On desktop a photo follows the cursor over each row.
export function ServiceList({ services }: { services: Service[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const float = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    float.current!.style.translate = `${e.clientX - r.left}px ${e.clientY - r.top}px`;
  };

  return (
    <div ref={box} className="relative" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      <ul className="border-t border-ink/15">
        {services.map((s, i) => (
          <li key={s.slug} onPointerEnter={() => setHover(i)}>
            <Link
              href={`/services/${s.slug}`}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-ink/15 py-6 md:grid-cols-[4rem_1.2fr_1fr_auto] md:gap-8 md:py-9"
            >
              <span className="eyebrow text-ink/50">{String(i + 1).padStart(2, "0")}</span>
              <span className="display text-[clamp(2rem,5vw,4.2rem)] transition-[color,translate] duration-500 group-hover:translate-x-2 group-hover:text-copper-lo">
                {s.name}
              </span>
              <span className="hidden text-ink/70 md:block">{s.short}</span>
              <span className="relative block size-16 overflow-hidden rounded-xl md:hidden">
                <Image src={s.image} alt="" fill sizes="64px" className="object-cover" />
              </span>
              <span className="hidden size-12 place-items-center rounded-full border border-ink/20 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper md:grid">
                <ArrowIcon />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div
        ref={float}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-10 hidden md:block"
        style={{ transition: "translate 0.5s cubic-bezier(0.16,1,0.3,1)" }}
      >
        <div
          className={`relative -mt-40 -ml-32 aspect-[4/5] w-64 overflow-hidden rounded-2xl shadow-2xl transition-[opacity,scale,rotate] duration-500 ${
            hover === null ? "scale-75 rotate-6 opacity-0" : "scale-100 -rotate-3 opacity-100"
          }`}
        >
          {services.map((s, i) => (
            <Image
              key={s.slug}
              src={s.image}
              alt=""
              fill
              sizes="256px"
              className={`object-cover transition-opacity duration-500 ${hover === i ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
