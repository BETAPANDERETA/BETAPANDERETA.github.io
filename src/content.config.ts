import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  slug: z.string(),
  locale: z.enum(['en', 'zh']),
  categories: z.array(z.enum(['props', 'environments'])),
  image: z.string(),
  imageAlt: z.string(),
  thumb: z.string().optional(),
  cover: z.string().optional(),
  gallery: z.array(z.string()).optional(),
  video: z.string().optional(),
  engine: z.string(),
  polycount: z.string(),
  textures: z.string(),
  software: z.string(),
  yearClient: z.string(),
  artstation: z.url(),
  fab: z.url().optional(),
  press: z.url().optional(),
  order: z.number(),
  featured: z.boolean().optional(),
  lead: z.boolean().optional(),
});

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/i, '').toLowerCase(),
  }),
  schema: projectSchema,
});

export const collections = { projects };
