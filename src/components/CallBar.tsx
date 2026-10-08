import Link from "next/link";
import { site, whatsappHref } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

// Thumb-reach contact bar, phones only.
export function CallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/90 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-2">
        <a href={site.phoneHref} className="btn btn-copper !min-h-12 !px-3 !text-[0.9rem]">
          <PhoneIcon />
          Call now
        </a>
        <a href={whatsappHref()} className="btn btn-ghost !min-h-12 !px-3 !text-[0.9rem]" target="_blank" rel="noopener">
          <WhatsAppIcon />
          WhatsApp
        </a>
        <Link href="/contact" className="btn btn-ghost !min-h-12 !px-3 !text-[0.9rem]">
          Quote
        </Link>
      </div>
    </div>
  );
}
