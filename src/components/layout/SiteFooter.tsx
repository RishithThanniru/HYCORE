"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { StaggerText } from "@/components/ui/StaggerText";
import type { SiteSettings } from "@/types/content";

interface SiteFooterProps {
  settings: SiteSettings;
}

const COMPANY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/industries", label: "Industries We Serve" },
  { href: "/contact", label: "Contact & Book Meeting" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

const PRACTICE_AREAS = [
  { href: "/services/it-infrastructure", label: "IT Infrastructure" },
  { href: "/services/computing", label: "Computing" },
  { href: "/services/software", label: "Software" },
  { href: "/services/networking", label: "Networking" },
  { href: "/services/av", label: "Audio-Visual (AV)" },
];

export function SiteFooter({ settings }: SiteFooterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to subscribe right now.");
        return;
      }
      setStatus("success");
      setFeedback(data.message || "Subscribed for HyCore Networks updates.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-40px" },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <footer className="relative overflow-hidden bg-[#08142F] text-slate-300">
      {/* Subtle architectural brand hairline */}
      <div
        aria-hidden="true"
        className="animate-hycore-gradient-bar h-[2px] w-full"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        {/* Top strip: tagline + CTA */}
        <motion.div
          {...reveal(0)}
          className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase">
              Connect. Integrate. Scale.
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Let&rsquo;s build your next IT, network or AV project together.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact#enquiry"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold tracking-wider text-hycore-navy uppercase shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-hycore-orange hover:text-white hover:shadow-orange-500/25"
            >
              Send Enquiry
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-500/15"
            >
              <MessageCircle
                className="h-3.5 w-3.5 text-emerald-400 transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              />
              WhatsApp Us
            </a>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Address */}
          <motion.div {...reveal(0.06)} className="space-y-5 lg:col-span-4">
            <Link
              href="/"
              aria-label="HyCore Networks Home"
              className="group inline-flex items-center rounded-2xl bg-white px-4 py-3 shadow-xl shadow-black/30 ring-1 ring-white/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-sky-500/20"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={settings.logoUrl}
                alt="HyCore Networks — Connect. Integrate. Scale."
                className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              IT Infrastructure, Computing, Software, Networking &amp; Audio-Visual
              (AV) solutions for enterprises, SMBs, government and consumers
              across Southern India.
            </p>
            <div className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-slate-200 backdrop-blur-sm transition hover:border-hycore-cyan/40 hover:bg-white/[0.07]">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-hycore-orange transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span className="leading-relaxed">{settings.address.fullText}</span>
            </div>
          </motion.div>

          {/* Company links */}
          <motion.div {...reveal(0.12)} className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-white uppercase">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-white"
                  >
                    <StaggerText text={l.label} />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Practice areas (now linked to detail pages!) + contact */}
          <motion.div {...reveal(0.18)} className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-white uppercase">
              Practice Areas
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {PRACTICE_AREAS.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="group inline-flex items-center gap-2.5 text-slate-300 transition hover:text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-hycore-orange transition-all duration-300 group-hover:rotate-90 group-hover:scale-125 group-hover:bg-hycore-cyan"
                    />
                    <StaggerText text={p.label} />
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-mono text-xs font-semibold tracking-[0.2em] text-white uppercase">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="group inline-flex items-center gap-2.5 text-slate-200 transition hover:text-white"
                >
                  <Phone
                    className="h-4 w-4 text-hycore-cyan transition-transform duration-300 group-hover:rotate-12"
                    aria-hidden="true"
                  />
                  {settings.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-slate-400">
                <Mail className="h-4 w-4 text-hycore-orange" aria-hidden="true" />
                <span>{settings.enquiryEmailDisplay}</span>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter + social */}
          <motion.div {...reveal(0.24)} className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-white uppercase">
              Newsletter
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Occasional updates on IT infrastructure, networking and AV technology across Southern India.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4">
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address
              </label>
              <div className="flex items-center rounded-full border border-white/15 bg-white/[0.05] p-1 pl-4 backdrop-blur-sm transition focus-within:border-hycore-cyan focus-within:shadow-[0_0_0_3px_rgba(14,165,233,0.18)]">
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  aria-label="Subscribe to newsletter"
                  className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-hycore-orange text-white transition hover:scale-105 hover:bg-orange-500 disabled:opacity-60"
                >
                  <Send
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
              {feedback && (
                <p className={status === "error" ? "mt-2 text-xs text-rose-400" : "mt-2 text-xs text-emerald-400"}>
                  {feedback}
                </p>
              )}
            </form>

            <p className="mt-6 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Follow us [TO CONFIRM]
            </p>
            <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-300">
              {["LinkedIn", "X", "Instagram", "YouTube"].map((s) => (
                <span
                  key={s}
                  className="cursor-default rounded-full border border-white/15 px-3 py-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-hycore-cyan hover:bg-hycore-cyan/10 hover:text-white"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          {...reveal(0.28)}
          className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 pb-24 text-xs text-slate-500 sm:flex-row sm:items-center md:pb-16"
        >
          <p>© {new Date().getFullYear()} {settings.companyName}. All rights reserved.</p>
          <p>Serving Telangana, Andhra Pradesh, Karnataka, Tamil Nadu &amp; Kerala.</p>
        </motion.div>
      </div>
    </footer>
  );
}
