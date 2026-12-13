import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    date: z.coerce.date(),
    readMinutes: z.number(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    slug: z.string().optional(),
    featured: z.boolean().optional().default(false),
    cover: z
      .object({
        from: z.string().optional(),
        to: z.string().optional(),
        glyph: z.string().optional(),
        image: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { blog };
