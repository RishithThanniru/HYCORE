"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { ServiceAreaSummary, ServicePillarId } from "@/types/content";
import { cn } from "@/lib/utils";

interface ServiceAreasSectionProps {
  intro: {
    eyebrow: string;
    headline: string;
    description: string;
  };
  areas: ServiceAreaSummary[];
}

export function ServiceAreasSection({ intro, areas }: ServiceAreasSectionProps) {
  const [selected, setSelected] = useState<"all" | ServicePillarId>("all");

  const filtered =
    selected === "all" ? areas : areas.filter((a) => a.id === selected);

  const tabs: { id: "all" | ServicePillarId; label: string }[] = [
    { id: "all", label: `All Practice Areas (${areas.length})` },
    ...areas.map((a) => ({ id: a.id, label: a.shortTitle })),
  ];

  return (
    <section
      id="service-areas"
      className="relative overflow-hidden bg-[#0B1D4A] py-14 text-white sm:py-20"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-cyan uppercase">
            {intro.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            {intro.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {intro.description}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter service areas"
        >
          {tabs.map((tab) => {
            const active = selected === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(tab.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs font-semibold transition",
                  active
                    ? "text-hycore-navy"
                    : "border border-white/15 bg-white/5 text-slate-200 hover:border-white/40 hover:bg-white/10"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="service-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white shadow-lg shadow-black/20"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((area, idx) => (
            <motion.article
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              key={area.id}
              className="premium-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#102454]/80 hover:border-white/25 hover:bg-[#132A61]"
            >
              <div>
                {/* Full-bleed service illustration */}
                <Link
                  href={`/services/${area.id}`}
                  className="relative block aspect-[16/9] w-full overflow-hidden bg-slate-900"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/services/${area.id}.jpg`}
                    alt={`${area.title} illustration`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-hycore-navy-deep via-hycore-navy-deep/20 to-transparent"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full border border-sky-400/35 bg-hycore-navy-deep/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-sky-200 uppercase backdrop-blur-sm">
                    {area.shortTitle}
                  </span>
                  <span className="absolute top-3.5 right-3.5 rounded-full bg-hycore-navy-deep/75 px-2 py-0.5 font-mono text-[11px] font-semibold text-white/75 backdrop-blur-sm">
                    0{idx + 1}
                  </span>
                </Link>

                {/* Compact content: up to 3 lines */}
                <div className="p-6">
                  <Link href={`/services/${area.id}`}>
                    <h3 className="text-lg font-semibold leading-snug text-white transition hover:text-sky-200">
                      {area.title}
                    </h3>
                  </Link>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-300">
                    {area.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                <Link
                  href={`/services/${area.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition hover:text-white"
                >
                  Learn more
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href={`/contact?service=${encodeURIComponent(area.shortTitle)}#enquiry`}
                  className="rounded-full bg-hycore-orange px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-orange-500"
                >
                  Enquire
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
