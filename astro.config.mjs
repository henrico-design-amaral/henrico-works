import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://henrico.works',
  compressHTML: true,
  build: {
    assets: '_assets',
  },
});
