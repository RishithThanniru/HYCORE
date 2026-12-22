export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]`;
export const HOME_PAGE_QUERY = `*[_type == "homePage"][0]{
  ...,
  "projects": *[_type == "projectItem"]{
    "id": _id,
    title,
    clientOrSector,
    location,
    pillar,
    summary,
    "imageUrl": image.asset->url
  }
}`;
export const ABOUT_PAGE_QUERY = `*[_type == "aboutPage"][0]`;
export const INDUSTRIES_PAGE_QUERY = `*[_type == "industriesPage"][0]`;
export const CONTACT_PAGE_QUERY = `*[_type == "contactPage"][0]`;
