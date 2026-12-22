import type { Metadata } from "next";
import { getSiteSettings } from "@/sanity/lib/fetch";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy and data handling notice for HyCore Networks enquiry, consultation booking, and newsletter forms.",
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <section className="py-16">
      <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-hycore-navy">Privacy Policy</h1>
        <p className="text-sm leading-relaxed text-slate-600">
          {settings.companyName} respects your privacy. Information submitted
          through our enquiry form, meeting request modal, guided assistant, or
          newsletter signup (such as your name, phone number, work email,
          company name, and project requirements) is used solely to respond to
          your request or share requested updates.
        </p>
        <p className="text-sm leading-relaxed text-slate-600">
          We do not sell personal data or maintain user accounts on this
          website. For questions regarding your submitted information, please
          contact us at {settings.phone} or write to{" "}
          {settings.address.fullText}.
        </p>
      </div>
    </section>
  );
}
