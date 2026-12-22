import { defineField, defineType } from "sanity";

export const aboutPageSchema = defineType({
  name: "aboutPage",
  title: "About Page",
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
    defineField({ name: "officePhoto", title: "Office Photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "leadershipPhoto", title: "Leadership Photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "officeVideoUrl", title: "Office Walkthrough Video URL", type: "url" }),
    defineField({ name: "oemNote", title: "Authorized OEM Partners Note", type: "text", rows: 2 }),
    defineField({ name: "certificationsNote", title: "Certifications & Registrations Note", type: "text", rows: 2 }),
  ],
});
