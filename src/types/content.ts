export type ServicePillarId =
  | "it-infrastructure"
  | "computing"
  | "software"
  | "networking"
  | "av";

export type AudienceSegmentId =
  | "enterprise"
  | "smb"
  | "government"
  | "consumers";

export interface MediaSlotMeta {
  slotId: string;
  kind: "photo" | "video" | "brochure";
  label: string;
  recommendedSize: string;
  aspectRatio: string;
  notes: string;
  imageUrl?: string;
}

export interface ServiceAreaSummary {
  id: ServicePillarId;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  overviewParagraphs: string[];
  capabilities: string[];
  deliverables: string[];
  useCases: {
    title: string;
    detail: string;
  }[];
  deliverySteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  faqs: {
    q: string;
    a: string;
  }[];
  audiences: AudienceSegmentId[];
  southIndiaFocus: string;
  seoKeywords: string[];
}

export interface IndustrySectorItem {
  id: string;
  slug: string;
  name: string;
  category: "enterprise" | "public" | "industrial" | "consumer";
  headline: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  relevantPillars: ServicePillarId[];
}

export interface SiteSettings {
  companyName: string;
  legalName: string;
  tagline: string;
  logoUrl: string;
  phone: string;
  whatsappNumber: string;
  enquiryEmailDisplay: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    fullText: string;
  };
  officeHours: string;
  southIndiaStates: string[];
  socialLinks: {
    linkedin: string;
    x: string;
    instagram: string;
    youtube: string;
  };
  calcomLink: string;
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  clientOrSector: string;
  location: string;
  pillar: ServicePillarId;
  summary: string;
  imageUrl?: string;
}

export interface HomePageContent {
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  serviceAreasIntro: {
    eyebrow: string;
    headline: string;
    description: string;
  };
  serviceAreas: ServiceAreaSummary[];
  audiences: {
    id: AudienceSegmentId;
    title: string;
    description: string;
    highlights: string[];
  }[];
  industriesSummary: {
    eyebrow: string;
    headline: string;
    description: string;
    sectors: string[];
  };
  projects: ProjectItem[];
  regionalCoverage: {
    eyebrow: string;
    headline: string;
    description: string;
    hubs: {
      state: string;
      cities: string;
      focus: string;
    }[];
  };
  mediaSlots: {
    heroShowcase: MediaSlotMeta;
    companyVideo: MediaSlotMeta;
  };
}

export interface AboutPageContent {
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
  };
  overview: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    keyFacts: {
      label: string;
      value: string;
      isToConfirm?: boolean;
    }[];
  };
  missionVisionValues: {
    mission: {
      title: string;
      description: string;
    };
    vision: {
      title: string;
      description: string;
    };
    values: {
      title: string;
      description: string;
    }[];
  };
  partnerships: {
    eyebrow: string;
    headline: string;
    description: string;
    oemNote: string;
    certificationsNote: string;
  };
  mediaSlots: {
    officePhoto: MediaSlotMeta;
    leadershipPhoto: MediaSlotMeta;
    officeVideo: MediaSlotMeta;
    companyBrochure: MediaSlotMeta;
  };
}

export interface IndustriesPageContent {
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
  };
  sectors: IndustrySectorItem[];
}

export interface ContactPageContent {
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
  };
  enquiryForm: {
    headline: string;
    description: string;
    serviceOptions: string[];
  };
  meetingBooking: {
    headline: string;
    description: string;
    durationLabel: string;
  };
  mapSlot: MediaSlotMeta;
}

/* ============================================================================
 * PHASE 2 & FUTURE EXPANSION TYPES (Architected now, hidden from Phase 1 nav)
 * ============================================================================ */

export interface Phase2ServiceDetail {
  slug: string;
  pillar: ServicePillarId;
  title: string;
  summary: string;
  deliverables: string[];
  slaTier?: string;
}

export interface Phase2ProductItem {
  slug: string;
  sku?: string;
  pillar: ServicePillarId;
  category: string;
  title: string;
  brand: string;
  summary: string;
  specifications: Record<string, string>;
  /** Future e-commerce readiness */
  pricingMode: "quote-only" | "fixed";
  priceInr?: number;
}
