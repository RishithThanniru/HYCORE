"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Layers,
  MapPin,
  Network,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { SouthIndiaRealMap } from "@/components/illustrations/SouthIndiaRealMap";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { ToConfirmBadge } from "@/components/ui/ToConfirmBadge";
import type {
  AboutPageContent,
  HomePageContent,
  SiteSettings,
} from "@/types/content";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. FULL-BLEED HERO WITH DIRECTIONAL GRADIENT OVERLAY & PARALLAX            */
/* -------------------------------------------------------------------------- */
export function PssHeroSection({ about }: { about: AboutPageContent }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[22rem] items-end overflow-hidden bg-hycore-navy-deep px-4 pt-10 pb-10 text-white sm:px-6 sm:pb-12 lg:px-8"
    >
      {/* Calm editorial background layer */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-[#08142F]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(39,78,155,0.42),transparent_62%)]" />
        {/* Clean subtle architectural watermark emblem on right */}
        <svg
          viewBox="0 0 260 260"
          className="absolute top-1/2 right-[-2%] h-[26rem] w-[26rem] -translate-y-1/2 opacity-[0.07] sm:h-[32rem] sm:w-[32rem]"
          fill="none"
        >
          <polygon
            points="130,16 230,74 230,186 130,244 30,186 30,74"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <polygon
            points="130,44 206,88 206,172 130,216 54,172 54,88"
            stroke="#CBD5E1"
            strokeWidth="1.2"
          />
          <text
            x="130"
            y="158"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="96"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            H
          </text>
        </svg>
      </motion.div>

      {/* Directional vignette overlay matching reference .hero-text_overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[linear-gradient(90deg,#071333_0%,rgba(7,19,51,0.88)_36%,rgba(7,19,51,0.52)_68%,rgba(7,19,51,0.1)_100%)] sm:w-[82%]"
      />

      <motion.div
        style={reduce ? undefined : { y: contentY }}
        className="relative z-10 mx-auto w-full max-w-7xl"
      >
        <div className="max-w-2xl">
          <div className="overflow-hidden">
            <motion.p
              initial={reduce ? false : { y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-cyan uppercase"
            >
              {about.hero.eyebrow}
            </motion.p>
          </div>
          <div className="mt-4 overflow-hidden">
            <motion.h1
              initial={reduce ? false : { y: "40%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-5xl leading-[1.06] font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              Who we are
            </motion.h1>
          </div>
          <motion.p
            initial={reduce ? false : { y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.55,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 text-lg leading-relaxed text-slate-200 sm:text-xl"
          >
            {about.hero.subheadline}
          </motion.p>

          <motion.div
            initial={reduce ? false : { y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/contact#enquiry"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-semibold tracking-wider text-hycore-navy uppercase transition hover:bg-transparent hover:text-white hover:ring-1 hover:ring-white"
            >
              Start an Enquiry
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <a
              href="#our-approach"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-7 py-3 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm transition hover:bg-white hover:text-hycore-navy"
            >
              Our Approach
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. EDITORIAL MISSION QUOTE + EXPANDING LOGO DIVIDER                        */
/* -------------------------------------------------------------------------- */
export function PssMissionQuote({ about }: { about: AboutPageContent }) {
  const reduce = useReducedMotion();

  return (
    <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-royal uppercase"
        >
          {about.missionVisionValues.mission.title}
        </motion.p>

        <motion.blockquote
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-2xl leading-[1.3] font-normal tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem]"
        >
          &ldquo;{about.missionVisionValues.mission.description}&rdquo;
        </motion.blockquote>

        {/* Reference .logo-divider with animated center-out lines */}
        <div className="mx-auto mt-12 flex max-w-3xl items-center gap-6">
          <motion.div
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="h-[2px] flex-1 origin-right bg-slate-200"
          />
          <motion.div
            initial={reduce ? false : { scale: 0.7, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-hycore-gradient text-base font-extrabold text-white shadow-md"
          >
            H
          </motion.div>
          <motion.div
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="h-[2px] flex-1 origin-left bg-slate-200"
          />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. ASYMMETRIC 12-COLUMN FEATURE CARDS (4/8 + 8/4 REFERENCE BENTO GRID)     */
/* -------------------------------------------------------------------------- */
const KEY_PILLARS = [
  {
    index: "01",
    title: "Value",
    icon: ShieldCheck,
    accent: "text-hycore-royal",
    description:
      "Vendor-neutral recommendations focused on long-term reliability and transparent total cost of ownership—never unnecessary complexity.",
    bullets: ["Clear scopes & pricing", "Multi-OEM flexibility"],
  },
  {
    index: "02",
    title: "Technology",
    icon: Cpu,
    accent: "text-hycore-cyan",
    description:
      "End-to-end engineering spanning IT infrastructure, servers, storage, enterprise computing, software licensing, high-density networking, NGFW security, and turnkey audio-visual (AV) workspaces.",
    bullets: [
      "On-prem, hybrid & edge compute architecture",
      "Campus Wi-Fi 6/7 & Next-Gen Firewall defense",
      "Executive boardrooms & hybrid conferencing AV",
    ],
  },
  {
    index: "03",
    title: "Relationship",
    icon: Network,
    accent: "text-hycore-violet",
    description:
      "One accountable partner from initial site survey and procurement through deployment, handover documentation, and responsive Annual Maintenance Contracts (AMC).",
    bullets: [
      "Single-window coordination across IT & AV",
      "Direct phone & WhatsApp escalation paths",
      "Structured handover & lifecycle renewals",
    ],
  },
  {
    index: "04",
    title: "People",
    icon: Layers,
    accent: "text-hycore-orange",
    description:
      "Practical advice delivered by engineers who care about uptime, clean cabling, acoustic clarity, and hassle-free daily use.",
    bullets: ["User-friendly deployments", "Post-install support"],
  },
];

export function PssAsymmetricCards({ about }: { about: AboutPageContent }) {
  const reduce = useReducedMotion();

  return (
    <section className="bg-white px-4 pt-2 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-violet uppercase">
              {about.overview.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              The key to resilient workplaces
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {about.overview.keyFacts.map((fact) => (
              <div
                key={fact.label}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs"
              >
                <span className="font-medium text-slate-500">{fact.label}:</span>
                <span className="font-semibold text-hycore-navy">{fact.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Exact reference 12-col bento pattern: 4 / 8 then 8 / 4 */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {KEY_PILLARS.map((card, i) => {
            const Icon = card.icon;
            const spanClass =
              i % 4 === 0 || i % 4 === 3 ? "lg:col-span-4" : "lg:col-span-8";
            return (
              <motion.article
                key={card.title}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-[#f3f5f8] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-hycore-royal/40 hover:bg-white hover:shadow-xl",
                  spanClass
                )}
              >
                <span
                  aria-hidden="true"
                  className="bg-hycore-gradient-wide absolute inset-x-0 top-0 h-1 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                />
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-slate-400">
                      {card.index}
                    </span>
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-xs",
                        card.accent
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-slate-200/70 pt-5">
                  {card.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-hycore-royal"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. GRADIENT BAND + SCROLL-PROGRESS VERTICAL TIMELINE (REFERENCE SIGNATURE) */
/* -------------------------------------------------------------------------- */
const APPROACH_STEPS = [
  {
    step: "STEP 01",
    title: "Discover & Audit",
    subtitle: "Site Assessment & Requirements",
    description:
      "We assess your floor plans, user density, existing switches/servers, security exposure, and meeting-room acoustics before proposing hardware.",
  },
  {
    step: "STEP 02",
    title: "Architect & Specify",
    subtitle: "Right-Sized Multi-OEM Design",
    description:
      "You receive a clear, standards-aligned blueprint covering IT infrastructure, computing, software licensing, networking, and AV—built to scale smoothly.",
  },
  {
    step: "STEP 03",
    title: "Deploy & Integrate",
    subtitle: "Structured Execution & Testing",
    description:
      "Coordinated rack integration, Cat6A/fiber cabling, NGFW configuration, Wi-Fi tuning, endpoint rollout, and boardroom AV commissioning under one team.",
  },
  {
    step: "STEP 04",
    title: "Support & Scale",
    subtitle: "AMC, Documentation & Lifecycle",
    description:
      "Complete handover documentation, warranty coordination, and proactive Annual Maintenance Contracts (AMC) to keep operations resilient.",
  },
  {
    step: "MILESTONE",
    title: "Company Heritage",
    subtitle: "Founding Year & Key Milestones",
    description:
      "Verified company founding date, leadership history, and landmark southern India rollouts will be published here once confirmed.",
    toConfirm: true,
  },
];

export function PssGradientTimeline({ about }: { about: AboutPageContent }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="our-approach"
      className="bg-hycore-gradient relative overflow-hidden px-4 py-16 sm:py-20 text-white sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-sky-200 uppercase">
            How We Work
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            From fragmented vendors to unified scale
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
            {about.overview.paragraphs[0]}
          </p>
        </div>

        {/* Center-line scroll progress timeline matching reference .timeline_layout */}
        <div ref={containerRef} className="relative mt-16">
          {/* Static rail */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-[3px] rounded-full bg-white/20 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Animated scroll-filled rail */}
          <motion.div
            aria-hidden="true"
            style={reduce ? { scaleY: 1 } : { scaleY }}
            className="absolute top-0 bottom-0 left-5 w-[3px] origin-top rounded-full bg-white md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12">
            {APPROACH_STEPS.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.step}
                  className="relative grid grid-cols-[40px_1fr] items-start gap-6 md:grid-cols-[1fr_48px_1fr]"
                >
                  {/* Desktop left slot */}
                  <div
                    className={cn(
                      "hidden md:block",
                      isLeft ? "text-right" : "order-3 text-left"
                    )}
                  >
                    <motion.div
                      initial={
                        reduce ? false : { opacity: 0, x: isLeft ? -24 : 24 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="rounded-2xl border border-white/40 bg-white/15 p-6 backdrop-blur-md transition hover:bg-white/25"
                    >
                      <div
                        className={cn(
                          "flex items-center gap-2",
                          isLeft ? "justify-end" : "justify-start"
                        )}
                      >
                        <span className="font-mono text-xs font-bold tracking-widest text-sky-200">
                          {item.step}
                        </span>
                        {item.toConfirm && <ToConfirmBadge />}
                      </div>
                      <h3 className="mt-2 text-2xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-white/75">
                        {item.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-white/85">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Center dot */}
                  <div className="relative z-10 flex justify-center pt-5 md:order-2">
                    <motion.span
                      initial={reduce ? false : { scale: 0.5, opacity: 0.4 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-60px" }}
                      className="h-4 w-4 rounded-full border-2 border-white bg-hycore-orange shadow-lg shadow-orange-500/40"
                    />
                  </div>

                  {/* Spacer on desktop for alternating balance */}
                  <div className={cn("hidden md:block", isLeft ? "order-3" : "order-1")} />

                  {/* Mobile card */}
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    className="rounded-2xl border border-white/40 bg-white/15 p-5 backdrop-blur-md md:hidden"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold tracking-widest text-sky-200">
                        {item.step}
                      </span>
                      {item.toConfirm && <ToConfirmBadge />}
                    </div>
                    <h3 className="mt-1.5 text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/85">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Frosted glass split block matching PSS .section_text-columns + .section_color-cta */}
        <div className="mt-20 grid items-center gap-8 rounded-3xl border border-white/35 bg-white/15 p-8 backdrop-blur-md lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-sky-200 uppercase">
              {about.partnerships.eyebrow}
            </p>
            <h3 className="mt-3 text-3xl font-semibold text-white">
              {about.partnerships.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              {about.partnerships.description}
            </p>
            <div className="mt-6 space-y-3">
              <div className="rounded-xl border border-white/25 bg-black/15 p-3.5 text-xs text-white/90">
                <span className="mr-2 font-bold text-amber-200">OEMs:</span>
                {about.partnerships.oemNote}
              </div>
              <div className="rounded-xl border border-white/25 bg-black/15 p-3.5 text-xs text-white/90">
                <span className="mr-2 font-bold text-amber-200">Credentials:</span>
                {about.partnerships.certificationsNote}
              </div>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact#enquiry"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold tracking-wider text-hycore-navy uppercase transition hover:bg-transparent hover:text-white hover:ring-1 hover:ring-white"
              >
                Request Company Profile
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <MediaSlot
              slot={about.mediaSlots.leadershipPhoto}
              className="border-white/40 bg-white/95"
            />
            <MediaSlot
              slot={about.mediaSlots.companyBrochure}
              className="border-white/40 bg-white/95"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. INTERACTIVE REGIONAL FOOTPRINT MAP (MATCHING PSS .section_map)          */
/* -------------------------------------------------------------------------- */

export function PssInteractiveFootprint({
  home,
  settings,
}: {
  home: HomePageContent;
  settings: SiteSettings;
}) {
  const [activeState, setActiveState] = useState(
    home.regionalCoverage.hubs[0]?.state || "Telangana"
  );

  return (
    <section className="bg-white px-4 py-16 sm:py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-orange uppercase">
              Southern India Footprint
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Our regional presence
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 font-mono text-xs font-semibold text-hycore-navy">
            <MapPin className="h-3.5 w-3.5 text-hycore-orange" />
            HQ: {settings.address.city}, {settings.address.state}
          </span>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          {/* Interactive Hoverable List */}
          <div className="space-y-2.5 lg:col-span-6">
            {home.regionalCoverage.hubs.map((hub) => {
              const active = activeState === hub.state;
              return (
                <button
                  key={hub.state}
                  type="button"
                  onMouseEnter={() => setActiveState(hub.state)}
                  onFocus={() => setActiveState(hub.state)}
                  onClick={() => setActiveState(hub.state)}
                  className={cn(
                    "w-full rounded-2xl border p-5 text-left transition-all duration-200",
                    active
                      ? "border-hycore-royal bg-[#f3f5f8] shadow-sm"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p
                        className={cn(
                          "text-base font-semibold transition-colors",
                          active ? "text-hycore-royal" : "text-slate-900"
                        )}
                      >
                        {hub.state}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-sky-700">
                        {hub.cities}
                      </p>
                    </div>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 transition-transform",
                        active ? "translate-x-1 text-hycore-royal" : "text-slate-400"
                      )}
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-600">{hub.focus}</p>
                </button>
              );
            })}
          </div>

          {/* Real Interactive South India Geographic Map */}
          <div className="lg:col-span-6">
            <SouthIndiaRealMap
              activeState={activeState}
              onSelectState={setActiveState}
              className="h-auto w-full rounded-3xl border border-slate-200 bg-[#f4f7fb] shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. INTERACTIVE EDITORIAL STORY SLIDER (MATCHING PSS .section_slides)       */
/* -------------------------------------------------------------------------- */
const SLIDES = [
  {
    eyebrow: "Building success through lasting connections",
    title: "Connected Foundations",
    description:
      "We engineer structured copper/fiber cabling, switching, wireless coverage, and NGFW security that keep multi-branch teams seamlessly connected.",
    highlights: [
      "Campus-wide Wi-Fi 6 / 6E / 7 design",
      "Next-Generation Firewall perimeter defense",
      "Redundant SD-WAN & branch connectivity",
    ],
  },
  {
    eyebrow: "One window across core IT & AV",
    title: "Seamless Integration",
    description:
      "Eliminate vendor friction by unifying servers, storage, computing endpoints, software licensing, and smart boardroom AV under one engineering workflow.",
    highlights: [
      "On-prem, hybrid & edge server deployments",
      "Executive boardrooms & hybrid conferencing",
      "Compliant OS, cloud & security licensing",
    ],
  },
  {
    eyebrow: "Ready for tomorrow's workload",
    title: "Built to Scale",
    description:
      "Standards-based architectures and clear documentation ensure your systems adapt smoothly as headcount, sites, and technology demands grow.",
    highlights: [
      "Modular storage & Disaster Recovery (DR)",
      "Standardized laptop & workstation fleets",
      "Lifecycle refresh & expansion planning",
    ],
  },
  {
    eyebrow: "Reliable support after go-live",
    title: "Accountable Support",
    description:
      "Our responsibility continues after installation—with Annual Maintenance Contracts (AMC), helpdesk escalation, and honest engineering advice.",
    highlights: [
      "Multi-OEM AMC & maintenance planning",
      "Direct phone & WhatsApp escalation",
      "Transparent handover documentation",
    ],
  },
];

export function PssStorySlider({ about }: { about: AboutPageContent }) {
  const [index, setIndex] = useState(0);
  const current = SLIDES[index];
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);
  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);

  return (
    <section className="border-t border-slate-200 bg-[#f3f5f8] px-4 py-16 sm:py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <MediaSlot slot={about.mediaSlots.officePhoto} />
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-hycore-royal">
                0{index + 1} / 0{SLIDES.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-hycore-navy hover:bg-hycore-navy hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-hycore-navy hover:bg-hycore-navy hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 min-h-[16rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-mono text-xs font-semibold tracking-[0.15em] text-hycore-violet uppercase">
                    {current.eyebrow}
                  </p>
                  <h3 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
                    {current.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {current.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {current.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs font-medium text-slate-800"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-hycore-cyan" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {SLIDES.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}: ${s.title}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === index ? "w-8 bg-hycore-royal" : "w-2 bg-slate-300"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
