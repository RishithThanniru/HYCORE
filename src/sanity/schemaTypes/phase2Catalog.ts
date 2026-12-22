import { defineField, defineType } from "sanity";

/**
 * PHASE 2 & FUTURE EXPANSION SCHEMAS
 * Ready in Sanity Studio so content teams can prepare Services, Products,
 * and Knowledge Base entries ahead of Phase 2 launch.
 */
export const phase2ServiceSchema = defineType({
  name: "serviceCatalog",
  title: "Phase 2: Services Catalog",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Service Title", type: "string" }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" } }),
    defineField({
      name: "pillar",
      title: "Service Pillar",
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
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3 }),
    defineField({ name: "slaTier", title: "SLA / AMC Tier", type: "string" }),
  ],
});

export const phase2ProductSchema = defineType({
  name: "productCatalog",
  title: "Phase 2: Products Catalog",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Product Name", type: "string" }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "sku", title: "SKU (Future E-Commerce)", type: "string" }),
    defineField({ name: "brand", title: "OEM / Brand", type: "string" }),
    defineField({ name: "category", title: "Category", type: "string" }),
    defineField({ name: "image", title: "Product Image", type: "image", options: { hotspot: true } }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3 }),
    defineField({ name: "priceInr", title: "Price (INR - Optional for Future E-Commerce)", type: "number" }),
  ],
});
