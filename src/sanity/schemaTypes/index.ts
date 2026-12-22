import { aboutPageSchema } from "./aboutPage";
import { homePageSchema } from "./homePage";
import { contactPageSchema, industriesPageSchema } from "./industriesAndContact";
import { phase2ProductSchema, phase2ServiceSchema } from "./phase2Catalog";
import { projectGallerySchema } from "./projectGallery";
import { siteSettingsSchema } from "./siteSettings";

export const schemaTypes = [
  siteSettingsSchema,
  homePageSchema,
  aboutPageSchema,
  industriesPageSchema,
  contactPageSchema,
  projectGallerySchema,
  phase2ServiceSchema,
  phase2ProductSchema,
];
