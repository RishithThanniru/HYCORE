import { defineField, defineType } from "sanity";

export const industriesPageSchema = defineType({
  name: "industriesPage",
  title: "Industries Page",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      title: "Hero Section",
      type: "object",
      fields: [
        defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
        defineField({ name: "headline", title: "Headline", type: "string" }),
        defineField({ name: "subheadline", title: "Subheadline", type: "text", rows: 3 }),
      ],
    }),
  ],
});

export const contactPageSchema = defineType({
  name: "contactPage",
  title: "Contact Page",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      title: "Hero Section",
      type: "object",
      fields: [
        defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
        defineField({ name: "headline", title: "Headline", type: "string" }),
        defineField({ name: "subheadline", title: "Subheadline", type: "text", rows: 3 }),
      ],
    }),
    defineField({ name: "mapEmbedUrl", title: "Google Maps Embed URL", type: "url" }),
  ],
});
