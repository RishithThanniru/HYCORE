import { defineField, defineType } from "sanity";

export const homePageSchema = defineType({
  name: "homePage",
  title: "Home Page",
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
        defineField({ name: "primaryCtaLabel", title: "Primary CTA Label", type: "string" }),
        defineField({ name: "secondaryCtaLabel", title: "Secondary CTA Label", type: "string" }),
      ],
    }),
    defineField({
      name: "heroImage",
      title: "Hero Showcase Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "companyVideoUrl",
      title: "Corporate Overview Video URL",
      type: "url",
    }),
  ],
});
