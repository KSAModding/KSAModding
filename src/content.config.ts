import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        // KSA build the page was last checked against, e.g. "2026.10.19.5638"
        testedWith: z.string().optional(),
      }),
    }),
  }),
};
