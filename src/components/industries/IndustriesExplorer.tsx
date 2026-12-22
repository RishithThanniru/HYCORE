"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { IndustrySectorItem } from "@/types/content";
import { cn } from "@/lib/utils";

const CATEGORIES: { id: "all" | IndustrySectorItem["category"]; label: string }[] = [
  { id: "all", label: "All Industries" },
  { id: "enterprise", label: "Enterprise & Healthcare" },
  { id: "industrial", label: "Manufacturing & Logistics" },
  { id: "public", label: "Education & Government" },
  { id: "consumer", label: "Retail, Hospitality & Consumers" },
];

export function IndustriesExplorer({
  sectors,
}: {
  sectors: IndustrySectorItem[];
}) {
  const [filter, setFilter] = useState<"all" | IndustrySectorItem["category"]>("all");

  const visible =
    filter === "all" ? sectors : sectors.filter((s) => s.category === filter);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter industry sectors"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={filter === cat.id}
            onClick={() => setFilter(cat.id)}
            className={cn(
              "relative rounded-full px-4 py-2 text-xs font-semibold transition",
              filter === cat.id
                ? "text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100"
            )}
          >
            {filter === cat.id && (
              <motion.span
                layoutId="industry-filter-pill"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-full bg-hycore-navy shadow-xs"
              />
            )}
            <span className="relative z-10">{cat.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {visible.map((sector) => (
          <motion.article
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            key={sector.id}
            id={sector.slug}
            className="premium-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 border-t-2 border-t-hycore-navy bg-white p-7 shadow-xs"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-hycore-navy uppercase">
                  {sector.name}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {sector.relevantPillars.map((pillar) => (
                    <Link
                      key={pillar}
                      href={`/services/${pillar}`}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 uppercase transition hover:border-hycore-navy hover:text-hycore-navy"
                    >
                      {pillar}
                    </Link>
                  ))}
                </div>
              </div>

              <h2 className="mt-4 text-xl font-bold text-slate-900">
                {sector.headline}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {sector.summary}
              </p>

              <div className="mt-5 grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Common Challenges
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                    {sector.challenges.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-wider text-hycore-navy uppercase">
                    HyCore Solutions
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                    {sector.solutions.map((s) => (
                      <li key={s} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-hycore-cyan" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <Link
                href={`/contact?service=${encodeURIComponent(
                  "Multi-Service / Turnkey Project"
                )}#enquiry`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-hycore-orange hover:text-orange-600"
              >
                Discuss {sector.name} Solutions
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
