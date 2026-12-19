// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://www.synamize.com',
  integrations: [react()],

  vite: {
    ssr: {
      noExternal: ['gsap']
    }
  }
});
