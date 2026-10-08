"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);

  const move = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={box}
      className="relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-2xl bg-slate-2 select-none"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => e.buttons === 1 && move(e.clientX)}
    >
      <Image src="/images/after-roof.jpg" alt="The same roof after repair" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src="/images/before-roof.jpg" alt="A damaged slate roof before repair" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>

      <span className="eyebrow absolute top-4 left-4 rounded-full bg-ink/70 px-3 py-1.5 backdrop-blur">Before</span>
      <span className="eyebrow absolute top-4 right-4 rounded-full bg-copper px-3 py-1.5 text-ink">After</span>

      <div className="absolute inset-y-0 w-px bg-chalk" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-chalk text-ink shadow-xl">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Slide to compare before and after"
        className="sr-only"
      />
    </div>
  );
}
