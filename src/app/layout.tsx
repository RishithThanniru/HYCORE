import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { getSiteSettings } from "@/sanity/lib/fetch";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hycorenetworks.in";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const gscCode = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.seo.defaultTitle,
      template: "%s | HyCore Networks",
    },
    description: settings.seo.defaultDescription,
    keywords: settings.seo.keywords,
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: settings.companyName,
      title: settings.seo.defaultTitle,
      description: settings.seo.defaultDescription,
      images: [{ url: settings.logoUrl, alt: settings.companyName }],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seo.defaultTitle,
      description: settings.seo.defaultDescription,
    },
    verification: gscCode ? { google: gscCode } : undefined,
  };
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const settings = await getSiteSettings();
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.companyName,
    description: settings.seo.defaultDescription,
    url: siteUrl,
    telephone: settings.phone,
    logo: `${siteUrl}${settings.logoUrl}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${settings.address.line1} ${settings.address.line2}`,
      addressLocality: settings.address.city,
      addressRegion: settings.address.state,
      postalCode: settings.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: settings.southIndiaStates.map((state) => ({
      "@type": "State",
      name: state,
    })),
  };

  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <SiteShell settings={settings}>{children}</SiteShell>
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
