import { ArrowRight, Building2, Cpu, Landmark, UserCheck } from "lucide-react";
import Link from "next/link";
import { ProjectsGallerySection } from "@/components/home/ProjectsGallerySection";
import { ServiceAreasSection } from "@/components/home/ServiceAreasSection";
import { SouthIndiaCoverageSvg } from "@/components/illustrations/ServiceIllustrations";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { MarqueeBand } from "@/components/ui/MarqueeBand";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ToConfirmBadge } from "@/components/ui/ToConfirmBadge";
import { getHomePageContent, getSiteSettings } from "@/sanity/lib/fetch";

const AUDIENCE_ICONS = {
  enterprise: Building2,
  smb: Cpu,
  government: Landmark,
  consumers: UserCheck,
};

export default async function HomePage() {
  const [home, settings] = await Promise.all([
    getHomePageContent(),
    getSiteSettings(),
  ]);

  return (
    <>
      {/* Executive Hero */}
      <section className="relative flex items-center overflow-hidden bg-[#08142F] py-8 text-white sm:py-10 lg:min-h-[calc(100svh-9rem)] lg:py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(39,78,155,0.38),transparent_62%)]"
        />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <MotionReveal className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-slate-200 uppercase">
              {home.hero.eyebrow}
            </span>
            <h1 className="mt-4 text-[clamp(1.75rem,3.1vw,2.9rem)] leading-[1.12] font-semibold tracking-tight text-white">
              {home.hero.headline}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {home.hero.subheadline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/contact#enquiry"
                className="group inline-flex items-center gap-2 rounded-full bg-hycore-orange px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-orange-500"
              >
                {home.hero.primaryCtaLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm transition hover:bg-white hover:text-hycore-navy"
              >
                {home.hero.secondaryCtaLabel}
              </Link>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/services/it-infrastructure"
                className="group relative col-span-2 overflow-hidden rounded-xl border border-white/15 bg-slate-900"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/services/it-infrastructure.jpg"
                  alt="IT Infrastructure & Data Center Foundations"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08142F]/90 via-[#08142F]/20 to-transparent" />
                <div className="absolute right-4 bottom-3 left-4 flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[10px] tracking-widest text-sky-300 uppercase">
                      IT Infrastructure
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Servers, Storage &amp; Structured Cabling
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-white/80 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>

              <Link
                href="/services/networking"
                className="group relative overflow-hidden rounded-xl border border-white/15 bg-slate-900"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/services/networking.jpg"
                  alt="Enterprise Networking & Cybersecurity"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08142F]/90 via-[#08142F]/25 to-transparent" />
                <p className="absolute bottom-2.5 left-3 font-mono text-[10px] font-semibold tracking-wider text-white uppercase">
                  Networking &amp; NGFW
                </p>
              </Link>

              <Link
                href="/services/av"
                className="group relative overflow-hidden rounded-xl border border-white/15 bg-slate-900"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/services/av.jpg"
                  alt="Audio-Visual & Smart Collaboration Spaces"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08142F]/90 via-[#08142F]/25 to-transparent" />
                <p className="absolute bottom-2.5 left-3 font-mono text-[10px] font-semibold tracking-wider text-white uppercase">
                  AV &amp; Boardrooms
                </p>
              </Link>
            </div>
          </MotionReveal>
        </div>
        <div aria-hidden="true" className="bg-hycore-gradient-wide absolute inset-x-0 bottom-0 h-[2px]" />
      </section>

      {/* Executive Fact Bar (100% factual, zero invented metrics) */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {[
            { label: "Headquarters", value: "Basheerbagh, Hyderabad" },
            { label: "Practice Areas", value: "5 Core IT & AV Pillars" },
            { label: "Regional Focus", value: "6 Southern States & UTs" },
            { label: "Direct Line", value: settings.phone },
          ].map((item) => (
            <div key={item.label} className="px-6 py-5">
              <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-slate-500 uppercase">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-hycore-navy">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <MarqueeBand />

      {/* 5 Service Areas Summary with Interactive Filter */}
      <ServiceAreasSection
        intro={home.serviceAreasIntro}
        areas={home.serviceAreas}
      />

      {/* Who We Serve (Target Audiences) */}
      <section className="bg-gradient-to-b from-[#eef1f7] to-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-cyan uppercase">
                Who We Work With
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-hycore-navy sm:text-4xl">
                Built for enterprises, SMBs, public institutions &amp; consumers
              </h2>
            </div>
            <Link
              href="/industries"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-hycore-navy hover:text-hycore-orange"
            >
              View Industry Solutions
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.audiences.map((aud, index) => {
              const Icon = AUDIENCE_ICONS[aud.id];
              return (
                <MotionReveal
                  key={aud.id}
                  delay={index * 0.06}
                  className="premium-card rounded-2xl border border-slate-200 bg-white p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-hycore-navy text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-400">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-slate-900">
                    {aud.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {aud.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-4">
                    {aud.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Southern India Regional Coverage & Media Slots */}
      <section className="relative overflow-hidden bg-[#0E2356] py-16 text-white sm:py-20">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/25 bg-white/10 p-2.5 shadow-2xl shadow-black/30 backdrop-blur-md">
              <SouthIndiaCoverageSvg />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-sky-200 uppercase">
              {home.regionalCoverage.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              {home.regionalCoverage.headline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
              {home.regionalCoverage.description}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {home.regionalCoverage.hubs.map((hub) => (
                <div
                  key={hub.state}
                  className="premium-card rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur-md"
                >
                  <p className="text-sm font-semibold text-white">
                    {hub.state}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-sky-200">
                    {hub.cities}
                  </p>
                  <p className="mt-1.5 text-xs text-white/75">{hub.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industries + media */}
      <section className="bg-[#eef1f7] py-14 sm:py-20">
        {/* Industries Summary Split Block */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="grid lg:grid-cols-12">
              <div className="border-b border-slate-200 p-7 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-mono text-xs font-semibold tracking-[0.18em] text-hycore-royal uppercase">
                    {home.industriesSummary.eyebrow}
                  </p>
                  <ToConfirmBadge label="SECTORS TO CONFIRM" />
                </div>
                <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-hycore-navy sm:text-3xl">
                  {home.industriesSummary.headline}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {home.industriesSummary.description}
                </p>
                <Link
                  href="/industries"
                  className="group mt-6 inline-flex items-center gap-2 rounded-full bg-hycore-navy px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-hycore-royal"
                >
                  Explore All Industries
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:col-span-7">
                {home.industriesSummary.sectors.map((sector, idx) => (
                  <Link
                    key={sector}
                    href="/industries"
                    className="group flex items-center justify-between gap-3 border-b border-slate-200 px-6 py-5 transition hover:bg-slate-50 sm:odd:border-r"
                  >
                    <div>
                      <span className="font-mono text-[10px] font-semibold text-slate-400">
                        0{idx + 1}
                      </span>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900 group-hover:text-hycore-navy">
                        {sector}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-hycore-orange" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clearly Marked Media Slots for Company Photo & Video */}
        <div className="mx-auto mt-10 grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <MediaSlot slot={home.mediaSlots.heroShowcase} />
          <MediaSlot slot={home.mediaSlots.companyVideo} />
        </div>
      </section>

      {/* Projects Gallery (hidden on live site while empty; populated via Sanity CMS) */}
      <ProjectsGallerySection
        projects={home.projects}
        showPlaceholders={process.env.NEXT_PUBLIC_SHOW_PROJECT_PLACEHOLDERS === "true"}
      />

      {/* Clean Executive CTA Band */}
      <section className="border-t border-white/10 bg-[#0B1D4A] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-slate-300 uppercase">
              Start a Conversation
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Planning an office network, server upgrade, or boardroom AV setup?
            </h2>
            <p className="mt-2.5 text-sm text-slate-300">
              Speak directly with HyCore Networks at {settings.phone} or send us
              your project scope for a tailored consultation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact#enquiry"
              className="rounded-full bg-hycore-orange px-7 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-orange-500"
            >
              Send Enquiry
            </Link>
            <Link
              href="/industries"
              className="rounded-full border border-white/30 px-7 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-white hover:text-hycore-navy"
            >
              Explore Industries
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
