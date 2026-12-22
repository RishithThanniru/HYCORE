import { defineField, defineType } from "sanity";

export const projectGallerySchema = defineType({
  name: "projectItem",
  title: "Project Gallery",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Project Title", type: "string" }),
    defineField({ name: "clientOrSector", title: "Sector / Client Type", type: "string" }),
    defineField({ name: "location", title: "City / State", type: "string" }),
    defineField({
      name: "pillar",
      title: "Primary Service Pillar",
      type: "string",
      options: {
        list: [
          { title: "IT Infrastructure", value: "it-infrastructure" },
          { title: "Computing", value: "computing" },
          { title: "Software", value: "software" },
          { title: "Networking", value: "networking" },
          { title: "AV Solutions", value: "av" },
        ],
      },
    }),
    defineField({ name: "summary", title: "Project Summary", type: "text", rows: 3 }),
    defineField({ name: "image", title: "Project Photo", type: "image", options: { hotspot: true } }),
  ],
});
