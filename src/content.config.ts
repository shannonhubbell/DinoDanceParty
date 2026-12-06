import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.mdx' }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string(),
        pubDate: z.coerce.date(),
        categories: z.array(z.string()).default([]),
        tags: z.array(z.string()).default([]),
        thumbnail: image(),
    }),
});

export const collections = { blog };
