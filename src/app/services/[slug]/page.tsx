import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Landmark,
  MapPin,
  Phone,
  UserCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShareButtons } from "@/components/ui/ShareButtons";
import {
  getHomePageContent,
  getIndustriesPageContent,
  getSiteSettings,
} from "@/sanity/lib/fetch";
import type { AudienceSegmentId } from "@/types/content";

const AUDIENCE_LABELS: Record<AudienceSegmentId, { label: string; icon: typeof Building2 }> = {
  enterprise: { label: "Enterprises & GCCs", icon: Building2 },
  smb: { label: "Growing SMBs", icon: Cpu },
  government: { label: "Government & Public Sector", icon: Landmark },
  consumers: { label: "Consumers & Prosumers", icon: UserCheck },
};

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const home = await getHomePageContent();
  return home.serviceAreas.map((area) => ({ slug: area.id }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const home = await getHomePageContent();
  const area = home.serviceAreas.find((a) => a.id === slug);
  if (!area) return { title: "Service Not Found" };

  return {
    title: area.title,
    description: `${area.tagline} ${area.description}`,
    keywords: area.seoKeywords,
    openGraph: {
      title: `${area.title} | HyCore Networks`,
      description: area.description,
      images: [{ url: `/images/services/${area.id}.jpg`, alt: area.title }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const [home, industries, settings] = await Promise.all([
    getHomePageContent(),
    getIndustriesPageContent(),
    getSiteSettings(),
  ]);

  const area = home.serviceAreas.find((a) => a.id === slug);
  if (!area) notFound();

  const relatedIndustries = industries.sectors.filter((sector) =>
    sector.relevantPillars.includes(area.id)
  );
  const otherAreas = home.serviceAreas.filter((a) => a.id !== area.id);

  return (
    <>
      {/* Full-bleed Dark Hero */}
      <section className="relative overflow-hidden bg-[#08142F] px-4 pt-10 pb-14 text-white sm:px-6 sm:pt-12 sm:pb-16 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(39,78,155,0.38),transparent_62%)]"
        />

        <div className="relative mx-auto max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] tracking-wider text-slate-400 uppercase"
          >
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <Link href="/#service-areas" className="transition hover:text-white">
              Services
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="text-sky-300">{area.shortTitle}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-sky-200 uppercase">
                {area.shortTitle}
              </span>
              <h1 className="mt-4 text-3xl leading-[1.12] font-semibold tracking-tight sm:text-5xl">
                {area.title}
              </h1>
              <p className="mt-4 text-base font-medium text-sky-200 sm:text-lg">
                {area.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {area.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={`/contact?service=${encodeURIComponent(area.shortTitle)}#enquiry`}
                  className="inline-flex items-center gap-2 rounded-full bg-hycore-orange px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-lg shadow-orange-500/25 transition hover:bg-orange-500"
                >
                  Enquire on {area.shortTitle}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-xs font-semibold text-white transition hover:bg-white hover:text-hycore-navy"
                >
                  <Phone className="h-3.5 w-3.5 text-hycore-cyan" aria-hidden="true" />
                  {settings.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl shadow-black/40 backdrop-blur-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/services/${area.id}.jpg`}
                  alt={`${area.title} illustration`}
                  className="aspect-[16/9] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="bg-hycore-gradient-wide absolute inset-x-0 bottom-0 h-[3px]"
        />
      </section>

      {/* Detailed Overview + Capabilities & Sidebar */}
      <section className="bg-[#f3f5f8] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Main Column */}
            <div className="space-y-8 lg:col-span-8">
              {/* Full Overview */}
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                <p className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-violet uppercase">
                  Overview
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-hycore-navy sm:text-3xl">
                  Why {area.shortTitle} Matters
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {area.overviewParagraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Key Capabilities */}
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                <p className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-royal uppercase">
                  What We Deliver
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-hycore-navy sm:text-3xl">
                  Key Capabilities
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {area.capabilities.map((cap, idx) => (
                    <div
                      key={cap}
                      className="rounded-2xl border border-slate-200/90 bg-slate-50 p-5"
                    >
                      <div className="flex items-center justify-between">
                        <CheckCircle2
                          className="h-5 w-5 text-hycore-cyan"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[11px] font-semibold text-slate-400">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-slate-800">
                        {cap}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-hycore-orange"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-hycore-navy">
                        Southern India Delivery Focus
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700">
                        {area.southIndiaFocus}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Common Use Cases */}
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                <p className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-orange uppercase">
                  Practical Applications
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-hycore-navy sm:text-3xl">
                  Common Deployment Scenarios
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {area.useCases.map((uc) => (
                    <div
                      key={uc.title}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                    >
                      <h3 className="text-base font-semibold text-slate-900">
                        {uc.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {uc.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables Checklist */}
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                <p className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-cyan uppercase">
                  Documentation &amp; Handover
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-hycore-navy sm:text-3xl">
                  Typical Project Deliverables
                </h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {area.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-hycore-royal"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar: Audiences + Contact */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-violet uppercase">
                  Who This Serves
                </h2>
                <ul className="mt-4 space-y-3">
                  {area.audiences.map((audId) => {
                    const info = AUDIENCE_LABELS[audId];
                    const Icon = info.icon;
                    return (
                      <li
                        key={audId}
                        className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm font-medium text-slate-800"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-hycore-navy text-white">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>{info.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="bg-hycore-gradient rounded-3xl p-6 text-white shadow-lg">
                <h2 className="text-xl font-semibold">
                  Need a custom quote for {area.shortTitle}?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-white/85">
                  Share your city, timeline, and scope. Our Hyderabad team
                  responds directly.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href={`/contact?service=${encodeURIComponent(area.shortTitle)}#enquiry`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-hycore-navy uppercase transition hover:bg-hycore-orange hover:text-white"
                  >
                    Request Consultation
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
                      `Hello HyCore Networks, I would like to learn more about ${area.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-white/35 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* 4-Step Delivery Approach for this Service */}
          <div className="mt-12 rounded-3xl bg-hycore-navy-deep p-7 text-white shadow-xl sm:p-10">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-cyan uppercase">
              Execution Methodology
            </p>
            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
              How We Deliver {area.shortTitle}
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {area.deliverySteps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm"
                >
                  <span className="font-mono text-xs font-bold text-hycore-orange">
                    STEP {s.step}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-violet uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-hycore-navy sm:text-3xl">
              {area.shortTitle} FAQs
            </h2>
            <div className="mt-6 space-y-4">
              {area.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <h3 className="text-sm font-semibold text-hycore-navy sm:text-base">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Industries */}
          {relatedIndustries.length > 0 && (
            <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-cyan uppercase">
                    Where It Fits
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-hycore-navy">
                    Relevant Industries
                  </h2>
                </div>
                <Link
                  href="/industries"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-hycore-navy hover:text-hycore-orange"
                >
                  View all industries
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {relatedIndustries.map((sector) => (
                  <Link
                    key={sector.id}
                    href={`/industries#${sector.slug}`}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-0.5 hover:border-hycore-cyan hover:bg-white hover:shadow-md"
                  >
                    <p className="text-sm font-semibold text-hycore-navy">
                      {sector.name}
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {sector.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Other Practice Areas */}
          <div className="mt-12">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-hycore-navy">
                Explore Other Practice Areas
              </h2>
              <Link
                href="/#service-areas"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-hycore-navy"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to all services
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherAreas.map((other) => (
                <Link
                  key={other.id}
                  href={`/services/${other.id}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-1 hover:border-hycore-royal/40 hover:shadow-lg"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-slate-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/services/${other.id}.jpg`}
                      alt={`${other.title} illustration`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-hycore-royal uppercase">
                      {other.shortTitle}
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm font-semibold text-slate-900 group-hover:text-hycore-navy">
                      {other.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <ShareButtons
              title={`${area.title} — HyCore Networks`}
              path={`/services/${area.id}`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
