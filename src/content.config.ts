import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean);

// The three brand fields (title, focus, note) drive the headline drawing and
// the share images. The limits are the brand kit's.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z
      .string()
      .max(90, 'title is over 90 characters')
      .refine((t) => words(t).every((w) => [...w].length <= 30), 'title has a word over 30 characters'),
    focus: z.array(z.string()).min(1, 'focus needs one to three words').max(3, 'focus needs one to three words'),
    note: z.string().refine((n) => words(n).length >= 1 && words(n).length <= 15, 'note needs 1 to 15 words'),
    description: z.string().max(200),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
