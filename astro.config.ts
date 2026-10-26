import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// सार्वजनिक डोमेन केवल यहीं तय होता है (साइटमैप/canonical/og सब इसी पर निर्भर)
const site = 'https://chitrakotefalls.com';

export default defineConfig({
  site: site || undefined,
  output: 'static',
  trailingSlash: 'always',
  integrations: site ? [sitemap({filter:(url)=>!url.includes('/404')})] : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
