import { defineConfig } from 'astro/config';

import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: "https://www.arcmoto.com",
   vite: {
     server: {
       allowedHosts: ["www.arcmoto.com", "arcmoto.com"],
     },
     preview: {
       allowedHosts: ["www.arcmoto.com", "arcmoto.com"],
     },
   },
  integrations: [tailwind()]
});