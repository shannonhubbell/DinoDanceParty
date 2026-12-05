// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    site: "https://dinosaurdanceparty.com",
    vite: {
        css: {
            modules: {
                localsConvention: 'camelCaseOnly',
            },
        },
    },
});
