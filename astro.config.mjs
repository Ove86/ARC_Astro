import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.arcmoto.com',
  integrations: [
    sitemap(),
  ],
  vite: {
    server: {
      allowedHosts: ['www.arcmoto.com', 'arcmoto.com'],
    },
    preview: {
      allowedHosts: ['www.arcmoto.com', 'arcmoto.com'],
    },
  },
});
