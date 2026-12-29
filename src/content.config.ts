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

// The example case studies. The fields carry what the infographics show, so
// the pages, the homepage and the PDF all draw from this one file. In the text,
// a line such as {{steps}} marks where an infographic stands.
const fact = z.strictObject({ value: z.string(), text: z.string() });
const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.strictObject({
    title: z.string().max(60),
    industry: z.string(),
    description: z.string().max(200),
    order: z.number(),
    date: z.coerce.date(),
    // How the example keeps the three rules of the homepage.
    ledger: z.strictObject({ baseline: fact, owner: fact, measure: fact }),
    // Who does each step: AI, a fixed rule or a person.
    steps: z.array(z.strictObject({ who: z.enum(['ai', 'rule', 'person']), what: z.string(), by: z.string() })),
    messages: z.strictObject({ before: z.strictObject({ label: z.string(), text: z.string() }), after: z.strictObject({ label: z.string(), text: z.string() }) }).optional(),
    figures: z.array(
      z.discriminatedUnion('kind', [
        // A building in which every window is one thing counted.
        z.strictObject({
          kind: z.literal('windows'),
          title: z.string(),
          buildings: z.array(
            z.strictObject({
              label: z.string(),
              columns: z.number().int(),
              groups: z.array(z.strictObject({ look: z.enum(['ai', 'soft', 'person', 'empty']), count: z.number().int(), text: z.string() })),
            }),
          ),
        }),
        // Buildings as high as their number.
        z.strictObject({
          kind: z.literal('bars'),
          title: z.string(),
          rows: z.array(z.strictObject({ look: z.enum(['ai', 'person']), value: z.number(), label: z.string(), text: z.string() })),
        }),
      ]),
    ),
    // Each row: what is measured, before, after. All of it invented.
    results: z.array(z.tuple([z.string(), z.string(), z.string()])),
    // Real figures from published cases, each with its source.
    published: z.array(z.strictObject({ value: z.string(), text: z.string(), source: z.string(), url: z.url() })),
  }),
});

export const collections = { articles, cases };
