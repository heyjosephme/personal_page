import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blogCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(["en", "ja", "zh-cn"]).default("en"),
    translationKey: z.string().regex(/^[a-z0-9-]+$/).optional(),
    date: z.date(),
    lastUpdated: z.date().optional(),
    draft: z.boolean().optional().default(false),
    categories: z.array(z.string()).optional().default([]),
    tags: z.array(z.string()).optional().default([]),
    description: z.string().optional(),
    ogImage: z.string().optional(),
  }),
});

const pagesCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(["en", "ja", "zh-cn"]).default("en"),
    translationKey: z.string().regex(/^[a-z0-9-]+$/).optional(),
    lastUpdated: z.date().optional(),
    description: z.string().optional(),
  }),
});

export const collections = {
  blog: blogCollection,
  pages: pagesCollection,
};
