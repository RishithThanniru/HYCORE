import { Calendar, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/features/EnquiryForm";
import { PageHero } from "@/components/ui/PageHero";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { ToConfirmBadge } from "@/components/ui/ToConfirmBadge";
import { getContactPageContent, getSiteSettings } from "@/sanity/lib/fetch";

export const metadata: Metadata = {
  title: "Contact & Book a Consultation",
  description:
    "Contact HyCore Networks at Basheerbagh, Hyderabad (+91 95739 53355) for IT infrastructure, computing, software, networking, and AV integration across Southern India.",
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const [{ service }, contact, settings] = await Promise.all([
    searchParams,
    getContactPageContent(),
    getSiteSettings(),
  ]);

  const matchedService = service
    ? contact.enquiryForm.serviceOptions.find((opt) =>
        opt.toLowerCase().includes(service.toLowerCase())
      )
    : undefined;

  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow={<span>{contact.hero.eyebrow}</span>}
        title={contact.hero.headline}
        description={contact.hero.subheadline}
      />

      <section id="enquiry" className="bg-[#f4f6f9] py-12 sm:py-16">
        {/* Quick Contact Strip */}
        <div className="mx-auto mb-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="group flex items-center gap-4 p-5 transition hover:bg-slate-50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-hycore-navy text-white transition group-hover:bg-hycore-orange">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  Call Directly
                </p>
                <p className="mt-0.5 text-sm font-semibold text-hycore-navy">
                  {settings.phone}
                </p>
              </div>
            </a>

            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 transition hover:bg-slate-50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white transition group-hover:bg-emerald-700">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  WhatsApp Chat
                </p>
                <p className="mt-0.5 text-sm font-semibold text-emerald-700">
                  Start instant chat
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-hycore-navy">
                <MapPin className="h-5 w-5 text-hycore-orange" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  Hyderabad HQ
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-hycore-navy">
                  Basheerbagh, Telangana 500029
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Unified Enquiry Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="text-2xl font-bold text-hycore-navy">
              {contact.enquiryForm.headline}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              {contact.enquiryForm.description}
            </p>
            <div className="mt-6">
              <EnquiryForm
                serviceOptions={contact.enquiryForm.serviceOptions}
                defaultService={matchedService}
              />
            </div>
          </div>

          {/* Direct Contact, Meeting Booking & Address */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-bold text-hycore-navy">
                Hyderabad Office &amp; Direct Lines
              </h2>

              <div className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-hycore-orange" />
                  <p className="text-xs leading-relaxed text-slate-700">
                    {settings.address.fullText}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-hycore-cyan" />
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="font-semibold text-hycore-navy hover:underline"
                  >
                    {settings.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 shrink-0 text-emerald-600" />
                  <a
                    href={`https://wa.me/${settings.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-emerald-700 hover:underline"
                  >
                    Chat on WhatsApp ({settings.phone})
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-hycore-violet" />
                  <span className="text-xs text-slate-600">
                    {settings.enquiryEmailDisplay}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <span>{settings.officeHours}</span>
                    <ToConfirmBadge />
                  </div>
                </div>
              </div>
            </div>

            {/* Meeting Booking Card */}
            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-6">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-5 w-5 text-hycore-navy" />
                <h3 className="text-base font-bold text-hycore-navy">
                  {contact.meetingBooking.headline}
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {contact.meetingBooking.description}
              </p>
              <p className="mt-2 font-mono text-[11px] font-semibold text-sky-900">
                {contact.meetingBooking.durationLabel}
              </p>
              {settings.calcomLink ? (
                <a
                  href={settings.calcomLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block rounded-lg bg-hycore-navy px-4 py-2 text-xs font-semibold text-white"
                >
                  Open Cal.com Scheduler
                </a>
              ) : (
                <p className="mt-3 text-[11px] text-slate-500">
                  Use the &ldquo;Book Meeting&rdquo; button in the top navigation bar to
                  request a specific date and IST time slot.
                </p>
              )}
            </div>

            {/* Live Embedded Google Map for Basheerbagh, Hyderabad HQ */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
                <p className="text-xs font-semibold text-hycore-navy">
                  Basheerbagh, Hyderabad — Office Map
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    "Malik Chambers, Basheerbagh, Hyderguda, Hyderabad, Telangana 500029"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-hycore-royal hover:text-hycore-orange"
                >
                  Open in Maps
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <iframe
                title="HyCore Networks Hyderabad Office Location"
                src="https://maps.google.com/maps?q=Malik%20Chambers%20Basheerbagh%20Hyderguda%20Hyderabad%20Telangana%20500029&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <ShareButtons
            title="Contact HyCore Networks — Hyderabad & South India"
            path="/contact"
          />
        </div>
      </section>
    </>
  );
}
