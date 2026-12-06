// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
    site: "https://dinosaurdanceparty.com",
    integrations: [mdx()],
    vite: {
        css: {
            modules: {
                localsConvention: 'camelCaseOnly',
            },
        },
    },
});
