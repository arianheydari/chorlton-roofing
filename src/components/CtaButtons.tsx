import Link from "next/link";
import { site, whatsappHref } from "@/lib/site";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "./icons";

export function CtaButtons({ whatsappText }: { whatsappText?: string }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a href={site.phoneHref} className="btn btn-copper !min-h-14 !px-7">
        <PhoneIcon /> Call {site.phone}
      </a>
      <a href={whatsappHref(whatsappText)} target="_blank" rel="noopener" className="btn btn-ghost !min-h-14 !px-7">
        <WhatsAppIcon /> WhatsApp a photo
      </a>
      <Link href="/contact" className="btn btn-ghost !min-h-14 !px-7">
        Get a quote <ArrowIcon />
      </Link>
    </div>
  );
}
