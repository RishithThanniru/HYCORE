import type { Metadata } from "next";
import { IndustriesExplorer } from "@/components/industries/IndustriesExplorer";
import { PageHero } from "@/components/ui/PageHero";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { ToConfirmBadge } from "@/components/ui/ToConfirmBadge";
import { getIndustriesPageContent } from "@/sanity/lib/fetch";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Consolidated IT infrastructure, computing, software, networking, and AV solutions for Corporate GCCs, Manufacturing, Healthcare, Education, Government, and Retail across Southern India.",
};

export default async function IndustriesPage() {
  const content = await getIndustriesPageContent();

  return (
    <>
      <PageHero
        crumb="Industries"
        eyebrow={
          <>
            <span>{content.hero.eyebrow}</span>
            <ToConfirmBadge label="SECTORS TO CONFIRM" />
          </>
        }
        title={content.hero.headline}
        description={content.hero.subheadline}
      />

      <section className="bg-[#f3f5f8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <IndustriesExplorer sectors={content.sectors} />
          <div className="mt-10">
            <ShareButtons
              title="Industries Served by HyCore Networks — South India"
              path="/industries"
            />
          </div>
        </div>
      </section>
    </>
  );
}
