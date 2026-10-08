import Link from "next/link";

export function Mark({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 28" fill="none" className={className} aria-hidden>
      <path d="M27 6V1.5h4.5V10" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M2 26 20 6l18 20" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M12 26 20 17l8 9" stroke="var(--color-copper)" strokeWidth="2.6" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Chorlton Roofing — home">
      <Mark className="h-6 w-auto text-chalk transition-transform duration-500 group-hover:-translate-y-0.5" />
      <span className="display text-[1.35rem] leading-none tracking-wide">
        Chorlton <span className="text-copper">Roofing</span>
      </span>
    </Link>
  );
}
