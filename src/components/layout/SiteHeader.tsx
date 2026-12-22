"use client";

import { motion } from "framer-motion";
import { Calendar, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { StaggerText } from "@/components/ui/StaggerText";
import type { SiteSettings } from "@/types/content";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  settings: SiteSettings;
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/industries", label: "Industries" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ settings, onOpenBooking }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-slate-200 bg-white shadow-md shadow-slate-900/5"
          : "border-b border-slate-200/70 bg-white"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Exact Original Company Logo (outer gray border cleanly trimmed) */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-hycore-cyan"
          aria-label="HyCore Networks Home"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={settings.logoUrl}
            alt="HyCore Networks — Connect. Integrate. Scale."
            className="h-12 w-auto object-contain mix-blend-multiply transition-transform duration-300 hover:scale-[1.03] sm:h-14"
          />
        </Link>

        {/* Centered Floating Pill Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/75 p-1 backdrop-blur-sm md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors",
                  active
                    ? "font-semibold text-white"
                    : "text-slate-600 hover:text-hycore-navy"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="header-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-hycore-navy shadow-xs"
                  />
                )}
                <span className="relative z-10">
                  <StaggerText text={link.label} />
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Refined Action Cluster */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={`tel:${settings.phone.replace(/\s+/g, "")}`}
            className="hidden items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-hycore-navy transition hover:border-hycore-cyan/60 hover:bg-sky-50/50 lg:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-hycore-cyan" aria-hidden="true" />
            <span>{settings.phone}</span>
          </a>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-hycore-orange to-orange-500 px-4.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-orange-500/25"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Book Meeting
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-700"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-md md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-sm font-medium",
                    active
                      ? "bg-hycore-navy text-white font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-800"
            >
              <Phone className="h-3.5 w-3.5 text-hycore-cyan" />
              Call Now
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-hycore-orange to-orange-500 px-3 py-2.5 text-xs font-semibold text-white"
            >
              <Calendar className="h-3.5 w-3.5" />
              Book Meeting
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
