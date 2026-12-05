import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['poem', 'prose', 'fiction']),
    date: z.coerce.date(),
    excerpt: z.string().optional(),
    featured: z.boolean().default(false),
    vertical: z.boolean().default(false),
    inBook: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    note: z.string().optional(),
    image: z.string().optional(),
    instagram: z.string().optional(),
  }),
});

export const collections = { works };
