"use client";

import { useState, type FormEvent } from "react";
import { coveredDistricts } from "@/lib/areas";
import { site } from "@/lib/site";

type Result = { ok: boolean; district: string; place?: string } | null;

export function PostcodeCheck() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Result>(null);

  const check = (e: FormEvent) => {
    e.preventDefault();
    // A full postcode always ends in a 3-character inward code (e.g. "9AB").
    const s = value.toUpperCase().replace(/\s+/g, "");
    const district = s.length >= 5 ? s.slice(0, -3) : s;
    if (!/^[A-Z]{1,2}\d[A-Z\d]?$/.test(district)) return setResult(null);
    const place = coveredDistricts[district];
    setResult({ ok: Boolean(place), district, place });
  };

  return (
    <div>
      <form onSubmit={check} className="flex gap-2 rounded-full border border-line bg-slate-1 p-1.5 focus-within:border-copper">
        <label htmlFor="postcode" className="sr-only">
          Your postcode
        </label>
        <input
          id="postcode"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setResult(null);
          }}
          placeholder="Your postcode, e.g. M21 9AB"
          autoComplete="postal-code"
          className="min-w-0 flex-1 bg-transparent px-4 text-base text-chalk uppercase placeholder:text-mist placeholder:normal-case focus:outline-none"
        />
        <button className="btn btn-copper !min-h-11 shrink-0 !px-5">Check</button>
      </form>
      <p className="mt-4 min-h-12 text-fog" aria-live="polite">
        {result?.ok && (
          <>
            <span className="font-semibold text-patina">Yes — we cover {result.district}</span> ({result.place}). Call any
            time, day or night.
          </>
        )}
        {result && !result.ok && (
          <>
            <span className="font-semibold text-copper-hi">{result.district} is outside our usual patch.</span> Call{" "}
            <a href={site.phoneHref} className="underline">
              {site.phone}
            </a>{" "}
            — we may still be able to help.
          </>
        )}
      </p>
    </div>
  );
}
