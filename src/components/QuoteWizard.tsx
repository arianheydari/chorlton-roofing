"use client";

import { useState } from "react";
import { site, whatsappHref } from "@/lib/site";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "./icons";

const problems = [
  "Leak / water coming in",
  "Slipped or missing slates",
  "Flat roof problem",
  "Chimney or leadwork",
  "Gutters, fascias or soffits",
  "New roof or re-roof",
  "Not sure — need a look",
];
const urgencies = [
  { id: "now", label: "Emergency", hint: "Water is coming in now" },
  { id: "week", label: "This week", hint: "It needs fixing soon" },
  { id: "plan", label: "Planning ahead", hint: "Getting prices" },
];
const properties = ["Terraced house", "Semi-detached", "Detached", "Flat / apartment", "Commercial"];

type Details = { name: string; phone: string; postcode: string; note: string };

export function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [problem, setProblem] = useState("");
  const [urgency, setUrgency] = useState("");
  const [property, setProperty] = useState("");
  const [d, setD] = useState<Details>({ name: "", phone: "", postcode: "", note: "" });
  const [sent, setSent] = useState(false);

  const urgencyLabel = urgencies.find((u) => u.id === urgency)?.label ?? "";
  const message = [
    "Hi Chorlton Roofing, I'd like a quote.",
    `Problem: ${problem}`,
    `How urgent: ${urgencyLabel}`,
    `Property: ${property}`,
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `Postcode: ${d.postcode.toUpperCase()}`,
    d.note && `Notes: ${d.note}`,
  ]
    .filter(Boolean)
    .join("\n");

  const pick = (set: (v: string) => void) => (v: string) => {
    set(v);
    setTimeout(() => setStep((s) => s + 1), 220);
  };

  if (sent) {
    return (
      <div className="fade-in rounded-3xl border border-line bg-slate-1 p-8 md:p-12">
        <p className="eyebrow text-patina">Request received</p>
        <h3 className="display mt-3 text-5xl">Thanks, {d.name.split(" ")[0]}.</h3>
        <p className="mt-4 max-w-md text-lg text-fog">
          We will call you back on {d.phone}. If it is urgent, do not wait — call us now.
        </p>
        <a href={site.phoneHref} className="btn btn-copper mt-8">
          <PhoneIcon /> {site.phone}
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-line bg-slate-1 p-6 md:p-10">
      <div className="flex items-center justify-between">
        <p className="eyebrow text-mist">
          Step {Math.min(step + 1, 5)} of 5
        </p>
        {step > 0 && (
          <button type="button" onClick={() => setStep((s) => s - 1)} className="text-sm text-fog hover:text-chalk">
            ← Back
          </button>
        )}
      </div>
      <div className="mt-3 h-0.5 overflow-hidden rounded bg-line">
        <div className="h-full bg-copper transition-[width] duration-700 ease-out-expo" style={{ width: `${((step + 1) / 5) * 100}%` }} />
      </div>

      <div key={step} className="fade-in mt-8">
        {step === 0 && (
          <Choice title="What's going on with the roof?" options={problems} value={problem} onPick={pick(setProblem)} />
        )}

        {step === 1 && (
          <fieldset>
            <legend className="display text-3xl md:text-4xl">How urgent is it?</legend>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {urgencies.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => pick(setUrgency)(u.id)}
                  aria-pressed={urgency === u.id}
                  className={`rounded-2xl border p-5 text-left transition-colors ${
                    urgency === u.id ? "border-copper bg-copper/10" : "border-line hover:border-fog/50"
                  }`}
                >
                  <span className="block font-semibold">{u.label}</span>
                  <span className="mt-1 block text-sm text-mist">{u.hint}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <>
            {urgency === "now" && (
              <div className="mb-8 rounded-2xl border border-copper/50 bg-copper/10 p-5">
                <p className="font-semibold text-copper-hi">Water coming in? Don&rsquo;t wait for a form.</p>
                <p className="mt-1 text-sm text-fog">We are open 24 hours. Call now and we will talk you through it.</p>
                <a href={site.phoneHref} className="btn btn-copper mt-4 !min-h-11">
                  <PhoneIcon /> Call {site.phone}
                </a>
              </div>
            )}
            <Choice title="What kind of property?" options={properties} value={property} onPick={pick(setProperty)} />
          </>
        )}

        {step === 3 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(4);
            }}
          >
            <h3 className="display text-3xl md:text-4xl">Where can we reach you?</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Your name" value={d.name} onChange={(name) => setD({ ...d, name })} autoComplete="name" />
              <Field label="Phone" type="tel" value={d.phone} onChange={(phone) => setD({ ...d, phone })} autoComplete="tel" pattern="[0-9 +()]{10,}" />
              <Field label="Postcode" value={d.postcode} onChange={(postcode) => setD({ ...d, postcode })} autoComplete="postal-code" />
              <label className="block sm:col-span-2">
                <span className="text-sm text-fog">Anything else? (optional)</span>
                <textarea
                  value={d.note}
                  onChange={(e) => setD({ ...d, note: e.target.value })}
                  rows={3}
                  className="mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-base focus:border-copper focus:outline-none"
                />
              </label>
            </div>
            <button className="btn btn-copper mt-6">
              Review my request <ArrowIcon />
            </button>
          </form>
        )}

        {step === 4 && (
          <div>
            <h3 className="display text-3xl md:text-4xl">Send it your way</h3>
            <dl className="mt-6 grid gap-x-6 gap-y-3 rounded-2xl border border-line p-5 text-sm sm:grid-cols-2">
              {[
                ["Problem", problem],
                ["Urgency", urgencyLabel],
                ["Property", property],
                ["Name", d.name],
                ["Phone", d.phone],
                ["Postcode", d.postcode.toUpperCase()],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-mist">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-fog">
              Fastest: send it on WhatsApp and add a photo of the roof. Or ask us to call you back.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappHref(message)} target="_blank" rel="noopener" className="btn btn-copper">
                <WhatsAppIcon /> Send on WhatsApp
              </a>
              {/* Demo: not wired to email yet. Connect to an email service before going live. */}
              <button type="button" onClick={() => setSent(true)} className="btn btn-ghost">
                Request a call back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Choice({
  title,
  options,
  value,
  onPick,
}: {
  title: string;
  options: string[];
  value: string;
  onPick: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="display text-3xl md:text-4xl">{title}</legend>
      <div className="mt-6 flex flex-wrap gap-2.5">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => onPick(o)}
            aria-pressed={value === o}
            className={`rounded-full border px-5 py-3 text-left transition-colors ${
              value === o ? "border-copper bg-copper text-ink" : "border-line text-chalk hover:border-fog/50"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  pattern,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  pattern?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm text-fog">{label}</span>
      <input
        required
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        pattern={pattern}
        className="mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-base focus:border-copper focus:outline-none"
      />
    </label>
  );
}
