"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowIcon } from "./icons";

type PartId = "chimney" | "flashing" | "ridge" | "slates" | "skylight" | "dormer" | "bay" | "gutters";

const parts: {
  id: PartId;
  name: string;
  x: number;
  y: number;
  signs: string;
  why: string;
  fix: string;
  service: string;
}[] = [
  {
    id: "slates",
    name: "Slates",
    x: 300,
    y: 228,
    signs: "A slate sitting lower than the rest. Bits of slate on the path. Daylight in the loft.",
    why: "Welsh slate lasts for generations, but the iron nails holding it rust through after about a hundred years. Then slates slip one by one.",
    fix: "We refit slipped slates with copper hooks that will not rust. If they are slipping everywhere, we talk to you about a re-roof.",
    service: "slate-and-tile-repairs",
  },
  {
    id: "ridge",
    name: "Ridge tiles",
    x: 236,
    y: 128,
    signs: "Gaps along the top of the roof. Lumps of mortar in the gutter. A tile that rocks in the wind.",
    why: "The mortar under ridge tiles cracks with frost. Once it goes, wind gets underneath and lifts the tiles.",
    fix: "We re-bed the ridge in fresh mortar, or fit a dry-ridge system that needs no mortar at all.",
    service: "slate-and-tile-repairs",
  },
  {
    id: "chimney",
    name: "Chimney stack",
    x: 400,
    y: 56,
    signs: "Damp on the chimney breast inside. Crumbling mortar. A pot that leans.",
    why: "The stack is the most exposed part of the house. Rain washes the mortar out of the joints and soaks down through the brick.",
    fix: "We repoint the stack, reset loose pots and fit caps or cowls to flues you no longer use.",
    service: "chimney-repairs",
  },
  {
    id: "flashing",
    name: "Lead flashing",
    x: 446,
    y: 142,
    signs: "A damp patch where the roof meets the chimney or a wall. Lead that has lifted away from the brick.",
    why: "Lead moves as it heats and cools. Over the years it works loose from the mortar joint and lets water run behind it.",
    fix: "We dress new lead tight to the slate and wedge it properly into the brickwork, then seal the joint.",
    service: "chimney-repairs",
  },
  {
    id: "skylight",
    name: "Roof window",
    x: 200,
    y: 192,
    signs: "Drips around the frame. Brown stains on the ceiling under the window.",
    why: "The flashing kit around the window fails, or the seals perish. Water then runs down the slates and in around the frame.",
    fix: "We re-flash the window, replace the seals, or fit a new roof window if the frame has gone.",
    service: "slate-and-tile-repairs",
  },
  {
    id: "dormer",
    name: "Dormer flat roof",
    x: 576,
    y: 162,
    signs: "Puddles on top that do not drain. Damp on the loft room ceiling. Leaks at the sides of the dormer.",
    why: "Many dormers were built quickly with felt that cracks in a few winters, and weak flashing down the sides.",
    fix: "We strip the old covering and lay a seamless EPDM rubber or GRP fibreglass roof with proper edge trims.",
    service: "flat-roofing",
  },
  {
    id: "bay",
    name: "Bay roof",
    x: 220,
    y: 360,
    signs: "Damp above the front window. Water marks on the front room ceiling.",
    why: "The little roof over a bay window is easy to forget. Old lead splits and old felt cracks, and water runs into the wall.",
    fix: "We replace it in new lead or GRP and seal it properly where it meets the wall.",
    service: "flat-roofing",
  },
  {
    id: "gutters",
    name: "Gutters & fascias",
    x: 650,
    y: 270,
    signs: "Water spilling over in heavy rain. Green stains on the wall. Soft or rotten boards.",
    why: "Leaves and moss block the gutter. The water then runs down the brick and into the walls and roof edge.",
    fix: "We clear and re-align gutters, fix leaking joints and replace rotten fascias and soffits.",
    service: "gutters-fascias-soffits",
  },
];

