import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, PROVINCES } from './consts';

const attractions = defineCollection({
  loader: glob({ base: './src/content/attractions', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(200),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      province: z.enum(PROVINCES),
      district: z.string().optional(),
      category: z.enum(CATEGORIES),
      // Optional local image, e.g. heroImage: ./images/sigiriya.jpg
      heroImage: image().optional(),
      heroAlt: z.string().optional(),
      bestTime: z.string().optional(),
      entryFee: z.string().optional(),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { attractions };
