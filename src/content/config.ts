import { defineCollection, z } from "astro:content";

const blogCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string(),
    tags: z
      .array(z.string())
      .transform((tags) => tags.map((t) => t.toLowerCase().replace(/\s+/g, "-"))),
    image: z.object({
      src: z.string(),
      alt: z.string(),
    }),
    draft: z.boolean().default(false),
    lang: z.enum(["en", "ar"]),
    sharedSlug: z.string(),
  }),
});

const servicesCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    shortDescription: z.string().max(80),
    icon: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    lang: z.enum(["en", "ar"]),
    sharedSlug: z.string(),
    faq: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = {
  blog: blogCollection,
  services: servicesCollection,
};
