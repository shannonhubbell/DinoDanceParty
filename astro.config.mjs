// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

import preact from '@astrojs/preact';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: "https://dinosaurdanceparty.com",
    integrations: [mdx(), preact(), sitemap()],
    vite: {
        css: {
            modules: {
                localsConvention: 'camelCaseOnly',
            },
        },
    },
});