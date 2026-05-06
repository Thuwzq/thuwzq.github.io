import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://thuwzq.github.io',
  base: '/',
  markdown: {
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
