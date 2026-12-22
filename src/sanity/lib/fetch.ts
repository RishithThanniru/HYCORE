import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_CONTACT_CONTENT,
  DEFAULT_HOME_CONTENT,
  DEFAULT_INDUSTRIES_CONTENT,
  DEFAULT_SITE_SETTINGS,
} from "@/data/site-content";
import type {
  AboutPageContent,
  ContactPageContent,
  HomePageContent,
  IndustriesPageContent,
  SiteSettings,
} from "@/types/content";
import { sanityClient } from "./client";
import {
  ABOUT_PAGE_QUERY,
  CONTACT_PAGE_QUERY,
  HOME_PAGE_QUERY,
  INDUSTRIES_PAGE_QUERY,
  SITE_SETTINGS_QUERY,
} from "./queries";

async function safeFetch<T>(query: string, fallback: T): Promise<T> {
  if (!sanityClient) return fallback;
  try {
    const data = await sanityClient.fetch<Partial<T> | null>(
      query,
      {},
      { next: { revalidate: 60 } }
    );
    if (!data) return fallback;
    return { ...fallback, ...data };
  } catch {
    return fallback;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return safeFetch(SITE_SETTINGS_QUERY, DEFAULT_SITE_SETTINGS);
}

export async function getHomePageContent(): Promise<HomePageContent> {
  return safeFetch(HOME_PAGE_QUERY, DEFAULT_HOME_CONTENT);
}

export async function getAboutPageContent(): Promise<AboutPageContent> {
  return safeFetch(ABOUT_PAGE_QUERY, DEFAULT_ABOUT_CONTENT);
}

export async function getIndustriesPageContent(): Promise<IndustriesPageContent> {
  return safeFetch(INDUSTRIES_PAGE_QUERY, DEFAULT_INDUSTRIES_CONTENT);
}

export async function getContactPageContent(): Promise<ContactPageContent> {
  return safeFetch(CONTACT_PAGE_QUERY, DEFAULT_CONTACT_CONTENT);
}
