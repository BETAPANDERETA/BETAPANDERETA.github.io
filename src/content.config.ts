import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A project entry. The Work grid shows the thumb, title, tool icons (from
// `software`) and links the card to `artstation`. Other fields are optional
// metadata kept for reference.
const projectSchema = z.object({
  title: z.string(),
  slug: z.string(),
  locale: z.enum(['en', 'zh']),
  categories: z.array(z.enum(['props', 'environments'])),
  thumb: z.string(),
  imageAlt: z.string(),
  software: z.string(),
  artstation: z.url(),
  order: z.number(),
  // optional reference metadata (not rendered)
  summary: z.string().optional(),
  image: z.string().optional(),
  cover: z.string().optional(),
  gallery: z.array(z.string()).optional(),
  video: z.string().optional(),
  engine: z.string().optional(),
  polycount: z.string().optional(),
  textures: z.string().optional(),
  yearClient: z.string().optional(),
  fab: z.url().optional(),
  press: z.url().optional(),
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
