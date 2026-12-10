import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { rssSchema } from '@astrojs/rss';


const blog = defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.mdx' }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string(),
        pubDate: z.iso.datetime({ offset: true }).transform((value) => new Date(value)),
        tags: z.array(z.string()).default([]),
        thumbnail: image(),
        thumbnailCaption: z.string().optional()
    }),
});

export const collections = { blog };
