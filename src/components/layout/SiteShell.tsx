"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import type { SiteSettings } from "@/types/content";
import { MeetingBookingModal } from "../features/MeetingBookingModal";
import { ScrollProgressBar } from "../ui/ScrollProgressBar";
import { MobileActionBar } from "./MobileActionBar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

interface SiteShellProps {
  settings: SiteSettings;
  children: ReactNode;
}

export function SiteShell({ settings, children }: SiteShellProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <ScrollProgressBar />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-hycore-navy focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <SiteHeader
        settings={settings}
        onOpenBooking={() => setBookingOpen(true)}
      />

      <motion.main
        key={pathname}
        id="main-content"
        initial={prefersReducedMotion ? false : { opacity: 0.92, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 pb-16 md:pb-0"
      >
        {children}
      </motion.main>

      <SiteFooter settings={settings} />

      <MobileActionBar settings={settings} />

      {/* Desktop WhatsApp Quick Button (Right Side) */}
      <a
        href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
          "Hello HyCore Networks, I would like to enquire about your services."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-6 bottom-6 z-40 hidden items-center gap-2 rounded-full bg-emerald-600 px-4.5 py-3 text-xs font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-700 md:inline-flex"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <MeetingBookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        calcomLink={settings.calcomLink}
      />
    </div>
  );
}
