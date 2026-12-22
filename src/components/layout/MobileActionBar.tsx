import { Mail, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import type { SiteSettings } from "@/types/content";

export function MobileActionBar({ settings }: { settings: SiteSettings }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur md:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${settings.phone.replace(/\s+/g, "")}`}
          className="flex items-center justify-center gap-1.5 rounded-lg bg-hycore-navy py-2.5 text-xs font-semibold text-white"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          Call
        </a>
        <a
          href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
            "Hello HyCore Networks, I would like to discuss a project requirement."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 py-2.5 text-xs font-semibold text-white"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          WhatsApp
        </a>
        <Link
          href="/contact#enquiry"
          className="flex items-center justify-center gap-1.5 rounded-lg bg-hycore-orange py-2.5 text-xs font-semibold text-white"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          Enquire
        </Link>
      </div>
    </div>
  );
}
