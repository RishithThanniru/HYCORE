"use client";

import { ArrowRight, CornerDownLeft, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_HOME_CONTENT,
  DEFAULT_INDUSTRIES_CONTENT,
  DEFAULT_SITE_SETTINGS,
} from "@/data/site-content";
import { cn } from "@/lib/utils";

interface SearchItem {
  title: string;
  category: string;
  description: string;
  href: string;
  keywords: string;
}

const SEARCH_INDEX: SearchItem[] = [
  {
    title: "Home",
    category: "Page",
    description: "HyCore Networks — IT infrastructure, networking, computing, software and AV in South India.",
    href: "/",
    keywords: "home main start hycore networks connect integrate scale",
  },
  {
    title: "About HyCore Networks",
    category: "Page",
    description: "Who we are, mission, vision, our approach and regional presence.",
    href: "/about",
    keywords: `about company who we are mission vision values approach team ${DEFAULT_ABOUT_CONTENT.overview.paragraphs.join(" ")}`,
  },
  {
    title: "Industries We Serve",
    category: "Page",
    description: "Corporate, manufacturing, healthcare, education, government and retail sectors.",
    href: "/industries",
    keywords: "industries sectors verticals corporate gcc manufacturing healthcare pharma education government retail hospitality consumers",
  },
  {
    title: "Contact & Book a Consultation",
    category: "Page",
    description: `${DEFAULT_SITE_SETTINGS.address.fullText} • ${DEFAULT_SITE_SETTINGS.phone}`,
    href: "/contact",
    keywords: "contact enquiry enquire form phone call whatsapp email address office location hyderabad basheerbagh book meeting consultation quote",
  },
  {
    title: "Send an Enquiry",
    category: "Action",
    description: "Name, phone, email, company and service of interest.",
    href: "/contact#enquiry",
    keywords: "enquiry inquiry form quote request lead submit",
  },
  ...DEFAULT_HOME_CONTENT.serviceAreas.map((area) => ({
    title: area.title,
    category: "Service",
    description: area.tagline,
    href: `/services/${area.id}`,
    keywords: `${area.shortTitle} ${area.description} ${area.capabilities.join(" ")} ${area.seoKeywords.join(" ")}`,
  })),
  ...DEFAULT_INDUSTRIES_CONTENT.sectors.map((sector) => ({
    title: sector.name,
    category: "Industry",
    description: sector.summary,
    href: `/industries#${sector.slug}`,
    keywords: `${sector.headline} ${sector.challenges.join(" ")} ${sector.solutions.join(" ")}`,
  })),
  ...DEFAULT_SITE_SETTINGS.southIndiaStates.map((state) => ({
    title: `${state} coverage`,
    category: "Location",
    description: `HyCore Networks supports deployments in ${state}.`,
    href: "/about",
    keywords: `${state} south india region presence`,
  })),
];

function score(item: SearchItem, tokens: string[]): number {
  const title = item.title.toLowerCase();
  const desc = item.description.toLowerCase();
  const cat = item.category.toLowerCase();
  const kw = item.keywords.toLowerCase();
  let total = 0;
  for (const t of tokens) {
    if (title.includes(t)) total += 10;
    else if (cat.includes(t)) total += 6;
    else if (desc.includes(t)) total += 4;
    else if (kw.includes(t)) total += 2;
    else return 0; // every word must match somewhere
  }
  return total;
}

interface SiteSearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SiteSearchDialog({ open, onClose }: SiteSearchDialogProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      const id = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  const results = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return SEARCH_INDEX.slice(0, 8);
    return SEARCH_INDEX.map((item) => ({ item, s: score(item, tokens) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 12)
      .map((r) => r.item);
  }, [query]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        const target = results[active];
        if (target) {
          e.preventDefault();
          onClose();
          router.push(target.href);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, results, active, onClose, router]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/60 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Site search"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
          <Search className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, industries, contact, Hyderabad..."
            aria-label="Search the site"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="p-6 text-center text-sm text-slate-500">
              No results for &ldquo;{query}&rdquo;. Try{" "}
              <Link
                href="/contact"
                onClick={onClose}
                className="font-semibold text-hycore-navy underline"
              >
                contacting our team
              </Link>
              .
            </p>
          ) : (
            <ul className="space-y-1" role="listbox">
              {results.map((item, idx) => (
                <li key={`${item.category}-${item.title}-${idx}`} role="option" aria-selected={idx === active}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    onMouseEnter={() => setActive(idx)}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 transition",
                      idx === active ? "bg-slate-100" : "hover:bg-slate-50"
                    )}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-hycore-navy/5 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-hycore-navy">
                          {item.category}
                        </span>
                        <span className="truncate text-sm font-semibold text-slate-900">
                          {item.title}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-500">
                        {item.description}
                      </p>
                    </div>
                    {idx === active ? (
                      <CornerDownLeft className="h-4 w-4 shrink-0 text-slate-500" />
                    ) : (
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2 text-[11px] text-slate-500">
          <span>↑ ↓ to navigate • Enter to open • Esc to close</span>
          <span>{results.length} result{results.length === 1 ? "" : "s"}</span>
        </div>
      </div>
    </div>
  );
}
