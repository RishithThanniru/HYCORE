import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  PssAsymmetricCards,
  PssGradientTimeline,
  PssHeroSection,
  PssInteractiveFootprint,
  PssMissionQuote,
  PssStorySlider,
} from "@/components/about/PssStyleAboutPage";
import { MarqueeBand } from "@/components/ui/MarqueeBand";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { ToConfirmBadge } from "@/components/ui/ToConfirmBadge";
import {
  getAboutPageContent,
  getHomePageContent,
  getSiteSettings,
} from "@/sanity/lib/fetch";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about HyCore Networks in Basheerbagh, Hyderabad — our mission, vision, values, approach, and unified IT infrastructure, computing, software, networking, and AV capabilities across Southern India.",
};

export default async function AboutPage() {
  const [about, home, settings] = await Promise.all([
    getAboutPageContent(),
    getHomePageContent(),
    getSiteSettings(),
  ]);

  return (
    <>
      <PssHeroSection about={about} />
      <MarqueeBand />
      <PssMissionQuote about={about} />
      <PssAsymmetricCards about={about} />
      <PssGradientTimeline about={about} />
      <PssInteractiveFootprint home={home} settings={settings} />
      <PssStorySlider about={about} />

      {/* Contact & Locations Strip matching reference .section_text-columns + .section_locations */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 border-b border-slate-200 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-hycore-royal uppercase">
                Contact Us
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Connect with HyCore Networks
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600">
                Discuss IT infrastructure, enterprise networking, computing,
                software licensing, or turnkey audio-visual (AV) projects across
                Southern India.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-hycore-navy transition hover:border-hycore-navy hover:bg-slate-50"
              >
                <Phone className="h-3.5 w-3.5 text-hycore-cyan" />
                {settings.phone}
              </a>
              <a
                href={`https://wa.me/${settings.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <Link
                href="/contact#enquiry"
                className="inline-flex items-center gap-2 rounded-full bg-hycore-navy px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-hycore-royal"
              >
                Send Enquiry
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Locations Directory Grid */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-[#f3f5f8] p-6">
              <div className="flex items-center gap-2 text-hycore-navy">
                <MapPin className="h-4 w-4 text-hycore-orange" />
                <h3 className="text-base font-semibold">
                  Hyderabad, Telangana (HQ)
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                {settings.address.fullText}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Mail className="h-3.5 w-3.5 text-hycore-royal" />
                {settings.enquiryEmailDisplay}
              </p>
            </div>

            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-slate-900">
                  Additional South India Hubs
                </h3>
                <ToConfirmBadge />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                Regional field-support offices or branch addresses across
                Bengaluru, Chennai, Amaravati/Vizag, or Kochi will be listed
                here once confirmed.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-semibold text-slate-900">
                Share This Page
              </h3>
              <p className="mt-2 text-xs text-slate-600">
                Legal Entity: {settings.legalName}
              </p>
              <div className="mt-4">
                <ShareButtons
                  title="About HyCore Networks — Hyderabad & South India"
                  path="/about"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