export function RoofExplorer() {
  const [active, setActive] = useState<PartId>("slates");
  const index = parts.findIndex((p) => p.id === active);
  const part = parts[index];

  const cls = (id: PartId) =>
    `transition-[fill,stroke] duration-500 ${
      active === id ? "fill-copper/25 stroke-copper-hi" : "fill-slate-2 stroke-fog/45"
    }`;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="min-w-0 lg:col-span-7">
        <div className="relative mx-auto aspect-[800/540] w-full max-w-3xl">
          <House cls={cls} active={active} />
          {parts.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(p.id)}
              className="group absolute -translate-x-1/2 -translate-y-1/2 p-2"
              style={{ left: `${(p.x / 800) * 100}%`, top: `${(p.y / 540) * 100}%` }}
              aria-label={p.name}
              aria-pressed={active === p.id}
            >
              <span
                className={`pulse-dot grid size-6 place-items-center rounded-full border text-[0.6rem] font-bold transition-all duration-500 md:size-7 ${
                  active === p.id
                    ? "scale-110 border-copper-hi bg-copper text-ink"
                    : "border-chalk/60 bg-ink/70 text-chalk backdrop-blur group-hover:border-copper-hi"
                }`}
              >
                {i + 1}
              </span>
            </button>
          ))}
        </div>

        <div className="no-scrollbar -mx-[var(--gutter)] mt-6 flex gap-2 overflow-x-auto px-[var(--gutter)] lg:hidden">
          {parts.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(p.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
                active === p.id ? "border-copper bg-copper text-ink" : "border-line text-fog"
              }`}
            >
              {i + 1}. {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="min-w-0 lg:col-span-5" aria-live="polite">
        <div key={part.id} className="fade-in">
          <p className="eyebrow text-copper">
            {String(index + 1).padStart(2, "0")} / {String(parts.length).padStart(2, "0")}
          </p>
          <h3 className="display mt-3 text-5xl md:text-6xl">{part.name}</h3>
          <dl className="mt-8 space-y-6 border-t border-line pt-6">
            <div>
              <dt className="eyebrow text-mist">What you notice</dt>
              <dd className="mt-2 text-lg leading-snug text-chalk">{part.signs}</dd>
            </div>
            <div>
              <dt className="eyebrow text-mist">Why it happens</dt>
              <dd className="mt-2 leading-relaxed text-fog">{part.why}</dd>
            </div>
            <div>
              <dt className="eyebrow text-mist">How we fix it</dt>
              <dd className="mt-2 leading-relaxed text-fog">{part.fix}</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href={`/services/${part.service}`} className="btn btn-copper">
              More about this repair <ArrowIcon />
            </Link>
            <button
              type="button"
              onClick={() => setActive(parts[(index + 1) % parts.length].id)}
              className="text-sm font-medium text-fog underline-offset-4 hover:text-chalk hover:underline"
            >
              Next part →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function House({ cls, active }: { cls: (id: PartId) => string; active: PartId }) {
  return (
    <svg viewBox="0 0 800 540" className="h-full w-full" role="img" aria-label="Drawing of a pair of Victorian terraced houses">
      <defs>
        <pattern id="slate" width="26" height="13" patternUnits="userSpaceOnUse">
          <path d="M0 12.5H26M13 0V12.5" stroke="currentColor" strokeOpacity=".22" strokeWidth="1" />
        </pattern>
        <pattern id="brick" width="24" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 9.5H24M12 0V9.5" stroke="currentColor" strokeOpacity=".07" strokeWidth="1" />
        </pattern>
      </defs>

      <g fill="none" strokeWidth="1.4" strokeLinejoin="round" className="text-fog">
        {/* ground */}
        <path d="M20 520H780" className="stroke-fog/30" />

        {/* walls */}
        <rect x="88" y="268" width="624" height="252" className="fill-slate-1 stroke-fog/35" />
        <rect x="88" y="268" width="624" height="252" fill="url(#brick)" />
        <path d="M400 268V520" className="stroke-fog/25" />

        {/* roof slope */}
        <path d="M76 266H724L700 132H100Z" className={cls("slates")} />
        <path d="M76 266H724L700 132H100Z" fill="url(#slate)" className={active === "slates" ? "text-copper-hi" : "text-fog"} />

        {/* ridge */}
        <path d="M98 132H702V122H98Z" className={cls("ridge")} />
        {Array.from({ length: 20 }, (_, i) => (
          <path key={i} d={`M${98 + i * 30.2} 122V132`} className="stroke-fog/30" />
        ))}

        {/* skylight */}
        <path d="M170 172H230L236 214H164Z" className={cls("skylight")} />
        <path d="M176 178H225L229 208H171Z" className="stroke-fog/40" />
        <path d="M182 204 210 181" className="stroke-fog/30" />

        {/* dormer */}
        <path d="M496 158H656V168H496Z" className={cls("dormer")} />
        <rect x="504" y="168" width="144" height="80" className="fill-slate-1 stroke-fog/45" />
        <rect x="516" y="180" width="54" height="58" className="stroke-fog/40" />
        <rect x="582" y="180" width="54" height="58" className="stroke-fog/40" />
        <path d="M543 180V238M609 180V238" className="stroke-fog/25" />

        {/* chimney */}
        <path d="M372 132V74H428V132" className={cls("chimney")} />
        <path d="M366 66H434V76H366Z" className={cls("chimney")} />
        <path d="M380 66 382 42H394L396 66M404 66 406 46H418L420 66" className={cls("chimney")} />
        <path d="M372 92H428M372 110H428" className="stroke-fog/25" />

        {/* lead flashing */}
        <path d="M362 148H438L432 128H368Z" className={cls("flashing")} />

        {/* gutter + fascia */}
        <path d="M70 266H730V272Q730 280 722 280H78Q70 280 70 272Z" className={cls("gutters")} />
        <path d="M84 280V514H96V280M704 280V514H716V280" className={cls("gutters")} />

        {/* first floor windows */}
        {[150, 238, 562, 650].map((x) => (
          <g key={x}>
            <rect x={x - 28} y="296" width="56" height="64" className="fill-ink stroke-fog/45" />
            <path d={`M${x - 28} 328H${x + 28}M${x} 296V360`} className="stroke-fog/30" />
            <path d={`M${x - 32} 362H${x + 32}`} className="stroke-fog/45" />
          </g>
        ))}

        {/* bays */}
        {[
          { x: 140, w: 160 },
          { x: 500, w: 160 },
        ].map(({ x, w }) => (
          <g key={x}>
            <path
              d={`M${x - 10} 384H${x + w + 10}L${x + w - 6} 364H${x + 6}Z`}
              className={x === 140 ? cls("bay") : "fill-slate-2 stroke-fog/45"}
            />
            <rect x={x} y="384" width={w} height="136" className="fill-slate-1 stroke-fog/40" />
            {[0, 1, 2].map((i) => (
              <rect key={i} x={x + 12 + i * ((w - 24) / 3)} y="398" width={(w - 24) / 3 - 8} height="86" className="fill-ink stroke-fog/40" />
            ))}
          </g>
        ))}

        {/* doors */}
        {[324, 424].map((x) => (
          <g key={x}>
            <path d={`M${x} 520V420A26 26 0 0 1 ${x + 52} 420V520`} className="fill-ink stroke-fog/45" />
            <path d={`M${x + 6} 426H${x + 46}`} className="stroke-fog/30" />
          </g>
        ))}
      </g>
    </svg>
  );
}
