import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({
    pattern: '*/*.md',
    base: './src/content/journal',
    generateId: ({ entry }) => entry.split(/[\\/]/)[0],
  }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    category: z.string().min(1),
    image: image().optional(),
    example: z.boolean().default(false),
    draft: z.boolean().default(false),
    order: z.number().int().default(0),
  }),
});

export const collections = { journal };
