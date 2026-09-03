import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// डोमेन तय होने पर केवल इसी एक मान को भरें, जैसे: 'https://your-domain.in'
const site = '';

export default defineConfig({
  site: site || undefined,
  output: 'static',
  trailingSlash: 'always',
  integrations: site ? [sitemap()] : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
