import { defineField, defineType } from "sanity";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "companyName", title: "Company Name", type: "string" }),
    defineField({ name: "legalName", title: "Legal Entity Name", type: "string" }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "logo", title: "Company Logo", type: "image", options: { hotspot: true } }),
    defineField({ name: "phone", title: "Phone Number", type: "string" }),
    defineField({ name: "whatsappNumber", title: "WhatsApp Number (digits only)", type: "string" }),
    defineField({ name: "enquiryEmailDisplay", title: "Enquiry Email (Display)", type: "string" }),
    defineField({ name: "officeHours", title: "Office Hours", type: "string" }),
    defineField({
      name: "address",
      title: "Office Address",
      type: "object",
      fields: [
        defineField({ name: "line1", title: "Address Line 1", type: "string" }),
        defineField({ name: "line2", title: "Address Line 2", type: "string" }),
        defineField({ name: "city", title: "City", type: "string" }),
        defineField({ name: "state", title: "State", type: "string" }),
        defineField({ name: "postalCode", title: "Postal Code", type: "string" }),
        defineField({ name: "fullText", title: "Full Address Text", type: "text", rows: 2 }),
      ],
    }),
    defineField({
      name: "socialLinks",
      title: "Social Media Links",
      type: "object",
      fields: [
        defineField({ name: "linkedin", title: "LinkedIn URL", type: "string" }),
        defineField({ name: "x", title: "X (Twitter) URL", type: "string" }),
        defineField({ name: "instagram", title: "Instagram URL", type: "string" }),
        defineField({ name: "youtube", title: "YouTube URL", type: "string" }),
      ],
    }),
  ],
});
